// ======================================
// 1. TAHUN OTOMATIS DI FOOTER
// ======================================
document.getElementById("currentYear").textContent = new Date().getFullYear();


// ======================================
// 2. NAVBAR BERUBAH SAAT SCROLL
// ======================================
const navbar = document.querySelector(".navbar");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
    backToTop.classList.toggle("show", window.scrollY > 400);
});


// ======================================
// 3. TOMBOL KEMBALI KE ATAS
// ======================================
backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ======================================
// 4. EFEK MENGETIK PADA HERO
// ======================================
const typingText = document.getElementById("typingText");

const roles = [
    "Web Development Enthusiast",
    "Creative Learner",
    "Information Systems Student",
    "Future Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 85;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1500;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ======================================
// 5. ANIMASI SAAT SECTION MUNCUL
// ======================================
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// ======================================
// 6. FILTER PROJECT
// ======================================
const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        projectItems.forEach(item => {
            const category = item.dataset.category;

            if (selectedFilter === "all" || category === selectedFilter) {
                item.classList.remove("hide");
            } else {
                item.classList.add("hide");
            }
        });
    });
});


// ======================================
// 7. DETAIL PROJECT SAAT PANAH DIKLIK
// ======================================
const projectModal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".project-arrow").forEach(button => {
    button.addEventListener("click", () => {
        modalTitle.textContent = button.dataset.title;
        modalDescription.textContent = button.dataset.description;
        modalTech.textContent = button.dataset.tech;

        projectModal.showModal();
    });
});

closeModal.addEventListener("click", () => {
    projectModal.close();
});

projectModal.addEventListener("click", event => {
    if (event.target === projectModal) {
        projectModal.close();
    }
});


// ======================================
// 8. FORM KONTAK MENGARAH KE EMAIL
// ======================================
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Mohon lengkapi semua kolom terlebih dahulu.");
        return;
    }

    const recipient = "zahwaaulia0210@gmail.com";
    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(
        "Nama: " + name +
        "\nEmail: " + email +
        "\n\nPesan:\n" + message
    );

    window.location.href =
        `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;
});


// ======================================
// 9. NAVIGASI MOBILE MENUTUP OTOMATIS
// ======================================
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarMenu = document.getElementById("mainNavbar");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (window.innerWidth < 992) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            bsCollapse.hide();
        }
    });
});


// ======================================
// 10. MENU AKTIF SESUAI SECTION
// ======================================
const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});
