import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WalkableHumanStage = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // SCENE, CAMERA, RENDERER
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.2, 5.5);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch (e) {
      console.warn('WebGL initialization failed', e);
      return;
    }

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // CLEAN STUDIO LIGHTING (Commercial Light Mode)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    const mainSpot = new THREE.DirectionalLight(0xffffff, 2.5);
    mainSpot.position.set(4, 9, 6);
    mainSpot.castShadow = true;
    mainSpot.shadow.mapSize.width = 1024;
    mainSpot.shadow.mapSize.height = 1024;
    mainSpot.shadow.camera.near = 0.5;
    mainSpot.shadow.camera.far = 25;
    mainSpot.shadow.bias = -0.0005;
    scene.add(mainSpot);

    const softFill = new THREE.DirectionalLight(0xdbeafe, 1.2);
    softFill.position.set(-5, 4, 3);
    scene.add(softFill);

    const rimLight = new THREE.DirectionalLight(0xfef08a, 1.0);
    rimLight.position.set(0, -2, -5);
    scene.add(rimLight);

    // REALISTIC MATERIALS (Palanisamy Appearance matching photo)
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0x936248, // Warm South Indian skin tone
      roughness: 0.55,
      metalness: 0.05,
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x111418, // Dark textured hair
      roughness: 0.85,
    });

    const blackShirtMat = new THREE.MeshStandardMaterial({
      color: 0x181a20, // Signature black button-down shirt
      roughness: 0.7,
    });

    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x1e2229, // Dark tailored trousers
      roughness: 0.75,
    });

    const shoesMat = new THREE.MeshStandardMaterial({
      color: 0x0f1115, // Polished dress shoes
      roughness: 0.3,
      metalness: 0.4,
    });

    const navySuitMat = new THREE.MeshStandardMaterial({
      color: 0x172554, // Tailored navy suit
      roughness: 0.5,
    });

    const tieMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6, // Royal blue silk tie
      roughness: 0.25,
    });

    const briefcaseMat = new THREE.MeshStandardMaterial({
      color: 0x2b1d14, // Dark brown executive leather
      roughness: 0.35,
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.15,
    });

    const deskMat = new THREE.MeshStandardMaterial({
      color: 0xd4a373, // Warm Scandinavian oak desk
      roughness: 0.4,
    });

    const glowingBlueMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
    });

    // ARCHITECTURAL GROUND FLOOR WITH SOFT CONTACT SHADOW
    const floorGeo = new THREE.PlaneGeometry(40, 40);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.12 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.8;
    floor.receiveShadow = true;
    scene.add(floor);

    // ==========================================
    // 3D REALISTIC HUMAN SKELETAL MODEL (PALANISAMY)
    // ==========================================
    const humanRoot = new THREE.Group();
    humanRoot.position.set(0, -1.8, 0);
    scene.add(humanRoot);

    // Hips / Pelvis
    const hips = new THREE.Group();
    hips.position.y = 1.6;
    humanRoot.add(hips);

    // Spine & Torso
    const spine = new THREE.Group();
    hips.add(spine);

    const torsoGeo = new THREE.CylinderGeometry(0.38, 0.32, 0.75, 16);
    const torso = new THREE.Mesh(torsoGeo, blackShirtMat);
    torso.position.y = 0.45;
    torso.castShadow = true;
    spine.add(torso);

    // Suit Jacket Layer (Overlay that activates during Work Experience)
    const suitTorsoGeo = new THREE.CylinderGeometry(0.42, 0.35, 0.78, 16);
    const suitTorso = new THREE.Mesh(suitTorsoGeo, navySuitMat);
    suitTorso.position.y = 0.45;
    suitTorso.visible = false;
    spine.add(suitTorso);

    // Suit Lapel & Tie
    const suitTieGroup = new THREE.Group();
    suitTieGroup.visible = false;
    spine.add(suitTieGroup);

    const tieGeo = new THREE.ConeGeometry(0.06, 0.45, 4);
    const tie = new THREE.Mesh(tieGeo, tieMat);
    tie.rotation.z = Math.PI;
    tie.position.set(0, 0.35, 0.42);
    suitTieGroup.add(tie);

    // Neck & Head
    const neck = new THREE.Group();
    neck.position.y = 0.85;
    spine.add(neck);

    const neckMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.14, 0.18, 16),
      skinMat
    );
    neckMesh.position.y = 0.08;
    neck.add(neckMesh);

    const head = new THREE.Group();
    head.position.y = 0.22;
    neck.add(head);

    // Head Skull & Face
    const headGeo = new THREE.SphereGeometry(0.24, 24, 24);
    headGeo.scale(0.9, 1.15, 1.0);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.castShadow = true;
    head.add(headMesh);

    // Hair Style (Neat dark wavy hair matching photo)
    const hairGeo = new THREE.SphereGeometry(0.26, 16, 16);
    hairGeo.scale(0.95, 0.75, 1.05);
    const hair = new THREE.Mesh(hairGeo, hairMat);
    hair.position.set(0, 0.12, -0.04);
    head.add(hair);

    // Moustache (Signature feature from photo)
    const moustacheGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.12, 8);
    const moustache = new THREE.Mesh(moustacheGeo, hairMat);
    moustache.rotation.z = Math.PI / 2;
    moustache.position.set(0, -0.06, 0.23);
    head.add(moustache);

    // Beard
    const beardGeo = new THREE.SphereGeometry(0.12, 12, 12);
    beardGeo.scale(0.9, 0.6, 0.8);
    const beard = new THREE.Mesh(beardGeo, hairMat);
    beard.position.set(0, -0.18, 0.12);
    head.add(beard);

    // ARMS & HANDS (Articulated for typing, waving, briefcase, book, phone)
    const upperArmGeo = new THREE.CylinderGeometry(0.09, 0.08, 0.42, 16);
    const forearmGeo = new THREE.CylinderGeometry(0.08, 0.07, 0.38, 16);
    const handGeo = new THREE.BoxGeometry(0.08, 0.14, 0.05);

    // LEFT ARM
    const leftShoulder = new THREE.Group();
    leftShoulder.position.set(-0.46, 0.72, 0);
    spine.add(leftShoulder);

    const leftUpperArm = new THREE.Mesh(upperArmGeo, blackShirtMat);
    leftUpperArm.position.y = -0.21;
    leftUpperArm.castShadow = true;
    leftShoulder.add(leftUpperArm);

    const leftElbow = new THREE.Group();
    leftElbow.position.y = -0.42;
    leftShoulder.add(leftElbow);

    const leftForearm = new THREE.Mesh(forearmGeo, skinMat);
    leftForearm.position.y = -0.19;
    leftForearm.castShadow = true;
    leftElbow.add(leftForearm);

    const leftHand = new THREE.Group();
    leftHand.position.y = -0.38;
    leftElbow.add(leftHand);

    const leftHandMesh = new THREE.Mesh(handGeo, skinMat);
    leftHand.add(leftHandMesh);

    // RIGHT ARM
    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(0.46, 0.72, 0);
    spine.add(rightShoulder);

    const rightUpperArm = new THREE.Mesh(upperArmGeo, blackShirtMat);
    rightUpperArm.position.y = -0.21;
    rightUpperArm.castShadow = true;
    rightShoulder.add(rightUpperArm);

    const rightElbow = new THREE.Group();
    rightElbow.position.y = -0.42;
    rightShoulder.add(rightElbow);

    const rightForearm = new THREE.Mesh(forearmGeo, skinMat);
    rightForearm.position.y = -0.19;
    rightForearm.castShadow = true;
    rightElbow.add(rightForearm);

    const rightHand = new THREE.Group();
    rightHand.position.y = -0.38;
    rightElbow.add(rightHand);

    const rightHandMesh = new THREE.Mesh(handGeo, skinMat);
    rightHand.add(rightHandMesh);

    // LEGS & FEET (Articulated Walk Cycle)
    const thighGeo = new THREE.CylinderGeometry(0.14, 0.11, 0.7, 16);
    const calfGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.7, 16);
    const shoeGeo = new THREE.BoxGeometry(0.16, 0.12, 0.32);

    // LEFT LEG
    const leftHip = new THREE.Group();
    leftHip.position.set(-0.2, 0, 0);
    hips.add(leftHip);

    const leftThigh = new THREE.Mesh(thighGeo, pantsMat);
    leftThigh.position.y = -0.35;
    leftThigh.castShadow = true;
    leftHip.add(leftThigh);

    const leftKnee = new THREE.Group();
    leftKnee.position.y = -0.7;
    leftHip.add(leftKnee);

    const leftCalf = new THREE.Mesh(calfGeo, pantsMat);
    leftCalf.position.y = -0.35;
    leftCalf.castShadow = true;
    leftKnee.add(leftCalf);

    const leftFoot = new THREE.Mesh(shoeGeo, shoesMat);
    leftFoot.position.set(0, -0.72, 0.08);
    leftFoot.castShadow = true;
    leftKnee.add(leftFoot);

    // RIGHT LEG
    const rightHip = new THREE.Group();
    rightHip.position.set(0.2, 0, 0);
    hips.add(rightHip);

    const rightThigh = new THREE.Mesh(thighGeo, pantsMat);
    rightThigh.position.y = -0.35;
    rightThigh.castShadow = true;
    rightHip.add(rightThigh);

    const rightKnee = new THREE.Group();
    rightKnee.position.y = -0.7;
    rightHip.add(rightKnee);

    const rightCalf = new THREE.Mesh(calfGeo, pantsMat);
    rightCalf.position.y = -0.35;
    rightCalf.castShadow = true;
    rightKnee.add(rightCalf);

    const rightFoot = new THREE.Mesh(shoeGeo, shoesMat);
    rightFoot.position.set(0, -0.72, 0.08);
    rightFoot.castShadow = true;
    rightKnee.add(rightFoot);

    // ==========================================
    // INTERACTIVE PROPS: BRIEFCASE, DESK/LAPTOP, BOOK, PHONE
    // ==========================================

    // PROP 1: Executive Leather Briefcase (held in left hand)
    const briefcase = new THREE.Group();
    briefcase.visible = false;
    leftHand.add(briefcase);

    const briefcaseBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.45, 0.6),
      briefcaseMat
    );
    briefcaseBody.position.set(0, -0.25, 0);
    briefcaseBody.castShadow = true;
    briefcase.add(briefcaseBody);

    const briefcaseHandle = new THREE.Mesh(
      new THREE.TorusGeometry(0.08, 0.015, 8, 16, Math.PI),
      chromeMat
    );
    briefcaseHandle.rotation.z = -Math.PI / 2;
    briefcaseHandle.position.set(0, -0.01, 0);
    briefcase.add(briefcaseHandle);

    // PROP 2: Modern Workspace Desk & Laptop (Projects Chapter)
    const workspaceDesk = new THREE.Group();
    workspaceDesk.position.set(0.2, 0, 0.6);
    workspaceDesk.visible = false;
    humanRoot.add(workspaceDesk);

    const deskTop = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.06, 0.9),
      deskMat
    );
    deskTop.position.set(0, 0.85, 0);
    deskTop.castShadow = true;
    workspaceDesk.add(deskTop);

    const deskLegs = [
      [-0.8, -0.4], [0.8, -0.4], [-0.8, 0.4], [0.8, 0.4]
    ];
    deskLegs.forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 0.85, 12),
        chromeMat
      );
      leg.position.set(lx, 0.42, lz);
      leg.castShadow = true;
      workspaceDesk.add(leg);
    });

    // Sleek Laptop on Desk
    const laptopBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.02, 0.45),
      chromeMat
    );
    laptopBase.position.set(0, 0.89, 0.05);
    workspaceDesk.add(laptopBase);

    const laptopLid = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.45, 0.02),
      chromeMat
    );
    laptopLid.position.set(0, 1.1, -0.15);
    laptopLid.rotation.x = -0.25;
    workspaceDesk.add(laptopLid);

    const laptopScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.6, 0.4),
      glowingBlueMat
    );
    laptopScreen.position.set(0, 1.1, -0.135);
    laptopScreen.rotation.x = -0.25;
    workspaceDesk.add(laptopScreen);

    // PROP 3: Academic Textbook (Education Chapter)
    const textbook = new THREE.Group();
    textbook.visible = false;
    textbook.position.set(0, 1.15, 0.35);
    humanRoot.add(textbook);

    const bookCover = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.7, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a })
    );
    textbook.add(bookCover);

    const bookPages = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.65, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 })
    );
    bookPages.position.z = 0.04;
    textbook.add(bookPages);

    const pageTurning = new THREE.Mesh(
      new THREE.PlaneGeometry(0.48, 0.63),
      new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide })
    );
    pageTurning.position.set(0, 0, 0.09);
    textbook.add(pageTurning);

    // PROP 4: Modern Smartphone (Contact Chapter)
    const phone = new THREE.Group();
    phone.visible = false;
    rightHand.add(phone);

    const phoneMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.24, 0.015),
      chromeMat
    );
    phoneMesh.position.set(0, 0.08, 0);
    phone.add(phoneMesh);

    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.1, 0.22),
      glowingBlueMat
    );
    phoneScreen.position.set(0, 0.08, 0.01);
    phone.add(phoneScreen);

    // ==========================================
    // MASTER SCROLL & KINEMATIC TIMELINE
    // ==========================================
    const state = {
      progress: 0,
      isWalking: false,
      walkPhase: 0,
      posX: 1.6,
      posY: -1.8,
      posZ: 0,
      rotY: -0.3,
      currentStation: 'hero',
    };

    // Global action dispatcher for buttons
    window.walkToChapter = (chapterId) => {
      const el = document.getElementById(chapterId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.8,
      onUpdate: (self) => {
        const p = self.progress;
        state.progress = p;

        // Detect walking velocity
        const vel = Math.abs(self.getVelocity());
        state.isWalking = vel > 80;

        // 1. HERO (0.0 to 0.16)
        if (p < 0.16) {
          state.currentStation = 'hero';
          state.posX = gsap.utils.interpolate(1.6, 1.8, p / 0.16);
          state.posY = -1.8;
          state.rotY = -0.3;

          suitTorso.visible = false;
          suitTieGroup.visible = false;
          briefcase.visible = false;
          workspaceDesk.visible = false;
          textbook.visible = false;
          phone.visible = false;
        }
        // 2. ABOUT (0.16 to 0.34)
        else if (p < 0.34) {
          state.currentStation = 'about';
          const t = (p - 0.16) / 0.18;
          state.posX = gsap.utils.interpolate(1.8, 1.6, t);
          state.posY = -1.8;
          state.rotY = -0.4;

          suitTorso.visible = false;
          suitTieGroup.visible = false;
          briefcase.visible = false;
          workspaceDesk.visible = false;
          textbook.visible = false;
          phone.visible = false;
        }
        // 3. WORK EXPERIENCE (0.34 to 0.52) - SUIT & BRIEFCASE
        else if (p < 0.52) {
          state.currentStation = 'experience';
          const t = (p - 0.34) / 0.18;
          state.posX = gsap.utils.interpolate(1.6, 1.7, t);
          state.posY = -1.8;
          state.rotY = -0.35;

          suitTorso.visible = true;
          suitTieGroup.visible = true;
          briefcase.visible = true;
          workspaceDesk.visible = false;
          textbook.visible = false;
          phone.visible = false;
        }
        // 4. PROJECTS (0.52 to 0.70) - SITTING AT DESK TYPING
        else if (p < 0.70) {
          state.currentStation = 'projects';
          const t = (p - 0.52) / 0.18;
          state.posX = 1.4;
          state.posY = -1.8;
          state.rotY = -0.45;

          suitTorso.visible = false;
          suitTieGroup.visible = false;
          briefcase.visible = false;
          workspaceDesk.visible = true;
          textbook.visible = false;
          phone.visible = false;
        }
        // 5. EDUCATION (0.70 to 0.86) - HOLDING & READING BOOK
        else if (p < 0.86) {
          state.currentStation = 'education';
          const t = (p - 0.70) / 0.16;
          state.posX = 1.6;
          state.posY = -1.8;
          state.rotY = -0.3;

          suitTorso.visible = false;
          suitTieGroup.visible = false;
          briefcase.visible = false;
          workspaceDesk.visible = false;
          textbook.visible = true;
          phone.visible = false;
        }
        // 6. CONTACT (0.86 to 1.0) - SMARTPHONE DISPATCH
        else {
          state.currentStation = 'contact';
          state.posX = 1.5;
          state.posY = -1.8;
          state.rotY = -0.25;

          suitTorso.visible = false;
          suitTieGroup.visible = false;
          briefcase.visible = false;
          workspaceDesk.visible = false;
          textbook.visible = false;
          phone.visible = true;
        }
      },
    });

    // MOUSE CURSOR LOOK-AT
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 1.5;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // RESIZE
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', onResize);

    // RENDER LOOP & INVERSE KINEMATICS ANIMATION
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth position lerp
      humanRoot.position.x += (state.posX - humanRoot.position.x) * 0.08;
      humanRoot.position.y += (state.posY - humanRoot.position.y) * 0.08;
      humanRoot.position.z += (state.posZ - humanRoot.position.z) * 0.08;
      humanRoot.rotation.y += (state.rotY - humanRoot.rotation.y) * 0.08;

      // Head tracks mouse cursor
      head.rotation.y = mouseX * 0.35;
      head.rotation.x = -mouseY * 0.25;

      // ==========================================
      // KINEMATICS ENGINE: WALKING VS ACTIVE ACTION
      // ==========================================
      if (state.isWalking) {
        state.walkPhase += delta * 10;
        const stride = Math.sin(state.walkPhase);
        const altStride = Math.cos(state.walkPhase);

        // Natural leg swings
        leftHip.rotation.x = stride * 0.6;
        rightHip.rotation.x = -stride * 0.6;
        leftKnee.rotation.x = Math.max(0, -stride * 0.8);
        rightKnee.rotation.x = Math.max(0, stride * 0.8);

        // Arms swing in opposition to legs
        leftShoulder.rotation.x = -stride * 0.5;
        rightShoulder.rotation.x = stride * 0.5;

        // Hip & torso bounce
        hips.position.y = 1.6 + Math.abs(Math.sin(state.walkPhase * 2)) * 0.05;
        spine.rotation.y = stride * 0.08;
      }
      else {
        // Natural resting idle breathing
        const breath = Math.sin(elapsed * 2.0) * 0.02;
        spine.position.y = breath;
        leftHip.rotation.x = 0;
        rightHip.rotation.x = 0;
        leftKnee.rotation.x = 0;
        rightKnee.rotation.x = 0;

        // STATION SPECIFIC ACTIONS:
        // 1. Projects: Sitting & actively typing on keyboard
        if (state.currentStation === 'projects') {
          // Sitting posture
          hips.position.y = 1.25;
          leftHip.rotation.x = -Math.PI / 2.2;
          rightHip.rotation.x = -Math.PI / 2.2;
          leftKnee.rotation.x = Math.PI / 2.1;
          rightKnee.rotation.x = Math.PI / 2.1;

          // Typing hands motion
          leftShoulder.rotation.x = -0.7;
          rightShoulder.rotation.x = -0.7;
          leftElbow.rotation.x = 1.2 + Math.sin(elapsed * 18) * 0.06;
          rightElbow.rotation.x = 1.2 + Math.cos(elapsed * 18) * 0.06;
        }
        // 2. Education: Holding open book and swiping page
        else if (state.currentStation === 'education') {
          hips.position.y = 1.6;
          leftShoulder.rotation.x = -0.8;
          leftShoulder.rotation.z = 0.3;
          rightShoulder.rotation.x = -0.8;
          rightShoulder.rotation.z = -0.3;
          leftElbow.rotation.x = 1.1;
          rightElbow.rotation.x = 1.1;

          // Page turning animation
          pageTurning.rotation.y = Math.sin(elapsed * 2.5) * 0.7;
        }
        // 3. Contact: Holding phone & waving
        else if (state.currentStation === 'contact') {
          hips.position.y = 1.6;
          // Right hand holds phone
          rightShoulder.rotation.x = -0.9;
          rightElbow.rotation.x = 1.3;
          // Left hand waves
          leftShoulder.rotation.z = 1.3;
          leftElbow.rotation.x = 0.5 + Math.sin(elapsed * 4) * 0.2;
        }
        // 4. Work Experience: Standing tall with briefcase
        else if (state.currentStation === 'experience') {
          hips.position.y = 1.6;
          leftShoulder.rotation.x = 0.05;
          leftShoulder.rotation.z = 0.15;
          rightShoulder.rotation.x = 0;
          rightShoulder.rotation.z = -0.15;
          leftElbow.rotation.x = 0.15;
          rightElbow.rotation.x = 0;
        }
        // 5. Hero / About: Welcoming gentle idle
        else {
          hips.position.y = 1.6;
          leftShoulder.rotation.x = Math.sin(elapsed * 1.5) * 0.05;
          rightShoulder.rotation.x = -Math.sin(elapsed * 1.5) * 0.05;
          leftShoulder.rotation.z = 0.1;
          rightShoulder.rotation.z = -0.1;
          leftElbow.rotation.x = 0.2;
          rightElbow.rotation.x = 0.2;
        }
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    />
  );
};

export default WalkableHumanStage;
