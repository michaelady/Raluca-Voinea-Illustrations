import { applyLanguage, getLanguage, initLanguageSwitcher, t } from "./i18n.js";
import { bindLanguagePreferenceClicks, maybeRedirectByLocale } from "./geo-lang.js";

initLanguageSwitcher();
bindLanguagePreferenceClicks();
maybeRedirectByLocale();

const header = document.querySelector("[data-header]");
const dockLinks = document.querySelectorAll("[data-dock-link]");
const pieces = document.querySelectorAll(".piece");
const lightboxDialog = document.querySelector("[data-lightbox-dialog]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxTitle = document.querySelector("[data-lightbox-title]");
const lightboxMeta = document.querySelector("[data-lightbox-meta]");
const lightboxCount = document.querySelector("[data-lightbox-count]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
const lightboxPrev = document.querySelector("[data-lightbox-prev]");
const lightboxNext = document.querySelector("[data-lightbox-next]");
const form = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");
const subjectLinks = document.querySelectorAll(".subject-nav a");
const subjectBlocks = document.querySelectorAll(".subject-block");

const isGalleryPage = document.body.classList.contains("page-gallery");
const sections = [
  { id: "home", el: document.querySelector("#top") },
  { id: "collab", el: document.querySelector("#services") },
  { id: "about", el: document.querySelector("#about") },
  { id: "contact", el: document.querySelector("#contact") },
].filter((item) => item.el);

const lightboxItems = [...document.querySelectorAll("[data-lightbox]")];
let lightboxIndex = 0;
let touchStartX = 0;
let touchStartY = 0;

function onScroll() {
  if (!document.body.classList.contains("page-gallery")) {
    header?.classList.toggle("is-scrolled", window.scrollY > 16);
  }
  updateActiveDock();
  updateActiveSubject();
}

function updateActiveDock() {
  if (!dockLinks.length) return;

  let activeId = isGalleryPage ? "gallery" : "home";
  if (!isGalleryPage && sections.length) {
    const marker = window.scrollY + window.innerHeight * 0.35;
    for (const section of sections) {
      if (marker >= section.el.offsetTop) activeId = section.id;
    }
  }

  dockLinks.forEach((link) => {
    const id = link.getAttribute("data-dock-id") ?? "";
    const active = id === activeId;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", id === "gallery" || id === "home" ? "page" : "true");
    else link.removeAttribute("aria-current");
  });
}

function updateActiveSubject() {
  if (!subjectLinks.length || !subjectBlocks.length) return;
  const headerH = header?.getBoundingClientRect().height ?? 64;
  const chipBar = document.querySelector(".subject-nav-bar");
  const chipH = chipBar?.getBoundingClientRect().height ?? 52;
  const marker = headerH + chipH + 120;
  let activeId = subjectBlocks[0].id;
  for (const block of subjectBlocks) {
    if (block.getBoundingClientRect().top <= marker) activeId = block.id;
  }
  subjectLinks.forEach((link) => {
    const href = link.getAttribute("href") ?? "";
    const active = href === `#${activeId}`;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
);

pieces.forEach((piece) => observer.observe(piece));

function lightboxData(trigger) {
  const image = trigger.querySelector("img");
  const title =
    trigger.getAttribute("data-title")?.trim() ||
    trigger.querySelector(".piece-title")?.textContent?.trim() ||
    image?.alt ||
    "";
  const tagKey = trigger.getAttribute("data-tag");
  const tag =
    (tagKey ? t(tagKey) : "") ||
    trigger.querySelector(".piece-tag")?.textContent?.trim() ||
    "";
  const note = trigger.getAttribute("data-note")?.trim() ?? "";
  return {
    src: image?.currentSrc || image?.src || "",
    alt: image?.alt || title,
    title,
    meta: [tag, note].filter(Boolean).join(" · "),
  };
}

function renderLightbox(index) {
  if (!lightboxItems.length || !lightboxImage || !lightboxTitle || !lightboxMeta || !lightboxCount) return;
  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const data = lightboxData(lightboxItems[lightboxIndex]);
  lightboxImage.src = data.src;
  lightboxImage.alt = data.alt;
  lightboxTitle.textContent = data.title;
  lightboxMeta.textContent = data.meta;
  lightboxCount.textContent = t("lightboxCount", {
    current: String(lightboxIndex + 1),
    total: String(lightboxItems.length),
  });
}

function openLightbox(index) {
  if (!lightboxDialog) return;
  renderLightbox(index);
  if (!lightboxDialog.open) lightboxDialog.showModal();
  document.body.classList.add("lightbox-open");
}

function stepLightbox(delta) {
  renderLightbox(lightboxIndex + delta);
}

lightboxItems.forEach((trigger, index) => {
  trigger.addEventListener("click", () => openLightbox(index));
});

lightboxClose?.addEventListener("click", () => lightboxDialog?.close());
lightboxDialog?.addEventListener("close", () => {
  document.body.classList.remove("lightbox-open");
});
lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
lightboxNext?.addEventListener("click", () => stepLightbox(1));

lightboxDialog?.addEventListener("click", (event) => {
  if (event.target === lightboxDialog) lightboxDialog.close();
});

lightboxDialog?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    stepLightbox(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    stepLightbox(1);
  }
});

function rememberSwipeStart(x, y) {
  touchStartX = x;
  touchStartY = y;
}

function finishSwipe(x, y) {
  const dx = x - touchStartX;
  const dy = y - touchStartY;
  if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
  stepLightbox(dx < 0 ? 1 : -1);
}

lightboxDialog?.addEventListener(
  "touchstart",
  (event) => {
    const touch = event.changedTouches[0];
    rememberSwipeStart(touch.clientX, touch.clientY);
  },
  { passive: true }
);

lightboxDialog?.addEventListener(
  "touchend",
  (event) => {
    const touch = event.changedTouches[0];
    finishSwipe(touch.clientX, touch.clientY);
  },
  { passive: true }
);

lightboxDialog?.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse") return;
  rememberSwipeStart(event.clientX, event.clientY);
});

