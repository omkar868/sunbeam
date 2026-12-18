const navItems = [
    ["Home", "index.html", "home"],
    ["About Us", "about.html", "about"],
    ["Courses", "courses.html", "courses"],
    ["Admission", "admission.html", "admission"],
    ["Contact", "contact.html", "contact"]
];

function header() {
    const page = document.body.dataset.page || "home";

    return `
        <div class="topbar">
            <div class="container">
                <span>✦ Empowering careers through quality IT education</span>
                <span>
                    <a href="tel:+918282829806">☎ +91 82828 29806</a>
                    &nbsp; | &nbsp;
                    <a href="mailto:siit@sunbeaminfo.com">✉ siit@sunbeaminfo.com</a>
                </span>
            </div>
        </div>

        <header class="navbar">
            <div class="container nav-inner">

                <a class="brand" href="index.html">
                    <span class="brand-mark">S</span>
                    <span>
                        Sunbeam Institute
                        <small>of Information Technology</small>
                    </span>
                </a>

                <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">
                    ☰
                </button>

                <nav class="nav-links">
                    ${navItems.map(([label, url, key]) =>
                        `<a class="${page === key ? 'active' : ''}" href="${url}">${label}</a>`
                    ).join("")}
                    <a href="login.html">Login</a>
                </nav>

                <div class="nav-actions">
                    <a class="btn btn-outline" href="login.html">Student Login</a>
                    <a class="btn btn-primary" href="admission.html">Apply Now ↗</a>
                </div>

            </div>
        </header>
    `;
}

function footer() {
    return `
        <footer class="footer">
            <div class="container">
                <div class="footer-grid">

                    <div>
                        <a class="brand" href="index.html">
                            <span class="brand-mark">S</span>
                            <span>
                                Sunbeam Institute
                                <small>of Information Technology</small>
                            </span>
                        </a>

                        <p style="margin-top:20px">
                            Building future-ready technology professionals through practical learning,
                            expert guidance and career-focused training.
                        </p>
                    </div>

                    <div>
                        <h3>Explore</h3>
                        <div class="footer-links">
                            <a href="about.html">About Sunbeam</a>
                            <a href="courses.html">Our Courses</a>
                            <a href="admission.html">Admissions</a>
                            <a href="contact.html">Contact Us</a>
                        </div>
                    </div>

                    <div>
                        <h3>Student Corner</h3>
                        <div class="footer-links">
                            <a href="login.html">Student Login</a>
                            <a href="register.html">Create Account</a>
                            <a href="admission.html">Apply for a Course</a>
                            <a href="https://www.sunbeaminfo.com/" target="_blank" rel="noopener">
                                Official Website ↗
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3>Get in touch</h3>
                        <p>Sunbeam Institute, Pune, Maharashtra, India</p>
                        <p>
                            +91 82828 29806<br>
                            siit@sunbeaminfo.com
                        </p>
                        <p>
                            Mon–Fri: 9 AM – 6 PM<br>
                            Saturday: 9 AM – 5 PM
                        </p>
                    </div>

                </div>

                <div class="footer-bottom">
                    <span>
                        © <span id="year"></span> Sunbeam Institute of Information Technology.
                        Academic project website.
                    </span>

                    <span>
                        Designed for learning • Built with HTML, CSS & JavaScript
                    </span>
                </div>

            </div>
        </footer>

        <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `;
}

document.addEventListener("DOMContentLoaded", () => {

    const mount = document.querySelector("#site-header");

    if (mount) {
        mount.innerHTML = header();
    }

    const foot = document.querySelector("#site-footer");

    if (foot) {
        foot.innerHTML = footer();
    }

    const y = document.querySelector("#year");

    if (y) {
        y.textContent = new Date().getFullYear();
    }

    const toggle = document.querySelector(".menu-toggle");
    const links = document.querySelector(".nav-links");

    if (toggle && links) {
        toggle.addEventListener("click", () => {
            let open = links.classList.toggle("open");

            toggle.setAttribute("aria-expanded", String(open));
            toggle.textContent = open ? "✕" : "☰";
        });
    }

    document.querySelectorAll("[data-course]").forEach(el =>
        el.addEventListener("click", () => {
            localStorage.setItem("sunbeam_selected_course", el.dataset.course);
        })
    );

    document.querySelectorAll("form[data-local-form]").forEach(form =>
        form.addEventListener("submit", e => {

            e.preventDefault();

            if (!form.reportValidity()) return;

            const type = form.dataset.localForm;
            const data = Object.fromEntries(new FormData(form).entries());

            if (type === "register") {

                if (data.password !== data.confirmPassword) {
                    showToast("Passwords do not match. Please try again.");
                    return;
                }

                if (data.password.length < 6) {
                    showToast("Please use a password with at least 6 characters.");
                    return;
                }

                const users = JSON.parse(localStorage.getItem("sunbeam_users") || "[]");

                if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
                    showToast("An account with this email already exists.");
                    return;
                }

                users.push({
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    password: data.password,
                    createdAt: new Date().toISOString()
                });

                localStorage.setItem("sunbeam_users", JSON.stringify(users));

                form.reset();

                showToast("Account created successfully. You can now log in.");

                setTimeout(() => location.href = "login.html", 1200);

            } else if (type === "login") {

                const users = JSON.parse(localStorage.getItem("sunbeam_users") || "[]");

                const user = users.find(u =>
                    u.email.toLowerCase() === data.email.toLowerCase() &&
                    u.password === data.password
                );

                if (!user) {
                    showToast("Email or password is incorrect. Register first if you are new.");
                    return;
                }

                localStorage.setItem("sunbeam_session", JSON.stringify({
                    name: user.name,
                    email: user.email,
                    loginAt: new Date().toISOString()
                }));

                showToast("Welcome back, " + user.name + "!");

                setTimeout(() => location.href = "index.html", 900);

            } else {

                const key = type === "admission"
                    ? "sunbeam_admission_submissions"
                    : "sunbeam_contact_messages";

                const list = JSON.parse(localStorage.getItem(key) || "[]");

                list.push({
                    ...data,
                    submittedAt: new Date().toISOString()
                });

                localStorage.setItem(key, JSON.stringify(list));

                form.reset();

                showToast(
                    type === "admission"
                        ? "Your admission enquiry has been saved. Our team will contact you."
                        : "Thank you! Your message has been saved successfully."
                );
            }
        })
    );

    const selected = localStorage.getItem("sunbeam_selected_course");
    const courseSelect = document.querySelector("#course");

    if (selected && courseSelect) {
        courseSelect.value = selected;
        localStorage.removeItem("sunbeam_selected_course");
    }

});

function showToast(message) {

    const t = document.querySelector("#toast");

    if (!t) {
        alert(message);
        return;
    }

    t.textContent = message;
    t.classList.add("show");

    clearTimeout(window.__toastTimer);

    window.__toastTimer = setTimeout(
        () => t.classList.remove("show"),
        3500
    );
}