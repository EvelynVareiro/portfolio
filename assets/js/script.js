(() => {
  "use strict";

  const LINKS = {
    github: "https://github.com/EvelynVareiro",
    linkedin: "https://www.linkedin.com/in/evelyn-vareiro",
    email: "evelynvareiro09@gmail.com",
    resume: "assets/Curriculo_Evelyn_Vareiro.pdf",
    resumeWord: "assets/Curriculo_Evelyn_Vareiro.docx",
  };

  const NAV = [
    { id: "inicio", label: "Início" },
    { id: "sobre", label: "Sobre" },
    { id: "tecnologias", label: "Tecnologias" },
    { id: "projetos", label: "Projetos" },
    { id: "trajetoria", label: "Trajetória" },
    { id: "contato", label: "Contato" },
  ];

  const TECH_CATEGORIES = {
    frontend: [
      ["HTML5", "Uso em projetos", "Estrutura semântica e acessível das páginas."],
      ["CSS3", "Uso em projetos", "Layouts, animações e organização visual."],
      ["JavaScript", "Conhecimento prático", "Interações, lógica e manipulação da interface."],
      ["Tailwind CSS", "Conhecimento prático", "Estilização rápida e consistente com utilitários."],
      ["Design responsivo", "Uso em projetos", "Interfaces adaptadas para celular, tablet e desktop."],
      ["Componentes reutilizáveis", "Conhecimento prático", "Blocos de interface padronizados e reaproveitáveis."],
      ["Manipulação do DOM", "Conhecimento prático", "Atualização dinâmica do conteúdo da página."],
      ["Acessibilidade básica", "Em desenvolvimento", "Navegação por teclado, contraste e semântica."],
      ["UI/UX", "Em desenvolvimento", "Hierarquia visual e experiência do usuário."],
    ],
    backend: [
      ["PHP", "Conhecimento prático", "Regras do servidor e integração com banco de dados."],
      ["MySQL", "Conhecimento prático", "Modelagem e consultas em bancos relacionais."],
      ["PDO", "Conhecimento prático", "Conexão segura entre PHP e MySQL."],
      ["Autenticação e sessões", "Conhecimento prático", "Login, cadastro e proteção de áreas restritas."],
      ["Validação de formulários", "Uso em projetos", "Dados conferidos antes de chegar ao banco."],
      ["Operações CRUD", "Uso em projetos", "Criar, listar, editar e remover registros."],
      ["Modelagem de banco de dados", "Em desenvolvimento", "Organização de tabelas e relacionamentos."],
    ],
    ferramentas: [
      ["Git", "Uso em projetos", "Versionamento e histórico do código."],
      ["GitHub", "Uso em projetos", "Repositórios e publicação dos projetos."],
      ["Visual Studio Code", "Uso em projetos", "Editor principal de desenvolvimento."],
      ["XAMPP", "Uso em projetos", "Ambiente local com Apache e MySQL."],
      ["Figma", "Em desenvolvimento", "Rascunhos e protótipos de interface."],
      ["Hospedagem web", "Conhecimento prático", "Publicação de projetos em servidores."],
      ["DevTools", "Uso em projetos", "Inspeção, depuração e testes no navegador."],
    ],
    aprendizado: [
      ["JavaScript avançado", "Em desenvolvimento", "Assincronismo, módulos e padrões modernos."],
      ["React", "Em desenvolvimento", "Interfaces baseadas em componentes."],
      ["Consumo de APIs", "Em desenvolvimento", "Integração de dados externos nas aplicações."],
      ["Arquitetura de aplicações", "Próximo aprendizado", "Organização de projetos maiores."],
      ["Boas práticas de segurança", "Em desenvolvimento", "Proteção de dados e validações no servidor."],
      ["Testes", "Próximo aprendizado", "Garantia de qualidade automatizada."],
      ["Aprofundamento em PHP", "Em desenvolvimento", "Estruturas mais robustas no back-end."],
    ],
  };

  const PROJECTS = {
    "explora-lavrinhas": {
      title: "Explora Lavrinhas",
      role: "Atuei principalmente no front-end: planejamento de telas, responsividade, padronização de componentes e experiência visual.",
      highlights: [
        "Diferentes perfis de usuário: visitante, parceiro e administrador",
        "Cadastro e gerenciamento de locais",
        "Avaliação e salvamento de experiências",
        "Aprovação de cadastros pelo administrador",
        "Navegação responsiva e componentes padronizados",
      ],
      tags: ["sistemas", "academicos", "php-mysql", "frontend"],
      demoUrl: "https://explora-lavrinhas.gt.tc/",
      liveUrl: "https://explora-lavrinhas.gt.tc/",
      previewImage: "assets/images/explora-lavrinhas.png",
      embedDemo: false,
      githubUrl: "[INSERIR LINK DO REPOSITÓRIO]",
    },
    "livrume": {
      title: "Livrume",
      role: "Desenvolvimento da interface e das funcionalidades: autenticação, CRUD de livros, filtros e perfil.",
      highlights: [
        "Cadastro e login com autenticação e sessões",
        "Filtros por status de leitura",
        "Cadastro e avaliação de livros concluídos",
        "Operações CRUD completas",
        "Proteção dos dados de diferentes usuários",
      ],
      tags: ["sistemas", "pessoais", "php-mysql", "frontend"],
      demoUrl: "https://livrume.site.je/",
      liveUrl: "https://livrume.site.je/",
      previewImage: "assets/images/livrume.png",
      embedDemo: false,
      githubUrl: "https://github.com/EvelynVareiro/livrume",
    },
    "renas-landing-page": {
      title: "Rena's Landing Page",
      role: "Design e desenvolvimento completos da página, incluindo responsividade e otimizações para celular.",
      highlights: [
        "Apresentação do restaurante, chef e especialidades",
        "Galeria e modais de pratos",
        "Integração com WhatsApp e mapa",
        "Tema claro e escuro",
        "Hospedagem pública",
      ],
      tags: ["landing", "frontend"],
      demoUrl: "https://renasrestaurante.netlify.app/",
      liveUrl: "https://renasrestaurante.netlify.app/",
      previewImage: "assets/images/renas.png",
      embedDemo: true,
      githubUrl: "https://github.com/EvelynVareiro/renasrestaurante",
    },
  };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const isPlaceholder = (value) => !value || value.startsWith("[");

  function bind(selector, eventName, handler, scope = document) {
    const element = $(selector, scope);
    if (element) element.addEventListener(eventName, handler);
  }

  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function showToast(title, description = "") {
    const region = $(".toast-region");
    if (!region) return;
    const toast = document.createElement("div");
    toast.className = "site-toast";
    toast.setAttribute("role", "status");
    const heading = document.createElement("strong");
    heading.textContent = title;
    toast.appendChild(heading);
    if (description) {
      const text = document.createElement("span");
      text.textContent = description;
      toast.appendChild(text);
    }
    region.appendChild(toast);
    window.setTimeout(() => toast.remove(), 4300);
  }

  function openExternal(url, label, description = "Edite o link em src/data/content.js.") {
    if (isPlaceholder(url)) {
      showToast(`${label} ainda não configurado`, description);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      showToast("E-mail copiado!");
    } catch {
      showToast("Não foi possível copiar o e-mail");
    }
  }

  function sunIcon() {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>';
  }

  function moonIcon() {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"></path></svg>';
  }

  function initTheme() {
    const root = document.documentElement;
    const button = $('[data-testid="theme-toggle-button"]');
    if (!button) return;
    let theme = "dark";
    try {
      theme = localStorage.getItem("vevelyn-theme") || "dark";
    } catch {}

    const applyTheme = () => {
      root.classList.toggle("light", theme === "light");
      root.classList.toggle("dark", theme === "dark");
      button.setAttribute("aria-label", theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro");
      button.innerHTML = theme === "dark" ? sunIcon() : moonIcon();
      try {
        localStorage.setItem("vevelyn-theme", theme);
      } catch {}
    };

    button.addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      applyTheme();
    });
    applyTheme();
  }

  function createMobileMenu() {
    const menuButton = $('[data-testid="mobile-menu-button"]');
    const header = $('[data-testid="site-header"]');
    if (!menuButton || !header) return;

    const overlay = document.createElement("div");
    overlay.hidden = true;
    overlay.dataset.testid = "mobile-menu";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Menu de navegação");
    overlay.className = "fixed inset-0 z-[60] md:hidden";
    overlay.innerHTML = `
      <div class="absolute inset-0 bg-base/80 backdrop-blur-md" data-mobile-backdrop></div>
      <div class="relative m-4 mt-20 rounded-2xl bg-surface border border-line p-6">
        <div class="flex items-center justify-between mb-6">
          <span class="font-sora font-bold text-lg text-ink">Vevelyn<span class="text-lime">.</span></span>
          <button data-testid="mobile-menu-close" aria-label="Fechar menu" class="p-2.5 rounded-full border border-line text-ink">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </div>
        <nav class="flex flex-col gap-1" aria-label="Menu móvel">
          ${NAV.map((item, index) => `<button data-testid="mobile-nav-${item.id}" class="flex items-center gap-4 px-4 py-4 rounded-xl text-left text-ink hover:bg-elev transition-colors duration-150"><span class="font-mono text-xs text-brand-2">0${index + 1}</span><span class="font-sora font-semibold">${item.label}</span></button>`).join("")}
        </nav>
        <button data-testid="mobile-resume-button" class="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-brand text-base font-semibold">Ver currículo</button>
      </div>`;
    header.insertAdjacentElement("afterend", overlay);

    const close = () => {
      overlay.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      menuButton.focus();
    };
    const open = () => {
      overlay.hidden = false;
      menuButton.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
      $('[data-testid="mobile-menu-close"]', overlay)?.focus();
    };

    menuButton.addEventListener("click", open);
    bind('[data-testid="mobile-menu-close"]', "click", close, overlay);
    bind("[data-mobile-backdrop]", "click", close, overlay);
    NAV.forEach(({ id }) => bind(`[data-testid="mobile-nav-${id}"]`, "click", () => {
      close();
      scrollToSection(id);
    }, overlay));
    bind('[data-testid="mobile-resume-button"]', "click", (event) => {
      close();
      openResumeModal(event.currentTarget);
    }, overlay);
    window.addEventListener("keydown", (event) => {
      if (!overlay.hidden && event.key === "Escape") close();
    });
  }

  function setActiveNavigation(id) {
    NAV.forEach((item) => {
      const button = $(`[data-testid="nav-${item.id}"]`);
      if (!button) return;
      const isActive = item.id === id;
      button.classList.toggle("text-ink", isActive);
      button.classList.toggle("text-mute", !isActive);
      button.classList.toggle("hover:text-ink", !isActive);
      const existing = $(".nav-active-indicator", button);
      if (isActive && !existing) {
        const indicator = document.createElement("span");
        indicator.className = "nav-active-indicator absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-brand";
        button.appendChild(indicator);
      } else if (!isActive) {
        existing?.remove();
        $(`span.absolute.bg-brand`, button)?.remove();
      }
    });
  }

  function initNavigation() {
    NAV.forEach(({ id }) => {
      bind(`[data-testid="nav-${id}"]`, "click", () => scrollToSection(id));
      bind(`[data-testid="footer-nav-${id}"]`, "click", () => scrollToSection(id));
    });
    bind('[data-testid="logo-button"]', "click", () => scrollToSection("inicio"));
    bind('[data-testid="back-to-top-button"]', "click", () => scrollToSection("inicio"));
    bind('[data-testid="hero-projects-cta"]', "click", () => scrollToSection("projetos"));
    bind('[data-testid="hero-contact-cta"]', "click", () => scrollToSection("contato"));
    bind('[data-testid="hero-scroll-indicator"]', "click", () => scrollToSection("sobre"));
    bind('[data-testid="about-journey-button"]', "click", () => scrollToSection("trajetoria"));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNavigation(entry.target.id);
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    NAV.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    setActiveNavigation("inicio");

    const header = $('[data-testid="site-header"]');
    const bar = header?.firstElementChild;
    const updateHeader = () => {
      const scrolled = window.scrollY > 24;
      header?.classList.toggle("backdrop-blur-xl", scrolled);
      header?.classList.toggle("bg-base/60", scrolled);
      header?.classList.toggle("border-line", scrolled);
      header?.classList.toggle("bg-transparent", !scrolled);
      header?.classList.toggle("border-transparent", !scrolled);
      bar?.classList.toggle("h-14", scrolled);
      bar?.classList.toggle("h-[72px]", !scrolled);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  function initHeroGlow() {
    const hero = document.getElementById("inicio");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      hero.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  }

  function levelClass(level) {
    return {
      "Uso em projetos": "bg-brand/15 text-brand-2 border-brand/30",
      "Conhecimento prático": "bg-brand/10 text-brand-3 border-brand/20",
      "Em desenvolvimento": "bg-lime/10 text-lime border-lime/25",
      "Próximo aprendizado": "bg-elev text-mute border-line",
    }[level];
  }

  function slugify(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  function renderTechGrid(categoryId) {
    const currentGrid = $('[data-testid^="tech-grid-"]');
    if (!currentGrid) return;
    currentGrid.dataset.testid = `tech-grid-${categoryId}`;
    currentGrid.innerHTML = TECH_CATEGORIES[categoryId].map(([name, level, description]) => `
      <div tabindex="0" title="${description}" data-testid="tech-chip-${slugify(name)}" class="group p-5 rounded-2xl bg-surface border border-line transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-brand/40 focus-visible:border-brand/40">
        <div class="flex items-start justify-between gap-3">
          <h3 class="font-sora font-semibold text-ink">${name}</h3>
          <span class="shrink-0 font-mono text-[10px] tracking-wide px-2.5 py-1 rounded-full border ${levelClass(level)}">${level}</span>
        </div>
        <p class="mt-2.5 text-sm text-mute leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity duration-200">${description}</p>
      </div>`).join("");
  }

  function initTechTabs() {
    const tabs = $$('[data-testid^="tech-tab-"]');
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const categoryId = tab.dataset.testid.replace("tech-tab-", "");
        tabs.forEach((item) => {
          const active = item === tab;
          item.setAttribute("aria-selected", String(active));
          item.classList.toggle("text-base", active);
          item.classList.toggle("text-mute", !active);
          item.classList.toggle("hover:text-ink", !active);
          item.classList.toggle("border", !active);
          item.classList.toggle("border-line", !active);
          $(".tech-active-pill", item)?.remove();
          if (active) {
            const pill = document.createElement("span");
            pill.className = "tech-active-pill absolute inset-0 rounded-full bg-brand";
            item.insertBefore(pill, item.firstChild);
          } else {
            const oldPill = $("span.absolute.inset-0", item);
            oldPill?.remove();
          }
        });
        renderTechGrid(categoryId);
      });
    });
    const activeTab = $('[data-testid="tech-tab-frontend"]');
    if (activeTab) {
      const oldPill = $("span.absolute.inset-0", activeTab);
      if (oldPill) oldPill.classList.add("tech-active-pill");
    }
  }

  function projectIdFromArticle(article) {
    return article.dataset.testid.replace("project-card-", "");
  }

  function initProjectFilters() {
    const filterButtons = $$('[data-testid^="filter-"]');
    const cards = $$('[data-testid^="project-card-"]');
    const grid = cards[0]?.parentElement?.parentElement?.parentElement;
    let emptyState = null;

    filterButtons.forEach((button) => button.addEventListener("click", () => {
      const filter = button.dataset.testid.replace("filter-", "");
      filterButtons.forEach((item) => {
        const active = item === button;
        item.setAttribute("aria-pressed", String(active));
        item.classList.toggle("bg-brand", active);
        item.classList.toggle("text-base", active);
        item.classList.toggle("border-brand", active);
        item.classList.toggle("text-mute", !active);
        item.classList.toggle("border-line", !active);
        item.classList.toggle("hover:text-ink", !active);
        item.classList.toggle("hover:border-brand/40", !active);
      });

      let visibleCount = 0;
      cards.forEach((article) => {
        const project = PROJECTS[projectIdFromArticle(article)];
        const visible = filter === "todos" || project.tags.includes(filter);
        article.parentElement?.parentElement?.classList.toggle("project-card-hidden", !visible);
        if (visible) visibleCount += 1;
      });

      emptyState?.remove();
      emptyState = null;
      if (visibleCount === 0 && grid) {
        emptyState = document.createElement("div");
        emptyState.className = "py-16 text-center";
        emptyState.dataset.testid = "projects-empty-state";
        emptyState.innerHTML = '<p class="text-mute">Nenhum projeto nesta categoria ainda — novos projetos serão adicionados em breve.</p>';
        grid.insertAdjacentElement("afterend", emptyState);
      }
    }));
  }

  function detailsMarkup(project) {
    return `
      <div class="project-details-panel overflow-hidden">
        <div class="pt-5 mt-5 border-t border-line">
          <p class="text-sm text-ink leading-relaxed"><span class="font-semibold text-brand-2">Minha participação: </span>${project.role}</p>
          <ul class="mt-4 space-y-2">
            ${project.highlights.map((highlight) => `<li class="flex items-start gap-2.5 text-sm text-mute"><span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden="true"></span>${highlight}</li>`).join("")}
          </ul>
        </div>
      </div>`;
  }

  function setButtonLabel(button, label) {
    const textNode = [...button.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.nodeValue = label;
    else button.insertAdjacentText("afterbegin", label);
  }

  function initProjectDetails() {
    $$('[data-testid^="project-details-"]').forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.testid.replace("project-details-", "");
        const article = $(`[data-testid="project-card-${id}"]`);
        const content = article ? $(".flex-1.flex.flex-col", article) : null;
        const actions = content ? $(".mt-auto.pt-6", content) : null;
        if (!content || !actions) return;
        const existing = $(".project-details-panel", content);
        const expanded = !existing;
        if (existing) existing.remove();
        else actions.insertAdjacentHTML("beforebegin", detailsMarkup(PROJECTS[id]));
        button.setAttribute("aria-expanded", String(expanded));
        setButtonLabel(button, expanded ? "Ocultar detalhes" : "Ver detalhes");
        $("svg", button)?.classList.toggle("rotate-180", expanded);
      });
    });
  }

  function demoIcon(type) {
    const common = 'xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    if (type === "desktop") return `<svg ${common}><rect width="20" height="14" x="2" y="3" rx="2"></rect><line x1="8" x2="16" y1="21" y2="21"></line><line x1="12" x2="12" y1="17" y2="21"></line></svg>`;
    if (type === "tablet") return `<svg ${common}><rect width="16" height="20" x="4" y="2" rx="2"></rect><line x1="12" x2="12.01" y1="18" y2="18"></line></svg>`;
    return `<svg ${common}><rect width="14" height="20" x="5" y="2" rx="2"></rect><path d="M12 18h.01"></path></svg>`;
  }

  let demoReturnFocus = null;

  function closeDemo() {
    $('[data-testid="demo-modal"]')?.remove();
    document.body.classList.remove("is-locked");
    demoReturnFocus?.focus();
    demoReturnFocus = null;
  }

  function openDemo(id, trigger) {
    const project = PROJECTS[id];
    if (!project || !project.demoUrl) return;
    // InfinityFree (plano gratuito) bloqueia a incorporação em iframes.
    // Apenas projetos com embedDemo=true carregam o site ao vivo no modal.
    const canEmbed = project.embedDemo === true;

    // Fecha uma demonstração anterior antes de abrir outra.
    closeDemo();
    demoReturnFocus = trigger;

    const modal = document.createElement("div");
    modal.dataset.testid = "demo-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", `Demonstração do projeto ${project.title}`);
    modal.className = "demo-modal-static fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-6";
    modal.innerHTML = `
      <div class="absolute inset-0 bg-base/85 backdrop-blur-md" data-demo-backdrop></div>
      <div class="demo-modal-panel relative w-full max-w-6xl h-[94dvh] sm:h-[86vh] rounded-t-2xl sm:rounded-2xl overflow-hidden bg-surface border border-line flex flex-col shadow-2xl">
        <div class="demo-modal-toolbar flex items-center gap-3 px-4 py-3 bg-elev border-b border-line shrink-0">
          <div class="hidden sm:flex gap-1.5" aria-hidden="true"><span class="w-3 h-3 rounded-full bg-line"></span><span class="w-3 h-3 rounded-full bg-line"></span><span class="w-3 h-3 rounded-full bg-brand/60"></span></div>
          <div class="flex-1 min-w-0 flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-base border border-line"><span class="w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden="true"></span><span class="font-mono text-xs text-mute truncate">${project.demoUrl}</span></div>
          <div class="hidden md:flex items-center gap-1" role="group" aria-label="Tamanho de visualização">
            ${["desktop", "tablet", "mobile"].map((device) => `<button data-testid="demo-device-${device}" aria-pressed="${device === "desktop"}" aria-label="Visualizar como ${{ desktop: "Desktop", tablet: "Tablet", mobile: "Celular" }[device]}" class="p-2 rounded-lg transition-colors duration-150 ${device === "desktop" ? "bg-brand text-base" : "text-mute hover:text-ink"}">${demoIcon(device)}</button>`).join("")}
          </div>
          <button data-testid="demo-open-external" type="button" class="px-3 py-2 rounded-lg text-xs font-medium text-ink hover:bg-base border border-line transition-colors">Abrir em nova aba</button>
          <button data-testid="demo-close-button" aria-label="Fechar demonstração" class="p-2 rounded-lg text-mute hover:text-ink border border-line transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
        </div>
        <div class="flex-1 min-h-0 overflow-auto bg-base flex justify-center p-0 sm:p-5">
          <div class="relative w-full transition-[max-width] duration-300 h-full min-h-0 bg-white" data-demo-viewport>
            ${canEmbed ? `
              <div data-testid="demo-loading" class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-base text-center p-6">
                <span class="w-9 h-9 rounded-full border-2 border-line border-t-brand animate-spin" aria-hidden="true"></span>
                <p class="text-sm font-medium text-ink">Carregando demonstração...</p>
                <p class="text-xs text-mute">Preparando a visualização de ${project.title}</p>
              </div>
              <div data-testid="demo-load-error" class="hidden absolute inset-0 z-20 flex-col items-center justify-center gap-3 bg-base text-center p-6">
                <span class="p-3 rounded-2xl bg-elev border border-line text-brand-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg></span>
                <h3 class="font-sora font-semibold text-lg text-ink">Não foi possível carregar a demonstração</h3>
                <p class="max-w-md text-sm text-mute leading-relaxed">O site pode estar temporariamente indisponível. Você pode tentar novamente ou abri-lo diretamente.</p>
                <div class="flex flex-wrap justify-center gap-2 mt-1">
                  <button data-testid="demo-retry" type="button" class="px-4 py-2 rounded-full bg-brand text-base text-sm font-semibold hover:bg-brand-2 transition-colors">Tentar novamente</button>
                  <button data-testid="demo-error-open" type="button" class="px-4 py-2 rounded-full border border-line text-sm font-semibold text-ink hover:bg-elev transition-colors">Abrir site</button>
                </div>
              </div>
              <iframe data-testid="demo-iframe" title="Demonstração de ${project.title}" src="${project.demoUrl}" class="block w-full h-full min-h-[60vh] border-0 bg-white" loading="eager" allow="fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>
            ` : `
              <div class="h-full min-h-[60vh] flex flex-col items-center justify-center gap-5 bg-base p-6 sm:p-10 text-center">
                <div class="w-full max-w-4xl overflow-hidden rounded-xl border border-line bg-surface shadow-2xl">
                  <img src="${project.previewImage || ''}" alt="Prévia visual do projeto ${project.title}" class="block w-full h-auto" />
                </div>
                <div class="max-w-xl">
                  <span class="inline-flex items-center gap-2 rounded-full border border-line bg-elev px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-mute"><span class="w-1.5 h-1.5 rounded-full bg-brand"></span> Prévia do projeto</span>
                  <h3 class="mt-3 font-sora font-semibold text-xl text-ink">${project.title}</h3>
                  <p class="mt-2 text-sm leading-relaxed text-mute">A versão ao vivo usa recursos de banco de dados e está hospedada no InfinityFree, que bloqueia a abertura dentro de janelas incorporadas. A prévia fica aqui no portfólio; o sistema completo abre pelo botão abaixo.</p>
                  <button data-testid="demo-preview-open" type="button" class="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-base hover:bg-brand-2 transition-colors">Abrir projeto completo <span aria-hidden="true">↗</span></button>
                </div>
              </div>
            `}
          </div>
        </div>
        <div class="demo-modal-footer shrink-0 px-4 py-2 border-t border-line bg-elev text-center">
          <p class="text-[11px] text-mute">${canEmbed ? 'Demonstração interativa carregada diretamente no portfólio.' : 'Esta é uma prévia visual. O projeto completo abre em uma nova aba por uma limitação da hospedagem gratuita.'}</p>
        </div>
      </div>`;

    document.body.appendChild(modal);
    document.body.classList.add("is-locked");

    const iframe = $('[data-testid="demo-iframe"]', modal);
    const loading = $('[data-testid="demo-loading"]', modal);
    const error = $('[data-testid="demo-load-error"]', modal);
    let loaded = false;
    let loadTimeout;
    const startLoadTimeout = () => {
      window.clearTimeout(loadTimeout);
      loadTimeout = window.setTimeout(() => {
        if (!loaded) {
          loading?.classList.add("hidden");
          error?.classList.remove("hidden");
          error?.classList.add("flex");
        }
      }, 18000);
    };
    if (iframe) {
      startLoadTimeout();
      iframe.addEventListener("load", () => {
        if (iframe.getAttribute("src") === "about:blank") return;
        loaded = true;
        window.clearTimeout(loadTimeout);
        loading?.classList.add("hidden");
      });
      iframe.addEventListener("error", () => {
        loaded = true;
        window.clearTimeout(loadTimeout);
        loading?.classList.add("hidden");
        error?.classList.remove("hidden");
        error?.classList.add("flex");
      });
    }

    bind('[data-testid="demo-close-button"]', "click", closeDemo, modal);
    bind("[data-demo-backdrop]", "click", closeDemo, modal);
    const openDirectly = () => openExternal(project.liveUrl || project.demoUrl, "Link do projeto");
    bind('[data-testid="demo-open-external"]', "click", openDirectly, modal);
    bind('[data-testid="demo-error-open"]', "click", openDirectly, modal);
    bind('[data-testid="demo-preview-open"]', "click", openDirectly, modal);
    bind('[data-testid="demo-retry"]', "click", () => {
      if (!iframe) return;
      loaded = false;
      error?.classList.add("hidden");
      error?.classList.remove("flex");
      loading?.classList.remove("hidden");
      window.clearTimeout(loadTimeout);
      iframe.src = "about:blank";
      window.setTimeout(() => {
        startLoadTimeout();
        iframe.src = project.demoUrl;
      }, 80);
    }, modal);

    const widths = { desktop: "100%", tablet: "768px", mobile: "390px" };
    $$('[data-testid^="demo-device-"]', modal).forEach((button) => button.addEventListener("click", () => {
      const device = button.dataset.testid.replace("demo-device-", "");
      $("[data-demo-viewport]", modal).style.maxWidth = widths[device];
      $$('[data-testid^="demo-device-"]', modal).forEach((item) => {
        const active = item === button;
        item.setAttribute("aria-pressed", String(active));
        item.classList.toggle("bg-brand", active);
        item.classList.toggle("text-base", active);
        item.classList.toggle("text-mute", !active);
        item.classList.toggle("hover:text-ink", !active);
      });
    }));
    $('[data-testid="demo-close-button"]', modal)?.focus();
  }

  function initProjectActions() {
    Object.entries(PROJECTS).forEach(([id, project]) => {
      bind(`[data-testid="project-demo-${id}"]`, "click", (event) => openDemo(id, event.currentTarget));
      bind(`[data-testid="project-open-${id}"]`, "click", () => openExternal(project.liveUrl, "Link do projeto", "Edite os links do projeto em src/data/content.js."));
      bind(`[data-testid="project-github-${id}"]`, "click", () => openExternal(project.githubUrl, "Repositório", "Edite os links do projeto em src/data/content.js."));
      bind(`[data-testid="github-repo-${id}"]`, "click", () => {
        if (isPlaceholder(project.githubUrl)) showToast("Repositório ainda não configurado", "Edite os links em src/data/content.js.");
        else window.open(project.githubUrl, "_blank", "noopener,noreferrer");
      });
    });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && $('[data-testid="demo-modal"]')) closeDemo();
    });
  }

  let resumeReturnFocus = null;

  function closeResumeModal() {
    const modal = $('[data-testid="resume-modal"]');
    if (!modal) return;

    modal.remove();
    document.body.classList.remove("is-locked");
    window.removeEventListener("keydown", handleResumeEscape);
    resumeReturnFocus?.focus();
    resumeReturnFocus = null;
  }

  function handleResumeEscape(event) {
    if (event.key === "Escape") closeResumeModal();
  }

  function openResumeModal(trigger) {
    closeResumeModal();
    resumeReturnFocus = trigger || document.activeElement;

    const modal = document.createElement("div");
    modal.dataset.testid = "resume-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Currículo de Evelyn Vareiro");
    modal.className = "resume-modal-overlay fixed inset-0 z-[80] flex items-end sm:items-center justify-center sm:p-6";
    modal.innerHTML = `
      <div class="absolute inset-0 bg-base/85 backdrop-blur-md" data-resume-backdrop></div>
      <section class="resume-modal-panel relative flex h-[94dvh] sm:h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-line bg-surface shadow-2xl">
        <header class="resume-modal-toolbar flex shrink-0 flex-wrap items-center gap-3 border-b border-line bg-elev px-4 py-3">
          <div class="min-w-0 flex-1">
            <h2 class="font-sora font-semibold text-ink">Meu currículo</h2>
            <p class="text-xs text-mute">Evelyn Vareiro · Visualização em PDF</p>
          </div>
          <a href="${LINKS.resume}" download="Curriculo_Evelyn_Vareiro.pdf" class="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-base transition-colors hover:bg-brand-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path><path d="M12 15V3"></path></svg>
            Baixar PDF
          </a>
          <a href="${LINKS.resumeWord}" download="Curriculo_Evelyn_Vareiro.docx" class="hidden sm:inline-flex items-center rounded-full border border-line px-3 py-2 text-xs font-medium text-ink transition-colors hover:bg-base">
            Baixar Word
          </a>
          <button type="button" data-testid="resume-close-button" aria-label="Fechar currículo" class="rounded-full border border-line p-2 text-mute transition-colors hover:bg-base hover:text-ink">
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>
        </header>
        <div class="min-h-0 flex-1 bg-base">
          <iframe
            title="Currículo de Evelyn Vareiro"
            src="${LINKS.resume}#view=FitH"
            class="block h-full w-full border-0 bg-white"
            loading="eager"
          ></iframe>
        </div>
        <footer class="resume-modal-footer flex shrink-0 items-center justify-between gap-3 border-t border-line bg-elev px-4 py-2.5">
          <p class="text-[11px] text-mute">Se a pré-visualização não aparecer, use o botão para baixar o PDF.</p>
          <button type="button" data-testid="resume-footer-close" class="text-xs font-semibold text-brand-2 hover:text-brand-3">Fechar</button>
        </footer>
      </section>
    `;

    document.body.appendChild(modal);
    document.body.classList.add("is-locked");

    bind('[data-testid="resume-close-button"]', "click", closeResumeModal, modal);
    bind('[data-testid="resume-footer-close"]', "click", closeResumeModal, modal);
    bind("[data-resume-backdrop]", "click", closeResumeModal, modal);
    window.addEventListener("keydown", handleResumeEscape);
    $('[data-testid="resume-close-button"]', modal)?.focus();
  }

  function initExternalActions() {
    bind('[data-testid="resume-button"]', "click", (event) => openResumeModal(event.currentTarget));
    bind('[data-testid="hero-resume-link"]', "click", (event) => openResumeModal(event.currentTarget));
    bind('[data-testid="hero-github-link"]', "click", () => openExternal(LINKS.github, "GitHub"));
    bind('[data-testid="hero-linkedin-link"]', "click", () => openExternal(LINKS.linkedin, "LinkedIn"));
    bind('[data-testid="hero-copy-email"]', "click", copyEmail);
    bind('[data-testid="contact-copy-email"]', "click", copyEmail);
    bind('[data-testid="contact-linkedin"]', "click", () => openExternal(LINKS.linkedin, "LinkedIn"));
    bind('[data-testid="contact-github"]', "click", () => openExternal(LINKS.github, "GitHub"));
    bind('[data-testid="footer-github"]', "click", () => openExternal(LINKS.github, "GitHub"));
    bind('[data-testid="footer-linkedin"]', "click", () => openExternal(LINKS.linkedin, "LinkedIn"));
    bind('[data-testid="footer-email"]', "click", () => openExternal(`mailto:${LINKS.email}`, "E-mail"));
    bind('[data-testid="github-profile-button"]', "click", () => openExternal(LINKS.github, "Perfil do GitHub", "Edite o link em src/data/content.js para ativar esta seção com dados da API."));
    bind('[data-testid="certificate-link-0"]', "click", () => showToast("Nenhum certificado adicionado ainda", "Edite a lista em src/data/content.js."));
  }

  function clearFieldError(field) {
    field.setAttribute("aria-invalid", "false");
    field.removeAttribute("aria-describedby");
    $(`#${field.id}-error`)?.remove();
  }

  function showFieldError(field, message) {
    clearFieldError(field);
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", `${field.id}-error`);
    const error = document.createElement("p");
    error.id = `${field.id}-error`;
    error.className = "form-error";
    error.textContent = message;
    field.insertAdjacentElement("afterend", error);
  }

  function successMarkup() {
    return `
      <div class="py-10 text-center" data-testid="contact-success-state">
        <span class="inline-flex p-4 rounded-2xl bg-brand/15 border border-brand/30 text-brand-2 mb-5"><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg></span>
        <h3 class="font-sora font-bold text-xl text-ink">Mensagem enviada!</h3>
        <p class="mt-2.5 text-sm text-mute max-w-sm mx-auto leading-relaxed">Obrigada pelo contato. Sua mensagem foi registrada e será respondida em breve.</p>
        <button data-testid="contact-send-another" class="mt-6 px-5 py-2.5 rounded-full border border-line text-sm font-medium text-ink hover:border-brand/50 hover:text-brand-2 transition-colors duration-200">Enviar outra mensagem</button>
      </div>`;
  }

  function initContactForm() {
    const form = $('[data-testid="contact-form"]');
    if (!form || form.dataset.bound === "true") return;
    form.dataset.bound = "true";
    const card = form.parentElement;
    const originalForm = form.outerHTML;
    const fields = {
      name: $("#contact-name", form),
      email: $("#contact-email", form),
      subject: $("#contact-subject", form),
      message: $("#contact-message", form),
    };
    Object.values(fields).forEach((field) => field?.addEventListener("input", () => clearFieldError(field)));

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      let valid = true;
      if (fields.name.value.trim().length < 2) { showFieldError(fields.name, "Informe seu nome."); valid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim())) { showFieldError(fields.email, "Informe um e-mail válido."); valid = false; }
      if (fields.subject.value.trim().length < 2) { showFieldError(fields.subject, "Informe o assunto."); valid = false; }
      if (fields.message.value.trim().length < 10) { showFieldError(fields.message, "Escreva uma mensagem com pelo menos 10 caracteres."); valid = false; }
      if (!valid) return;

      const submit = $('[data-testid="contact-submit-button"]', form);
      submit.disabled = true;
      const previousContent = submit.innerHTML;
      submit.textContent = "Enviando…";
      try {
        const response = await fetch("https://dev-vevelyn.preview.emergentagent.com/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: fields.name.value.trim(),
            email: fields.email.value.trim(),
            subject: fields.subject.value.trim(),
            message: fields.message.value.trim(),
          }),
        });
        if (!response.ok) throw new Error("Falha no envio");
        card.innerHTML = successMarkup();
        showToast("Mensagem enviada!", "Obrigada pelo contato — responderei em breve.");
        bind('[data-testid="contact-send-another"]', "click", () => {
          card.innerHTML = originalForm;
          initContactForm();
        }, card);
      } catch {
        submit.disabled = false;
        submit.innerHTML = previousContent;
        let errorState = $('[data-testid="contact-error-state"]', form);
        if (!errorState) {
          errorState = document.createElement("p");
          errorState.dataset.testid = "contact-error-state";
          errorState.className = "flex items-center gap-2 text-sm text-red-400";
          errorState.textContent = "Não foi possível enviar. Tente novamente.";
          submit.insertAdjacentElement("beforebegin", errorState);
        }
        showToast("Erro no envio", "Tente novamente em instantes.");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    createMobileMenu();
    initNavigation();
    initHeroGlow();
    initTechTabs();
    initProjectFilters();
    initProjectDetails();
    initProjectActions();
    initExternalActions();
    initContactForm();
  });
})();
