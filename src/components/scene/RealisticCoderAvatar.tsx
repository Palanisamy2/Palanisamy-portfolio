"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  Avatar,
  AvatarAnimator,
  ClipSet,
  loadAvatar,
  loadClipSet,
} from "rocketbox-threejs";

export interface AvatarMotionState {
  bodyYaw: number;
  headYaw: number;
  headPitch: number;
  headRoll: number;
  torsoLean: number;
  relaxAmount: number;
  phoneAmount: number;
}

interface LoadedRig {
  avatar: Avatar;
  clips: ClipSet;
  animator: AvatarAnimator;
  headBone?: THREE.Bone;
  rUpperArmBone?: THREE.Bone;
  rForearmBone?: THREE.Bone;
  rHandBone?: THREE.Bone;
}

/**
 * Applies an incremental rotation defined in `root`'s coordinate space
 * onto `bone.quaternion` regardless of the underlying Biped bone roll axis.
 */
function applyRootSpaceRotation(
  bone: THREE.Bone,
  root: THREE.Object3D,
  rx: number,
  ry: number,
  rz: number,
  qRootTmp: THREE.Quaternion,
  qParentTmp: THREE.Quaternion,
  qRelTmp: THREE.Quaternion,
  qRelInvTmp: THREE.Quaternion,
  qDeltaTmp: THREE.Quaternion,
  qLocalTmp: THREE.Quaternion,
  eulerTmp: THREE.Euler
) {
  if (!bone.parent) return;
  root.getWorldQuaternion(qRootTmp);
  bone.parent.getWorldQuaternion(qParentTmp);
  qRelTmp.copy(qRootTmp).invert().multiply(qParentTmp);
  qRelInvTmp.copy(qRelTmp).invert();
  eulerTmp.set(rx, ry, rz, "YXZ");
  qDeltaTmp.setFromEuler(eulerTmp);
  qLocalTmp.copy(qRelInvTmp).multiply(qDeltaTmp).multiply(qRelTmp);
  bone.quaternion.premultiply(qLocalTmp);
}

/**
 * Realistic Rigged Human Developer Avatar powered by Microsoft Rocketbox (`Male_Adult_07`)
 * with shared seated animations, blinking blendshapes, head tracking, and phone-to-ear IK.
 */
