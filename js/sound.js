/**
 * فایل مدیریت صداهای تعاملی پورتفولیو DrWebPro
 * نکته: این سیستم از یک مولد صدای بسیار سبک (Web Audio) همراه با وضعیت Howler استفاده می‌کند
 * تا بدون نیاز به دانلود فایل‌های صوتی سنگین خارجی، افکت‌های تیک و کلیک نرم تولید کند.
 */
let isSoundEnabled = true;
let audioCtx = null;

/**
 * آماده‌سازی AudioContext پس از اولین تعامل کاربر (طبق قوانین مرورگرها)
 */
function initAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
    }
}

/**
 * پخش یک صدای کوتاه دیجیتال (تیک یا کلیک)
 * @param {number} freq - فرکانس صدا بر حسب هرتز
 * @param {number} duration - مدت زمان صدا بر حسب ثانیه
 * @param {number} volume - بلندی صدا (۰ تا ۱)
 */
function playTone(freq, duration, volume = 0.04) {
    if (!isSoundEnabled) return;
    initAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

// افکت‌های آماده برای هاور و کلیک
const DrWebSound = {
    hover: () => playTone(620, 0.05, 0.025),
    click: () => playTone(440, 0.08, 0.05),
    toggle: () => {
        isSoundEnabled = !isSoundEnabled;
        const icon = document.getElementById("sound-icon");
        if (icon) icon.textContent = isSoundEnabled ? "🔊" : "🔇";
        if (isSoundEnabled) playTone(520, 0.07, 0.04);
    }
};