lightboxDialog?.addEventListener("pointerup", (event) => {
  if (event.pointerType === "mouse") return;
  finishSwipe(event.clientX, event.clientY);
});

const FORMSUBMIT_FORM_ID = "b989e55e267146abc54d97b5e2276618";
const CONTACT_INBOXES = [
  "raluca_voinea@outlook.com",
  "ralucapopescudumitrescu@gmail.com",
];
const FORMSUBMIT_ENDPOINTS = [FORMSUBMIT_FORM_ID, ...CONTACT_INBOXES];

function showFormNote(kind, html) {
  if (!formNote) return;
  formNote.hidden = false;
  formNote.classList.toggle("is-error", kind === "error");
  formNote.innerHTML = html;
}

function mailtoFallback(name, email, project, message) {
  const inbox = CONTACT_INBOXES[0];
  const subject = encodeURIComponent(t("formMailtoSubject", { project }));
  const body = encodeURIComponent(t("formMailtoBody", { name, project, email, message }));
  return t("formMailto", {
    mailto: `mailto:${inbox}?subject=${subject}&body=${body}`,
    inbox,
  });
}

function isFormSubmitSuccess(result) {
  return result?.success === true || result?.success === "true";
}

async function sendToInbox(inbox, payload) {
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(inbox)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: new URLSearchParams(payload),
  });
  const raw = await response.text();
  let result = {};
  try {
    result = JSON.parse(raw);
  } catch {
    const error = new Error(`Could not send to ${inbox}`);
    error.network = true;
    throw error;
  }
  if (!isFormSubmitSuccess(result)) {
    const detail = String(result?.message || `Could not send to ${inbox}`);
    const error = new Error(detail);
    error.activation = /activat|confirm|verify/i.test(detail);
    throw error;
  }
  return result;
}

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const project = String(data.get("project") || "").trim();
  const message = String(data.get("message") || "").trim();
  const honeypot = String(data.get("_honey") || "").trim();
  const submitButton = form.querySelector("[data-submit-button]");

  if (!name || !email || !project || !message) {
    showFormNote("error", t("formIncomplete"));
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showFormNote("error", t("formInvalidEmail"));
    return;
  }

  if (honeypot) {
    showFormNote("success", t("formHoneypot", { name }));
    form.reset();
    applyLanguage(getLanguage());
    return;
  }

  const payload = {
    name,
    email,
    project,
    message,
    language: t("languageName"),
    _replyto: email,
    _subject: t("formMailtoSubject", { project }),
    _template: "table",
    _captcha: "false",
  };

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = t("formSending");
  }
  showFormNote("success", t("formSendingNote"));

  try {
    const results = await Promise.allSettled(FORMSUBMIT_ENDPOINTS.map((inbox) => sendToInbox(inbox, payload)));
    const sent = results.filter((result) => result.status === "fulfilled");
    const failed = results.filter((result) => result.status === "rejected");

    if (sent.length > 0) {
      showFormNote("success", t("formThanks", { name, email }));
      form.reset();
      applyLanguage(getLanguage());
      return;
    }

    const activationNeeded = failed.some((result) => result.reason?.activation);
    if (activationNeeded) {
      showFormNote(
        "error",
        t("formActivation") + mailtoFallback(name, email, project, message)
      );
      return;
    }

    const networkFailure = failed.some((result) => result.reason?.network);
    if (networkFailure) {
      form.submit();
      return;
    }

    showFormNote("error", t("formFailed") + mailtoFallback(name, email, project, message));
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = t("formSubmit");
    }
  }
});

subjectLinks.forEach((link) => {
  link.addEventListener("click", () => {
    window.setTimeout(updateActiveSubject, 80);
    window.setTimeout(updateActiveSubject, 420);
  });
});

document.querySelector(".subject-nav")?.scrollTo({ left: 0 });

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("hashchange", updateActiveSubject);
onScroll();
