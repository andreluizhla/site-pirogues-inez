/**
 * Lógica compartilhada entre todas as páginas:
 * - Cabeçalho e rodapé consistentes
 * - Carrinho salvo no localStorage
 * - Gaveta lateral do carrinho com resumo formatado para o WhatsApp
 */
(function () {
  const STORAGE_KEY = "pirogues_inez_cart_v1";
  const cfg = window.SITE_CONFIG;

  function formatBRL(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    updateCartBadge();
    renderCartDrawer();
  }

  function getProductById(id) {
    return cfg.products.find((p) => p.id === id);
  }

  function restartAnimation(el, className) {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function addToCart(productId, qty = 1, sourceBtn = null) {
    const product = getProductById(productId);
    if (!product) return;

    const cart = loadCart();
    const existing = cart.find((item) => item.id === productId);
    let itemTotalQty = qty;
    if (existing) {
      existing.qty += qty;
      itemTotalQty = existing.qty;
    } else {
      cart.push({ id: productId, qty });
    }
    saveCart(cart);

    restartAnimation(document.getElementById("cart-count-badge"), "animate-badge-pop");
    restartAnimation(document.getElementById("open-cart-btn"), "animate-btn-pulse");
    if (sourceBtn) {
      restartAnimation(sourceBtn, "animate-btn-pulse");
    }

    const suffix = itemTotalQty > 1 ? ` (${itemTotalQty} no carrinho)` : "";
    showToast(`${qty}x ${product.name} adicionado${suffix}`);
  }

  function updateItemQty(productId, delta) {
    const cart = loadCart();
    const idx = cart.findIndex((item) => item.id === productId);
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartTotals() {
    const cart = loadCart();
    let count = 0;
    let total = 0;
    cart.forEach((item) => {
      const p = getProductById(item.id);
      if (p) {
        count += item.qty;
        total += p.price * item.qty;
      }
    });
    return { count, total, cart };
  }

  function getCurrentPage() {
    const path = window.location.pathname;
    const file = path.split("/").pop() || "index.html";
    return file.toLowerCase();
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;

    const page = getCurrentPage();
    const links = [
      { href: "index.html", label: "Início" },
      { href: "cardapio.html", label: "Cardápio" },
      { href: "sobre.html", label: "Sobre Nós" },
      { href: "contato.html", label: "Contato" }
    ];

    const navHtml = links
      .map(
        (l) =>
          `<a href="${l.href}" class="nav-link text-sm font-medium ${
            page === l.href ? "active" : ""
          }">${l.label}</a>`
      )
      .join("");

    const mobileNavHtml = links
      .map(
        (l) =>
          `<a href="${l.href}" class="block py-2.5 text-base font-medium border-b border-[#e5d4b7]/60 ${
            page === l.href ? "text-[#8f2d27]" : "text-[#2c1d15]"
          }">${l.label}</a>`
      )
      .join("");

    mount.innerHTML = `
      <div class="folk-border"></div>
      <header class="sticky top-0 z-40 bg-[#fbf6ee]/95 backdrop-blur border-b border-[#e5d4b7]">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <a href="index.html" class="flex items-center gap-3 group">
            <span class="w-10 h-10 rounded-full bg-[#8f2d27] text-[#fbf6ee] flex items-center justify-center border border-[#c5933a] shadow-sm shrink-0">
              <span class="material-symbols-outlined text-[22px]" aria-hidden="true">bakery_dining</span>
            </span>
            <div class="leading-tight">
              <span class="block font-serif-display text-xl font-bold text-[#2c1d15] group-hover:text-[#8f2d27] transition-colors">${cfg.brandName}</span>
              <span class="block text-[11px] uppercase tracking-[0.14em] text-[#6b5446]">${cfg.cityArea}</span>
            </div>
          </a>

          <nav class="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            ${navHtml}
          </nav>

          <div class="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              id="open-cart-btn"
              class="btn-crimson px-3.5 sm:px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 cursor-pointer"
              aria-label="Abrir carrinho de pedidos"
            >
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">shopping_cart</span>
              <span class="hidden sm:inline">Pedido</span>
              <span id="cart-count-badge" class="bg-[#c5933a] text-[#2c1d15] text-xs font-bold min-w-[20px] h-5 px-1.5 rounded-full inline-flex items-center justify-center">0</span>
            </button>

            <button
              type="button"
              id="mobile-menu-btn"
              class="md:hidden p-2 rounded-lg border border-[#e5d4b7] text-[#2c1d15] hover:bg-[#f2e7d5] flex items-center justify-center"
              aria-label="Abrir menu"
            >
              <span class="material-symbols-outlined text-[22px]" aria-hidden="true">menu</span>
            </button>
          </div>
        </div>

        <div id="mobile-menu" class="hidden md:hidden bg-[#fbf6ee] border-t border-[#e5d4b7] px-4 pb-4">
          ${mobileNavHtml}
        </div>
      </header>
    `;

    document.getElementById("open-cart-btn")?.addEventListener("click", openCart);
    document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
      document.getElementById("mobile-menu")?.classList.toggle("hidden");
    });
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    mount.innerHTML = `
      <footer class="bg-[#2c1d15] text-[#f2e7d5]">
        <div class="folk-border-inverted"></div>
        <div class="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-8 md:grid-cols-3">
          <div>
            <p class="font-serif-display text-2xl font-bold text-[#fbf6ee]">${cfg.brandName}</p>
            <p class="text-sm text-[#e2c282] mt-1">Inêz, André e Maísa</p>
            <p class="text-sm text-[#d9c8b4] mt-3 leading-relaxed">
              Pirogues e massas artesanais feitos em família com receitas tradicionais e carinho de casa. Atendendo ${cfg.cityArea}.
            </p>
          </div>

          <div>
            <h3 class="font-serif-display text-lg text-[#e2c282] mb-3">Navegação</h3>
            <ul class="space-y-2 text-sm text-[#e8d8be]">
              <li><a href="index.html" class="hover:text-[#e2c282] transition-colors">Início</a></li>
              <li><a href="cardapio.html" class="hover:text-[#e2c282] transition-colors">Cardápio</a></li>
              <li><a href="sobre.html" class="hover:text-[#e2c282] transition-colors">Sobre Nós</a></li>
              <li><a href="contato.html" class="hover:text-[#e2c282] transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-serif-display text-lg text-[#e2c282] mb-3">Informações de Pedido</h3>
            <ul class="space-y-2.5 text-sm text-[#e8d8be]">
              <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-[#e2c282]" aria-hidden="true">location_on</span><span>${cfg.cityArea}</span></li>
              <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-[#e2c282]" aria-hidden="true">schedule</span><span>${cfg.hours}</span></li>
              <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-[#e2c282]" aria-hidden="true">payments</span><span>Pagamento em ${cfg.paymentMethods.join(" ou ")}</span></li>
              <li class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px] text-[#e2c282]" aria-hidden="true">event</span><span>Recomendamos 1 a 2 dias de antecedência</span></li>
            </ul>
          </div>
        </div>
        <div class="border-t border-[#e5d4b7]/15 py-4 text-center text-xs text-[#cbb8a0] px-4">
          © ${new Date().getFullYear()} ${cfg.brandName} — Site feito por André.
        </div>
      </footer>
    `;
  }

  function renderCartModalShell() {
    if (document.getElementById("cart-overlay")) return;

    const div = document.createElement("div");
    div.id = "cart-overlay";
    div.className = "fixed inset-0 z-50 hidden";
    div.innerHTML = `
      <div id="cart-backdrop" class="cart-backdrop absolute inset-0 bg-[#2c1d15]/55 opacity-0"></div>
      <aside
        id="cart-drawer"
        class="cart-drawer absolute top-0 right-0 h-full w-full max-w-md bg-[#fbf6ee] shadow-2xl border-l border-[#e5d4b7] flex flex-col translate-x-full"
        aria-label="Seu pedido"
      >
        <div class="px-5 py-4 bg-[#f2e7d5] border-b border-[#e5d4b7] flex items-center justify-between">
          <div>
            <h2 class="font-serif-display text-xl font-bold text-[#2c1d15]">Seu Pedido</h2>
            <p class="text-xs text-[#6b5446]">Revise e envie direto pelo WhatsApp</p>
          </div>
          <button
            type="button"
            id="close-cart-btn"
            class="w-9 h-9 rounded-full flex items-center justify-center text-[#2c1d15] hover:bg-[#e5d4b7]/60 cursor-pointer"
            aria-label="Fechar carrinho"
          >
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
          </button>
        </div>

        <div id="cart-items-container" class="flex-1 overflow-y-auto px-5 py-4 space-y-4"></div>

        <div id="cart-footer-container" class="border-t border-[#e5d4b7] bg-[#fffdf9] px-5 py-4 space-y-3"></div>
      </aside>
    `;
    document.body.appendChild(div);

    const toast = document.createElement("div");
    toast.id = "site-toast";
    toast.className =
      "toast fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#2c1d15] text-[#fbf6ee] text-sm px-4 py-2.5 rounded-full shadow-lg border border-[#c5933a]/60 opacity-0 pointer-events-none translate-y-2 whitespace-nowrap";
    document.body.appendChild(toast);

    document.getElementById("cart-backdrop")?.addEventListener("click", closeCart);
    document.getElementById("close-cart-btn")?.addEventListener("click", closeCart);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCart();
    });
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("site-toast");
    if (!toast) return;
    const isVisible = !toast.classList.contains("opacity-0");
    toast.textContent = message;
    toast.classList.remove("opacity-0", "translate-y-2");
    if (isVisible) {
      restartAnimation(toast, "animate-toast-bump");
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("animate-toast-bump");
      toast.classList.add("opacity-0", "translate-y-2");
    }, 2400);
  }

  function openCart() {
    renderCartDrawer();
    const overlay = document.getElementById("cart-overlay");
    const backdrop = document.getElementById("cart-backdrop");
    const drawer = document.getElementById("cart-drawer");
    if (!overlay || !backdrop || !drawer) return;

    overlay.classList.remove("hidden");
    requestAnimationFrame(() => {
      backdrop.classList.remove("opacity-0");
      drawer.classList.remove("translate-x-full");
    });
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    const overlay = document.getElementById("cart-overlay");
    const backdrop = document.getElementById("cart-backdrop");
    const drawer = document.getElementById("cart-drawer");
    if (!overlay || !backdrop || !drawer) return;

    backdrop.classList.add("opacity-0");
    drawer.classList.add("translate-x-full");
    setTimeout(() => {
      overlay.classList.add("hidden");
      document.body.style.overflow = "";
    }, 280);
  }

  function updateCartBadge() {
    const { count } = getCartTotals();
    const badge = document.getElementById("cart-count-badge");
    if (badge) badge.textContent = String(count);
  }

  function renderCartDrawer() {
    const itemsEl = document.getElementById("cart-items-container");
    const footerEl = document.getElementById("cart-footer-container");
    if (!itemsEl || !footerEl) return;

    const { cart, total } = getCartTotals();

    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="text-center py-12 px-4">
          <div class="w-14 h-14 mx-auto rounded-full bg-[#f2e7d5] text-[#8f2d27] flex items-center justify-center mb-4">
            <span class="material-symbols-outlined text-[28px]" aria-hidden="true">shopping_cart</span>
          </div>
          <p class="font-serif-display text-lg font-bold text-[#2c1d15]">Seu carrinho está vazio</p>
          <p class="text-sm text-[#6b5446] mt-1">Escolha seus pirogues e massas no cardápio para montar seu pedido.</p>
          <a href="cardapio.html" class="btn-crimson inline-block mt-5 px-5 py-2.5 rounded-full text-sm font-semibold">
            Ver Cardápio
          </a>
        </div>
      `;
      footerEl.innerHTML = "";
      return;
    }

    itemsEl.innerHTML =
      cart
        .map((item) => {
          const p = getProductById(item.id);
          if (!p) return "";
          return `
            <div class="flex gap-3 p-3 rounded-xl bg-[#fffdf9] border border-[#e5d4b7]">
              <img src="${p.image}" alt="${p.name}" class="w-16 h-16 rounded-lg object-cover shrink-0 border border-[#e5d4b7]" />
              <div class="flex-1 min-w-0">
                <p class="font-serif-display font-bold text-sm text-[#2c1d15] leading-snug">${p.name}</p>
                <p class="text-xs text-[#6b5446]">${formatBRL(p.price)} / ${p.unit}</p>
                <div class="flex items-center justify-between mt-2">
                  <div class="inline-flex items-center border border-[#e5d4b7] rounded-full bg-[#fbf6ee]">
                    <button type="button" data-qty-minus="${p.id}" class="w-7 h-7 flex items-center justify-center text-[#8f2d27] hover:bg-[#f2e7d5] rounded-l-full cursor-pointer" aria-label="Diminuir quantidade"><span class="material-symbols-outlined text-[16px]">remove</span></button>
                    <span class="px-2.5 text-sm font-semibold text-[#2c1d15]">${item.qty}</span>
                    <button type="button" data-qty-plus="${p.id}" class="w-7 h-7 flex items-center justify-center text-[#8f2d27] hover:bg-[#f2e7d5] rounded-r-full cursor-pointer" aria-label="Aumentar quantidade"><span class="material-symbols-outlined text-[16px]">add</span></button>
                  </div>
                  <span class="text-sm font-bold text-[#2c1d15]">${formatBRL(p.price * item.qty)}</span>
                </div>
              </div>
            </div>
          `;
        })
        .join("") +
      `
      <div class="pt-2 border-t border-[#e5d4b7] space-y-3">
        <p class="text-xs font-semibold uppercase tracking-wider text-[#6b5446]">Dados para o pedido</p>
        <div>
          <label class="block text-xs text-[#6b5446] mb-1" for="order-name">Seu nome</label>
          <input id="order-name" type="text" placeholder="Ex: Maria" class="w-full px-3 py-2 text-sm rounded-lg border border-[#e5d4b7] bg-[#fffdf9] focus:outline-none focus:border-[#8f2d27]" />
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-xs text-[#6b5446] mb-1" for="order-city">Cidade</label>
            <select id="order-city" class="w-full px-3 py-2 text-sm rounded-lg border border-[#e5d4b7] bg-[#fffdf9] focus:outline-none focus:border-[#8f2d27]">
              <option value="Pinhais">Pinhais</option>
              <option value="Curitiba">Curitiba</option>
            </select>
          </div>
          <div>
            <label class="block text-xs text-[#6b5446] mb-1" for="order-payment">Pagamento</label>
            <select id="order-payment" class="w-full px-3 py-2 text-sm rounded-lg border border-[#e5d4b7] bg-[#fffdf9] focus:outline-none focus:border-[#8f2d27]">
              <option value="Pix">Pix</option>
              <option value="Dinheiro">Dinheiro</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-xs text-[#6b5446] mb-1" for="order-delivery">Recebimento</label>
            <select id="order-delivery" class="w-full px-3 py-2 text-sm rounded-lg border border-[#e5d4b7] bg-[#fffdf9] focus:outline-none focus:border-[#8f2d27]">
              <option value="Entrega">Entrega</option>
              <option value="Retirada">Retirada</option>
            </select>
          </div>
          <div>
            <label class="block text-xs text-[#6b5446] mb-1" for="order-date">Data desejada</label>
            <input id="order-date" type="date" class="w-full px-3 py-2 text-sm rounded-lg border border-[#e5d4b7] bg-[#fffdf9] focus:outline-none focus:border-[#8f2d27]" />
          </div>
        </div>
        <div>
          <label class="block text-xs text-[#6b5446] mb-1" for="order-notes">Bairro / observações</label>
          <textarea id="order-notes" rows="2" placeholder="Ex: Bairro, troco para dinheiro ou melhor horário" class="w-full px-3 py-2 text-sm rounded-lg border border-[#e5d4b7] bg-[#fffdf9] focus:outline-none focus:border-[#8f2d27]"></textarea>
        </div>
        <p class="text-[11px] text-[#6b5446] bg-[#f2e7d5]/70 px-3 py-2 rounded-lg flex items-start gap-2">
          <span class="material-symbols-outlined text-[16px] text-[#8f2d27] shrink-0 mt-0.5" aria-hidden="true">info</span>
          <span>Recomendamos encomendar com <strong>1 a 2 dias de antecedência</strong> para garantirmos tudo fresquinho e no prazo.</span>
        </p>
      </div>
      `;

    footerEl.innerHTML = `
      <div class="flex items-center justify-between text-base">
        <span class="text-[#6b5446] font-medium">Total estimado</span>
        <span class="font-serif-display text-2xl font-bold text-[#8f2d27]">${formatBRL(total)}</span>
      </div>
      <button
        type="button"
        id="send-whatsapp-order"
        class="w-full btn-crimson py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
      >
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">send</span>
        <span>Enviar Pedido pelo WhatsApp</span>
      </button>
      <button
        type="button"
        id="clear-cart-btn"
        class="w-full text-xs text-[#6b5446] hover:text-[#8f2d27] underline cursor-pointer"
      >
        Limpar carrinho
      </button>
    `;

    itemsEl.querySelectorAll("[data-qty-minus]").forEach((btn) => {
      btn.addEventListener("click", () => updateItemQty(btn.dataset.qtyMinus, -1));
    });
    itemsEl.querySelectorAll("[data-qty-plus]").forEach((btn) => {
      btn.addEventListener("click", () => updateItemQty(btn.dataset.qtyPlus, 1));
    });
    document.getElementById("clear-cart-btn")?.addEventListener("click", clearCart);
    document.getElementById("send-whatsapp-order")?.addEventListener("click", sendOrderToWhatsApp);
  }

  function sendOrderToWhatsApp() {
    const { cart, total } = getCartTotals();
    if (cart.length === 0) return;

    const name = document.getElementById("order-name")?.value.trim() || "";
    const city = document.getElementById("order-city")?.value || "Pinhais";
    const payment = document.getElementById("order-payment")?.value || "Pix";
    const delivery = document.getElementById("order-delivery")?.value || "Entrega";
    const dateRaw = document.getElementById("order-date")?.value || "";
    const notes = document.getElementById("order-notes")?.value.trim() || "";

    let formattedDate = "A combinar";
    if (dateRaw) {
      const parts = dateRaw.split("-");
      if (parts.length === 3) {
        formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
      }
    }

    const lines = [
      `Olá, ${cfg.whatsapp.primaryName}! Gostaria de fazer um pedido:`,
      "",
      ...cart.map((item) => {
        const p = getProductById(item.id);
        return `• ${item.qty}x ${p.name} (${p.unit}) — ${formatBRL(p.price * item.qty)}`;
      }),
      "",
      `*Total estimado:* ${formatBRL(total)}`,
      `*Pagamento:* ${payment}`,
      `*Recebimento:* ${delivery} (${city})`,
      `*Data desejada:* ${formattedDate}`
    ];

    if (name) lines.push(`*Nome:* ${name}`);
    if (notes) lines.push(`*Observações:* ${notes}`);

    const url = `https://wa.me/${cfg.whatsapp.primary}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  // Expõe funções públicas para as páginas
  window.PirogueApp = {
    formatBRL,
    addToCart,
    openCart,
    closeCart
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    renderCartModalShell();
    updateCartBadge();
  });
})();
