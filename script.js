const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

const skipLink = document.createElement("a");
skipLink.className = "skip-link";
skipLink.href = "#main-content";
skipLink.textContent = "Skip to main content";
document.body.prepend(skipLink);

const main = document.querySelector("main");
if (main) {
  main.id = "main-content";
  main.setAttribute("tabindex", "-1");
}

document.querySelectorAll("img").forEach((image) => {
  if (image.closest(".brand")) return;
  if (!image.hasAttribute("loading")) image.setAttribute("loading", "lazy");
  if (!image.hasAttribute("decoding")) image.setAttribute("decoding", "async");
});

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
      navToggle.focus();
    }
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll("[data-mail-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = data.get("subject") || "Website enquiry";
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      "",
      data.get("message")
    ].join("\n");

    const status = form.querySelector(".form-status");
    if (status) status.textContent = "Opening your email application. If it does not open, email kingkingsandpriests@gmail.com.";
    window.location.href = `mailto:kingkingsandpriests@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
