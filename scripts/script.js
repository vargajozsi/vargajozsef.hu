import { collectHungarian, applyLanguage } from "./translatModule.js";

// ---------- nyelvváltás (a választást a böngésző megjegyzi) ----------
collectHungarian();

function readLang() {
  try {
    return localStorage.getItem("nyelv");
  } catch (e) {
    return null;
  }
}
function saveLang(lang) {
  try {
    localStorage.setItem("nyelv", lang);
  } catch (e) {
    /* privát mód: nem baj */
  }
}

const saved = readLang();
if (saved === "en" || saved === "de") applyLanguage(saved);

document.querySelectorAll(".lang button").forEach((button) => {
  button.addEventListener("click", () => {
    const lang = button.dataset.lang;
    applyLanguage(lang);
    saveLang(lang);
  });
});

// ---------- mobilmenü: bezárás menüpontra kattintva vagy Esc-re ----------
const menuToggle = document.getElementById("hambmenu");
document.querySelectorAll("#menu-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.checked = false;
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.checked) {
    menuToggle.checked = false;
    menuToggle.focus();
  }
});

// ---------- e-mail-cím: fordítva, darabokban tárolva, csak kattintásra áll össze ----------
const emailButton = document.getElementById("showEmail");
const emailLink = document.getElementById("emailLink");
const emailParts = ["moc", "liamg", "edoceraelc"];
emailButton.addEventListener("click", () => {
  const [tld, domain, user] = emailParts.map((part) =>
    [...part].reverse().join("")
  );
  const address = user + String.fromCharCode(64) + domain + "." + tld;
  emailLink.href = "mailto:" + address;
  emailLink.textContent = address;
  // előbb a gomb tűnik el, aztán megjelenik a cím (lásd style.css)
  emailButton.disabled = true;
  emailButton.classList.add("fadeOut");
  const showLink = () => {
    emailButton.hidden = true;
    emailLink.hidden = false;
    emailLink.classList.add("reveal");
    emailLink.focus({ preventScroll: true });
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showLink();
  } else {
    emailButton.addEventListener("animationend", showLink, { once: true });
  }
});

// ---------- aktuális év a láblécben ----------
document.getElementById("ev").textContent = String(new Date().getFullYear());
