/* Dreams Of Neptune — carga el contenido desde data/band.json */

const ICONS = {
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/>',
  tiktok:
    '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.4 4.6 5 5"/>',
  youtube:
    '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor"/>',
  spotify:
    '<circle cx="12" cy="12" r="9.5"/><path d="M7.5 9.5c3-1 6.5-.7 9 .8M8 12.6c2.5-.7 5.2-.4 7.3.8M8.6 15.4c2-.5 3.9-.3 5.6.6"/>',
  default:
    '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.8 2.6 16.2 0 19M12 2.5c-2.6 2.8-2.6 16.2 0 19"/>',
};

const el = (tag, attrs = {}, text) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  if (text !== undefined) node.textContent = text;
  return node;
};

const svgIcon = (name) => {
  const key = name.toLowerCase();
  const wrapper = document.createElement("span");
  wrapper.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[key] || ICONS.default}</svg>`;
  return wrapper.firstElementChild;
};

function setField(name, value, { href } = {}) {
  document.querySelectorAll(`[data-field="${name}"]`).forEach((node) => {
    node.textContent = value;
    if (href) node.setAttribute("href", href);
  });
}

function renderBio(paragraphs) {
  const container = document.querySelector('[data-list="bio"]');
  const list = Array.isArray(paragraphs) ? paragraphs : [paragraphs];
  container.replaceChildren(...list.map((text) => el("p", {}, text)));
}

function renderGenres(genres = []) {
  const container = document.querySelector('[data-list="genres"]');
  container.replaceChildren(...genres.map((genre) => el("li", {}, genre)));
}

function renderMembers(members = []) {
  const container = document.querySelector('[data-list="members"]');
  const cards = members.map((member) => {
    const card = el("article", { class: "member reveal" });

    const avatar = el("div", { class: "member__avatar" }, member.name.charAt(0));
    if (member.photo) {
      const img = el("img", { src: member.photo, alt: `Foto de ${member.name}`, decoding: "async" });
      img.addEventListener("load", () => avatar.replaceChildren(img));
    }

    const roles = [member.role, ...(member.roles_studio || [])].join(" · ");

    card.append(
      avatar,
      el("h3", { class: "member__name" }, member.name),
      el("p", { class: "member__role" }, roles),
      el("p", { class: "member__bio" }, member.bio)
    );
    return card;
  });
  container.replaceChildren(...cards);
}

function renderSocial(social = []) {
  const container = document.querySelector('[data-list="social"]');
  const items = social.map((network) => {
    const link = el("a", {
      href: network.url,
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": `${network.name} (se abre en una pestaña nueva)`,
    });
    const text = el("span");
    text.append(
      el("span", { class: "social__name" }, network.name),
      el("span", { class: "social__handle" }, network.handle || "")
    );
    link.append(svgIcon(network.name), text);
    const li = el("li", { class: "reveal" });
    li.append(link);
    return li;
  });
  container.replaceChildren(...items);
}

function renderNavSocial(social = []) {
  const container = document.querySelector('[data-list="nav-social"]');
  if (!container) return;
  const items = social.map((network) => {
    const link = el("a", {
      href: network.url,
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": `${network.name} (se abre en una pestaña nueva)`,
      title: network.name,
    });
    link.append(svgIcon(network.name));
    const li = el("li");
    li.append(link);
    return li;
  });
  container.replaceChildren(...items);
}

function setupReveal() {
  const targets = document.querySelectorAll(".section__head, .bio, .reveal");
  targets.forEach((node) => node.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    targets.forEach((node) => node.classList.add("is-visible"));
    return;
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
    { threshold: 0.15 }
  );
  targets.forEach((node) => observer.observe(node));
}

async function init() {
  setField("year", new Date().getFullYear());

  try {
    const response = await fetch("data/band.json", { cache: "no-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const { band, social, members, contact } = data;

    setField("tagline", band.tagline);
    setField("origin", band.origin);
    setField("founded", band.founded);
    if (contact?.email) setField("email", contact.email, { href: `mailto:${contact.email}` });

    renderBio(band.bio);
    renderGenres(band.genres);
    renderMembers(members);
    renderSocial(social);
    renderNavSocial(social);
  } catch (error) {
    console.error("No se pudo cargar data/band.json:", error);
  }

  setupReveal();
}

init();
