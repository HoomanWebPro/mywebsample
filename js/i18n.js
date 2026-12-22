/**
 * فایل مدیریت دوزبانه (FA / EN) برای پورتفولیوی DrWebPro
 * این فایل تمامی متون فارسی و معادل‌های انگلیسی Native را نگهداری می‌کند
 * و جهت صفحه (dir) را به صورت خودکار تغییر می‌دهد.
 */
const translations = {
    fa: {
        page_title: "DrWebPro | طراح سایت فول‌استک و برنامه‌نویس تحت ویندوز",
        nav_home: "خانه",
        nav_about: "درباره من و تخصص‌ها",
        nav_portfolio: "نمونه‌کارها",
        nav_services: "خدمات",
        nav_contact: "تماس با من",
        hero_badge: "پورتفولیوی تعاملی و سه‌بعدی",
        hero_title_1: "تلفیق هنر",
        hero_title_2: "وب فول‌استک",
        hero_title_3: "و قدرت برنامه‌نویسی تحت ویندوز",
        hero_subtitle: "من DrWebPro هستم؛ خلق‌کننده وب‌سایت‌های مدرن، سریع و سئومحور و نرم‌افزارهای اختصاصی ویندوز با معماری تمیز و استاندارد جهانی.",
        hero_cta_portfolio: "مشاهده نمونه‌کارها",
        hero_cta_contact: "شروع همکاری",
        scroll_hint: "اسکرول کنید",
        about_title: "درباره من و تخصص‌ها",
        about_desc: "با بیش از ۱۰ سال سابقه کار و تدریس موفق در زمینه طراحی وب فول‌استک و برنامه‌نویسی تحت ویندوز، تمرکز من روی خلق نرم‌افزارهایی است که هم از نظر بصری چشم‌گیر باشند و هم از نظر فنی مقیاس‌پذیر و امن.",
        skill_web_title: "طراحی وب فول‌استک",
        skill_web_desc: "ساخت رابط‌های کاربری واکنش‌گرا، انیمیشن‌های سه‌بعدی، بک‌اند قدرتمند و سئوی تکنیکال با بیش از یک دهه تجربه.",
        skill_win_title: "برنامه‌نویسی تحت ویندوز و سیستم‌ها",
        skill_win_desc: "توسعه نرم‌افزارهای دسکتاپ سریع، امن و کاربردی و ابزارهای اتوماسیون با استانداردهای روز مهندسی نرم‌افزار.",
        portfolio_title: "نمونه‌کارهای منتخب",
        portfolio_desc: "گزیده‌ای از پروژه‌های وب و دسکتاپ که با تمرکز بر سرعت، امنیت و تجربه کاربری بی‌نقص طراحی شده‌اند.",
        filter_all: "همه پروژه‌ها",
        filter_web: "وب فول‌استک",
        filter_win: "نرم‌افزار ویندوز",
        cat_web: "وب فول‌استک",
        cat_win: "نرم‌افزار ویندوز",
        proj1_title: "فروشگاه هوشمند و سه‌بعدی",
        proj1_desc: "پلتفرم فروشگاهی با سرعت بارگذاری بالا، سبد خرید زنده و بهینه‌سازی کامل برای موتورهای جستجو.",
        proj2_title: "سیستم جامع حسابداری و انبار",
        proj2_desc: "نرم‌افزار دسکتاپ تحت ویندوز با گزارش‌گیری لحظه‌ای، پشتیبانی از بارکدخوان و پایگاه‌داده SQL Server.",
        proj3_title: "پرتال مدیریت کلینیک و نوبت‌دهی",
        proj3_desc: "سامانه آنلاین رزرو نوبت، پرونده الکترونیک و پنل مدیریت کاملاً واکنش‌گرا برای موبایل و دسکتاپ.",
        services_title: "خدمات من",
        srv1_title: "طراحی سایت اختصاصی",
        srv1_desc: "از سایت‌های معرفی شرکتی و پورتفولیو تا فروشگاه‌های اینترنتی با UI/UX منحصربه‌فرد و واکنش‌گرایی کامل.",
        srv2_title: "توسعه نرم‌افزار ویندوز",
        srv2_desc: "طراحی ابزارها و نرم‌افزارهای سازمانی مطابق با نیاز دقیق کسب‌وکار شما با پایداری و سرعت بالا.",
        srv3_title: "سئو و بهینه‌سازی",
        srv3_desc: "پیاده‌سازی اصول سئو تکنیکال، افزایش سرعت لود و آماده‌سازی سایت برای کسب رتبه‌های برتر گوگل.",
        contact_title: "آماده شروع یک پروژه فوق‌العاده هستید؟",
        contact_desc: "فرم زیر را پر کنید یا از طریق گیت‌هاب و ایمیل با من در ارتباط باشید. پیام شما مستقیماً به سرور اختصاصی ارسال می‌شود.",
        form_name: "نام و نام خانوادگی",
        form_email: "ایمیل",
        form_message: "توضیحات پروژه یا پیام شما",
        form_submit: "ارسال پیام",
        footer_copy: "© ۱۴۰۵ تمامی حقوق برای DrWebPro محفوظ است.",
        lang_btn: "EN"
    },
    en: {
        page_title: "DrWebPro | Full-Stack Web & Windows Software Developer",
        nav_home: "Home",
        nav_about: "About & Skills",
        nav_portfolio: "Portfolio",
        nav_services: "Services",
        nav_contact: "Contact",
        hero_badge: "Interactive 3D Portfolio",
        hero_title_1: "Blending the Art of",
        hero_title_2: "Full-Stack Web",
        hero_title_3: "with Windows Software Power",
        hero_subtitle: "I am DrWebPro — crafting modern, ultra-fast, SEO-driven web applications and custom Windows desktop software with clean, scalable architecture.",
        hero_cta_portfolio: "View Portfolio",
        hero_cta_contact: "Start a Project",
        scroll_hint: "Scroll Down",
        about_title: "About Me & Expertise",
        about_desc: "With over 10 years of professional experience and successful teaching in Full-Stack Web and Windows Software development, I craft systems that are visually stunning, scalable, and secure.",
        skill_web_title: "Full-Stack Web Development",
        skill_web_desc: "Building responsive interfaces, 3D WebGL animations, robust backends, and technical SEO backed by a decade of experience.",
        skill_win_title: "Windows & Systems Programming",
        skill_win_desc: "Engineering fast, secure, and practical desktop applications and automation tools using modern software standards.",
        portfolio_title: "Selected Works",
        portfolio_desc: "A curated collection of web and desktop projects built with speed, security, and seamless UX in mind.",
        filter_all: "All Projects",
        filter_web: "Full-Stack Web",
        filter_win: "Windows Apps",
        cat_web: "Full-Stack Web",
        cat_win: "Windows App",
        proj1_title: "Smart 3D E-Commerce",
        proj1_desc: "High-speed shopping platform featuring a live cart and comprehensive search engine optimization.",
        proj2_title: "Accounting & Inventory Suite",
        proj2_desc: "Windows desktop software with real-time reporting, barcode scanner support, and SQL Server.",
        proj3_title: "Clinic Booking Portal",
        proj3_desc: "Online appointment scheduling, electronic records, and a fully responsive admin dashboard.",
        services_title: "Services",
        srv1_title: "Custom Web Design",
        srv1_desc: "From corporate sites and portfolios to e-commerce stores with unique UI/UX and full responsiveness.",
        srv2_title: "Windows App Development",
        srv2_desc: "Tailor-made enterprise desktop software engineered for exact business workflows and stability.",
        srv3_title: "SEO & Performance",
        srv3_desc: "Implementing technical SEO, optimizing load speed, and preparing sites to rank at the top of Google.",
        contact_title: "Ready to Build Something Great?",
        contact_desc: "Fill out the form below or reach out via GitHub and email. Your message is sent securely to the backend server.",
        form_name: "Full Name",
        form_email: "Email Address",
        form_message: "Project Details or Message",
        form_submit: "Send Message",
        footer_copy: "© 2026 DrWebPro. All rights reserved.",
        lang_btn: "FA"
    }
};

// زبان پیش‌فرض سایت
let currentLang = "fa";

/**
 * تابع اعمال زبان جدید روی تمام عناصر دارای ویژگی data-i18n
 * @param {string} lang - کد زبان ('fa' یا 'en')
 */
function applyLanguage(lang) {
    currentLang = lang;
    const htmlRoot = document.getElementById("html-root");

    // تغییر جهت صفحه (راست‌به‌چپ یا چپ‌به‌راست)
    htmlRoot.setAttribute("lang", lang);
    htmlRoot.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");

    // تغییر عنوان صفحه برای سئو
    document.getElementById("page-title").textContent = translations[lang].page_title;

    // به‌روزرسانی متن تمامی المان‌های صفحه
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // تغییر متن دکمه سوییچ زبان در هدر
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = translations[lang].lang_btn;
}