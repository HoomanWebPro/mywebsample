/**
 * فایل منطق اصلی رابط کاربری DrWebPro
 * شامل: منوی همبرگری، سوییچ زبان، فیلتر نمونه‌کارها، صداها و اتصال فرم تماس به بک‌اند
 */
document.addEventListener("DOMContentLoaded", () => {
    // ۱. راه‌اندازی صحنه سه‌بعدی
    initThreeScene();

    // ۲. اتصال رویدادهای صوتی به دکمه‌ها و لینک‌ها
    document.querySelectorAll(".sound-hover").forEach((el) => {
        el.addEventListener("mouseenter", () => DrWebSound.hover());
    });
    document.querySelectorAll(".sound-click").forEach((el) => {
        el.addEventListener("click", () => DrWebSound.click());
    });

    const soundToggleBtn = document.getElementById("sound-toggle");
    if (soundToggleBtn) {
        soundToggleBtn.addEventListener("click", () => DrWebSound.toggle());
    }

    // ۳. سوییچ دوزبانه (FA / EN)
    const langToggleBtn = document.getElementById("lang-toggle");
    if (langToggleBtn) {
        langToggleBtn.addEventListener("click", () => {
            const nextLang = currentLang === "fa" ? "en" : "fa";
            applyLanguage(nextLang);
        });
    }

    // ۴. منوی همبرگری موبایل
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("active");
            mobileMenuBtn.setAttribute("aria-expanded", isOpen);
            mobileMenu.setAttribute("aria-hidden", !isOpen);
        });

        // بستن منو پس از کلیک روی هر لینک در موبایل
        document.querySelectorAll(".mobile-nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    // ۵. فیلتر هوشمند نمونه‌کارها
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");
            projectCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                if (filterValue === "all" || filterValue === category) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    // ۶. ارسال فرم تماس به بک‌اند (Node.js / Express)
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const formData = {
                name: document.getElementById("name").value.trim(),
                email: document.getElementById("email").value.trim(),
                message: document.getElementById("message").value.trim()
            };

            if (!formData.name || !formData.email || !formData.message) {
                formStatus.style.color = "#FF5D6C";
                formStatus.textContent = currentLang === "fa"
                    ? "لطفاً تمام فیلدها را تکمیل کنید."
                    : "Please fill out all fields.";
                return;
            }

            formStatus.style.color = "#BFE8DF";
            formStatus.textContent = currentLang === "fa" ? "در حال ارسال..." : "Sending...";

            try {
                // ارسال درخواست POST به سرور بک‌اند
                const response = await fetch("http://localhost:3000/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    formStatus.style.color = "#BFE8DF";
                    formStatus.textContent = currentLang === "fa"
                        ? "پیام شما با موفقیت ارسال شد!"
                        : "Your message has been sent successfully!";
                    contactForm.reset();
                } else {
                    throw new Error("Server error");
                }
            } catch (err) {
                // پیام دوستانه در صورت اجرای استاتیک روی GitHub Pages
                formStatus.style.color = "#FF5D6C";
                formStatus.textContent = currentLang === "fa"
                    ? "سرور بک‌اند متصل نیست. می‌توانید از طریق ایمیل hooman.salehy@gmail.com در ارتباط باشید."
                    : "Backend server is offline. Please email hooman.salehy@gmail.com directly.";
            }
        });
    }
});