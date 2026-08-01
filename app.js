// ===========================
// رزومه علی امینی
// app.js
// ===========================

// انتخاب فرم
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

// ثبت فرم
form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const university = document.getElementById("university").value.trim();

    if (name === "" || email === "") {
        message.style.color = "red";
        message.innerHTML = "لطفاً تمام اطلاعات را وارد کنید.";
        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.style.color = "red";
        message.innerHTML = "ایمیل معتبر نیست.";
        return;
    }

    message.style.color = "green";
    message.innerHTML =
        "✅ ثبت نام با موفقیت انجام شد.<br>" +
        "نام: " + name +
        "<br>دانشگاه: " + university;

    form.reset();

});

// ===========================
// نمایش تاریخ امروز
// ===========================

const today = new Date();

console.log(
    "Today : " +
    today.toLocaleDateString()
);

// ===========================
// خوش آمدگویی
// ===========================

window.onload = function () {

    console.log("Welcome Ali Amini");

};

// ===========================
// دکمه بازگشت به بالا
// ===========================

const topButton = document.createElement("button");

topButton.innerHTML = "⬆";

topButton.id = "topBtn";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.left = "20px";
topButton.style.width = "45px";
topButton.style.height = "45px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#0077ff";
topButton.style.color = "#fff";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.fontSize = "20px";

window.onscroll = function () {

    if (document.documentElement.scrollTop > 250) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

};

topButton.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// ===========================
// افکت ورود بخش‌ها
// ===========================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

});

sections.forEach((section) => {

    section.style.opacity = "0";

    section.style.transform = "translateY(40px)";

    section.style.transition = "1s";

    observer.observe(section);

});