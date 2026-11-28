/* ==========================================
   PORTFOLIO DATA ANALYST
   JAVASCRIPT
   ========================================== */


/* ==========================================
   ELEMENT
   ========================================== */

const body = document.body;

const themeToggle =
    document.getElementById("themeToggle");

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

const year =
    document.getElementById("year");


/* ==========================================
   FOOTER YEAR
   ========================================== */

year.textContent =
    new Date().getFullYear();


/* ==========================================
   DARK MODE
   ========================================== */

const savedTheme =
    localStorage.getItem("portfolio-theme");


if (savedTheme === "dark") {

    body.dataset.theme = "dark";

    themeToggle.textContent = "☀";

}


/* ==========================================
   THEME TOGGLE
   ========================================== */

themeToggle.addEventListener("click", () => {

    const dark =
        body.dataset.theme === "dark";


    if (dark) {

        delete body.dataset.theme;

        themeToggle.textContent = "☾";

        localStorage.setItem(
            "portfolio-theme",
            "light"
        );

    } else {

        body.dataset.theme = "dark";

        themeToggle.textContent = "☀";

        localStorage.setItem(
            "portfolio-theme",
            "dark"
        );

    }

});


/* ==========================================
   MOBILE MENU
   ========================================== */

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");


    if (
        navLinks.classList.contains("open")
    ) {

        menuToggle.textContent = "×";

    } else {

        menuToggle.textContent = "☰";

    }

});


/* ==========================================
   CLOSE MOBILE MENU
   ========================================== */

document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.textContent = "☰";

        });

    });


/* ==========================================
   SCROLL ANIMATION
   ========================================== */

const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target
                        .classList
                        .add("visible");

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


/* ==========================================
   REVEAL ELEMENT
   ========================================== */

document
    .querySelectorAll(".reveal")
    .forEach((element, index) => {

        element.style.transitionDelay =
            `${Math.min(index * 40, 220)}ms`;

        observer.observe(element);

    });


/* ==========================================
   NAVBAR ACTIVE LINK
   ========================================== */

// Ambil semua link navbar
const navbarLinks = document.querySelectorAll(".nav-links a");

// Ambil semua section yang memiliki ID
const sections = document.querySelectorAll("main section[id]");


/* ==========================================
   ACTIVE NAVBAR SAAT USER KLIK
   ========================================== */

navbarLinks.forEach(link => {

    link.addEventListener("click", () => {

        // Hapus active dari semua link
        navbarLinks.forEach(item => {
            item.classList.remove("active");
        });

        // Tambahkan active ke link yang diklik
        link.classList.add("active");

    });

});


/* ==========================================
   ACTIVE NAVBAR SAAT USER SCROLL
   ========================================== */

const navbarHeight = document.querySelector(".navbar").offsetHeight;

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - navbarHeight - 100;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    // Jika belum menemukan section
    if (!currentSection) {
        return;
    }


    // Update active navbar
    navbarLinks.forEach(link => {

        link.classList.remove("active");

        const target =
            link.getAttribute("href");

        if (target === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   SET ACTIVE SAAT HALAMAN DIBUKA
   ========================================== */

window.dispatchEvent(new Event("scroll"));
/* ========================================== CERTIFICATE MODAL ========================================== */ const certificateModal = document.getElementById("certificateModal"); const certificateModalImage = document.getElementById("certificateModalImage"); const certificateModalClose = document.getElementById("certificateModalClose");
/* ========================================== OPEN MODAL ========================================== */ function openCertificate(src, alt) {
    certificateModalImage.src = src; certificateModalImage.alt = alt; certificateModal.classList.add("show");
    // Mencegah halaman di belakang modal ikut scroll
    document.body.style.overflow = "hidden";
}
     /* ========================================== CLOSE MODAL ========================================== */ function closeCertificate() { certificateModal.classList.remove("show"); document.body.style.overflow = ""; }
/* Klik tombol X */
certificateModalClose.addEventListener("click", closeCertificate);
/* ========================================== CLOSE KETIKA KLIK BACKGROUND ========================================== */
certificateModal.addEventListener("click", event => { if (event.target === certificateModal) { closeCertificate(); } }); /* ========================================== CLOSE DENGAN ESC ========================================== */
document.addEventListener("keydown", event => { if (event.key === "Escape" && certificateModal.classList.contains("show")) { closeCertificate(); } });

/* ==========================================
   CONTACT FORM / EMAILJS API
   ========================================== */
const emailForm = document.getElementById("emailForm");
const emailSubmitButton = document.getElementById("emailSubmitButton");
const emailFormStatus = document.getElementById("emailFormStatus");

emailForm.addEventListener("submit", async event => {
    event.preventDefault();
    emailFormStatus.textContent = "Mengirim pesan...";
    emailFormStatus.removeAttribute("data-state");
    emailSubmitButton.disabled = true;

    const formData = new FormData(emailForm);

    try {
        const response = await fetch("/api/send-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: formData.get("name"),
                email: formData.get("email"),
                message: formData.get("message")
            })
        });

        if (!response.ok) {
            throw new Error("Email service returned an error.");
        }

        emailForm.reset();
        emailFormStatus.textContent = "Pesan berhasil dikirim. Terima kasih telah menghubungi saya!";
        emailFormStatus.dataset.state = "success";
    } catch (error) {
        emailFormStatus.textContent = "Pesan belum dapat dikirim. Silakan coba lagi atau hubungi saya melalui email.";
        emailFormStatus.dataset.state = "error";
        console.error("Contact form submission failed:", error);
    } finally {
        emailSubmitButton.disabled = false;
    }
});
