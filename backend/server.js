/**
 * فایل بک‌اند (Back-end) پورتفولیو DrWebPro
 * نوشته‌شده با Node.js و فریم‌ورک Express برای دریافت و اعتبارسنجی امن پیام‌های فرم تماس.
 * نحوه اجرا:
 * 1) npm init -y
 * 2) npm install express cors
 * 3) node backend/server.js
 */
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// میان‌افزارها (Middlewares)
app.use(cors()); // اجازه ارتباط بین فرانت‌اند و بک‌اند
app.use(express.json()); // پردازش داده‌های JSON ورودی

/**
 * مسیر API برای دریافت پیام‌های فرم تماس
 * POST /api/contact
 */
app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;

    // اعتبارسنجی سمت سرور
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            error: "All fields (name, email, message) are required."
        });
    }

    // ثبت پیام در کنسول سرور (اینجا می‌توانید به دیتابیس یا سرویس ایمیل مثل Nodemailer متصل شوید)
    console.log("📩 پیام جدید دریافت شد (New Contact Message):");
    console.log(`نام: ${name} | ایمیل: ${email}`);
    console.log(`پیام: ${message}`);
    console.log("--------------------------------------------------");

    return res.status(200).json({
        success: true,
        message: "Message received successfully by DrWebPro server."
    });
});

// راه‌اندازی سرور روی پورت مشخص‌شده
app.listen(PORT, () => {
    console.log(`🚀 سرور بک‌اند DrWebPro در آدرس http://localhost:${PORT} در حال اجراست.`);
});