document.addEventListener("DOMContentLoaded", () => {
    // Determine correct path for navbar & footer
    let basePath = location.pathname.includes("/pages/") ? "../components/" : "components/";

    loadComponent("navbar", basePath + "navbar.html");
    loadComponent("footer", basePath + "footer.html"); // ✅ Footer load
    loadComponent("canvas", basePath + "canvas.html");
});

async function loadComponent(id, file) {
    try {
        const res = await fetch(file);
        if(!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const html = await res.text();
        document.getElementById(id).innerHTML = html;

        if(id === "navbar") { // only navbar needs active logic
            setActiveNav();
            enableNavClick(); 
        }
    } catch (e) {
        console.log(`${id} load error:`, e);
    }
}

// Page refresh: set active link (navbar only)
function setActiveNav() {
    const links = document.querySelectorAll(".nav-items a");
    const current = location.pathname.split("/").pop();

    links.forEach(link => {
        if(link.getAttribute("href") === current) {
            link.parentElement.classList.add("active");
        }
    });
}

// Click: update active link (navbar only)
function enableNavClick() {
    const navItems = document.querySelectorAll('.nav-items');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
}








let scene, camera, renderer, particles;

function init() {
    const container = document.getElementById('canvas-wrapper');

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        100
    );
    camera.position.z = 5;

    renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    /* PARTICLES */
    const geometry = new THREE.BufferGeometry();

    const count = 14000; // 👈 more particles
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 8;
    }

    geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.008,          // 👈 smaller & clean
        opacity: 0.4,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    window.addEventListener('resize', onResize);
    animate();
}

function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);

    // 👇 slightly faster but smooth
    particles.rotation.y += 0.0005;
    particles.rotation.x += 0.00025;

    renderer.render(scene, camera);
}

window.onload = init;




$(document).ready(function(){
    $('.office-slider .slick-slider').slick({
        centerMode: true,
        centerPadding: '60px',
        slidesToShow: 3,
        infinite: true,
        speed: 500,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
                    centerPadding: '40px'
                }
            }
        ]
    });
});

