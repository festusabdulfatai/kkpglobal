const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

// Insert the genuine official ManTalk Google Form URL here when KKP supplies it.
// Leave null until that URL is confirmed: the page will remain without a false application button.
const MANTALK_APPLICATION_URL = null;

const mantalkApplication = document.querySelector("[data-mantalk-application]");
if (mantalkApplication && MANTALK_APPLICATION_URL) {
  mantalkApplication.replaceChildren();
  const applicationLink = document.createElement("a");
  applicationLink.className = "button";
  applicationLink.href = MANTALK_APPLICATION_URL;
  applicationLink.target = "_blank";
  applicationLink.rel = "noopener noreferrer";
  applicationLink.textContent = "Apply for ManTalk";
  mantalkApplication.append(applicationLink);
}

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
  const programmesLink = mainNav.querySelector('a[href="programmes.html"]');
  if (programmesLink && !mainNav.querySelector('a[href="mantalk/"], a[href="./"]')) {
    const mantalkLink = document.createElement("a");
    mantalkLink.href = "mantalk/";
    mantalkLink.textContent = "ManTalk";
    programmesLink.after(mantalkLink);
  }

  const aboutLink = mainNav.querySelector('a[href="about.html"]');
  if (aboutLink && !mainNav.querySelector('a[href="journey.html"]')) {
    const journeyLink = document.createElement("a");
    journeyLink.href = "journey.html";
    journeyLink.textContent = "Our Journey";
    aboutLink.after(journeyLink);
  }

  const eventsLink = mainNav.querySelector('a[href="events.html"]');
  if (eventsLink) {
    const galleryLink = document.createElement("a");
    galleryLink.href = "gallery.html";
    galleryLink.textContent = "Gallery";
    eventsLink.after(galleryLink);
  }

  const resourcesLink = mainNav.querySelector('a[href="resources.html"]');
  if (resourcesLink && !mainNav.querySelector('a[href="books.html"]')) {
    const booksLink = document.createElement("a");
    booksLink.href = "books.html";
    booksLink.textContent = "Books";
    resourcesLink.after(booksLink);
  }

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

const galleryContainer = document.querySelector("[data-gallery]");
if (galleryContainer) {
  const galleryStatus = document.querySelector("[data-gallery-status]");

  fetch("gallery-data.json")
    .then((response) => {
      if (!response.ok) throw new Error(`Gallery data request failed: ${response.status}`);
      return response.json();
    })
    .then((items) => {
      items.forEach((item) => {
        const section = galleryContainer.querySelector(`[data-gallery-category="${item.category}"]`);
        if (!section) throw new Error(`Missing gallery section: ${item.category}`);
        let grid = section.querySelector(".gallery-grid");
        if (!grid) {
          grid = document.createElement("div");
          grid.className = "gallery-grid";
          section.append(grid);
        }

        const figure = document.createElement("figure");
        figure.className = `gallery-card${item.category === "Flyers & ministry materials" ? " gallery-card--flyer" : ""}`;

        const image = document.createElement("img");
        image.src = item.src;
        image.alt = item.alt;
        image.loading = "lazy";
        image.decoding = "async";

        const link = document.createElement("a");
        link.href = item.src;
        link.setAttribute("aria-label", `Open full-size image: ${item.alt}`);
        link.title = item.caption;
        link.append(image);
        figure.append(link);
        const caption = document.createElement("figcaption");
        caption.textContent = item.caption;
        figure.append(caption);
        grid.append(figure);
      });

      if (galleryStatus) galleryStatus.textContent = `${items.length} moments and materials from the KKP journey.`;
    })
    .catch((error) => {
      console.error("Unable to load the KKP image gallery.", error);
      if (galleryStatus) galleryStatus.textContent = "The gallery could not be loaded. Please try again later.";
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
