document.addEventListener("DOMContentLoaded", function () {

    console.log("🔥 JAVASCRIPT LOADED SUCCESSFULLY");

    // ================= NOTIFICATION SYSTEM =================
    const notifContainer = document.createElement("div");

    notifContainer.style.position = "fixed";
    notifContainer.style.top = "20px";
    notifContainer.style.left = "50%";
    notifContainer.style.transform = "translateX(-50%)";
    notifContainer.style.zIndex = "9999";

    document.body.appendChild(notifContainer);

    function showNotification(message, type = "info") {

        const notif = document.createElement("div");

        notif.textContent = message;

        notif.style.marginBottom = "10px";
        notif.style.padding = "12px 18px";
        notif.style.borderRadius = "8px";
        notif.style.color = "white";
        notif.style.fontSize = "14px";
        notif.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
        notif.style.transition = "0.3s ease";

        if (type === "success") notif.style.background = "#2ecc71";
        else if (type === "error") notif.style.background = "#e74c3c";
        else notif.style.background = "#3498db";

        notifContainer.appendChild(notif);

        setTimeout(() => {
            notif.style.opacity = "0";
            setTimeout(() => notif.remove(), 300);
        }, 3000);
    }

    // ================= MODAL =================
    function showWelcomeModal(message, onConfirm) {

        const overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,0.6)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.zIndex = "10000";

        const box = document.createElement("div");
        box.style.background = "white";
        box.style.padding = "25px";
        box.style.borderRadius = "12px";
        box.style.textAlign = "center";
        box.style.width = "300px";

        const text = document.createElement("p");
        text.textContent = message;
        text.style.marginBottom = "20px";

        const btn = document.createElement("button");
        btn.textContent = "OK";
        btn.style.padding = "10px 20px";
        btn.style.border = "none";
        btn.style.borderRadius = "8px";
        btn.style.background = "#3498db";
        btn.style.color = "white";

        btn.onclick = function () {
            overlay.remove();
            if (onConfirm) onConfirm();
        };

        box.appendChild(text);
        box.appendChild(btn);
        overlay.appendChild(box);
        document.body.appendChild(overlay);
    }

    // ================= DARK MODE =================
    window.toggleDarkMode = function () {
        document.body.classList.toggle("dark-mode");
        showNotification("Dark mode toggled", "info");
    };

    // ================= SIGNUP PAGE =================
    const form = document.getElementById("signupForm");

    if (form) {

        showWelcomeModal("Welcome to Richfield Connect. Click OK to continue.", function () {
            console.log("User accepted welcome modal");
        });

        form.addEventListener("submit", function (e) {

            let student = document.getElementById("studentNumber").value;
            let email = document.getElementById("email").value;
            let password = document.getElementById("password").value;
            let confirmPassword = document.getElementById("confirmPassword").value;

            if (student.length !== 6 || isNaN(student)) {
                showNotification("Invalid student number", "error");
                e.preventDefault();
                return;
            }

            if (!email.includes("@") || !email.includes(".")) {
                showNotification("Invalid email", "error");
                e.preventDefault();
                return;
            }

            if (password.length < 8) {
                showNotification("Password too short", "error");
                e.preventDefault();
                return;
            }

            if (password !== confirmPassword) {
                showNotification("Passwords do not match", "error");
                e.preventDefault();
                return;
            }

            showNotification("Registration successful!", "success");
        });
    }

    // ================= LIKE & DELETE =================
    document.addEventListener("click", function (e) {

        if (e.target.closest(".like-btn")) {
            let span = e.target.closest(".like-btn").querySelector("span");

            if (span) {
                span.textContent = parseInt(span.textContent) + 1;
                showNotification("Liked!", "success");
            }
        }

        if (e.target.closest(".delete-btn")) {
            e.target.closest(".post")?.remove();
            showNotification("Post deleted", "error");
        }
    });

});