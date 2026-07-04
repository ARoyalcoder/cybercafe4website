import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [animationPhase, setAnimationPhase] = useState("Idle");

  useEffect(() => {
    if (!containerRef.current) return;

    let isDestroyed = false;

    // --- 1. SETUP SCENE, CAMERA, & RENDERER ---
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    // Add light fog to blend with light theme
    scene.fog = new THREE.FogExp2(0xf8f9fa, 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1, 10);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    containerRef.current.appendChild(renderer.domElement);

    // --- 2. LIGHTING SYSTEM ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    // Soft key light (warm amber)
    const violetLight = new THREE.DirectionalLight(0xf59e0b, 4.0);
    violetLight.position.set(5, 5, 5);
    violetLight.castShadow = true;
    violetLight.shadow.mapSize.width = 1024;
    violetLight.shadow.mapSize.height = 1024;
    violetLight.shadow.bias = -0.001;
    scene.add(violetLight);

    // Amber rim light from opposite side
    const cyanLight = new THREE.DirectionalLight(0xd97706, 3.5);
    cyanLight.position.set(-5, 3, -2);
    scene.add(cyanLight);

    // Dynamic point light for glowing effect (storytelling)
    const glowPointLight = new THREE.PointLight(0xf59e0b, 0, 15);
    glowPointLight.position.set(0, 0, 0);
    scene.add(glowPointLight);

    // --- 3. CREATE PROGRAMMATIC GEOMETRIES ---
    // A. 3D Folder Group
    const folderGroup = new THREE.Group();
    folderGroup.position.set(0, -1.2, 0);
    scene.add(folderGroup);

    // Folder Back Flap
    const backFlapGeo = new THREE.BoxGeometry(2.4, 1.8, 0.08);
    const folderMat = new THREE.MeshPhysicalMaterial({
      color: 0xd97706, // Warm Amber
      roughness: 0.15,
      metalness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      transmission: 0.3, // glass-like look
      thickness: 0.5,
    });
    const folderBack = new THREE.Mesh(backFlapGeo, folderMat);
    folderBack.castShadow = true;
    folderBack.receiveShadow = true;
    folderGroup.add(folderBack);

    // Folder Front Flap (Pivoted so it can open)
    const frontFlapGeo = new THREE.BoxGeometry(2.4, 1.6, 0.06);
    const folderFront = new THREE.Mesh(frontFlapGeo, folderMat);
    folderFront.position.set(0, -0.1, 0.1);
    folderFront.castShadow = true;
    folderGroup.add(folderFront);

    // Documents Inside Folder
    const docMat1 = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    const docMat2 = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.5 }); // Blue accent
    
    const docGeo = new THREE.BoxGeometry(2.0, 1.5, 0.02);
    const doc1 = new THREE.Mesh(docGeo, docMat1);
    doc1.position.set(-0.1, 0.2, -0.05);
    doc1.rotation.z = 0.05;
    folderGroup.add(doc1);

    const doc2 = new THREE.Mesh(docGeo, docMat2);
    doc2.position.set(0.1, 0.1, -0.02);
    doc2.rotation.z = -0.04;
    folderGroup.add(doc2);

    // B. Volumetric Glow Cloud (spheres cluster)
    const cloudGroup = new THREE.Group();
    cloudGroup.position.set(0, 1.8, 0);
    scene.add(cloudGroup);

    const cloudMat = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b, // Amber
      emissive: 0xd97706,
      emissiveIntensity: 0.2,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.65,
      transmission: 0.9, // high refraction
      thickness: 1.0,
    });

    const sphereGeo1 = new THREE.SphereGeometry(0.7, 32, 32);
    const sphereGeo2 = new THREE.SphereGeometry(0.5, 32, 32);

    const cloudCore = new THREE.Mesh(sphereGeo1, cloudMat);
    cloudGroup.add(cloudCore);

    const cloudLeft = new THREE.Mesh(sphereGeo2, cloudMat);
    cloudLeft.position.set(-0.8, -0.1, 0.1);
    cloudGroup.add(cloudLeft);

    const cloudRight = new THREE.Mesh(sphereGeo2, cloudMat);
    cloudRight.position.set(0.8, -0.1, -0.1);
    cloudGroup.add(cloudRight);

    const cloudBack = new THREE.Mesh(sphereGeo2, cloudMat);
    cloudBack.position.set(0, 0.2, -0.5);
    cloudGroup.add(cloudBack);

    // C. Traveling File Document (The upload object)
    const travelFileGeo = new THREE.BoxGeometry(0.9, 1.2, 0.02);
    // Draw lines on dynamic canvas for document look
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, 128, 128);
      // Amber header block
      ctx.fillStyle = "#d97706";
      ctx.fillRect(16, 16, 32, 24);
      // Text lines
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(16, 56, 96, 8);
      ctx.fillRect(16, 76, 96, 8);
      ctx.fillRect(16, 96, 64, 8);
    }
    const canvasTex = new THREE.CanvasTexture(canvas);
    const travelFileMat = new THREE.MeshStandardMaterial({
      map: canvasTex,
      roughness: 0.3,
    });
    const travelFile = new THREE.Mesh(travelFileGeo, travelFileMat);
    travelFile.position.set(0, -5, 0.5); // Start hidden below
    travelFile.castShadow = true;
    scene.add(travelFile);

    // D. Sharing QR Code Node
    const qrCanvas = document.createElement("canvas");
    qrCanvas.width = 128;
    qrCanvas.height = 128;
    const qrCtx = qrCanvas.getContext("2d");
    if (qrCtx) {
      qrCtx.fillStyle = "#000000";
      qrCtx.fillRect(0, 0, 128, 128);
      // Draw simulated amber glow QR code grid
      qrCtx.fillStyle = "#d97706";
      // outer corners
      qrCtx.fillRect(10, 10, 30, 30);
      qrCtx.fillStyle = "#000000";
      qrCtx.fillRect(16, 16, 18, 18);
      qrCtx.fillStyle = "#d97706";
      qrCtx.fillRect(22, 22, 6, 6);
 
      qrCtx.fillRect(88, 10, 30, 30);
      qrCtx.fillStyle = "#000000";
      qrCtx.fillRect(94, 16, 18, 18);
      qrCtx.fillStyle = "#d97706";
      qrCtx.fillRect(100, 22, 6, 6);
 
      qrCtx.fillRect(10, 88, 30, 30);
      qrCtx.fillStyle = "#000000";
      qrCtx.fillRect(16, 94, 18, 18);
      qrCtx.fillStyle = "#d97706";
      qrCtx.fillRect(22, 100, 6, 6);

      // Random bits
      for (let x = 45; x < 85; x += 10) {
        for (let y = 10; y < 118; y += 10) {
          if (Math.random() > 0.4) qrCtx.fillRect(x, y, 6, 6);
        }
      }
      for (let x = 10; x < 118; x += 10) {
        for (let y = 45; y < 85; y += 10) {
          if (Math.random() > 0.4) qrCtx.fillRect(x, y, 6, 6);
        }
      }
    }
    const qrTex = new THREE.CanvasTexture(qrCanvas);
    const qrMat = new THREE.MeshPhysicalMaterial({
      map: qrTex,
      emissive: 0xd97706,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.0, // starts invisible
      roughness: 0.1,
    });
    const qrNode = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), qrMat);
    qrNode.position.set(0, 0, 1.2);
    scene.add(qrNode);

    // E. Glowing Particle System (Background Dust)
    const particleCount = 150;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 12;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      particleSpeeds[i] = Math.random() * 0.02 + 0.005;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    
    // Custom particle circular texture
    const pCanvas = document.createElement("canvas");
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext("2d");
    if (pCtx) {
      const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 16, 16);
    }
    const pTex = new THREE.CanvasTexture(pCanvas);
    const particleMat = new THREE.PointsMaterial({
      size: 0.12,
      map: pTex,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // --- 4. INTERACTIVE PARALLAX SYSTEM ---
    let mouseX = 0;
    let mouseY = 0;
    let targetCameraX = 0;
    let targetCameraY = 1;

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates from -1 to 1
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // --- 5. STORYTELLING ANIMATION CYCLE ---
    let time = 0;
    
    // Animation speeds & phase parameters
    // Duration: 12 seconds total loop
    const loopDuration = 12; // seconds

    const animate = () => {
      if (isDestroyed) return;
      requestAnimationFrame(animate);
      time += 0.016; // Approx 60fps increments

      // A. Particle Drift
      const positions = particleSystem.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += particleSpeeds[i];
        if (positions[i * 3 + 1] > 5) {
          positions[i * 3 + 1] = -5;
          positions[i * 3] = (Math.random() - 0.5) * 12;
        }
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;

      // B. Slow idle rotations & float
      const idleFloat = Math.sin(time * 1.5) * 0.1;
      folderGroup.position.y = -1.2 + idleFloat;
      folderGroup.rotation.y = Math.sin(time * 0.4) * 0.15;
      folderGroup.rotation.x = Math.cos(time * 0.3) * 0.05;

      cloudGroup.position.y = 1.8 + Math.cos(time * 1.2) * 0.08;
      cloudGroup.rotation.y = time * 0.1;

      // C. Storytelling Loop Stages
      const cycleProgress = (time % loopDuration) / loopDuration;
      
      if (cycleProgress < 0.2) {
        // Stage 1: File spawn and upload towards cloud (0% to 20%)
        setAnimationPhase("File Uploading...");
        const progress = cycleProgress / 0.2;
        
        // Document flies from below into the cloud
        travelFile.position.set(0, -3.5 + progress * 5.0, 0.5);
        travelFile.rotation.x = progress * Math.PI * 2;
        travelFile.rotation.y = progress * Math.PI * 0.5;
        travelFile.scale.setScalar(1.0 - progress * 0.3); // shrinks as it enters cloud
        travelFile.visible = true;

        // Cloud standard glow
        const pulse = Math.sin(progress * Math.PI) * 0.4;
        glowPointLight.intensity = 2.5 + pulse * 2.0;
        glowPointLight.color.setHex(0xd97706); // Amber pulse

        // QR Code hidden
        qrMat.opacity = 0;
        qrNode.rotation.y = 0;

        // Folder closed
        folderFront.rotation.x = 0;
        folderFront.position.z = 0.1;
        folderFront.position.y = -0.1;

      } else if (cycleProgress >= 0.2 && cycleProgress < 0.4) {
        // Stage 2: File absorbed in cloud, cloud glows (20% to 40%)
        setAnimationPhase("Cloud Syncing...");
        const progress = (cycleProgress - 0.2) / 0.2;
        
        travelFile.visible = false; // absorbed
        
        // Cloud pulsing
        const pulse = Math.sin(progress * Math.PI) * 0.4;
        cloudGroup.scale.setScalar(1.0 + pulse);
        glowPointLight.intensity = 2.5 + pulse * 2.0;
        glowPointLight.color.setHex(0xd97706); // Amber pulse

      } else if (cycleProgress >= 0.4 && cycleProgress < 0.6) {
        // Stage 3: Secure storage inside folder (40% to 60%)
        setAnimationPhase("Secure Storing...");
        const progress = (cycleProgress - 0.4) / 0.2;

        cloudGroup.scale.setScalar(1.0);
        glowPointLight.intensity = 1.0;
        glowPointLight.position.set(0, -1.0, 1.0);
        glowPointLight.color.setHex(0xd97706); // Amber light for folder

        // File reappears coming down from cloud into folder
        travelFile.visible = true;
        travelFile.position.set(0, 1.0 - progress * 2.0, 0.1);
        travelFile.scale.setScalar(0.7 + progress * 0.3);
        travelFile.rotation.x = 0.2;
        travelFile.rotation.y = 0;

        // Folder opens as file descends, then closes
        if (progress < 0.5) {
          const openProg = progress / 0.5; // 0 to 1
          folderFront.rotation.x = -openProg * 0.4; // tilt forward
          folderFront.position.z = 0.1 + openProg * 0.2;
          folderFront.position.y = -0.1 - openProg * 0.1;
        } else {
          const closeProg = (progress - 0.5) / 0.5; // 0 to 1
          folderFront.rotation.x = -0.4 + closeProg * 0.4;
          folderFront.position.z = 0.3 - closeProg * 0.2;
          folderFront.position.y = -0.2 + closeProg * 0.1;
        }

      } else if (cycleProgress >= 0.6 && cycleProgress < 0.8) {
        // Stage 4: Encrypted QR Sharing (60% to 80%)
        setAnimationPhase("Generating Share QR...");
        const progress = (cycleProgress - 0.6) / 0.2;

        travelFile.visible = false; // secure in folder

        // QR Code grows and glows above folder
        qrMat.opacity = Math.min(progress * 1.5, 1.0);
        qrNode.position.y = -0.2 + progress * 1.0;
        qrNode.rotation.y = progress * Math.PI * 4;

        glowPointLight.intensity = 3.0 * Math.sin(progress * Math.PI);
        glowPointLight.position.copy(qrNode.position);
        glowPointLight.color.setHex(0xd97706); // Amber QR glow

      } else {
        // Stage 5: Done / Reset (80% to 100%)
        setAnimationPhase("Synced & Shared");
        const progress = (cycleProgress - 0.8) / 0.2;

        // QR Code fades out
        qrMat.opacity = 1.0 - progress;
        qrNode.rotation.y += 0.05;

        glowPointLight.intensity = 1.0 - progress;
      }

      // D. Smooth Camera Parallax Interpolation (Lerp)
      targetCameraX = mouseX * 2.0;
      targetCameraY = 1.0 + mouseY * 1.5;

      camera.position.x += (targetCameraX - camera.position.x) * 0.05;
      camera.position.y += (targetCameraY - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // E. Render Scene
      renderer.render(scene, camera);
    };

    animate();

    // --- 6. HANDLE WINDOW RESIZE ---
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    // --- CLEANUP ---
    return () => {
      isDestroyed = true;
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      // dispose WebGL resources to prevent memory leaks
      scene.clear();
      renderer.dispose();
      backFlapGeo.dispose();
      frontFlapGeo.dispose();
      folderMat.dispose();
      docMat1.dispose();
      docMat2.dispose();
      docGeo.dispose();
      sphereGeo1.dispose();
      sphereGeo2.dispose();
      cloudMat.dispose();
      travelFileGeo.dispose();
      travelFileMat.dispose();
      canvasTex.dispose();
      qrTex.dispose();
      qrMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      pTex.dispose();
    };
  }, []);

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      {/* 3D Render Target Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full z-10" />

      {/* Floating Story Status Badge */}
      <div className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-full border border-amber-250 bg-amber-50/90 backdrop-blur-xs shadow-sm flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-amber-700 animate-ping" />
        <span className="text-[10px] text-amber-805 font-bold uppercase tracking-wider select-none">
          {animationPhase}
        </span>
      </div>
      
      {/* Dynamic Floor Grid Shadow Ring */}
      <div 
        className="absolute bottom-10 w-[70%] h-8 bg-amber-600/10 rounded-full blur-2xl z-0"
        style={{ transform: "rotateX(75deg)" }}
      />
    </div>
  );
}
