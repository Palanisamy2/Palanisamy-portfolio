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
import { IPhone16ProMax } from "./AppleHardware";

export interface AvatarMotionState {
  bodyYaw: number;
  headYaw: number;
  headPitch: number;
  headRoll: number;
  torsoLean: number;
  relaxAmount: number;
  phoneAmount: number;
}

interface PhonePoseTarget {
  bone: THREE.Bone;
  target: THREE.Quaternion;
}

interface LoadedRig {
  avatar: Avatar;
  clips: ClipSet;
  animator: AvatarAnimator;
  headBone?: THREE.Bone;
  rHandBone?: THREE.Bone;
  phonePoseTargets: PhonePoseTarget[];
}

/**
 * Verified Rocketbox `phone_talk` right-arm, wrist, and finger bone quaternions,
 * gently tuned on `Bip01 R UpperArm` & `Bip01 R Forearm` so the held iPhone 16 Pro Max
 * rests naturally against the right ear during the seated Contact pose with zero clipping.
 */
const PHONE_TALK_RIGHT_ARM_POSE: ReadonlyArray<
  readonly [string, readonly [number, number, number, number]]
> = [
  ["Bip01 R Clavicle", [-0.62609, 0.09922, 0.75649, 0.16089]],
  ["Bip01 R UpperArm", [0.41421, -0.3145, -0.54977, 0.65366]],
  ["Bip01 R Forearm", [0, 0, 0.94274, -0.33352]],
  ["Bip01 R Hand", [0.7051, 0.18967, 0.04962, 0.68148]],
  ["Bip01 R Finger0", [-0.53725, -0.43175, -0.06656, 0.72149]],
  ["Bip01 R Finger01", [0, 0, -0.00894, 0.99997]],
  ["Bip01 R Finger02", [0, 0, 0.08591, 0.99631]],
  ["Bip01 R Finger1", [0.18497, -0.17243, 0.06629, 0.96524]],
  ["Bip01 R Finger11", [0, 0, 0.4727, 0.88122]],
  ["Bip01 R Finger12", [0, 0, 0.19044, 0.98169]],
  ["Bip01 R Finger2", [0.08264, -0.09986, 0.40513, 0.90503]],
  ["Bip01 R Finger21", [0, 0, 0.62645, 0.77947]],
  ["Bip01 R Finger22", [0, 0, 0.44954, 0.89328]],
  ["Bip01 R Finger3", [0.08353, -0.08066, 0.50688, 0.85415]],
  ["Bip01 R Finger31", [0, 0, 0.46828, 0.8836]],
  ["Bip01 R Finger32", [0, 0, 0.40275, 0.91531]],
  ["Bip01 R Finger4", [0.13819, -0.05118, 0.63881, 0.75512]],
  ["Bip01 R Finger41", [0, 0, 0.60854, 0.79354]],
  ["Bip01 R Finger42", [0, 0, 0.62639, 0.7795]],
];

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
 * Realistic Rigged Human Developer Avatar powered by Microsoft Rocketbox (`Male_Adult_01`)
 * with shared seated animations, blinking blendshapes, head tracking, and natural iPhone 16 Pro Max grip.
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
      qHandWorld: new THREE.Quaternion(),
      // Aligns iPhone (+X width -> +Z_hand, +Y height -> +X_hand, +Z screen -> +Y_hand palm)
      qPhoneAlign: new THREE.Quaternion().setFromRotationMatrix(
        new THREE.Matrix4().makeBasis(
          new THREE.Vector3(0, 0, 1),
          new THREE.Vector3(1, 0, 0),
          new THREE.Vector3(0, 1, 0)
        )
      ),
      euler: new THREE.Euler(),
      vHand: new THREE.Vector3(),
      vOffset: new THREE.Vector3(),
    }),
    []
  );

  useEffect(() => {
    let cancelled = false;
    let loadedAvatar: Avatar | null = null;
    let loadedAnimator: AvatarAnimator | null = null;

    Promise.all([
      loadAvatar("/models/Male_Adult_01.mid.glb", {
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

        const phonePoseTargets: PhonePoseTarget[] = [];
        for (const [boneName, q] of PHONE_TALK_RIGHT_ARM_POSE) {
          const bone = avatar.getBone(boneName);
          if (bone) {
            phonePoseTargets.push({
              bone,
              target: new THREE.Quaternion(q[0], q[1], q[2], q[3]).normalize(),
            });
          }
        }

        setRig({
          avatar,
          clips,
          animator,
          headBone: avatar.getBone("Bip01 Head"),
          rHandBone: avatar.getBone("Bip01 R Hand"),
          phonePoseTargets,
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
    const {
      avatar,
      clips,
      animator,
      headBone,
      rHandBone,
      phonePoseTargets,
    } = rig;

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

    // Smoothly blend right shoulder, arm, wrist, and curled fingers into motion-captured phone_talk pose
    if (m.phoneAmount > 0.02 && phonePoseTargets.length > 0) {
      const pa = THREE.MathUtils.smoothstep(m.phoneAmount, 0.05, 0.95);
      for (let i = 0; i < phonePoseTargets.length; i++) {
        const entry = phonePoseTargets[i];
        entry.bone.quaternion.slerp(entry.target, pa);
      }
    }

    // Sync held iPhone 16 Pro Max cleanly inside his right palm (display facing ear/cheek, cameras outward)
    if (heldPhoneGroupRef.current && phoneScreenMatRef.current && rHandBone && rootRef.current) {
      const showHeld = m.phoneAmount > 0.22;
      heldPhoneGroupRef.current.visible = showHeld;
      if (showHeld) {
        avatar.scene.updateMatrixWorld(true);
        rHandBone.getWorldPosition(scratch.vHand);
        rHandBone.getWorldQuaternion(scratch.qHandWorld);

        // Offset phone in Hand local space (+X toward fingertips, +Y inward palm side, +Z across palm)
        scratch.vOffset.set(0.054, 0.066, 0.006).applyQuaternion(scratch.qHandWorld);
        scratch.vHand.add(scratch.vOffset);

        rootRef.current.worldToLocal(scratch.vHand);
        rootRef.current.getWorldQuaternion(scratch.qRoot);

        scratch.qLocal
          .copy(scratch.qRoot)
          .invert()
          .multiply(scratch.qHandWorld)
          .multiply(scratch.qPhoneAlign);

        heldPhoneGroupRef.current.position.copy(scratch.vHand);
        heldPhoneGroupRef.current.quaternion.copy(scratch.qLocal);
      }
      const s = THREE.MathUtils.smoothstep(m.phoneAmount, 0.22, 0.45);
      heldPhoneGroupRef.current.scale.setScalar(Math.max(0.01, s));
      phoneScreenMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        phoneScreenMatRef.current.emissiveIntensity,
        m.phoneAmount > 0.45 ? 0.28 : 0.12,
        7.0,
        delta
      );
    }
  });

  return (
    <group ref={rootRef} position={[0, 0, 0.42]} rotation={[0, Math.PI, 0]}>
      {rig && <primitive object={rig.avatar.scene} dispose={null} />}

      {/* Held iPhone 16 Pro Max (synced to Bip01 R Hand palm during Contact, display facing user) */}
      <group ref={heldPhoneGroupRef} visible={false}>
        <IPhone16ProMax
          screenMatRef={phoneScreenMatRef}
          screenEmissive="#0ea5e9"
          screenIntensity={0.22}
          inCall
        />
      </group>
    </group>
  );
}
