/* ═══════════════════════════════════════════════════════════════════════════
   ELISHA — Three.js Scenes
   Hero particle field + Story orb
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Brand palette ───────────────────────────────────────────────────────── */
  const PALETTE = [
    new THREE.Color('#9B4B2E'),   // terracotta
    new THREE.Color('#C4703A'),   // lighter terracotta
    new THREE.Color('#D4C1A3'),   // warm cream
    new THREE.Color('#E8D5B5'),   // bright cream
    new THREE.Color('#7A3520'),   // deep rust
    new THREE.Color('#B8A488'),   // muted cream
    new THREE.Color('#F0E0C8'),   // pale cream
  ];

  /* ═══════════════════════════════════════════════════════════════════════════
     HERO SCENE
     ═══════════════════════════════════════════════════════════════════════════ */
  function initHeroScene() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const isMobile = window.innerWidth < 768;

    /* Renderer */
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !isMobile,
      alpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x3D1A0B, 1);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.set(0, 0, 6);

    /* ── Particle system ───────────────────────────────────────────────────── */
    const PARTICLE_COUNT = isMobile ? 500 : 1600;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors    = new Float32Array(PARTICLE_COUNT * 3);
    const sizes     = new Float32Array(PARTICLE_COUNT);
    const speeds    = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      /* Spread in a broad sphere volume */
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      const r     = 1.5 + Math.random() * 8;

      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      const c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      colors[i * 3]     = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i]  = 0.3 + Math.random() * 3.5;
      speeds[i] = 0.2 + Math.random() * 0.6;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('size',     new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.PointsMaterial({
      size:            0.045,
      vertexColors:    true,
      transparent:     true,
      opacity:         0.75,
      sizeAttenuation: true,
      depthWrite:      false,
      blending:        THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    /* ── Floating geometric shapes ─────────────────────────────────────────── */
    const shapes = [];

    if (!isMobile) {
      const shapeDefs = [
        { geo: new THREE.IcosahedronGeometry(0.22, 0), count: 5 },
        { geo: new THREE.OctahedronGeometry(0.18, 0),  count: 4 },
        { geo: new THREE.TetrahedronGeometry(0.15, 0), count: 3 },
        { geo: new THREE.TorusGeometry(0.15, 0.04, 4, 5), count: 3 },
      ];

      shapeDefs.forEach(({ geo: shapeGeo, count }) => {
        for (let i = 0; i < count; i++) {
          const col  = PALETTE[Math.floor(Math.random() * PALETTE.length)];
          const mat  = new THREE.MeshBasicMaterial({
            color:       col,
            wireframe:   true,
            transparent: true,
            opacity:     0.22 + Math.random() * 0.18,
          });

          const mesh = new THREE.Mesh(shapeGeo, mat);
          mesh.position.set(
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 7,
            (Math.random() - 0.5) * 5 - 2
          );
          mesh.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
          );

          mesh.userData = {
            rotX:        (Math.random() - 0.5) * 0.009,
            rotY:        (Math.random() - 0.5) * 0.007,
            floatAmp:    0.25 + Math.random() * 0.45,
            floatFreq:   0.25 + Math.random() * 0.4,
            floatOffset: Math.random() * Math.PI * 2,
            baseY:       mesh.position.y,
          };

          shapes.push(mesh);
          scene.add(mesh);
        }
      });
    }

    /* ── Mouse parallax ────────────────────────────────────────────────────── */
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    function onMouseMove(e) {
      mouse.tx = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    /* ── Size to hero ──────────────────────────────────────────────────────── */
    function resize() {
      const hero = document.getElementById('hero');
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(document.getElementById('hero'));

    /* ── Render loop ───────────────────────────────────────────────────────── */
    let raf = null;
    let t   = 0;

    function animate() {
      raf = requestAnimationFrame(animate);
      t += 0.008;

      /* Smooth mouse follow */
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      /* Slowly spin + mouse tilt */
      particles.rotation.y  = t * 0.05  + mouse.x * 0.15;
      particles.rotation.x  = -mouse.y * 0.07;
      particles.rotation.z  = t * 0.015;

      /* Individual shape motion */
      shapes.forEach((s) => {
        const { rotX, rotY, floatAmp, floatFreq, floatOffset, baseY } = s.userData;
        s.rotation.x += rotX;
        s.rotation.y += rotY;
        s.position.y  = baseY + Math.sin(t * floatFreq + floatOffset) * floatAmp;
      });

      renderer.render(scene, camera);
    }

    /* Pause when hero is off-screen to save GPU */
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (!raf) animate();
      } else {
        cancelAnimationFrame(raf);
        raf = null;
      }
    }, { threshold: 0 });

    observer.observe(document.getElementById('hero'));
    animate();

    /* Cleanup helper (called if needed) */
    window._heroSceneCleanup = () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
      ro.disconnect();
      renderer.dispose();
    };
  }

  /* ═══════════════════════════════════════════════════════════════════════════
     STORY ORB SCENE
     A smaller, contained Three.js scene inside the circular story visual
     ═══════════════════════════════════════════════════════════════════════════ */
  function initStoryScene() {
    const canvas = document.getElementById('story-canvas');
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha:     true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 50);
    camera.position.set(0, 0, 4);

    /* Central spice sphere */
    const sphereGeo = new THREE.SphereGeometry(0.9, 12, 12);
    const sphereMat = new THREE.MeshBasicMaterial({
      color:     new THREE.Color('#C4703A'),
      wireframe: true,
      transparent: true,
      opacity:   0.35,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);

    /* Inner icosahedron */
    const icoGeo = new THREE.IcosahedronGeometry(0.5, 0);
    const icoMat = new THREE.MeshBasicMaterial({
      color:       new THREE.Color('#D4C1A3'),
      wireframe:   true,
      transparent: true,
      opacity:     0.55,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    scene.add(ico);

    /* Outer ring of particles */
    const RING_COUNT = 180;
    const rPos   = new Float32Array(RING_COUNT * 3);
    const rColor = new Float32Array(RING_COUNT * 3);

    for (let i = 0; i < RING_COUNT; i++) {
      const angle = (i / RING_COUNT) * Math.PI * 2;
      const r     = 1.3 + (Math.random() - 0.5) * 0.3;
      const c     = PALETTE[Math.floor(Math.random() * PALETTE.length)];

      rPos[i * 3]     = r * Math.cos(angle);
      rPos[i * 3 + 1] = r * Math.sin(angle) * 0.6 + (Math.random() - 0.5) * 0.4;
      rPos[i * 3 + 2] = (Math.random() - 0.5) * 0.6;

      rColor[i * 3]     = c.r;
      rColor[i * 3 + 1] = c.g;
      rColor[i * 3 + 2] = c.b;
    }

    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
    ringGeo.setAttribute('color',    new THREE.BufferAttribute(rColor, 3));

    const ringMat = new THREE.PointsMaterial({
      size:            0.06,
      vertexColors:    true,
      transparent:     true,
      opacity:         0.75,
      sizeAttenuation: true,
      blending:        THREE.AdditiveBlending,
      depthWrite:      false,
    });

    const ring = new THREE.Points(ringGeo, ringMat);
    scene.add(ring);

    /* Resize to canvas container */
    function resize() {
      const orb = canvas.parentElement;
      const w   = orb.clientWidth;
      const h   = orb.clientHeight;
      renderer.setSize(w, h, false);
    }

    resize();
    new ResizeObserver(resize).observe(canvas.parentElement);

    /* Animate */
    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      t += 0.01;

      sphere.rotation.y = t * 0.4;
      sphere.rotation.x = t * 0.2;

      ico.rotation.y    = -t * 0.6;
      ico.rotation.z    = t * 0.3;

      ring.rotation.z   = t * 0.15;
      ring.rotation.x   = Math.sin(t * 0.25) * 0.3;

      renderer.render(scene, camera);
    }

    animate();
  }

  /* ── Boot when DOM is ready ─────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initHeroScene();
      initStoryScene();
    });
  } else {
    initHeroScene();
    initStoryScene();
  }

})();
