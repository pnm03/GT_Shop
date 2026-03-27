import "./styles.css";

const accounts = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    type: "AI chat",
    summary: "4 goi dang ban, gom ca ban KBH va ban bao hanh.",
    bulkDiscount: "Mua tren 5 tai khoan giam 3k/goi. Mua tren 8 tai khoan giam 5k/goi.",
    offers: [
      { title: "GPT Plus KBH", detail: "Khong bao hanh", price: "25k" },
      { title: "GPT Plus BH", detail: "Bao hanh", price: "50k" },
      { title: "GPT Bussiness", detail: "Khong bao hanh", price: "30k" },
      { title: "GPT Bussiness BH", detail: "Bao hanh", price: "60k" }
    ]
  },
  {
    id: "capcut-pro",
    name: "Capcut PRO",
    type: "Video",
    summary: "Chi co ban bao hanh, co goi 6 thang va 35 ngay.",
    offers: [
      {
        title: "Capcut PRO 6 thang",
        detail: "Bao hanh full",
        price: "200k"
      },
      { title: "Capcut PRO 35 ngay", detail: "Bao hanh full", price: "30k" }
    ]
  },
  {
    id: "elevan",
    name: "Elevan",
    type: "Audio AI",
    summary: "1 goi dang ban cho nhom cong cu am thanh AI.",
    offers: [
      {
        title: "Elevenlabs Creato 1T",
        detail: "Bao hanh 20 ngay",
        price: "250k"
      }
    ]
  },
  {
    id: "gemini-ai",
    name: "Gemini AI",
    type: "AI chat",
    summary: "1 goi dung luong lon, ho tro thoi han 12 thang.",
    offers: [
      {
        title: "Gemini 2TB AI PRO 12 thang",
        detail: "Bao hanh 7 ngay",
        price: "160k"
      }
    ]
  },
  {
    id: "grok-super",
    name: "Grok Super",
    type: "AI chat",
    summary: "Nhieu lua chon tu ngan ngay den 1 nam, co ca KBH va bao hanh.",
    offers: [
      { title: "Grok Super 30-45 ngay", detail: "Bao hanh full", price: "50k" },
      { title: "Grok Super 3-14 ngay", detail: "Khong bao hanh", price: "10k" },
      { title: "Grok Super 3-14 ngay BH", detail: "Bao hanh", price: "20k" },
      { title: "Grok Super 60-70 ngay", detail: "Bao hanh full", price: "70k" },
      { title: "Grok Super 30 ngay", detail: "Khong bao hanh", price: "35k" },
      { title: "Grok Super 30 ngay BH", detail: "Bao hanh", price: "50k" },
      { title: "Grok Super 1 nam", detail: "Bao hanh full", price: "470k" },
      { title: "Grok Super 1 nam", detail: "Bao hanh 15 ngay", price: "250k" }
    ]
  },
  {
    id: "higg",
    name: "Higg",
    type: "Sang tao",
    summary: "1 goi, hien dang het hang.",
    offers: [
      {
        title: "HIGG Ultimate",
        detail: "Bao hanh 5 ngay",
        price: "600k",
        status: "Da het"
      }
    ]
  },
  {
    id: "kling",
    name: "Kling",
    type: "Video AI",
    summary: "3 goi credit, co muc dang het hang.",
    offers: [
      { title: "KLING 1k1 Credit", detail: "BH 12 gio", price: "105k" },
      { title: "KLING PRO 4k5 Credit", detail: "BH 7 ngay", price: "280k" },
      {
        title: "KING PRO 3k1 Credit",
        detail: "BH 5 ngay",
        price: "250k",
        status: "Da het"
      }
    ]
  },
  {
    id: "openart-ai",
    name: "OpenArt AI",
    type: "Image AI",
    summary: "2 goi credit cho nhu cau tao anh AI.",
    offers: [
      { title: "OpenArt AI 4k Credit", detail: "BH 10 ngay", price: "80k" },
      { title: "OpenArt AI 12k Credit", detail: "BH 15 ngay", price: "150k" }
    ]
  },
  {
    id: "veo3-pro",
    name: "Veo3 Pro",
    type: "Video AI",
    summary: "Co ca ban KBH va ban bao hanh.",
    offers: [
      { title: "Veo3 Pro 25k Credit KBH", detail: "Khong bao hanh", price: "35k" },
      { title: "Veo3 Pro 25k Credit BH", detail: "Bao hanh", price: "70k" }
    ]
  },
  {
    id: "fam-gemini-veo3-ultra",
    name: "Fam gemini veo3 Ultra",
    type: "Combo",
    summary: "1 goi combo tong hop.",
    offers: [{ title: "Fam gemini veo3 Ultra", detail: "Gia tron goi", price: "1.500.000" }]
  }
];

