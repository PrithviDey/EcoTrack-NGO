import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useApp, type PageView } from '../context/AppContext';

export const ThreeBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, currentPage } = useApp();
  
  // Keep track of current page in a ref so Three.js loop can access it instantly
  const pageRef = useRef<PageView>(currentPage);
  useEffect(() => {
    pageRef.current = currentPage;
  }, [currentPage]);

  // Keep track of theme in a ref
  const themeRef = useRef<'dark' | 'light'>(theme);
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (!canvasRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(theme === 'dark' ? 0x030806 : 0xfafbfc, 0.015);

    // --- Camera Setup ---
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 15);

    // --- Renderer Setup ---
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // --- Lighting ---
    const isInitialDark = theme === 'dark';
    const ambientLight = new THREE.AmbientLight(0xffffff, isInitialDark ? 0.3 : 0.85);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(
      isInitialDark ? 0x10b981 : 0xffffff,
      isInitialDark ? 1.5 : 1.2
    );
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(
      isInitialDark ? 0xb48a4c : 0xe6dac8,
      isInitialDark ? 0.8 : 0.5
    );
    dirLight2.position.set(-5, -3, -2);
    scene.add(dirLight2);

    // Add a point light that follows the mouse slightly
    const pointLight = new THREE.PointLight(
      isInitialDark ? 0x10b981 : 0xdcfce7,
      isInitialDark ? 1 : 0.5,
      30
    );
    pointLight.position.set(0, 0, 5);
    scene.add(pointLight);

    // --- Procedural Earth Texture Creator ---
    const createEarthTexture = (isDark: boolean) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      if (!ctx) return new THREE.CanvasTexture(canvas);

      // Ocean Background
      ctx.fillStyle = isDark ? '#041d13' : '#f0fdf4';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw Latitude/Longitude Grid Lines
      ctx.strokeStyle = isDark ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.08)';
      ctx.lineWidth = 1;
      
      // Latitude lines
      for (let i = 1; i < 18; i++) {
        const y = (canvas.height / 18) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
      
      // Longitude lines
      for (let i = 1; i < 36; i++) {
        const x = (canvas.width / 36) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Draw stylized abstract continents in green/earth tones
      ctx.fillStyle = isDark ? '#10b981' : '#bbf7d0';
      ctx.shadowBlur = 8;
      ctx.shadowColor = isDark ? '#10b981' : 'transparent';

      const drawContinent = (coords: [number, number][]) => {
        if (coords.length === 0) return;
        ctx.beginPath();
        ctx.moveTo(coords[0][0], coords[0][1]);
        for (let i = 1; i < coords.length; i++) {
          ctx.lineTo(coords[i][0], coords[i][1]);
        }
        ctx.closePath();
        ctx.fill();
      };

      // Rough coordinates approximating world map continents on a 1024x512 grid
      // North America
      drawContinent([
        [150, 100], [280, 80], [320, 140], [260, 200], [240, 220],
        [220, 240], [180, 240], [170, 200], [130, 160], [130, 120]
      ]);

      // South America
      drawContinent([
        [240, 240], [280, 250], [320, 290], [290, 360], [270, 420],
        [250, 450], [240, 400], [230, 300]
      ]);

      // Eurasia (Europe + Asia)
      drawContinent([
        [420, 80], [550, 60], [680, 50], [850, 80], [920, 120],
        [900, 200], [840, 220], [800, 260], [750, 280], [700, 220],
        [650, 240], [610, 280], [560, 270], [530, 220], [450, 220],
        [410, 150]
      ]);

      // Africa
      drawContinent([
        [460, 230], [550, 230], [580, 270], [580, 320], [550, 370],
        [510, 420], [490, 400], [470, 320], [440, 260]
      ]);

      // Australia
      drawContinent([
        [780, 330], [860, 340], [880, 380], [840, 420], [780, 400]
      ]);

      // Antarctica
      drawContinent([
        [100, 480], [900, 480], [850, 500], [150, 500]
      ]);

      // Overlay small circles to represent major environmental project spots in India
      ctx.fillStyle = '#f59e0b'; // Gold dot indicator
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#f59e0b';
      const points = [
        [680, 190], // Delhi NCR (Urban Canopy)
        [685, 250], // Bengaluru (South India Hub)
        [675, 230], // Western Ghats (Reforestation)
        [670, 240], // Mumbai & Goa Coastlines (Coastal Cleanup)
        [715, 210], // Sundarbans, West Bengal (Tiger Reserve)
        [700, 225], // Odisha Coast (Turtle Conservation)
        [660, 260], // Lakshadweep (Coral Planting)
        [685, 170]  // Ladakh, Himalayas (Wildlife Monitoring)
      ];
      points.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      return texture;
    };

    // --- Earth Mesh ---
    const earthGeo = new THREE.SphereGeometry(3, 64, 64);
    
    // Create Earth Material
    let earthTex = createEarthTexture(theme === 'dark');
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.7,
      metalness: 0.1,
      bumpScale: 0.05,
    });
    
    const earth = new THREE.Mesh(earthGeo, earthMat);
    scene.add(earth);

    // --- Atmosphere Glow (Fresnel outer shell) ---
    const atmosphereGeo = new THREE.SphereGeometry(3.15, 32, 32);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: isInitialDark ? 0.15 : 0.04,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending
    });
    const atmosphere = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    scene.add(atmosphere);

    // --- Floating Leaves ---
    const leavesGroup = new THREE.Group();
    scene.add(leavesGroup);

    // Create a Leaf Shape
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.quadraticCurveTo(0.2, 0.4, 0, 0.8);
    leafShape.quadraticCurveTo(-0.2, 0.4, 0, 0);
    
    const leafGeo = new THREE.ShapeGeometry(leafShape);
    leafGeo.center(); // Center geometry
    const leafMat = new THREE.MeshPhongMaterial({
      color: 0x34d399,
      side: THREE.DoubleSide,
      flatShading: true,
      shininess: 30
    });

    const leafData: {
      mesh: THREE.Mesh;
      speedX: number;
      speedY: number;
      speedRot: number;
      amplitude: number;
      freq: number;
      baseX: number;
      baseY: number;
      baseZ: number;
    }[] = [];

    const numLeaves = 35;
    for (let i = 0; i < numLeaves; i++) {
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      
      // Random initial position around the earth
      const scale = 0.3 + Math.random() * 0.4;
      leaf.scale.set(scale, scale, scale);
      
      const angle = Math.random() * Math.PI * 2;
      const radius = 4 + Math.random() * 5;
      const x = Math.cos(angle) * radius;
      const y = (Math.random() - 0.5) * 8;
      const z = Math.sin(angle) * radius;
      
      leaf.position.set(x, y, z);
      leaf.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      leavesGroup.add(leaf);

      leafData.push({
        mesh: leaf,
        speedX: 0.002 + Math.random() * 0.004,
        speedY: 0.005 + Math.random() * 0.01,
        speedRot: 0.005 + Math.random() * 0.015,
        amplitude: 0.2 + Math.random() * 0.5,
        freq: 0.5 + Math.random() * 1.5,
        baseX: x,
        baseY: y,
        baseZ: z
      });
    }

    // --- Flying Birds ---
    // Simple low-poly birds: a small central body and two wing meshes that we pivot.
    const birdsGroup = new THREE.Group();
    scene.add(birdsGroup);

    const birdData: {
      group: THREE.Group;
      leftWing: THREE.Mesh;
      rightWing: THREE.Mesh;
      speed: number;
      radius: number;
      angle: number;
      height: number;
      flapSpeed: number;
      flapOffset: number;
    }[] = [];

    const numBirds = 8;
    const wingMat = new THREE.MeshPhongMaterial({
      color: theme === 'dark' ? 0x86efac : 0x0f766e,
      side: THREE.DoubleSide,
      flatShading: true
    });
    
    const bodyMat = new THREE.MeshPhongMaterial({
      color: theme === 'dark' ? 0x10b981 : 0x115e59,
      flatShading: true
    });

    // Create shared bird geometries outside the loop
    const bodyGeo = new THREE.ConeGeometry(0.06, 0.25, 4);
    bodyGeo.rotateX(Math.PI / 2); // Make cone point forward along Z

    const leftWingGeo = new THREE.BufferGeometry();
    const verticesLeft = new Float32Array([
      0, 0, 0.05,       // base top
      0, 0, -0.05,      // base bot
      -0.2, 0.05, 0    // wingtip
    ]);
    leftWingGeo.setAttribute('position', new THREE.BufferAttribute(verticesLeft, 3));
    leftWingGeo.computeVertexNormals();

    const rightWingGeo = new THREE.BufferGeometry();
    const verticesRight = new Float32Array([
      0, 0, 0.05,
      0, 0, -0.05,
      0.2, 0.05, 0
    ]);
    rightWingGeo.setAttribute('position', new THREE.BufferAttribute(verticesRight, 3));
    rightWingGeo.computeVertexNormals();

    for (let i = 0; i < numBirds; i++) {
      const bird = new THREE.Group();
      
      // Body
      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
      bird.add(bodyMesh);

      // Left Wing
      const leftWingMesh = new THREE.Mesh(leftWingGeo, wingMat);
      bird.add(leftWingMesh);

      // Right Wing
      const rightWingMesh = new THREE.Mesh(rightWingGeo, wingMat);
      bird.add(rightWingMesh);

      // Set scale
      const scale = 0.6 + Math.random() * 0.6;
      bird.scale.set(scale, scale, scale);

      // Orbit stats
      const radius = 5 + Math.random() * 3;
      const angle = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.3) * 5;

      bird.position.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
      birdsGroup.add(bird);

      birdData.push({
        group: bird,
        leftWing: leftWingMesh,
        rightWing: rightWingMesh,
        speed: 0.005 + Math.random() * 0.008,
        radius,
        angle,
        height,
        flapSpeed: 10 + Math.random() * 8,
        flapOffset: Math.random() * Math.PI
      });
    }

    // --- Glowing Particles (Stars/Dust) ---
    const partCount = theme === 'dark' ? 250 : 120;
    const partGeo = new THREE.BufferGeometry();
    const partPositions = new Float32Array(partCount * 3);
    const partColors = new Float32Array(partCount * 3);

    for (let i = 0; i < partCount; i++) {
      // Random coordinates in a shell around earth
      const r = 8 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      
      partPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      partPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      partPositions[i * 3 + 2] = r * Math.cos(phi);

      // Greenish and Goldish colors
      const isGold = Math.random() > 0.7;
      if (isGold) {
        partColors[i * 3] = 0.95;     // R
        partColors[i * 3 + 1] = 0.75; // G
        partColors[i * 3 + 2] = 0.3;  // B
      } else {
        partColors[i * 3] = 0.3;      // R
        partColors[i * 3 + 1] = 0.9;  // G
        partColors[i * 3 + 2] = 0.6;  // B
      }
    }

    partGeo.setAttribute('position', new THREE.BufferAttribute(partPositions, 3));
    partGeo.setAttribute('color', new THREE.BufferAttribute(partColors, 3));

    // Custom Particle Canvas Texture
    const createPartTexture = () => {
      const c = document.createElement('canvas');
      c.width = 16;
      c.height = 16;
      const cx = c.getContext('2d');
      if (cx) {
        const grad = cx.createRadialGradient(8, 8, 0, 8, 8, 8);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        cx.fillStyle = grad;
        cx.fillRect(0, 0, 16, 16);
      }
      return new THREE.CanvasTexture(c);
    };

    const partMat = new THREE.PointsMaterial({
      size: 0.15,
      map: createPartTexture(),
      vertexColors: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.75 : 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(partGeo, partMat);
    scene.add(particles);

    // --- Interactive Mouse Setup ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      // Normalize mouse between -0.5 and 0.5
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
      
      // Update light point position slightly
      pointLight.position.x = mouseX * 12;
      pointLight.position.y = -mouseY * 12;
    };

    window.addEventListener('mousemove', onMouseMove);

    // --- Handle Window Resize ---
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // --- Theme Check & Update ---
    // Handle manual updates to the texture when theme shifts
    let lastTheme = theme;
    const checkThemeUpdate = () => {
      if (themeRef.current !== lastTheme) {
        lastTheme = themeRef.current;
        earthMat.map?.dispose();
        earthMat.map = createEarthTexture(lastTheme === 'dark');
        earthMat.needsUpdate = true;
        
        const isDark = lastTheme === 'dark';
        // Update fog and light properties
        scene.fog = new THREE.FogExp2(isDark ? 0x030806 : 0xfafbfc, 0.015);
        ambientLight.intensity = isDark ? 0.3 : 0.85;
        
        // Update light colors and intensities dynamically
        if (isDark) {
          dirLight1.color.setHex(0x10b981);
          dirLight1.intensity = 1.5;
          dirLight2.color.setHex(0xb48a4c);
          dirLight2.intensity = 0.8;
          pointLight.color.setHex(0x10b981);
          pointLight.intensity = 1;
          atmosphereMat.opacity = 0.15;
        } else {
          dirLight1.color.setHex(0xffffff);
          dirLight1.intensity = 1.2;
          dirLight2.color.setHex(0xe6dac8);
          dirLight2.intensity = 0.5;
          pointLight.color.setHex(0xdcfce7);
          pointLight.intensity = 0.5;
          atmosphereMat.opacity = 0.04;
        }
        atmosphereMat.needsUpdate = true;
        
        partMat.opacity = isDark ? 0.75 : 0.45;
        partMat.needsUpdate = true;
      }
    };

    // --- Animation Loop ---
    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      checkThemeUpdate();

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Slow earth rotation
      earth.rotation.y += 0.04 * delta;
      earth.rotation.x = Math.sin(time * 0.05) * 0.1; // gentle wobbling

      // Rotate atmosphere with earth
      atmosphere.rotation.y = earth.rotation.y;
      atmosphere.rotation.x = earth.rotation.x;

      // Animate floating leaves
      leafData.forEach((leaf) => {
        // Spiral leaf around the Earth
        leaf.mesh.position.y += Math.sin(time * leaf.freq + leaf.baseY) * 0.001;
        leaf.mesh.rotation.x += leaf.speedRot;
        leaf.mesh.rotation.y += leaf.speedRot * 0.5;
        
        // Horizontal swaying
        leaf.mesh.position.x = leaf.baseX + Math.sin(time * leaf.freq) * leaf.amplitude;
        leaf.mesh.position.z = leaf.baseZ + Math.cos(time * leaf.freq) * leaf.amplitude;
      });

      // Animate flying birds
      birdData.forEach((bird) => {
        // Update orbit angle
        bird.angle += bird.speed;
        
        // Update position
        bird.group.position.x = Math.cos(bird.angle) * bird.radius;
        bird.group.position.z = Math.sin(bird.angle) * bird.radius;
        bird.group.position.y = bird.height + Math.sin(time + bird.flapOffset) * 0.3;

        // Rotate bird to face forward in its flight path
        // Flight path vector is tangent to the circle: (-sin(angle), 0, cos(angle))
        const tangentX = -Math.sin(bird.angle);
        const tangentZ = Math.cos(bird.angle);
        bird.group.rotation.y = Math.atan2(-tangentZ, tangentX) + Math.PI / 2;

        // Animate wing flap using wing rotation
        const flap = Math.sin(time * bird.flapSpeed + bird.flapOffset) * 0.6;
        bird.leftWing.rotation.z = flap;
        bird.rightWing.rotation.z = -flap;
      });

      // Slowly rotate particles
      particles.rotation.y += 0.01 * delta;
      particles.rotation.x += 0.005 * delta;

      // --- Dynamic Camera Position based on Active Page and Mouse Parallax ---
      // Target camera coords based on page
      let targetCamX = 0;
      let targetCamY = 0;
      let targetCamZ = 15;
      let targetLookAtY = 0;

      const page = pageRef.current;
      switch (page) {
        case 'home':
          targetCamX = 0;
          targetCamY = 0;
          targetCamZ = 12;
          break;
        case 'about':
        case 'mission':
          // Earth panned to the right (camera panned left)
          targetCamX = -3;
          targetCamY = 0.5;
          targetCamZ = 11;
          break;
        case 'campaigns':
          // Earth panned to the left (camera panned right)
          targetCamX = 3;
          targetCamY = -0.5;
          targetCamZ = 11;
          break;
        case 'volunteer':
          targetCamX = 2.5;
          targetCamY = 1.5;
          targetCamZ = 9;
          break;
        case 'donate':
          // Camera zooming in and pointing down, earth looking like a glowing base below
          targetCamX = 0;
          targetCamY = 4.5;
          targetCamZ = 7.5;
          targetLookAtY = 1;
          break;
        case 'impact':
          // Pull out, Earth on left
          targetCamX = -3.5;
          targetCamY = -0.8;
          targetCamZ = 13;
          break;
        case 'gallery':
        case 'testimonials':
          // Earth further back
          targetCamX = 0;
          targetCamY = 1.5;
          targetCamZ = 15;
          break;
        case 'contact':
          // Earth panned left and slightly rotated
          targetCamX = 2.5;
          targetCamY = 0;
          targetCamZ = 10;
          break;
        case 'login':
        case 'register':
          // Earth far back, glowing wireframe feel
          targetCamX = -4;
          targetCamY = 2;
          targetCamZ = 14;
          break;
        case 'dashboard':
          // Earth in bottom corner
          targetCamX = -4.5;
          targetCamY = -3.5;
          targetCamZ = 10;
          break;
        default:
          targetCamX = 0;
          targetCamY = 0;
          targetCamZ = 12;
      }

      // Add Mouse Parallax (soft easing)
      targetX = mouseX * 2.5;
      targetY = -mouseY * 2.5;

      const finalCamX = targetCamX + targetX;
      const finalCamY = targetCamY + targetY;
      const finalCamZ = targetCamZ;

      // Interpolate camera position (lerp)
      camera.position.x += (finalCamX - camera.position.x) * 0.05;
      camera.position.y += (finalCamY - camera.position.y) * 0.05;
      camera.position.z += (finalCamZ - camera.position.z) * 0.05;

      // Look at Earth center + page offset
      const lookAtTarget = new THREE.Vector3(0, targetLookAtY, 0);
      camera.lookAt(lookAtTarget);

      renderer.render(scene, camera);
    };

    animate();

    // --- Cleanup ---
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      atmosphereGeo.dispose();
      atmosphereMat.dispose();
      leafGeo.dispose();
      leafMat.dispose();
      bodyGeo.dispose();
      leftWingGeo.dispose();
      rightWingGeo.dispose();
      bodyMat.dispose();
      wingMat.dispose();
      partGeo.dispose();
      partMat.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-1000"
      style={{ display: 'block' }}
    />
  );
};
