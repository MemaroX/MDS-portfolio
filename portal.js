/* ============================================================
   MAHER DIGITAL SOLUTIONS — Portal & Character Select Script
   Features: Audio Synthesis, HUD transitions, Particle Canvas
   ============================================================ */

(function () {
    'use strict';

    // ==================== AUDIO SYNTHESIZER ====================
    let audioCtx = null;
    let isMuted = false;

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    // Play synthesized sound effects via Web Audio API
    function playSound(type) {
        if (isMuted) return;
        initAudio();
        if (!audioCtx) return;

        // Resume context if suspended (browser security autoplay policies)
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        const now = audioCtx.currentTime;

        if (type === 'hover') {
            // Short high-pitched blip
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.exponentialRampToValueAtTime(1200, now + 0.08);
            gainNode.gain.setValueAtTime(0.04, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
            osc.start(now);
            osc.stop(now + 0.08);
        } else if (type === 'select') {
            // Dynamic selection chirp
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(400, now);
            osc.frequency.setValueAtTime(600, now + 0.05);
            osc.frequency.exponentialRampToValueAtTime(1000, now + 0.15);
            gainNode.gain.setValueAtTime(0.08, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
            osc.start(now);
            osc.stop(now + 0.15);
        } else if (type === 'deploy') {
            // Ascending laser charging sweep
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, now);
            osc.frequency.exponentialRampToValueAtTime(1500, now + 0.6);
            gainNode.gain.setValueAtTime(0.06, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
            osc.start(now);
            osc.stop(now + 0.6);
        }
    }

    // ==================== PARTICLE CANVAS ====================
    const canvas = document.getElementById('portalCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.4 + 0.1;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            // Match current active developer theme color
            let color = '0, 229, 255'; // default cyan
            if (document.body.classList.contains('theme-robair')) {
                color = '255, 107, 53'; // orange
            } else if (document.body.classList.contains('theme-norhan')) {
                color = '16, 185, 129'; // green
            } else if (document.body.classList.contains('theme-peter')) {
                color = '245, 158, 11'; // gold
            }
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
            ctx.fill();
        }
    }

    function initParticles() {
        resizeCanvas();
        const count = Math.min(100, Math.floor((canvas.width * canvas.height) / 15000));
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {
        let color = '0, 229, 255';
        if (document.body.classList.contains('theme-robair')) {
            color = '255, 107, 53';
        } else if (document.body.classList.contains('theme-norhan')) {
            color = '16, 185, 129';
        } else if (document.body.classList.contains('theme-peter')) {
            color = '245, 158, 11';
        }
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 180) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${color}, ${0.05 * (1 - dist / 180)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        animationId = requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => {
        resizeCanvas();
    });

    initParticles();
    animateParticles();

    // ==================== DEVELOPER DATA ====================
    const devData = {
        maher: {
            name: "Maher Gomaa Ismaeel",
            codename: "THE ARCHITECT",
            title: "Lead AI & Software Engineer",
            github: "MemaroX",
            githubUrl: "https://github.com/MemaroX",
            portrait: "https://avatars.githubusercontent.com/u/116512721?v=4", // Github avatar
            bio: "Lead architect mapping the interface between artificial intelligence and low-level software engines. Certified across IBM, AWS, and Google. Core creator of MDS's production pipelines.",
            abilityName: "Neural Network Override",
            abilityDesc: "Can fine-tune and compile language models locally, optimizing weights on a single GPU frame.",
            stats: {
                "AI & Machine Learning": 98,
                "Software Architecture": 92,
                "Cybersecurity": 85,
                "Full-Stack Systems": 90,
                "Mentorship & Lead": 95
            },
            projects: [
                { name: "AiSecSys", desc: "AI Smart Security System", tech: "Python / TF / OpenCV / Flask" },
                { name: "GoldenHR ATS", desc: "ATS Skill Parsing LLM", tech: "Hugging Face / PEFT / QLoRA" },
                { name: "Za3bolaDB", desc: "Custom NoSQL Document DB", tech: "Python / Threading / SSL" }
            ],
            themeClass: "theme-maher",
            link: "maher.html"
        },
        robair: {
            name: "Robair Nashaat",
            codename: "THE VANGUARD",
            title: "Windows & Full-Stack Developer",
            github: "BanditRN",
            githubUrl: "https://github.com/BanditRN",
            portrait: "https://avatars.githubusercontent.com/u/101980028?v=4",
            bio: "Systems vanguard building powerful desktop integrations and sleek, responsive frontend user interfaces. Expert in multi-device audio routing and lightweight task optimizers.",
            abilityName: "Desktop Compiler Strike",
            abilityDesc: "Instantly hooks system endpoints to bypass API latency and deploy direct Windows hooks.",
            stats: {
                "Windows & Desktop GUI": 95,
                "Full-Stack Web": 88,
                "Database & MySQL": 85,
                "C# / .NET": 90,
                "Agile Execution": 92
            },
            projects: [
                { name: "Soundbox", desc: "Custom Audio Soundboard", tech: "Python / PySide6 / WinAudio" },
                { name: "WinTaskMaster", desc: "System Optimization Tool", tech: "C# / WPF / Windows API" },
                { name: "StoreSync", desc: "E-Commerce Manager", tech: "PHP / MySQL / jQuery" }
            ],
            themeClass: "theme-robair",
            link: "robair.html"
        },
        norhan: {
            name: "Norhan Sameer",
            codename: "THE SYSTEMIST",
            title: "Systems & Compiler Engineer",
            github: "Norhan-Sameer",
            githubUrl: "https://github.com/Norhan-Sameer",
            portrait: "https://avatars.githubusercontent.com/u/184316217?v=4",
            bio: "Compilers and systems specialist. Deep focus on automata theory, compiler parsing algorithms, lexical analysis, and writing zero-overhead low-level systems architectures.",
            abilityName: "Lexical Analyzer Blast",
            abilityDesc: "Parses complex syntax grammars in O(N) linear runtime, generating clean AST nodes without garbage allocation.",
            stats: {
                "Compiler Architecture": 95,
                "Systems Programming": 92,
                "C / C++ Code": 90,
                "Automata & Logic": 94,
                "Scripting & Parser": 88
            },
            projects: [
                { name: "C Compiler", desc: "Lexer & Parser Frontend", tech: "Python / AST / LL(1) / LR(1)" },
                { name: "AssemblyVM", desc: "Bytecode Register Emulator", tech: "C++ / VM / Registers" },
                { name: "MN5", desc: "Dynamic Linear Grapher", tech: "Python / NumPy / Visuals" }
            ],
            themeClass: "theme-norhan",
            link: "norhan.html"
        },
        peter: {
            name: "Peter Adel",
            codename: "THE NEXUS",
            title: "Frontend & Mobile Engineer",
            github: "PatataSama",
            githubUrl: "https://github.com/PatataSama",
            portrait: "https://avatars.githubusercontent.com/u/141175077?v=4",
            bio: "Frontend and mobile architecture catalyst. Builds interactive, production-ready applications with highly customized responsive layouts, sleek state flows, and modular design systems.",
            abilityName: "Universal State Sync",
            abilityDesc: "Binds cross-platform state stores instantly, reducing latency in real-time updates and synchronization pipelines.",
            stats: {
                "Frontend Architecture": 94,
                "Mobile App Development": 90,
                "UI/UX & Interactions": 92,
                "TypeScript / React": 95,
                "API & Integration": 88
            },
            projects: [
                { name: "MovieApp", desc: "Media Streaming Explorer", tech: "React / TMDB API / Tailwind" },
                { name: "Online-Store", desc: "E-Commerce Core & Checkout", tech: "TypeScript / Node.js / CSS" },
                { name: "Gym-App", desc: "Workout Planner & Tracker", tech: "React Native / State Systems" }
            ],
            themeClass: "theme-peter",
            link: "peter.html"
        }
    };

    // ==================== INTERACTION LOGIC ====================
    const slots = document.querySelectorAll('.char-card-slot');
    const displayPanel = document.getElementById('displayPanel');
    const muteBtn = document.getElementById('muteBtn');
    const scanlineToggleBtn = document.getElementById('scanlineToggleBtn');
    let scanlinesEnabled = true;

    // DOM Elements to update dynamically
    const portraitImg = document.getElementById('displayPortrait');
    const nameEl = document.getElementById('displayName');
    const codenameEl = document.getElementById('displayCodename');
    const githubLink = document.getElementById('displayGithub');
    const bioText = document.getElementById('displayBio');
    const abilityNameEl = document.getElementById('abilityName');
    const abilityDescEl = document.getElementById('abilityDesc');
    const statsContainer = document.getElementById('statsContainer');
    const gearContainer = document.getElementById('gearContainer');
    const deployBtn = document.getElementById('deployBtn');

    function loadDeveloper(key) {
        const data = devData[key];
        if (!data) return;

        // Apply theme changes to body
        document.body.className = '';
        document.body.classList.add(data.themeClass);
        if (!scanlinesEnabled) {
            document.body.classList.add('scanlines-off');
        }

        // Flash/fade effect on display panel
        displayPanel.style.opacity = '0.3';
        displayPanel.style.transform = 'scale(0.98)';
        
        setTimeout(() => {
            // Update Portrait & Names
            portraitImg.src = data.portrait;
            nameEl.textContent = data.name;
            codenameEl.textContent = data.codename;
            githubLink.href = data.githubUrl;
            githubLink.querySelector('span').textContent = `@${data.github}`;
            bioText.textContent = data.bio;

            // Update Special Ability
            abilityNameEl.innerHTML = `<i class="fas fa-bolt"></i> Special Move: ${data.abilityName}`;
            abilityDescEl.textContent = data.abilityDesc;

            // Update Stats
            statsContainer.innerHTML = '';
            Object.entries(data.stats).forEach(([statName, val]) => {
                const statRow = document.createElement('div');
                statRow.className = 'stat-row';
                statRow.innerHTML = `
                    <div class="stat-label-wrap">
                        <span class="stat-name">${statName}</span>
                        <span class="stat-val">${val}%</span>
                    </div>
                    <div class="stat-bar-outer">
                        <div class="stat-bar-inner" style="width: 0%"></div>
                    </div>
                `;
                statsContainer.appendChild(statRow);

                // Animate bars in
                setTimeout(() => {
                    statRow.querySelector('.stat-bar-inner').style.width = `${val}%`;
                }, 50);
            });

            // Update Equipped Gear (Top Projects)
            gearContainer.innerHTML = '';
            data.projects.forEach(proj => {
                const gearItem = document.createElement('div');
                gearItem.className = 'gear-item';
                gearItem.innerHTML = `
                    <div class="gear-name-wrap">
                        <i class="fas fa-cube"></i>
                        <span>${proj.name}</span>
                    </div>
                    <span class="gear-meta">${proj.tech}</span>
                `;
                gearContainer.appendChild(gearItem);
            });

            // Update Deploy Button
            deployBtn.textContent = `Deploy Developer (${data.codename})`;
            deployBtn.href = data.link;

            // Restore opacity
            displayPanel.style.opacity = '1';
            displayPanel.style.transform = 'scale(1)';
            displayPanel.classList.add('active-glow');
        }, 150);
    }

    // Setup slot events
    slots.forEach(slot => {
        slot.addEventListener('click', () => {
            const devKey = slot.getAttribute('data-dev');
            
            // Avoid duplicate loading
            if (slot.classList.contains('active')) return;

            // Update active states
            slots.forEach(s => s.classList.remove('active'));
            slot.classList.add('active');

            // Play select chime
            playSound('select');

            // Load data
            loadDeveloper(devKey);
        });

        slot.addEventListener('mouseenter', () => {
            if (!slot.classList.contains('active')) {
                playSound('hover');
            }
        });
    });

    // Deploy button sound trigger
    deployBtn.addEventListener('click', (e) => {
        // Play epic deploy charge sound
        playSound('deploy');
        
        // Wait slightly for audio to start before navigating
        const targetUrl = deployBtn.href;
        e.preventDefault();
        setTimeout(() => {
            window.location.href = targetUrl;
        }, 350);
    });

    // Mute/Unmute Toggle
    muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        muteBtn.innerHTML = isMuted 
            ? `<i class="fas fa-volume-mute"></i> Audio: Off` 
            : `<i class="fas fa-volume-up"></i> Audio: On`;
        
        // Try initializing audio ctx on click if not muted
        if (!isMuted) {
            initAudio();
            playSound('hover');
        }
    });

    // Scanline Toggle
    if (scanlineToggleBtn) {
        scanlineToggleBtn.addEventListener('click', () => {
            scanlinesEnabled = !scanlinesEnabled;
            if (scanlinesEnabled) {
                document.body.classList.remove('scanlines-off');
                scanlineToggleBtn.innerHTML = `<i class="fas fa-bars"></i> Scanlines: On`;
            } else {
                document.body.classList.add('scanlines-off');
                scanlineToggleBtn.innerHTML = `<i class="fas fa-eye-slash"></i> Scanlines: Off`;
            }
            playSound('hover');
        });
    }

    // Initial Load default developer (Maher Gomaa)
    loadDeveloper('maher');

})();
