/**
 * فایل صحنه سه‌بعدی WebGL با استفاده از Three.js و GSAP ScrollTrigger
 * این صحنه شامل ذرات معلق با رنگ‌های برند DrWebPro (#FF5D6C و #BFE8DF)
 * و یک جسم هندسی سه‌بعدی مرکزی است که با اسکرول کاربر حرکت و چرخش می‌کند.
 */
function initThreeScene() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas || typeof THREE === "undefined") return;

    // ساخت صحنه، دوربین و رندرر
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true // پس‌زمینه شفاف برای ترکیب با رنگ CSS #0A3A40
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // بهینه‌سازی مصرف باتری در موبایل

    // نورپردازی با رنگ‌های برند
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const pointLightCoral = new THREE.PointLight(0xff5d6c, 2, 20);
    pointLightCoral.position.set(3, 3, 4);
    scene.add(pointLightCoral);

    const pointLightMint = new THREE.PointLight(0xbfe8df, 1.5, 20);
    pointLightMint.position.set(-4, -2, 2);
    scene.add(pointLightMint);

    // ساخت هسته هندسی سه‌بعدی (TorusKnot Wireframe)
    const torusGeo = new THREE.TorusKnotGeometry(1.3, 0.35, 100, 16);
    const torusMat = new THREE.MeshStandardMaterial({
        color: 0xbfe8df,
        wireframe: true,
        emissive: 0x0a3a40,
        roughness: 0.3,
        metalness: 0.7
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    scene.add(torusMesh);

    // ساخت میدان ذرات معلق (Particles)
    const particlesCount = 450;
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 18;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
        color: 0xff5d6c,
        size: 0.045,
        transparent: true,
        opacity: 0.8
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // حرکت دوربین بر اساس اسکرول با GSAP ScrollTrigger
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        gsap.to(camera.position, {
            z: 2.8,
            y: -1.5,
            scrollTrigger: {
                trigger: "main",
                start: "top top",
                end: "bottom bottom",
                scrub: 1.2
            }
        });

        gsap.to(torusMesh.rotation, {
            x: Math.PI * 2,
            y: Math.PI * 1.5,
            scrollTrigger: {
                trigger: "main",
                start: "top top",
                end: "bottom bottom",
                scrub: 1.5
            }
        });
    }

    // حلقه انیمیشن پیوسته
    function animate() {
        requestAnimationFrame(animate);
        torusMesh.rotation.z += 0.002;
        particles.rotation.y += 0.0008;
        renderer.render(scene, camera);
    }
    animate();

    // تطبیق خودکار سایز بوم با تغییر اندازه پنجره (Responsive)
    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}