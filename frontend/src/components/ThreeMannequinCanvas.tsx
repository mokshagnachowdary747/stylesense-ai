import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import type { Outfit } from '../types';
import { RotateCcw, Play, Pause, Eye, User, Compass, Sun, Moon } from 'lucide-react';

interface ThreeMannequinCanvasProps {
  outfit: Outfit;
  ambientLight: 'daylight' | 'golden_hour' | 'cyberpunk' | 'midnight';
  selectedSlot: 'top' | 'bottom' | 'shoes' | 'accessory';
  onSlotSelect: (slot: 'top' | 'bottom' | 'shoes' | 'accessory') => void;
  gender?: 'men' | 'women' | 'unisex';
}

export type HumanSkinTone = 'honey' | 'almond' | 'olive' | 'espresso' | 'ivory';

export const HUMAN_SKIN_TONES: Record<HumanSkinTone, { color: number; hex: string; label: string }> = {
  honey: { color: 0xd99b70, hex: '#D99B70', label: 'Warm Honey' },
  almond: { color: 0xc48658, hex: '#C48658', label: 'Golden Almond' },
  olive: { color: 0xaf7e56, hex: '#AF7E56', label: 'Sunlit Olive' },
  espresso: { color: 0x693e25, hex: '#693E25', label: 'Deep Espresso' },
  ivory: { color: 0xf1c6a7, hex: '#F1C6A7', label: 'Fair Ivory' },
};

function parseHexColor(hexStr?: string, defaultColor = 0x4a5568): number {
  if (!hexStr) return defaultColor;
  const clean = hexStr.replace('#', '').trim();
  if (clean.length === 6) {
    const val = parseInt(clean, 16);
    if (!isNaN(val)) return val;
  }
  return defaultColor;
}