export default function RealisticCoderAvatar({
  motionRef,
}: {
  motionRef: React.MutableRefObject<AvatarMotionState>;
}) {
  const rootRef = useRef<THREE.Group>(null!);
  const heldPhoneGroupRef = useRef<THREE.Group>(null!);
  const phoneScreenMatRef = useRef<THREE.MeshStandardMaterial>(null!);
  const activeClipRef = useRef<"sit_table_idle" | "sit_chair_idle">("sit_table_idle");
  const [rig, setRig] = useState<LoadedRig | null>(null);

  // Reusable math scratchpads (zero per-frame allocations)
  const scratch = useMemo(
    () => ({
      qRoot: new THREE.Quaternion(),
      qParent: new THREE.Quaternion(),
      qRel: new THREE.Quaternion(),
      qRelInv: new THREE.Quaternion(),
      qDelta: new THREE.Quaternion(),
      qLocal: new THREE.Quaternion(),
      qAimWorld: new THREE.Quaternion(),
      qAimLocal: new THREE.Quaternion(),
      qHandWorld: new THREE.Quaternion(),
      qPhoneAlign: new THREE.Quaternion().setFromEuler(
        new THREE.Euler(0.15, Math.PI * 0.5, 0.2, "YXZ")
      ),
      qId: new THREE.Quaternion(),
      euler: new THREE.Euler(),
      vElbow: new THREE.Vector3(),
      vHand: new THREE.Vector3(),
      vHead: new THREE.Vector3(),
      vEarTarget: new THREE.Vector3(),
      vCurDir: new THREE.Vector3(),
      vWantDir: new THREE.Vector3(),
      vOffset: new THREE.Vector3(),
    }),
    []
  );

  useEffect(() => {
    let cancelled = false;
    let loadedAvatar: Avatar | null = null;
    let loadedAnimator: AvatarAnimator | null = null;

    Promise.all([
      loadAvatar("/models/Male_Adult_07.mid.glb", {
        castShadow: true,
        receiveShadow: true,
        hair: { alphaTest: 0.02, renderOrder: 1 },
      }),
      loadClipSet("/models/rocketbox-anims-male.glb"),
    ])
      .then(([avatar, clips]) => {
        if (cancelled) {
          avatar.dispose();
          return;
        }
        loadedAvatar = avatar;
        const animator = new AvatarAnimator(avatar, {
          inPlace: true,
          fade: 0.4,
          bounds: true,
        });
        loadedAnimator = animator;

        const initialClip = clips.clipFor("sit_table_idle", avatar);
        if (initialClip) {
          animator.play(initialClip, { fade: 0 });
          animator.update(0.016);
        }

        avatar.scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh) return;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        });

        setRig({
          avatar,
          clips,
          animator,
          headBone: avatar.getBone("Bip01 Head"),
          rUpperArmBone: avatar.getBone("Bip01 R UpperArm"),
          rForearmBone: avatar.getBone("Bip01 R Forearm"),
          rHandBone: avatar.getBone("Bip01 R Hand"),
        });
      })
      .catch((err) => {
        console.error("Failed to load Rocketbox avatar:", err);
      });

    return () => {
      cancelled = true;
      loadedAnimator?.dispose();
      loadedAvatar?.dispose();
      setRig(null);
    };
  }, []);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();
    const m = motionRef.current;

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        m.bodyYaw,
        6.5,
        delta
      );
    }

    if (!rig) return;
    const { avatar, clips, animator, headBone, rUpperArmBone, rForearmBone, rHandBone } = rig;

    // Crossfade cleanly between seated desk posture and relaxed chair portrait/call
    const wantsRelaxed = m.relaxAmount >= 0.35 || m.phoneAmount >= 0.25;
    const targetClipName = wantsRelaxed ? "sit_chair_idle" : "sit_table_idle";
    if (activeClipRef.current !== targetClipName) {
      const nextClip = clips.clipFor(targetClipName, avatar);
      if (nextClip) {
        animator.play(nextClip, { fade: 0.45 });
        activeClipRef.current = targetClipName;
      }
    }

    animator.update(delta);

    // Subtle facial expressions: natural blink + friendly expression
    const blinkCycle = t % 4.1;
    const blink =
      blinkCycle < 0.16 ? Math.sin((blinkCycle / 0.16) * Math.PI) : 0;
    avatar.setMorph("AK_09_EyeBlinkLeft", blink);
    avatar.setMorph("AK_10_EyeBlinkRight", blink);

    const smile = 0.14 + m.relaxAmount * 0.16 + m.phoneAmount * 0.1;
    avatar.setMorph("AK_44_MouthSmileLeft", smile);
    avatar.setMorph("AK_45_MouthSmileRight", smile);

    // Head look & subtle breathing nod layered on top of animated head bone
    if (headBone) {
      const idleYaw = Math.sin(t * 0.75) * 0.025;
      const idlePitch = Math.sin(t * 1.25) * 0.015;
      applyRootSpaceRotation(
        headBone,
        avatar.scene,
        m.headPitch + idlePitch,
        m.headYaw + idleYaw,
        m.headRoll,
        scratch.qRoot,
        scratch.qParent,
        scratch.qRel,
        scratch.qRelInv,
        scratch.qDelta,
        scratch.qLocal,
        scratch.euler
      );
    }

    // Smoothly lift right arm & aim forearm toward right ear during Contact section
    if (m.phoneAmount > 0.02 && rUpperArmBone && rForearmBone && rHandBone && headBone) {
      const pa = THREE.MathUtils.smoothstep(m.phoneAmount, 0.05, 0.95);

      applyRootSpaceRotation(
        rUpperArmBone,
        avatar.scene,
        -0.95 * pa,
        0.12 * pa,
        -0.32 * pa,
        scratch.qRoot,
        scratch.qParent,
        scratch.qRel,
        scratch.qRelInv,
        scratch.qDelta,
        scratch.qLocal,
        scratch.euler
      );

      avatar.scene.updateMatrixWorld(true);
      rForearmBone.getWorldPosition(scratch.vElbow);
      rHandBone.getWorldPosition(scratch.vHand);
      headBone.getWorldPosition(scratch.vHead);

      avatar.scene.getWorldQuaternion(scratch.qRoot);
      scratch.vOffset.set(-0.11, 0.01, 0.03).applyQuaternion(scratch.qRoot);
      scratch.vEarTarget.copy(scratch.vHead).add(scratch.vOffset);

      scratch.vCurDir.subVectors(scratch.vHand, scratch.vElbow).normalize();
      scratch.vWantDir.subVectors(scratch.vEarTarget, scratch.vElbow).normalize();

      scratch.qAimWorld.setFromUnitVectors(scratch.vCurDir, scratch.vWantDir);
      scratch.qAimWorld.slerp(scratch.qId, 1 - pa);

      if (rForearmBone.parent) {
        rForearmBone.parent.getWorldQuaternion(scratch.qParent);
        scratch.qAimLocal
          .copy(scratch.qParent)
          .invert()
          .multiply(scratch.qAimWorld)
          .multiply(scratch.qParent);
        rForearmBone.quaternion.premultiply(scratch.qAimLocal);
      }
    }

    // Sync held iPhone 16 Pro cleanly to Bip01 R Hand transform inside rootRef
    if (heldPhoneGroupRef.current && phoneScreenMatRef.current && rHandBone && rootRef.current) {
      const showHeld = m.phoneAmount > 0.22;
      heldPhoneGroupRef.current.visible = showHeld;
      if (showHeld) {
        avatar.scene.updateMatrixWorld(true);
        rHandBone.getWorldPosition(scratch.vHand);
        rHandBone.getWorldQuaternion(scratch.qHandWorld);
        rootRef.current.worldToLocal(scratch.vHand);
        rootRef.current.getWorldQuaternion(scratch.qRoot);

        scratch.qLocal
          .copy(scratch.qRoot)
          .invert()
          .multiply(scratch.qHandWorld)
          .multiply(scratch.qPhoneAlign);

        scratch.vOffset.set(0.045, 0.012, 0.018).applyQuaternion(scratch.qLocal);
        heldPhoneGroupRef.current.position.copy(scratch.vHand).add(scratch.vOffset);
        heldPhoneGroupRef.current.quaternion.copy(scratch.qLocal);
      }
      const s = THREE.MathUtils.smoothstep(m.phoneAmount, 0.22, 0.45);
      heldPhoneGroupRef.current.scale.setScalar(Math.max(0.01, s));
      phoneScreenMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        phoneScreenMatRef.current.emissiveIntensity,
        m.phoneAmount > 0.45 ? 1.8 : 0.2,
        7.0,
        delta
      );
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 0.42]} rotation={[0, Math.PI, 0]}>
      {rig && <primitive object={rig.avatar.scene} dispose={null} />}

      {/* Held iPhone 16 Pro (synced to Bip01 R Hand during Contact) */}
      <group ref={heldPhoneGroupRef} visible={false}>
        <mesh castShadow>
          <boxGeometry args={[0.072, 0.148, 0.0082]} />
          <meshStandardMaterial color="#27272a" metalness={0.88} roughness={0.2} />
        </mesh>
        <mesh position={[0.016, 0.048, -0.0052]}>
          <boxGeometry args={[0.028, 0.03, 0.004]} />
          <meshStandardMaterial color="#18181b" metalness={0.9} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0, 0.0046]}>
          <planeGeometry args={[0.066, 0.14]} />
          <meshStandardMaterial
            ref={phoneScreenMatRef}
            color="#0f172a"
            emissive="#38bdf8"
            emissiveIntensity={0.2}
            roughness={0.15}
          />
        </mesh>
      </group>
    </group>
  );
}
