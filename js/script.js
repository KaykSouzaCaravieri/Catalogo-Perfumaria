// CONFIGURAÇÃO: coloque aqui o WhatsApp da loja com DDI + DDD + número, somente números.
// Exemplo: "5511999999999". Enquanto estiver vazio, os links abrem a conversa sem destinatário.
const WHATSAPP_NUMBER = "";

let products = [];

function whatsappUrl(message) {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

let activeCategory = "todos";
let searchTerm = "";
let activeSort = "relevance";

function renderProducts() {
  const grid = document.querySelector("#product-grid");
  const filtered = products.map((product, index) => ({ product, index })).filter(({ product }) => {
    if (product.active === false) return false;
    const categoryMatch = activeCategory === "todos" || product.category === activeCategory;
    const searchable = `${product.name} ${product.brand || ""} ${product.segment || ""} ${product.category}`
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return categoryMatch && searchable.includes(searchTerm);
  });

  if (activeSort === "name-asc") {
    filtered.sort((a, b) => a.product.name.localeCompare(b.product.name, "pt-BR", { sensitivity: "base" }));
  } else if (activeSort === "price-asc") {
    filtered.sort((a, b) => (a.product.price ?? Number.POSITIVE_INFINITY) - (b.product.price ?? Number.POSITIVE_INFINITY));
  } else if (activeSort === "price-desc") {
    filtered.sort((a, b) => (b.product.price ?? Number.NEGATIVE_INFINITY) - (a.product.price ?? Number.NEGATIVE_INFINITY));
  }

  if (!filtered.length) {
    grid.innerHTML = '<p class="no-results">Nenhum perfume encontrado. Tente outro nome ou categoria.</p>';
    document.querySelector("#results-count").textContent = "0 perfumes encontrados";
    return;
  }

  grid.innerHTML = filtered.map(({ product, index }) => {
    const categoryLabel = product.category === "nicho" ? "Nicho" : product.category === "feminino" ? "Feminino" : "Masculino";
    const family = product.family || `${categoryLabel} · ${product.segment || "Perfumaria"}`;
    const notes = product.notes || "Entre em contato pelo WhatsApp para conhecer mais detalhes desta fragrância.";
    const message = [
      "Olá! Vim pelo site da PBer Perfumaria e gostaria de informações sobre este produto:",
      "",
      `Perfume: ${product.name}`,
      `Apresentação: ${product.detail}`,
      `Valor anunciado: ${product.price == null ? "Consulte o valor" : formatBRL(product.price)}`,
      "",
      "Gostaria de confirmar a disponibilidade e saber mais sobre as formas de pagamento e entrega."
    ].join("\n");
    const imageSrc = product.image ? (product.image.startsWith("http") ? product.image : `assets/img/${product.image.replace(/^\/?assets\/img\//, "").replace(/^\//, "")}`) : "";
    const visual = imageSrc
      ? `<img src="${escapeHTML(imageSrc)}" alt="${escapeHTML(product.name)}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\"product-placeholder\"><span>✦</span><small>P.BER PERFUMARIA</small></div>'">`
      : `<div class="product-placeholder" aria-label="Imagem ilustrativa de ${product.name}"><span>✦</span><small>P.BER PERFUMARIA</small></div>`;
    return `
      <article class="product-card" data-product-index="${index}">
        <div class="product-visual">
          ${visual}
          <span class="product-tag">${categoryLabel}${product.segment ? ` · ${escapeHTML(product.segment)}` : ""}</span>
        </div>
        <div class="product-info">
          <p class="product-brand">${escapeHTML(product.brand || categoryLabel)}</p>
          <h3>${escapeHTML(product.name)}</h3>
          <p class="product-detail">${escapeHTML(product.detail || "")}</p>
          <p class="product-price">${product.price == null ? "Consulte o valor" : formatBRL(product.price)}</p>
          <div class="product-description">
            <button class="description-toggle" type="button" aria-expanded="false" data-description="${index}">Ver descrição⌄</button>
            <div class="description-text" id="description-${index}">
              <strong>${escapeHTML(family)}</strong><br>${escapeHTML(notes)}
            </div>
          </div>
          <a class="button button-gold buy-button" href="${whatsappUrl(message)}" target="_blank" rel="noopener">◉ &nbsp;Comprar pelo WhatsApp</a>
          <div class="decant-box">
            <label for="decant-${index}">Ou peça seu decant</label>
            <div class="decant-controls">
              <select id="decant-${index}" class="decant-ml" aria-label="Escolha a quantidade de ml para ${product.name}">
                <option value="">Selecione os ml</option>
                ${[1, 3, 5, 10, 15].map(ml => `<option value="${ml}">${ml} ml</option>`).join("")}
              </select>
            </div>
            <p class="decant-price" id="decant-price-${index}" aria-live="polite">Selecione a quantidade para ver o valor.</p>
            <button class="button button-outline decant-button" type="button" data-decant="${index}">Solicitar decant pelo WhatsApp</button>
            <small>Preço calculado proporcionalmente: cada ml custa 2% do valor do frasco.</small>
          </div>
        </div>
      </article>`;
  }).join("");
  document.querySelector("#results-count").textContent = `${filtered.length} ${filtered.length === 1 ? "perfume encontrado" : "perfumes encontrados"}`;
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function loadProducts() {
  const grid = document.querySelector("#product-grid");
  try {
    const response = await fetch("data/products.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Formato inválido de produtos");
    products = data;
    renderProducts();
  } catch (error) {
    console.error("Não foi possível carregar o catálogo:", error);
    grid.innerHTML = '<p class="no-results">Não foi possível carregar os perfumes. Atualize a página em instantes.</p>';
    document.querySelector("#results-count").textContent = "";
  }
}

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function decantValue(product, ml) {
  return product.price * 0.02 * ml;
}

document.addEventListener("change", (event) => {
  const select = event.target.closest(".decant-ml");
  if (!select) return;
  const card = select.closest(".product-card");
  const index = Number(card.dataset.productIndex);
  const product = products[index];
  const display = card.querySelector(`#decant-price-${index}`);
  if (!select.value) {
    display.textContent = "Selecione a quantidade para ver o valor.";
    return;
  }
  if (product.price == null) {
    display.textContent = "Preço sob consulta pelo WhatsApp.";
    return;
  }
  display.textContent = `Valor do decant: ${formatBRL(decantValue(product, Number(select.value)))}`;
});

document.addEventListener("click", (event) => {
  const decantButton = event.target.closest(".decant-button");
  if (decantButton) {
    const index = Number(decantButton.dataset.decant);
    const product = products[index];
    const card = decantButton.closest(".product-card");
    const ml = Number(card.querySelector(".decant-ml").value);

    if (![1, 3, 5, 10, 15].includes(ml)) {
      card.querySelector(".decant-ml").focus();
      return;
    }
    const priceLine = product.price == null
      ? "Valor: sob consulta"
      : `Valor: ${formatBRL(decantValue(product, ml))}`;
    const message = [
      "Olá! Gostaria de solicitar um DECANT:",
      `Produto: ${product.name}`,
      `Quantidade: ${ml} ml`,
      priceLine,
      `Categoria: ${product.category}. ${product.segment || ""}`
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener");
    return;
  }
  const toggle = event.target.closest(".description-toggle");
  if (toggle) {
    const panel = document.querySelector(`#description-${toggle.dataset.description}`);
    const opened = panel.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(opened));
    toggle.textContent = opened ? "Ocultar descrição⌃" : "Ver descrição⌄";
  }
});

document.querySelectorAll(".whatsapp-link").forEach(link => {
  const message = link.dataset.message || "Olá! Vim pelo site e gostaria de mais informações.";
  link.href = whatsappUrl(message);
  link.target = "_blank";
  link.rel = "noopener";
});

document.querySelectorAll("[data-category]").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll("[data-category]").forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    renderProducts();
  });
});

document.querySelector("#product-search").addEventListener("input", event => {
  searchTerm = event.target.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  renderProducts();
});

document.querySelector("#product-sort").addEventListener("change", event => {
  activeSort = event.target.value;
  renderProducts();
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
  menuButton.setAttribute("aria-label", opened ? "Fechar menu" : "Abrir menu");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.querySelector("#year").textContent = new Date().getFullYear();
loadProducts();