export const ThreeMannequinCanvas: React.FC<ThreeMannequinCanvasProps> = ({
  outfit,
  ambientLight,
  selectedSlot,
  onSlotSelect,
  gender = 'men',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [skinTone, setSkinTone] = useState<HumanSkinTone>('honey');
  const [modelPose, setModelPose] = useState<'runway' | 'editorial'>('runway');
  const [studioBackdrop, setStudioBackdrop] = useState<'white' | 'dark'>('white');

  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const lightsRef = useRef<{
    keyLight: THREE.DirectionalLight;
    backLight: THREE.DirectionalLight;
    rimLight: THREE.PointLight;
    hemiLight: THREE.HemisphereLight;
    floorGlow: THREE.Mesh;
    pedestalMesh: THREE.Mesh;
    shadowPlane: THREE.Mesh;
  } | null>(null);

  // Mesh references for dynamic color & skin updates
  const topMeshGroupRef = useRef<THREE.Group | null>(null);
  const bottomMeshGroupRef = useRef<THREE.Group | null>(null);
  const shoesMeshGroupRef = useRef<THREE.Group | null>(null);
  const accessoryMeshGroupRef = useRef<THREE.Group | null>(null);
  const humanSkinMeshesRef = useRef<THREE.Mesh[]>([]);

  // 1. Initialize Scene, Camera, Renderer, Controls
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 4.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2.2;
    controls.maxDistance = 6.5;
    controls.maxPolarAngle = Math.PI / 2 + 0.04;
    controls.target.set(0, 1.08, 0);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.2;
    controlsRef.current = controls;

    // --- Studio Pedestal Stage ---
    const isWhite = studioBackdrop === 'white';
    const pedestalGroup = new THREE.Group();
    const pedestalGeo = new THREE.CylinderGeometry(1.6, 1.75, 0.12, 48);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: isWhite ? 0xf8fafc : 0x0c1017,
      roughness: isWhite ? 0.25 : 0.35,
      metalness: isWhite ? 0.12 : 0.65,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -0.06;
    pedestal.receiveShadow = true;
    pedestalGroup.add(pedestal);

    // Subtle Architectural Ring on Pedestal Edge
    const ringGeo = new THREE.TorusGeometry(1.68, 0.018, 16, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: isWhite ? 0x0284c7 : 0x00f0ff,
      transparent: true,
      opacity: isWhite ? 0.45 : 0.85
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.01;
    pedestalGroup.add(ring);
    scene.add(pedestalGroup);

    // Floor Contact Shadow Plane
    const shadowPlaneGeo = new THREE.PlaneGeometry(6, 6);
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: isWhite ? 0.22 : 0.45 });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.01;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // --- Lighting Rig (High-CRI Neutral Studio Lighting) ---
    const hemiLight = new THREE.HemisphereLight(0xffffff, isWhite ? 0xe2e8f0 : 0x111827, isWhite ? 1.05 : 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, isWhite ? 2.1 : 1.8);
    keyLight.position.set(3, 4, 3);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    const backLight = new THREE.DirectionalLight(isWhite ? 0xf8fafc : 0x00f0ff, isWhite ? 1.2 : 1.5);
    backLight.position.set(-3, 3, -3);
    scene.add(backLight);

    const rimLight = new THREE.PointLight(isWhite ? 0x0284c7 : 0xff007f, isWhite ? 1.2 : 2.0, 8);
    rimLight.position.set(0, 2.5, -2.5);
    scene.add(rimLight);

    lightsRef.current = {
      keyLight,
      backLight,
      rimLight,
      hemiLight,
      floorGlow: ring,
      pedestalMesh: pedestal,
      shadowPlane
    };

    // =========================================================================
    // --- BUILD SCULPTED HUMAN FASHION MODEL (ANATOMICALLY PROPORTIONED) ---
    // =========================================================================
    const humanRoot = new THREE.Group();
    humanSkinMeshesRef.current = [];

    const activeSkin = HUMAN_SKIN_TONES[skinTone];
    const skinMaterial = new THREE.MeshPhysicalMaterial({
      color: activeSkin.color,
      roughness: 0.52,
      metalness: 0.02,
      clearcoat: 0.08,
      clearcoatRoughness: 0.45,
    });

    const isWomen = gender === 'women';
    const isRunway = modelPose === 'runway';

    // 1. Head & Face
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.98, 0);

    const headGeo = new THREE.SphereGeometry(isWomen ? 0.125 : 0.138, 32, 24);
    headGeo.scale(0.88, 1.18, 0.96);
    const headMesh = new THREE.Mesh(headGeo, skinMaterial);
    headMesh.castShadow = true;
    headGroup.add(headMesh);
    humanSkinMeshesRef.current.push(headMesh);

    // Sculpted Jawline & Chin
    const chinGeo = new THREE.CylinderGeometry(0.062, isWomen ? 0.032 : 0.042, 0.095, 16);
    chinGeo.scale(1, 1, 0.82);
    const chinMesh = new THREE.Mesh(chinGeo, skinMaterial);
    chinMesh.position.set(0, -0.095, 0.02);
    chinMesh.rotation.x = -0.12;
    chinMesh.castShadow = true;
    headGroup.add(chinMesh);
    humanSkinMeshesRef.current.push(chinMesh);

    // Nose Bridge & Tip
    const noseGeo = new THREE.ConeGeometry(0.015, 0.048, 12);
    const noseMesh = new THREE.Mesh(noseGeo, skinMaterial);
    noseMesh.position.set(0, -0.022, 0.135);
    noseMesh.rotation.x = Math.PI / 2 - 0.2;
    noseMesh.castShadow = true;
    headGroup.add(noseMesh);
    humanSkinMeshesRef.current.push(noseMesh);

    // Natural Lip Contour
    const lipMat = new THREE.MeshStandardMaterial({
      color: isWomen ? 0xbe5862 : 0xa6655c,
      roughness: 0.45,
      metalness: 0.05,
    });
    const lipGeo = new THREE.CylinderGeometry(0.024, 0.020, 0.01, 16);
    lipGeo.scale(1.4, 1, 0.6);
    const lipMesh = new THREE.Mesh(lipGeo, lipMat);
    lipMesh.position.set(0, -0.065, 0.122);
    lipMesh.rotation.x = Math.PI / 2;
    headGroup.add(lipMesh);

    // Eyebrows
    const browMat = new THREE.MeshStandardMaterial({ color: 0x1f1917, roughness: 0.9 });
    const leftBrowGeo = new THREE.BoxGeometry(0.034, 0.006, 0.01);
    const leftBrow = new THREE.Mesh(leftBrowGeo, browMat);
    leftBrow.position.set(-0.04, 0.038, 0.122);
    leftBrow.rotation.z = -0.08;
    const rightBrow = new THREE.Mesh(leftBrowGeo, browMat);
    rightBrow.position.set(0.04, 0.038, 0.122);
    rightBrow.rotation.z = 0.08;
    headGroup.add(leftBrow, rightBrow);

    // Eyes
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1a1412, roughness: 0.3 });
    const eyeGeo = new THREE.SphereGeometry(0.011, 12, 12);
    eyeGeo.scale(1.4, 0.7, 0.8);
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.04, 0.008, 0.122);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.04, 0.008, 0.122);
    headGroup.add(leftEye, rightEye);

    // Ears
    const earGeo = new THREE.TorusGeometry(0.028, 0.009, 12, 16);
    earGeo.scale(0.7, 1.2, 0.9);
    const leftEar = new THREE.Mesh(earGeo, skinMaterial);
    leftEar.position.set(-0.115, -0.008, -0.01);
    leftEar.rotation.y = -Math.PI / 12;
    const rightEar = new THREE.Mesh(earGeo, skinMaterial);
    rightEar.position.set(0.115, -0.008, -0.01);
    rightEar.rotation.y = Math.PI / 12;
    headGroup.add(leftEar, rightEar);
    humanSkinMeshesRef.current.push(leftEar, rightEar);

    // Modern 3D Hair
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x181412,
      roughness: 0.68,
      metalness: 0.1,
    });

    if (isWomen) {
      const hairCrownGeo = new THREE.SphereGeometry(0.145, 24, 20);
      hairCrownGeo.scale(0.96, 1.12, 1.05);
      const hairCrown = new THREE.Mesh(hairCrownGeo, hairMat);
      hairCrown.position.set(0, 0.05, -0.015);
      hairCrown.castShadow = true;

      const lockGeo = new THREE.CylinderGeometry(0.042, 0.030, 0.34, 16);
      const leftLock = new THREE.Mesh(lockGeo, hairMat);
      leftLock.position.set(-0.118, -0.09, 0.035);
      leftLock.rotation.z = -0.15;
      const rightLock = new THREE.Mesh(lockGeo, hairMat);
      rightLock.position.set(0.118, -0.09, 0.035);
      rightLock.rotation.z = 0.15;

      const backLockGeo = new THREE.CylinderGeometry(0.12, 0.095, 0.32, 16);
      backLockGeo.scale(1, 1, 0.48);
      const backLock = new THREE.Mesh(backLockGeo, hairMat);
      backLock.position.set(0, -0.14, -0.08);
      backLock.rotation.x = -0.1;

      headGroup.add(hairCrown, leftLock, rightLock, backLock);
    } else {
      const quiffGeo = new THREE.SphereGeometry(0.138, 24, 20);
      quiffGeo.scale(0.95, 1.15, 1.02);
      const quiffMesh = new THREE.Mesh(quiffGeo, hairMat);
      quiffMesh.position.set(0, 0.06, 0.012);
      quiffMesh.castShadow = true;

      const fringeGeo = new THREE.BoxGeometry(0.115, 0.04, 0.08);
      const fringeMesh = new THREE.Mesh(fringeGeo, hairMat);
      fringeMesh.position.set(0, 0.12, 0.06);
      fringeMesh.rotation.x = -0.22;

      const sideGeo = new THREE.CylinderGeometry(0.128, 0.118, 0.13, 16);
      sideGeo.scale(0.95, 1, 0.86);
      const sideMesh = new THREE.Mesh(sideGeo, hairMat);
      sideMesh.position.set(0, 0.01, -0.018);

      headGroup.add(quiffMesh, fringeMesh, sideMesh);
    }

    humanRoot.add(headGroup);

    // Slender Sculpted Neck
    const neckGeo = new THREE.CylinderGeometry(isWomen ? 0.048 : 0.056, isWomen ? 0.062 : 0.074, 0.16, 24);
    const neckMesh = new THREE.Mesh(neckGeo, skinMaterial);
    neckMesh.position.y = 1.82;
    neckMesh.castShadow = true;
    humanRoot.add(neckMesh);
    humanSkinMeshesRef.current.push(neckMesh);

    // 2. Sculpted Human Torso (Athletic V-Taper / Hourglass)
    const topGroup = new THREE.Group();
    topGroup.name = 'top';

    const topMat = new THREE.MeshPhysicalMaterial({
      color: parseHexColor(outfit.top?.hex, 0x1e3a8a),
      roughness: 0.42,
      metalness: 0.12,
      clearcoat: 0.08,
    });

    const chestHalfW = isWomen ? 0.165 : 0.205;
    const waistHalfW = isWomen ? 0.120 : 0.148;
    const shoulderSpan = isWomen ? 0.38 : 0.46;
    const chestDepth = isWomen ? 0.115 : 0.138;
    const waistDepth = isWomen ? 0.090 : 0.112;

    // Upper Chest
    const upperChestGeo = new THREE.CylinderGeometry(chestHalfW * 0.95, chestHalfW, 0.22, 32);
    upperChestGeo.scale(1, 1, chestDepth / chestHalfW);
    const upperChestMesh = new THREE.Mesh(upperChestGeo, topMat);
    upperChestMesh.position.y = 1.61;
    upperChestMesh.castShadow = true;
    upperChestMesh.receiveShadow = true;
    topGroup.add(upperChestMesh);

    // Pectoral Plate
    const pecGeo = new THREE.BoxGeometry(chestHalfW * 1.55, 0.15, 0.035);
    const pecMesh = new THREE.Mesh(pecGeo, topMat);
    pecMesh.position.set(0, 1.62, chestDepth * 0.92);
    pecMesh.castShadow = true;
    topGroup.add(pecMesh);

    // Tapered Waist
    const waistGeo = new THREE.CylinderGeometry(chestHalfW, waistHalfW, 0.22, 32);
    waistGeo.scale(1, 1, waistDepth / waistHalfW);
    const waistMesh = new THREE.Mesh(waistGeo, topMat);
    waistMesh.position.y = 1.39;
    waistMesh.castShadow = true;
    waistMesh.receiveShadow = true;
    topGroup.add(waistMesh);

    // Collar Lapel
    const collarGeo = new THREE.TorusGeometry(isWomen ? 0.072 : 0.084, 0.018, 16, 32);
    const collarMesh = new THREE.Mesh(collarGeo, topMat);
    collarMesh.rotation.x = Math.PI / 2;
    collarMesh.position.set(0, 1.73, 0.01);
    topGroup.add(collarMesh);

    // Placket & Buttons
    const placketGeo = new THREE.BoxGeometry(0.028, 0.42, 0.012);
    const placketMesh = new THREE.Mesh(placketGeo, topMat);
    placketMesh.position.set(0, 1.50, chestDepth * 0.98);
    topGroup.add(placketMesh);

    const buttonMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.8 });
    for (let bi = 0; bi < 4; bi++) {
      const btnGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.006, 12);
      const btnMesh = new THREE.Mesh(btnGeo, buttonMat);
      btnMesh.rotation.x = Math.PI / 2;
      btnMesh.position.set(0, 1.64 - bi * 0.09, chestDepth * 1.01);
      topGroup.add(btnMesh);
    }

    // Deltoids
    const shoulderRadius = isWomen ? 0.065 : 0.078;
    const leftShoulderGeo = new THREE.SphereGeometry(shoulderRadius, 24, 16);
    const leftShoulder = new THREE.Mesh(leftShoulderGeo, topMat);
    leftShoulder.position.set(-shoulderSpan / 2, 1.68, 0);
    const rightShoulder = new THREE.Mesh(leftShoulderGeo, topMat);
    rightShoulder.position.set(shoulderSpan / 2, 1.68, 0);
    topGroup.add(leftShoulder, rightShoulder);

    // Upper Arms
    const upperArmGeo = new THREE.CylinderGeometry(0.048, 0.038, 0.36, 20);
    const leftUpperArm = new THREE.Mesh(upperArmGeo, topMat);
    leftUpperArm.position.set(-shoulderSpan / 2 - 0.035, 1.44, 0);
    leftUpperArm.rotation.z = -0.15;
    leftUpperArm.castShadow = true;
    const rightUpperArm = new THREE.Mesh(upperArmGeo, topMat);
    rightUpperArm.position.set(shoulderSpan / 2 + 0.035, 1.44, 0);
    rightUpperArm.rotation.z = 0.15;
    rightUpperArm.castShadow = true;
    topGroup.add(leftUpperArm, rightUpperArm);

    // Forearms & Hands
    const forearmGeo = new THREE.CylinderGeometry(0.036, 0.026, 0.32, 20);
    const leftForearm = new THREE.Mesh(forearmGeo, skinMaterial);
    leftForearm.position.set(-shoulderSpan / 2 - 0.082, 1.12, 0.015);
    leftForearm.rotation.z = -0.14;
    leftForearm.castShadow = true;
    const rightForearm = new THREE.Mesh(forearmGeo, skinMaterial);
    rightForearm.position.set(shoulderSpan / 2 + 0.082, 1.12, 0.015);
    rightForearm.rotation.z = 0.14;
    rightForearm.castShadow = true;
    topGroup.add(leftForearm, rightForearm);
    humanSkinMeshesRef.current.push(leftForearm, rightForearm);

    function createHumanHand(isLeftHand: boolean) {
      const hand = new THREE.Group();
      const s = isLeftHand ? -1 : 1;

      const palmGeo = new THREE.BoxGeometry(0.036, 0.052, 0.016);
      const palm = new THREE.Mesh(palmGeo, skinMaterial);
      palm.castShadow = true;
      hand.add(palm);
      humanSkinMeshesRef.current.push(palm);

      const thumbGeo = new THREE.CylinderGeometry(0.007, 0.0055, 0.028, 10);
      const thumb = new THREE.Mesh(thumbGeo, skinMaterial);
      thumb.position.set(s * 0.020, 0.010, 0.008);
      thumb.rotation.z = s * -0.55;
      thumb.rotation.x = 0.35;
      hand.add(thumb);
      humanSkinMeshesRef.current.push(thumb);

      const fingerLengths = [0.038, 0.044, 0.040, 0.032];
      const fingerOffsets = [-0.012, -0.003, 0.005, 0.013];
      fingerOffsets.forEach((xOff, fi) => {
        const fGeo = new THREE.CylinderGeometry(0.0055, 0.0045, fingerLengths[fi], 8);
        const finger = new THREE.Mesh(fGeo, skinMaterial);
        finger.position.set(xOff * s, -0.026 - fingerLengths[fi] / 2 + 0.008, 0.003);
        finger.rotation.x = 0.22 + fi * 0.04;
        hand.add(finger);
        humanSkinMeshesRef.current.push(finger);
      });

      return hand;
    }

    const leftHand = createHumanHand(true);
    leftHand.position.set(-shoulderSpan / 2 - 0.115, 0.94, 0.025);
    leftHand.rotation.z = -0.15;
    const rightHand = createHumanHand(false);
    rightHand.position.set(shoulderSpan / 2 + 0.115, 0.94, 0.025);
    rightHand.rotation.z = 0.15;
    topGroup.add(leftHand, rightHand);

    // Saree Pallu
    const isOnePiece = Boolean(
      outfit.is_one_piece ||
        !outfit.bottom ||
        ['dresses', 'sarees'].includes(outfit.top?.category?.toLowerCase() || '')
    );
    const isSaree = outfit.top?.category?.toLowerCase() === 'sarees';

    if (isSaree) {
      const palluMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        roughness: 0.3,
        metalness: 0.75,
      });
      const palluGeo = new THREE.BoxGeometry(0.09, 0.58, 0.015);
      const palluMesh = new THREE.Mesh(palluGeo, palluMat);
      palluMesh.position.set(-0.04, 1.52, chestDepth * 0.95);
      palluMesh.rotation.z = -0.42;
      topGroup.add(palluMesh);
    }

    humanRoot.add(topGroup);
    topMeshGroupRef.current = topGroup;

    // 3. Pelvis & Anatomical Legs
    const bottomGroup = new THREE.Group();
    bottomGroup.name = 'bottom';

    const bottomMat = new THREE.MeshPhysicalMaterial({
      color: parseHexColor(isOnePiece ? outfit.top?.hex : outfit.bottom?.hex, 0x334155),
      roughness: 0.48,
      metalness: 0.08,
    });

    const hipHalfW = isWomen ? 0.175 : 0.165;
    const hipDepth = isWomen ? 0.125 : 0.120;
    const legSeparation = isWomen ? 0.085 : 0.098;

    if (isOnePiece) {
      const gownGeo = new THREE.CylinderGeometry(waistHalfW, isWomen ? 0.44 : 0.38, 1.15, 32);
      const gownMesh = new THREE.Mesh(gownGeo, bottomMat);
      gownMesh.position.y = 0.70;
      gownMesh.castShadow = true;
      gownMesh.receiveShadow = true;
      bottomGroup.add(gownMesh);
    } else {
      const pelvisGeo = new THREE.CylinderGeometry(waistHalfW, hipHalfW, 0.14, 32);
      pelvisGeo.scale(1, 1, hipDepth / hipHalfW);
      const pelvisMesh = new THREE.Mesh(pelvisGeo, bottomMat);
      pelvisMesh.position.y = 1.21;
      pelvisMesh.castShadow = true;
      bottomGroup.add(pelvisMesh);

      const waistbandGeo = new THREE.TorusGeometry(waistHalfW * 1.02, 0.012, 12, 32);
      waistbandGeo.scale(1, 1, waistDepth / waistHalfW);
      const waistbandMesh = new THREE.Mesh(waistbandGeo, bottomMat);
      waistbandMesh.rotation.x = Math.PI / 2;
      waistbandMesh.position.set(0, 1.27, 0);
      bottomGroup.add(waistbandMesh);

      function createHumanLeg(isLeftLeg: boolean) {
        const leg = new THREE.Group();
        const sideSign = isLeftLeg ? -1 : 1;
        const forwardOffset = isRunway ? (isLeftLeg ? 0.03 : -0.03) : 0;
        const legTilt = isRunway ? (isLeftLeg ? 0.04 : -0.04) : 0;

        // Thigh
        const thighGeo = new THREE.CylinderGeometry(0.072, 0.052, 0.54, 24);
        thighGeo.scale(1, 1, 1.08);
        const thigh = new THREE.Mesh(thighGeo, bottomMat);
        thigh.position.set(0, 0.87, 0);
        thigh.castShadow = true;
        leg.add(thigh);

        // Knee
        const kneeGeo = new THREE.SphereGeometry(0.038, 16, 12);
        kneeGeo.scale(1, 1.15, 0.85);
        const knee = new THREE.Mesh(kneeGeo, bottomMat);
        knee.position.set(0, 0.58, 0.035);
        knee.castShadow = true;
        leg.add(knee);

        // Calf
        const calfGeo = new THREE.CylinderGeometry(0.050, 0.034, 0.50, 24);
        calfGeo.scale(1, 1, 1.05);
        const calf = new THREE.Mesh(calfGeo, bottomMat);
        calf.position.set(0, 0.33, 0);
        calf.castShadow = true;
        leg.add(calf);

        const calfMuscleGeo = new THREE.SphereGeometry(0.032, 14, 12);
        calfMuscleGeo.scale(0.85, 1.4, 0.9);
        const calfMuscle = new THREE.Mesh(calfMuscleGeo, bottomMat);
        calfMuscle.position.set(0, 0.38, -0.022);
        leg.add(calfMuscle);

        leg.position.set(sideSign * legSeparation, 0, forwardOffset);
        leg.rotation.x = legTilt;

        return leg;
      }

      const leftLeg = createHumanLeg(true);
      const rightLeg = createHumanLeg(false);
      bottomGroup.add(leftLeg, rightLeg);
    }

    humanRoot.add(bottomGroup);
    bottomMeshGroupRef.current = bottomGroup;

    // 4. Ergonomic Shoes
    const shoesGroup = new THREE.Group();
    shoesGroup.name = 'shoes';

    const shoesMat = new THREE.MeshStandardMaterial({
      color: parseHexColor(outfit.shoes?.hex, 0x0f172a),
      roughness: 0.35,
      metalness: 0.3,
    });
    const soleMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.4,
      metalness: 0.1,
    });

    function createErgonomicShoe(isLeftShoe: boolean) {
      const shoe = new THREE.Group();

      const soleGeo = new THREE.BoxGeometry(0.095, 0.028, 0.25);
      const soleMesh = new THREE.Mesh(soleGeo, soleMat);
      soleMesh.position.set(0, 0.014, 0.025);
      soleMesh.castShadow = true;
      shoe.add(soleMesh);

      const toeGeo = new THREE.SphereGeometry(0.048, 20, 16);
      toeGeo.scale(1, 0.65, 1.35);
      const toeMesh = new THREE.Mesh(toeGeo, shoesMat);
      toeMesh.position.set(0, 0.040, 0.082);
      toeMesh.castShadow = true;
      shoe.add(toeMesh);

      const heelGeo = new THREE.CylinderGeometry(0.046, 0.042, 0.08, 20);
      heelGeo.scale(1, 1, 1.15);
      const heelMesh = new THREE.Mesh(heelGeo, shoesMat);
      heelMesh.position.set(0, 0.055, -0.035);
      heelMesh.castShadow = true;
      shoe.add(heelMesh);

      const tongueGeo = new THREE.BoxGeometry(0.036, 0.035, 0.065);
      const laceMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 });
      const tongueMesh = new THREE.Mesh(tongueGeo, laceMat);
      tongueMesh.position.set(0, 0.065, 0.03);
      tongueMesh.rotation.x = 0.32;
      shoe.add(tongueMesh);

      return shoe;
    }

    const leftShoe = createErgonomicShoe(true);
    leftShoe.position.set(-legSeparation, 0, isRunway ? 0.03 : 0);
    const rightShoe = createErgonomicShoe(false);
    rightShoe.position.set(legSeparation, 0, isRunway ? -0.03 : 0);
    shoesGroup.add(leftShoe, rightShoe);

    humanRoot.add(shoesGroup);
    shoesMeshGroupRef.current = shoesGroup;

    // 5. Accessory
    const accGroup = new THREE.Group();
    accGroup.name = 'accessory';
    const accMat = new THREE.MeshStandardMaterial({
      color: parseHexColor(outfit.accessory?.hex, 0xd4af37),
      roughness: 0.18,
      metalness: 0.92,
    });

    const watchGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.026, 24);
    const watch = new THREE.Mesh(watchGeo, accMat);
    watch.position.set(-shoulderSpan / 2 - 0.10, 1.02, 0.02);
    watch.rotation.z = -0.15;
    accGroup.add(watch);

    humanRoot.add(accGroup);
    accessoryMeshGroupRef.current = accGroup;

    scene.add(humanRoot);

    // --- Animation Loop ---
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container || !rendererRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [gender, modelPose, studioBackdrop]);

  // 2. Synchronize Ambient Lighting Presets & Studio White Mode
  useEffect(() => {
    if (!lightsRef.current) return;
    const { keyLight, backLight, rimLight, hemiLight, floorGlow, pedestalMesh, shadowPlane } = lightsRef.current;
    const isWhite = studioBackdrop === 'white';

    // Update pedestal & shadow when backdrop changes
    if (pedestalMesh && pedestalMesh.material instanceof THREE.MeshStandardMaterial) {
      pedestalMesh.material.color.setHex(isWhite ? 0xf8fafc : 0x0c1017);
      pedestalMesh.material.roughness = isWhite ? 0.25 : 0.35;
      pedestalMesh.material.metalness = isWhite ? 0.12 : 0.65;
    }
    if (shadowPlane && shadowPlane.material instanceof THREE.ShadowMaterial) {
      shadowPlane.material.opacity = isWhite ? 0.22 : 0.45;
    }

    if (isWhite) {
      // High-Key Crisp White Studio: pure white diffuse illumination for maximum color vibrancy
      hemiLight.color.setHex(0xffffff);
      hemiLight.groundColor.setHex(0xe2e8f0);
      hemiLight.intensity = 1.15;

      keyLight.color.setHex(0xffffff);
      keyLight.intensity = 2.2;

      backLight.color.setHex(0xf8fafc);
      backLight.intensity = 1.2;

      rimLight.color.setHex(0x0284c7);
      rimLight.intensity = 0.9;

      (floorGlow.material as THREE.MeshBasicMaterial).color.setHex(0x0ea5e9);
      (floorGlow.material as THREE.MeshBasicMaterial).opacity = 0.5;
    } else {
      // Dark / Cyber / Ambient Modes
      if (ambientLight === 'daylight') {
        hemiLight.color.setHex(0xffffff);
        hemiLight.groundColor.setHex(0x94a3b8);
        hemiLight.intensity = 0.9;
        keyLight.color.setHex(0xffffff);
        keyLight.intensity = 2.0;
        backLight.color.setHex(0xe2e8f0);
        backLight.intensity = 0.8;
        rimLight.color.setHex(0xf8fafc);
        rimLight.intensity = 0.6;
        (floorGlow.material as THREE.MeshBasicMaterial).color.setHex(0x38bdf8);
      } else if (ambientLight === 'golden_hour') {
        hemiLight.color.setHex(0xffedd5);
        hemiLight.groundColor.setHex(0x431407);
        hemiLight.intensity = 0.7;
        keyLight.color.setHex(0xfb923c);
        keyLight.intensity = 2.4;
        backLight.color.setHex(0x7c3aed);
        backLight.intensity = 1.0;
        rimLight.color.setHex(0xf59e0b);
        rimLight.intensity = 1.6;
        (floorGlow.material as THREE.MeshBasicMaterial).color.setHex(0xfbbf24);
      } else if (ambientLight === 'cyberpunk') {
        hemiLight.color.setHex(0x0284c7);
        hemiLight.groundColor.setHex(0x701a75);
        hemiLight.intensity = 0.5;
        keyLight.color.setHex(0x00f0ff);
        keyLight.intensity = 2.6;
        backLight.color.setHex(0xff007f);
        backLight.intensity = 2.6;
        rimLight.color.setHex(0xa855f7);
        rimLight.intensity = 2.2;
        (floorGlow.material as THREE.MeshBasicMaterial).color.setHex(0x00f0ff);
      } else if (ambientLight === 'midnight') {
        hemiLight.color.setHex(0x1e293b);
        hemiLight.groundColor.setHex(0x020617);
        hemiLight.intensity = 0.35;
        keyLight.color.setHex(0x3b82f6);
        keyLight.intensity = 2.2;
        backLight.color.setHex(0xf8fafc);
        backLight.intensity = 1.8;
        rimLight.color.setHex(0x60a5fa);
        rimLight.intensity = 1.2;
        (floorGlow.material as THREE.MeshBasicMaterial).color.setHex(0x60a5fa);
      }
    }
  }, [ambientLight, studioBackdrop]);

  // 3. Dynamically update Garment Colors when outfit changes
  useEffect(() => {
    if (topMeshGroupRef.current) {
      const topHex = parseHexColor(outfit.top?.hex, 0x1e3a8a);
      topMeshGroupRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshPhysicalMaterial) {
          child.material.color.setHex(topHex);
        }
      });
    }

    if (bottomMeshGroupRef.current) {
      const isOnePiece = Boolean(
        outfit.is_one_piece ||
          !outfit.bottom ||
          ['dresses', 'sarees'].includes(outfit.top?.category?.toLowerCase() || '')
      );
      const botHex = parseHexColor(isOnePiece ? outfit.top?.hex : outfit.bottom?.hex, 0x334155);
      bottomMeshGroupRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshPhysicalMaterial) {
          child.material.color.setHex(botHex);
        }
      });
    }

    if (shoesMeshGroupRef.current) {
      const shoHex = parseHexColor(outfit.shoes?.hex, 0x0f172a);
      shoesMeshGroupRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          child.material.color.setHex(shoHex);
        }
      });
    }

    if (accessoryMeshGroupRef.current) {
      const accHex = parseHexColor(outfit.accessory?.hex, 0xd4af37);
      accessoryMeshGroupRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          child.material.color.setHex(accHex);
        }
      });
    }
  }, [outfit]);

  // 4. Human Skin Tone Update
  useEffect(() => {
    const active = HUMAN_SKIN_TONES[skinTone];
    humanSkinMeshesRef.current.forEach((mesh) => {
      if (mesh.material instanceof THREE.MeshPhysicalMaterial || mesh.material instanceof THREE.MeshStandardMaterial) {
        mesh.material.color.setHex(active.color);
      }
    });
  }, [skinTone]);

  // 5. Controls Auto-Rotation Toggle & Reset
  const toggleAutoRotate = () => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = !isAutoRotating;
      setIsAutoRotating(!isAutoRotating);
    }
  };

  const handleResetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
      controlsRef.current.target.set(0, 1.08, 0);
    }
  };

  const isWhite = studioBackdrop === 'white';

  return (
    <div
      className={`relative w-full h-full min-h-[460px] sm:min-h-[540px] flex flex-col items-center justify-center select-none overflow-hidden rounded-3xl transition-colors duration-500 ${
        isWhite
          ? 'bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#EFF2F7] border border-slate-200/90 shadow-[inset_0_0_120px_rgba(0,0,0,0.03),0_10px_35px_rgba(0,0,0,0.05)]'
          : 'bg-slate-950/80 border border-white/10 backdrop-blur-md shadow-2xl'
      }`}
    >
      {/* High-Key Studio Photographic Vignette Overlay when in White Mode */}
      {isWhite && (
        <div className="absolute inset-0 pointer-events-none bg-radial from-transparent via-transparent to-slate-200/25" />
      )}

      {/* 3D Canvas Container */}
      <div ref={mountRef} className="w-full h-full absolute inset-0 cursor-grab active:cursor-grabbing" />

      {/* Top Floating Controls Bar */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-20 pointer-events-none">
        {/* Interactive Slot Hot-Spot Selectors */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-2xl border border-white/10 backdrop-blur-md pointer-events-auto shadow-xl">
          <button
            type="button"
            onClick={() => onSlotSelect('top')}
            className={`px-2.5 py-1 text-[11px] font-mono rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedSlot === 'top'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.6)]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Top</span>
            <span className="w-2.5 h-2.5 rounded-full border border-white/30" style={{ backgroundColor: outfit.top?.hex || '#00f0ff' }} />
          </button>

          {!outfit.is_one_piece && (
            <button
              type="button"
              onClick={() => onSlotSelect('bottom')}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedSlot === 'bottom'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.6)]'
                : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>Bottom</span>
              <span className="w-2.5 h-2.5 rounded-full border border-white/30" style={{ backgroundColor: outfit.bottom?.hex || '#38bdf8' }} />
            </button>
          )}

          <button
            type="button"
            onClick={() => onSlotSelect('shoes')}
            className={`px-2.5 py-1 text-[11px] font-mono rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedSlot === 'shoes'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.6)]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Shoes</span>
            <span className="w-2.5 h-2.5 rounded-full border border-white/30" style={{ backgroundColor: outfit.shoes?.hex || '#1e293b' }} />
          </button>

          <button
            type="button"
            onClick={() => onSlotSelect('accessory')}
            className={`px-2 py-1 text-[11px] font-mono rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedSlot === 'accessory'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.6)]'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Acc</span>
            <span className="w-2.5 h-2.5 rounded-full border border-white/30" style={{ backgroundColor: outfit.accessory?.hex || '#fbbf24' }} />
          </button>
        </div>

        {/* Studio Backdrop Toggle: Studio White vs Dark Stage */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-2xl border border-white/10 backdrop-blur-md pointer-events-auto shadow-xl">
          <button
            type="button"
            onClick={() => setStudioBackdrop('white')}
            className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              isWhite
                ? 'bg-white text-slate-950 shadow-[0_0_10px_rgba(255,255,255,0.7)]'
                : 'text-slate-400 hover:text-white'
            }`}
            title="High-Key Crisp Studio White (Maximizes clothing color visibility)"
          >
            <Sun className="w-3 h-3 text-amber-500" />
            <span>Studio White</span>
          </button>

          <button
            type="button"
            onClick={() => setStudioBackdrop('dark')}
            className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              !isWhite
                ? 'bg-cyan-500 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.7)]'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Dark Cyber Stage"
          >
            <Moon className="w-3 h-3 text-cyan-400" />
            <span>Dark Stage</span>
          </button>
        </div>
      </div>

      {/* Bottom Floating Canvas Controls */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-20 pointer-events-none">
        {/* Human Model Complexion / Skin Tone Swatches */}
        <div className="flex items-center gap-1.5 p-1.5 bg-slate-900/90 rounded-2xl border border-white/10 backdrop-blur-md pointer-events-auto shadow-xl">
          <span className="text-[10px] font-mono text-slate-300 px-1 hidden md:inline flex items-center gap-1">
            <User className="w-3 h-3 text-cyan-400" />
            <span>Skin:</span>
          </span>
          {(Object.keys(HUMAN_SKIN_TONES) as HumanSkinTone[]).map((st) => {
            const data = HUMAN_SKIN_TONES[st];
            const isSelected = skinTone === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setSkinTone(st)}
                title={data.label}
                className={`w-5 h-5 rounded-full transition-all cursor-pointer border ${
                  isSelected ? 'border-cyan-400 scale-125 shadow-[0_0_10px_rgba(6,182,212,0.8)]' : 'border-white/40 hover:scale-110'
                }`}
                style={{ backgroundColor: data.hex }}
              />
            );
          })}
        </div>

        {/* Pose and Camera Controls */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-900/90 rounded-2xl border border-white/10 backdrop-blur-md pointer-events-auto shadow-xl">
          <button
            type="button"
            onClick={() => setModelPose(modelPose === 'runway' ? 'editorial' : 'runway')}
            title="Toggle Model Runway Pose"
            className="px-2 py-1 rounded-xl text-[10px] font-mono font-semibold text-slate-200 hover:text-white bg-slate-800 border border-white/10 hover:border-cyan-500/40 transition-all cursor-pointer flex items-center gap-1"
          >
            <Compass className="w-3 h-3 text-cyan-400" />
            <span>{modelPose === 'runway' ? 'Runway Stance' : 'Studio Poise'}</span>
          </button>

          <button
            type="button"
            onClick={toggleAutoRotate}
            title={isAutoRotating ? 'Pause 360 Turn' : 'Start 360 Turn'}
            className={`p-1.5 rounded-xl transition-all cursor-pointer text-xs flex items-center gap-1 ${
              isAutoRotating ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            {isAutoRotating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleResetCamera}
            title="Reset Camera Angle"
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
