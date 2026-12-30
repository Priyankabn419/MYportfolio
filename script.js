(() => {
  "use strict";

  const PORTFOLIO_SECTIONS = {
    home: {
      label: "Home",
      avatar: "H",
      name: "Home Robot",
      dept: "Welcome & Overview",
      narration:
        "Hello! Welcome to Priyanka B N's personal portfolio. Priyanka is an aspiring Python Full Stack Developer interested in creating useful web applications.",
      color: 0xff7a18,
      html: `
        <div class="info-card">
          <h4>Priyanka B N</h4>
          <p>Python Full Stack Developer | Aspiring Software Developer</p>
        </div>
        <div class="info-card">
          <h4>About This Office</h4>
          <p>This futuristic robot office is a creative personal portfolio. Click any of the seven robots or use the buttons below to hear each section.</p>
        </div>
      `,
    },
    about: {
      label: "About Me",
      avatar: "A",
      name: "About Me Robot",
      dept: "Personal Background",
      narration:
        "My name is Priyanka B N. I am from Hassan and currently staying in Bangalore. I completed my graduation in Data Science from AMC Engineering College. I am currently learning Python Full Stack Development.",
      color: 0xf5c16c,
      html: `
        <div class="info-card">
          <h4>Location</h4>
          <p>From Hassan • Currently staying in Bangalore</p>
        </div>
        <div class="info-card">
          <h4>Education</h4>
          <p>Graduated in Data Science from AMC Engineering College</p>
        </div>
        <div class="info-card">
          <h4>Current Focus</h4>
          <p>Learning Python Full Stack Development</p>
        </div>
      `,
    },
    skills: {
      label: "Skills",
      avatar: "S",
      name: "Skills Robot",
      dept: "Technical Skills",
      narration:
        "Here are Priyanka's core skills: Python, Java, SQL, HTML, CSS, and Web Application Development.",
      color: 0xe68a2e,
      html: `
        <div class="skill-grid">
          <div class="skill-card">Python</div>
          <div class="skill-card">Java</div>
          <div class="skill-card">SQL</div>
          <div class="skill-card">HTML</div>
          <div class="skill-card">CSS</div>
          <div class="skill-card">Web Application Development</div>
        </div>
      `,
    },
    projects: {
      label: "Projects",
      avatar: "P",
      name: "Projects Robot",
      dept: "Editable Project Cards",
      narration:
        "Here are editable project cards where Priyanka can add her verified project names, descriptions, technologies, and GitHub repository links.",
      color: 0xc87533,
      html: `
        <div class="info-card" contenteditable="true" spellcheck="false">
          <h4>Project Title (Edit Me)</h4>
          <p>Add a short description of your project and what problem it solves.</p>
          <span class="project-tag">Technologies: Python / HTML / CSS</span>
          <p style="margin-top:6px;">GitHub: Add verified repository link</p>
        </div>
        <div class="info-card" contenteditable="true" spellcheck="false">
          <h4>Project Title 2 (Edit Me)</h4>
          <p>Add your second verified project description here.</p>
          <span class="project-tag">Technologies: Add stack</span>
          <p style="margin-top:6px;">GitHub: Add verified repository link</p>
        </div>
      `,
    },
    education: {
      label: "Education",
      avatar: "E",
      name: "Education Robot",
      dept: "Academic Qualification",
      narration:
        "Priyanka completed her Bachelor of Engineering in Computer Science and Engineering with a specialization in Data Science from AMC Engineering College.",
      color: 0xffa64d,
      html: `
        <div class="info-card">
          <h4>Bachelor of Engineering</h4>
          <p>Computer Science and Engineering (Data Science)</p>
          <p style="margin-top:6px;color:#f5c16c;">AMC Engineering College</p>
        </div>
      `,
    },
    experience: {
      label: "Experience",
      avatar: "X",
      name: "Experience Robot",
      dept: "Internship Experience",
      narration:
        "I gained knowledge of Java through a three-month internship.",
      color: 0xd9822b,
      html: `
        <div class="info-card">
          <h4>Java Internship (3 Months)</h4>
          <p>I gained knowledge of Java through a three-month internship.</p>
        </div>
      `,
    },
    contact: {
      label: "Contact",
      avatar: "C",
      name: "Contact Robot",
      dept: "Connect With Priyanka",
      narration:
        "You can connect with Priyanka on LinkedIn or GitHub, or send a message using the contact form on screen.",
      color: 0xffb347,
      html: `
        <div class="social-links">
          <a href="https://www.linkedin.com/in/priyanka-b-n-44013b2a4" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
          <a href="https://github.com/Priyankabn419" target="_blank" rel="noopener noreferrer">GitHub Profile</a>
        </div>
        <form class="contact-form" id="portfolio-contact-form">
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows="3" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
          <div class="form-note hidden" id="contact-form-note">Thank you! Your message has been recorded locally.</div>
        </form>
      `,
    },
  };

  const SECTION_ORDER = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "experience",
    "contact",
  ];

  // Progress UI
  const loadingScreen = document.getElementById("loading-screen");
  const loadingFill = document.getElementById("loading-progress");
  const loadingPct = document.getElementById("loading-percent");
  const loadingErr = document.getElementById("loading-error");
  const webglFallback = document.getElementById("webgl-fallback");

  function setProgress(pct, text) {
    if (loadingFill) loadingFill.style.width = `${pct}%`;
    if (loadingPct) loadingPct.textContent = `${pct}%`;
    if (text) {
      const el = document.getElementById("loading-text");
      if (el) el.textContent = text;
    }
  }

  function hideLoader() {
    setProgress(100, "READY");
    setTimeout(() => {
      if (loadingScreen) loadingScreen.classList.add("fade-out");
      setTimeout(() => loadingScreen?.classList.add("hidden"), 420);
    }, 180);
  }

  function hasWebGL() {
    try {
      const c = document.createElement("canvas");
      return !!(
        window.WebGLRenderingContext &&
        (c.getContext("webgl") || c.getContext("experimental-webgl"))
      );
    } catch {
      return false;
    }
  }

  if (typeof THREE === "undefined" || !hasWebGL()) {
    loadingErr?.classList.remove("hidden");
    if (loadingErr) {
      loadingErr.textContent = "WebGL or Three.js could not be initialized.";
    }
    loadingScreen?.classList.add("hidden");
    webglFallback?.classList.remove("hidden");
    return;
  }

  // Voice Narration State
  let isMuted = false;
  let activeSection = null;
  const statusEl = document.getElementById("conv-status");
  const muteBtn = document.getElementById("mute-global");

  function stopNarration() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (statusEl) statusEl.textContent = "Idle";
  }

  function speakText(text) {
    stopNarration();
    if (isMuted || !("speechSynthesis" in window)) {
      if (statusEl) statusEl.textContent = isMuted ? "Muted" : "Audio unavailable";
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.96;
    utter.pitch = 1.02;
    utter.onstart = () => {
      if (statusEl) statusEl.textContent = "Speaking...";
    };
    utter.onend = () => {
      if (statusEl) statusEl.textContent = "Idle";
    };
    utter.onerror = () => {
      if (statusEl) statusEl.textContent = "Idle";
    };
    window.speechSynthesis.speak(utter);
  }

  muteBtn?.addEventListener("click", () => {
    isMuted = !isMuted;
    muteBtn.classList.toggle("muted", isMuted);
    muteBtn.innerHTML = isMuted ? "&#128263;" : "&#128266;";
    if (isMuted) stopNarration();
  });

  // Nameplate Canvas Texture
  function createNameplateTexture(label) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#121016";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "#f5c16c";
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, c.width - 8, c.height - 8);
    ctx.fillStyle = "#ffb347";
    ctx.font = "bold 28px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label.toUpperCase(), c.width / 2, c.height / 2 + 1);
    return new THREE.CanvasTexture(c);
  }

  // Procedural Robot Builder
  function createRobot(accentColor, sectionKey) {
    const group = new THREE.Group();
    group.userData.section = sectionKey || null;

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1d1d26,
      metalness: 0.72,
      roughness: 0.28,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.35,
      metalness: 0.5,
      roughness: 0.25,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0xffd27d,
      emissive: accentColor,
      emissiveIntensity: 1.4,
    });

    // Torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.05, 0.58), bodyMat);
    torso.position.set(0, 1.45, 0);
    torso.castShadow = true;
    group.add(torso);

    // Chest plate
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.08), accentMat);
    chest.position.set(0, 1.5, 0.3);
    group.add(chest);

    // Head
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.62, 0.58), bodyMat);
    head.position.set(0, 2.34, 0);
    head.castShadow = true;
    group.add(head);

    // Eyes
    const eyeGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const leftEye = new THREE.Mesh(eyeGeo, glowMat);
    leftEye.position.set(-0.18, 2.38, 0.29);
    group.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeo, glowMat);
    rightEye.position.set(0.18, 2.38, 0.29);
    group.add(rightEye);

    // Antenna
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.28, 12),
      accentMat
    );
    stem.position.set(0, 2.78, 0);
    group.add(stem);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 14), glowMat);
    tip.position.set(0, 2.94, 0);
    group.add(tip);

    // Arms (pivots for waving)
    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.62, 1.85, 0);
    const leftArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.78, 0.24),
      bodyMat
    );
    leftArm.position.set(0, -0.32, 0);
    leftArmPivot.add(leftArm);
    group.add(leftArmPivot);

    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.62, 1.85, 0);
    const rightArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.78, 0.24),
      accentMat
    );
    rightArm.position.set(0, -0.32, 0);
    rightArmPivot.add(rightArm);
    group.add(rightArmPivot);

    group.userData.leftArmPivot = leftArmPivot;
    group.userData.rightArmPivot = rightArmPivot;
    group.userData.head = head;
    group.userData.baseRotY = 0;

    return group;
  }

  // PAGE 1: WELCOME 3D SCENE
  setProgress(25, "BUILDING WELCOME ROBOT");
  const welcomeCanvas = document.getElementById("welcome-canvas");
  const wRenderer = new THREE.WebGLRenderer({
    canvas: welcomeCanvas,
    antialias: true,
    alpha: false,
  });
  wRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  wRenderer.setSize(window.innerWidth, window.innerHeight);

  const wScene = new THREE.Scene();
  wScene.background = new THREE.Color(0x050507);
  wScene.fog = new THREE.FogExp2(0x050507, 0.06);

  const wCamera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  wCamera.position.set(0, 2.2, 6.2);

  wScene.add(new THREE.AmbientLight(0xffd2a6, 0.55));
  const wKey = new THREE.PointLight(0xff8c2b, 2.2, 24);
  wKey.position.set(3, 5, 4);
  wScene.add(wKey);

  const wRim = new THREE.PointLight(0xf5c16c, 1.6, 20);
  wRim.position.set(-4, 3, -3);
  wScene.add(wRim);

  const welcomeRobot = createRobot(0xff7a18, "welcome");
  welcomeRobot.position.set(2.2, -0.3, 0);
  welcomeRobot.rotation.y = -0.35;
  wScene.add(welcomeRobot);

  // Subtle floor ring on welcome screen
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.1, 1.25, 48),
    new THREE.MeshBasicMaterial({
      color: 0xff8c2b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(2.2, 0.1, 0);
  wScene.add(ring);

  // PAGE 2: OFFICE 3D SCENE
  setProgress(55, "BUILDING PORTFOLIO OFFICE");
  const officeCanvas = document.getElementById("office-canvas");
  const oRenderer = new THREE.WebGLRenderer({
    canvas: officeCanvas,
    antialias: true,
  });
  oRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  oRenderer.setSize(window.innerWidth, window.innerHeight);
  oRenderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x09090d);
  scene.fog = new THREE.FogExp2(0x09090d, 0.025);

  const camera = new THREE.PerspectiveCamera(
    52,
    window.innerWidth / window.innerHeight,
    0.1,
    120
  );
  camera.position.set(0, 7.5, 16.5);
  camera.lookAt(0, 1.4, -2);

  // Lights
  scene.add(new THREE.AmbientLight(0xffe0bd, 0.55));
  const dirLight = new THREE.DirectionalLight(0xffcf99, 0.9);
  dirLight.position.set(8, 16, 12);
  dirLight.castShadow = true;
  scene.add(dirLight);

  const copperLight = new THREE.PointLight(0xff7a18, 1.6, 35);
  copperLight.position.set(-10, 6, 4);
  scene.add(copperLight);

  const goldLight = new THREE.PointLight(0xf5c16c, 1.5, 35);
  goldLight.position.set(10, 6, -4);
  scene.add(goldLight);

  // Floor & Grid
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 46),
    new THREE.MeshStandardMaterial({
      color: 0x101016,
      roughness: 0.78,
      metalness: 0.22,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.GridHelper(40, 40, 0x3a2616, 0x191922);
  grid.position.set(0, 0.01, 0);
  scene.add(grid);

  // Walls (using valid .position.set syntax)
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x0e0e14,
    roughness: 0.9,
    metalness: 0.08,
  });

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(40, 8, 0.4), wallMat);
  backWall.position.set(0, 4, -14);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 8, 32), wallMat);
  sideWall.position.set(-20, 4, 0);
  scene.add(sideWall);

  const sideWall2 = sideWall.clone();
  sideWall2.position.set(20, 4, 0);
  scene.add(sideWall2);

  // Build 7 Desks & Robots
  setProgress(80, "PLACING 7 PORTFOLIO ROBOTS");
  const robots = {};
  const clickableObjects = [];

  const positions = [
    { x: 0, z: 4.5, ry: 0 }, // home (front center)
    { x: -6.5, z: 2.2, ry: 0.35 }, // about
    { x: 6.5, z: 2.2, ry: -0.35 }, // skills
    { x: -9.5, z: -3.2, ry: 0.55 }, // projects
    { x: 9.5, z: -3.2, ry: -0.55 }, // education
    { x: -4.2, z: -6.5, ry: 0.2 }, // experience
    { x: 4.2, z: -6.5, ry: -0.2 }, // contact
  ];

  const deskMat = new THREE.MeshStandardMaterial({
    color: 0x1b1614,
    roughness: 0.55,
    metalness: 0.35,
  });
  const monitorMat = new THREE.MeshStandardMaterial({
    color: 0x101820,
    emissive: 0xff8c2b,
    emissiveIntensity: 0.2,
    roughness: 0.3,
  });

  SECTION_ORDER.forEach((key, idx) => {
    const info = PORTFOLIO_SECTIONS[key];
    const pos = positions[idx];

    const station = new THREE.Group();
    station.position.set(pos.x, 0, pos.z);
    station.rotation.y = pos.ry;
    scene.add(station);

    // Desk
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.3), deskMat);
    desk.position.set(0, 1.05, 0.95);
    desk.castShadow = true;
    desk.receiveShadow = true;
    station.add(desk);

    const legGeo = new THREE.BoxGeometry(0.12, 1.05, 1.1);
    const leftLeg = new THREE.Mesh(legGeo, deskMat);
    leftLeg.position.set(-1.15, 0.525, 0.95);
    station.add(leftLeg);

    const rightLeg = leftLeg.clone();
    rightLeg.position.set(1.15, 0.525, 0.95);
    station.add(rightLeg);

    // Computer Monitor
    const monitor = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.58, 0.08),
      monitorMat
    );
    monitor.position.set(0, 1.48, 0.95);
    station.add(monitor);

    // Nameplate on front of desk
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.38),
      new THREE.MeshBasicMaterial({ map: createNameplateTexture(info.label) })
    );
    plate.position.set(0, 0.85, 1.62);
    station.add(plate);

    // Robot
    const robot = createRobot(info.color, key);
    robot.position.set(0, 0, 0);
    station.add(robot);

    robots[key] = robot;
    clickableObjects.push(robot);
  });

  // UI Panel Management
  const welcomeScreen = document.getElementById("welcome-screen");
  const officeContainer = document.getElementById("office-container");
  const convPanel = document.getElementById("conv-panel");
  const convAvatar = document.getElementById("conv-avatar");
  const convName = document.getElementById("conv-name");
  const convDept = document.getElementById("conv-dept");
  const convText = document.getElementById("conv-text");
  const convContent = document.getElementById("conv-content");
  const pillButtons = document.querySelectorAll(".pill-btn");

  let inOffice = false;

  function updatePills(sectionKey) {
    pillButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionKey);
    });
  }

  function openSection(sectionKey) {
    const data = PORTFOLIO_SECTIONS[sectionKey];
    if (!data || !convPanel) return;

    activeSection = sectionKey;
    convAvatar.textContent = data.avatar;
    convName.textContent = data.name;
    convDept.textContent = data.dept;
    convText.textContent = data.narration;
    convContent.innerHTML = data.html;
    convPanel.classList.remove("hidden");
    updatePills(sectionKey);

    const form = document.getElementById("portfolio-contact-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const note = document.getElementById("contact-form-note");
        if (note) note.classList.remove("hidden");
        form.reset();
      });
    }

    speakText(data.narration);
  }

  function closePanel() {
    convPanel?.classList.add("hidden");
    activeSection = null;
    updatePills(null);
    stopNarration();
  }

  document.getElementById("enter-btn")?.addEventListener("click", () => {
    inOffice = true;
    welcomeScreen?.classList.add("hidden");
    officeContainer?.classList.remove("hidden");
    oRenderer.setSize(window.innerWidth, window.innerHeight);
  });

  document.getElementById("back-welcome-btn")?.addEventListener("click", () => {
    inOffice = false;
    closePanel();
    officeContainer?.classList.add("hidden");
    welcomeScreen?.classList.remove("hidden");
  });

  document.getElementById("conv-repeat")?.addEventListener("click", () => {
    if (activeSection && PORTFOLIO_SECTIONS[activeSection]) {
      speakText(PORTFOLIO_SECTIONS[activeSection].narration);
    }
  });
  document.getElementById("conv-stop")?.addEventListener("click", stopNarration);
  document.getElementById("conv-close")?.addEventListener("click", closePanel);
  document.getElementById("conv-close-x")?.addEventListener("click", closePanel);

  pillButtons.forEach((btn) => {
    btn.addEventListener("click", () => openSection(btn.dataset.section));
  });

  // Raycasting Click Detection
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function getRobotSection(event) {
    const rect = officeCanvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(clickableObjects, true);
    if (!hits.length) return null;

    let obj = hits[0].object;
    while (obj) {
      if (obj.userData && obj.userData.section) {
        return obj.userData.section;
      }
      obj = obj.parent;
    }
    return null;
  }

  officeCanvas.addEventListener("pointermove", (e) => {
    if (!inOffice) return;
    officeCanvas.classList.toggle("pointer", !!getRobotSection(e));
  });

  officeCanvas.addEventListener("click", (e) => {
    if (!inOffice) return;
    const section = getRobotSection(e);
    if (section) openSection(section);
  });

  // Resize Handler
  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    wCamera.aspect = w / h;
    wCamera.updateProjectionMatrix();
    wRenderer.setSize(w, h);

    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    oRenderer.setSize(w, h);
  });

  // Animation Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!inOffice) {
      welcomeRobot.position.y = -0.3 + Math.sin(t * 2) * 0.08;
      welcomeRobot.userData.rightArmPivot.rotation.z =
        -2.4 + Math.sin(t * 4) * 0.35;
      welcomeRobot.rotation.y = -0.35 + Math.sin(t * 0.7) * 0.12;
      wRenderer.render(wScene, wCamera);
      return;
    }

    // Subtle idle / active wave animations for the 7 office robots
    SECTION_ORDER.forEach((key, idx) => {
      const r = robots[key];
      if (!r) return;
      if (key === activeSection) {
        r.userData.rightArmPivot.rotation.z = -2.4 + Math.sin(t * 6) * 0.45;
        r.userData.head.rotation.y = Math.sin(t * 2.5) * 0.18;
      } else {
        r.userData.rightArmPivot.rotation.z +=
          (0 - r.userData.rightArmPivot.rotation.z) * 0.1;
        r.userData.head.rotation.y = Math.sin(t * 0.8 + idx) * 0.06;
      }
      r.position.y = Math.sin(t * 1.6 + idx) * 0.03;
    });

    // Gentle camera drift
    camera.position.x = Math.sin(t * 0.15) * 0.9;
    camera.lookAt(0, 1.4, -2);
    oRenderer.render(scene, camera);
  }

  animate();
  hideLoader();
})();