const heroHotList = document.querySelector("#hero-hot-list");
const heroCount = document.querySelector("#hero-count");
const accordionList = document.querySelector("#accordion-list");
const detailSection = document.querySelector("#chi-tiet");
const contactCopyStatus = document.querySelector("#contact-copy-status");
const adminToast = document.querySelector("#admin-toast");

let activeAccountId = accounts[0].id;
let adminRedirectArmedUntil = 0;
let toastTimer;

const ADMIN_URL = "https://www.facebook.com/profile.php?id=61551908774374";

function renderHeroHotList() {
  heroCount.textContent = String(accounts.length);
  heroHotList.innerHTML = accounts
    .map(
      (account, index) => `
        <button
          class="hot-item"
          type="button"
          data-account-id="${account.id}"
          data-scroll="true"
        >
          <span class="hot-index">${String(index + 1).padStart(2, "0")}</span>
          <span class="hot-name">${account.name}</span>
        </button>
      `
    )
    .join("");
}

function renderAccordionList() {
  accordionList.innerHTML = accounts
    .map(
      (account) => `
        <details class="accordion-item" ${account.id === activeAccountId ? "open" : ""}>
          <summary class="accordion-summary" data-account-id="${account.id}">
            <div class="accordion-heading">
              <span class="accordion-type">${account.type}</span>
              <h3>${account.name}</h3>
              <p>${account.summary}</p>
            </div>
            <span class="accordion-count">${account.offers.length} goi</span>
          </summary>
          <div class="offer-list">
            ${account.offers
              .map(
                (offer) => `
                  <article
                    class="offer-row ${offer.status ? "is-sold-out" : ""}"
                    data-account-id="${account.id}"
                    data-admin-trigger="true"
                  >
                    <div class="offer-main">
                      <h4>${offer.title}</h4>
                      <p>${offer.detail}</p>
                    </div>
                    <div class="offer-side">
                      <strong>${offer.price}</strong>
                      ${offer.note ? `<span>${offer.note}</span>` : ""}
                      ${offer.status ? `<em class="offer-status">${offer.status}</em>` : ""}
                    </div>
                  </article>
                `
              )
              .join("")}
            ${
              account.bulkDiscount
                ? `<div class="offer-note-block">${account.bulkDiscount}</div>`
                : ""
            }
          </div>
        </details>
      `
    )
    .join("");
}

function syncActiveState() {
  document.querySelectorAll(".hot-item, .accordion-summary").forEach((element) => {
    const isActive = element.dataset.accountId === activeAccountId;
    element.classList.toggle("is-active", isActive);

    if (element.matches("button")) {
      element.setAttribute("aria-pressed", String(isActive));
    }
  });
}

function showAdminToast() {
  if (!adminToast) {
    return;
  }

  adminToast.hidden = false;
  adminToast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    adminToast.classList.remove("is-visible");
    adminToast.hidden = true;
  }, 2600);
}

function handleAdminRedirectClick() {
  const now = Date.now();

  if (now < adminRedirectArmedUntil) {
    window.open(ADMIN_URL, "_blank", "noopener,noreferrer");
    return true;
  }

  adminRedirectArmedUntil = now + 3500;
  showAdminToast();
  return false;
}

function selectAccount(accountId, shouldScroll = false) {
  const account = accounts.find((item) => item.id === accountId);

  if (!account) {
    return;
  }

  activeAccountId = account.id;
  renderAccordionList();
  syncActiveState();

  if (shouldScroll) {
    detailSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

async function copyContact(value, label) {
  if (!contactCopyStatus) {
    return;
  }

  try {
    await navigator.clipboard.writeText(value);
    contactCopyStatus.textContent = `${label} da duoc copy: ${value}`;
  } catch {
    contactCopyStatus.textContent = `${label}: ${value}`;
  }
}

document.addEventListener("click", async (event) => {
  const copyTrigger = event.target.closest("[data-copy]");

  if (copyTrigger) {
    await copyContact(copyTrigger.dataset.copy, copyTrigger.dataset.label || "Lien he");
    return;
  }

  const adminTrigger = event.target.closest(".offer-row");

  if (adminTrigger && handleAdminRedirectClick()) {
    return;
  }

  const trigger = event.target.closest("[data-account-id]");

  if (!trigger) {
    return;
  }

  if (trigger.matches("summary")) {
    event.preventDefault();
  }

  selectAccount(trigger.dataset.accountId, trigger.dataset.scroll === "true");
});

renderHeroHotList();
selectAccount(activeAccountId);
