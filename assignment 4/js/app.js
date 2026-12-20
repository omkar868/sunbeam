document.addEventListener("DOMContentLoaded", function () {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".main-nav");

    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            nav.classList.toggle("open");
            toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
        });
    }

    document.querySelectorAll("form[data-demo-form]").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!form.reportValidity()) return;

            if (form.id === "registerForm") {
                const password = form.querySelector("#password");
                const confirmPassword = form.querySelector("#confirmPassword");
                if (password && confirmPassword && password.value !== confirmPassword.value) {
                    confirmPassword.setCustomValidity("Passwords do not match.");
                    confirmPassword.reportValidity();
                    confirmPassword.setCustomValidity("");
                    return;
                }
            }

            const message = form.querySelector(".notice");
            if (message) {
                message.textContent = "Thank you! Your form has been validated. This demo website does not send data to a server.";
                message.classList.add("show");
            }
            form.reset();
        });
    });
});
