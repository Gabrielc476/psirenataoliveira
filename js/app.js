(function () {
  "use strict";

  const cfg = window.RENATA_CONFIG || {};
  const prof = cfg.professional || {};
  const contact = cfg.contact || {};
  const features = cfg.features || {};
  const assets = cfg.assets || {};

  const cleanPhone = String(contact.whatsappNumber || "").replace(/\D/g, "");
  const isPlaceholderPhone = !cleanPhone || cleanPhone.length < 10 || /99999999$/.test(cleanPhone);

  // 1. Hidratação de dados configuráveis
  function hydrateConfig() {
    const textMap = {
      name: prof.name || "Renata Oliveira",
      title: prof.title || "Psicóloga",
      crp: prof.crp || "CRP 13/14591",
      motto: prof.motto || "Para crescer sem se perder de si.",
      scheduleWindow: prof.scheduleWindow || "",
      scheduleWindowShort: "Horários executivos",
      approach: prof.approach || "",
      audienceSummary: prof.audienceSummary || "",
      bioLead: prof.bioLead || "",
      bioDetail: prof.bioDetail || "",
      feePolicy: prof.feePolicy || "",
      inPersonCity: features.inPersonCity || "",
      inPersonAddress: features.inPersonAddress ? `, ${features.inPersonAddress}` : "",
      instagramHandle: contact.instagramHandle || "@psi.renataoliveira",
    };

    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (key in textMap && textMap[key] !== "") {
        el.textContent = textMap[key];
      }
    });

    // Chaves modulares de exibição
    document.querySelectorAll("[data-feature]").forEach((el) => {
      const feat = el.getAttribute("data-feature");
      if (feat in features) {
        el.hidden = !features[feat];
      }
    });

    // Instagram (deriva automaticamente do @handle caso instagramUrl esteja vazio)
    const igLink = document.querySelector("[data-instagram-link]");
    if (igLink) {
      const handleClean = String(textMap.instagramHandle || "").replace(/^@/, "").trim();
      const url = contact.instagramUrl && !/instagram\.com\/?$/.test(contact.instagramUrl)
        ? contact.instagramUrl
        : handleClean
          ? `https://instagram.com/${handleClean}`
          : "https://instagram.com/";
      igLink.href = url;
    }

    // Logo oficial (se enviada no Drive)
    if (assets.logoImgUrl) {
      const brandMark = document.querySelector("[data-brand-mark]");
      if (brandMark) {
        brandMark.innerHTML = `<img src="${assets.logoImgUrl}" alt="Logo ${textMap.name}" />`;
      }
    }

    // Fotos profissionais (quando chegarem do Drive)
    if (assets.heroPhotoUrl) {
      const placeholder = document.querySelector("[data-hero-placeholder]");
      const photoBox = document.querySelector("[data-hero-photo]");
      const img = document.querySelector("[data-hero-img]");
      if (placeholder && photoBox && img) {
        img.src = assets.heroPhotoUrl;
        img.alt = `${textMap.title} ${textMap.name} (${textMap.crp})`;
        placeholder.hidden = true;
        photoBox.hidden = false;
      }
    }

    if (assets.aboutPhotoUrl) {
      const placeholder = document.querySelector("[data-about-placeholder]");
      const photoBox = document.querySelector("[data-about-photo]");
      const img = document.querySelector("[data-about-img]");
      if (placeholder && photoBox && img) {
        img.src = assets.aboutPhotoUrl;
        img.alt = `${textMap.title} ${textMap.name}`;
        placeholder.hidden = true;
        photoBox.hidden = false;
      }
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  // 2. Check-in Silencioso + Espelho Interativo + Construtor Editável
  const state = {
    pillar: "psicoterapia",
    discreet: false,
    topicsByPillar: {
      psicoterapia: [],
      carreira: [],
      empresas: [],
      avaliar: [],
    },
    period: "no período da noite",
    customEdited: false,
  };

  const pillarTopics = {
    psicoterapia: {
      label: "2. Contextualize sua rotina:",
      items: [
        { short: "Sobrecarga e pressão", full: "sobrecarga de trabalho e pressão por resultado" },
        { short: "Sinais de burnout", full: "sinais de burnout e cansaço que não passa" },
        { short: "Ansiedade de liderança", full: "ansiedade de liderança" },
        { short: "Síndrome do impostor", full: "síndrome do impostor" },
        { short: "Dificuldade de desligar", full: "dificuldade de desligar fora do expediente" },
        { short: "Trabalho × Família", full: "conflitos de equilíbrio entre trabalho e família" },
      ],
    },
    carreira: {
      label: "2. Contextualize seu momento de carreira:",
      items: [
        { short: "Transição para liderança", full: "transição para cargos de gestão ou diretoria" },
        { short: "Orientação profissional", full: "orientação profissional e redefinição de rota" },
        { short: "Posicionamento e voz", full: "posicionamento profissional e conversas difíceis" },
        { short: "Crescer sem se perder", full: "crescimento sustentável sem se perder de si" },
        { short: "Aposentadoria / novo ciclo", full: "preparação emocional e de carreira para aposentadoria ou novo ciclo" },
        { short: "Empresas · NR-1 / Palestras", full: "palestras organizacionais e ações de saúde mental alinhadas à NR-1" },
      ],
    },
    avaliar: {
      label: "2. Sinalize o que mais pesa hoje:",
      items: [
        { short: "Sobrecarga e exaustão", full: "sobrecarga de trabalho e exaustão" },
        { short: "Ansiedade de liderança", full: "ansiedade de liderança" },
        { short: "Terapia (TCC) ou mentoria?", full: "entender se o melhor caminho agora é psicoterapia (TCC) ou mentoria" },
        { short: "Trabalho × Família", full: "equilíbrio entre trabalho e vida pessoal" },
        { short: "Próximo passo na carreira", full: "decisões e próximo passo na carreira" },
      ],
    },
  };

  const pillarLabels = {
    psicoterapia: "Psicoterapia Clínica",
    carreira: "Mentoria de Carreira e Orientação Profissional",
    empresas: "Atendimento a Empresas (palestras organizacionais, NR-1 e treinamentos)",
    avaliar: "entender qual formato faz mais sentido para o meu momento (Psicoterapia ou Mentoria)",
  };

  function getCurrentTopics() {
    return state.topicsByPillar[state.pillar] || [];
  }

  function formatTopicsList(items) {
    if (items.length === 0) return "";
    if (items.length === 1) return items[0];
    return `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`;
  }

  function buildMessage() {
    const firstName = (prof.name || "Renata").split(" ")[0];
    const modalitySuffix =
      features.onlineService && features.inPersonService
        ? " (on-line ou presencial)"
        : features.onlineService
          ? " (on-line)"
          : features.inPersonService
            ? " (presencial)"
            : "";

    const psiTopics = state.topicsByPillar.psicoterapia || [];
    const carreiraTopics = state.topicsByPillar.carreira || [];
    const hasBothPillars = state.pillar !== "empresas" && psiTopics.length > 0 && carreiraTopics.length > 0;

    if (state.discreet) {
      const discreetSubject = hasBothPillars
        ? `consultar funcionamento, valores e horários para ${pillarLabels.psicoterapia} e ${pillarLabels.carreira}`
        : state.pillar === "avaliar"
          ? "entender o funcionamento e consultar horários"
          : `consultar funcionamento, valores e horários para ${pillarLabels[state.pillar]}`;
      return `Olá, ${firstName}! Vim pelo seu site e gostaria de ${discreetSubject} ${state.period}${modalitySuffix}.`;
    }

    const frente = hasBothPillars
      ? `gostaria de verificar disponibilidade e valores para ${pillarLabels.psicoterapia} e ${pillarLabels.carreira}`
      : state.pillar === "avaliar"
        ? `gostaria de ${pillarLabels.avaliar}`
        : `gostaria de verificar disponibilidade e valores para ${pillarLabels[state.pillar]}`;

    let topicsText = "";
    if (hasBothPillars) {
      topicsText = ` Hoje o que mais tem pesado na minha rotina é ${formatTopicsList(psiTopics)}, e em carreira busco apoio com ${formatTopicsList(carreiraTopics)}.`;
    } else {
      const topics = getCurrentTopics();
      if (topics.length > 0) {
        topicsText =
          state.pillar === "carreira"
            ? ` Hoje busco apoio principalmente com ${formatTopicsList(topics)}.`
            : ` Hoje o que mais tem pesado na minha rotina é ${formatTopicsList(topics)}.`;
      }
    }

    return `Olá, ${firstName}! Vim pelo seu site e ${frente}.${topicsText} Tenho preferência por horários ${state.period}${modalitySuffix}.`;
  }

  function updateWhatsappLink(msg) {
    const waLink = document.getElementById("whatsapp-builder-link");
    const demoNotice = document.getElementById("demo-whatsapp-notice");
    if (!waLink) return;

    if (isPlaceholderPhone) {
      waLink.removeAttribute("href");
      waLink.setAttribute("aria-disabled", "true");
      if (demoNotice) demoNotice.hidden = false;
    } else {
      waLink.href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
      waLink.removeAttribute("aria-disabled");
      if (demoNotice) demoNotice.hidden = true;
    }
  }

  function syncSignalsUI() {
    const currentTopics = getCurrentTopics();
    const totalAcrossAll = Object.values(state.topicsByPillar).reduce(
      (sum, arr) => sum + arr.length,
      0
    );

    // Atualiza contador no topo de #sinais e estado neutro combinado no #checkin
    const counterEl = document.getElementById("signals-counter");
    const jumpLink = document.getElementById("signals-jump-link");
    const psiCount = (state.topicsByPillar.psicoterapia || []).length;
    const carreiraCount = (state.topicsByPillar.carreira || []).length;
    const bothSelected = psiCount > 0 && carreiraCount > 0;

    const shell = document.querySelector(".checkin-shell");
    if (shell) {
      shell.setAttribute("data-both-pillars", String(bothSelected));
    }

    if (counterEl) {
      if (bothSelected) {
        counterEl.textContent = `${totalAcrossAll} sinais selecionados (Psicoterapia e Carreira)`;
      } else {
        counterEl.textContent = `${totalAcrossAll} ${totalAcrossAll === 1 ? "sinal selecionado" : "sinais selecionados"}`;
      }
    }
    if (jumpLink) {
      jumpLink.hidden = totalAcrossAll === 0;
    }

    // Sincroniza botões de #sinais
    document.querySelectorAll("[data-signal-topic]").forEach((btn) => {
      const pillar = btn.getAttribute("data-signal-pillar") || "psicoterapia";
      const topic = btn.getAttribute("data-signal-topic");
      const list = state.topicsByPillar[pillar] || [];
      const isSelected = list.includes(topic);

      btn.setAttribute("aria-pressed", String(isSelected));
      btn.disabled = false;
      const textEl = btn.querySelector(".signal-toggle__text");
      if (textEl) {
        textEl.textContent = isSelected ? "Incluído no check-in" : "Incluir no check-in";
      }
    });
  }

  function updateMobileSummaryBar() {
    const summaryEl = document.getElementById("mobile-checkin-summary");
    if (!summaryEl) return;

    if (state.discreet) {
      summaryEl.textContent = "Modo discreto · pronto para enviar";
      return;
    }
    const count = getCurrentTopics().length;
    const label =
      state.pillar === "carreira"
        ? "Carreira"
        : state.pillar === "empresas"
          ? "Empresas"
          : state.pillar === "avaliar"
            ? "Avaliar"
            : "Psicoterapia";
    summaryEl.textContent =
      count > 0
        ? `${label} · ${count} ${count === 1 ? "ponto" : "pontos"} selecionados`
        : `${label} · mensagem pronta`;
  }

  function renderMessage(forceSync = false) {
    const textarea = document.getElementById("message-preview");
    const resetBtn = document.getElementById("reset-message-btn");
    if (!textarea) return;

    const generated = buildMessage();
    if (forceSync || !state.customEdited) {
      textarea.value = generated;
      state.customEdited = false;
      if (resetBtn) resetBtn.hidden = true;
    }

    updateWhatsappLink(textarea.value);
    updateMobileSummaryBar();
  }

  function renderTopicChips() {
    const chipsContainer = document.getElementById("topic-chips");
    const topicsLabel = document.getElementById("topics-label");
    const countEl = document.getElementById("topics-count");
    const config = pillarTopics[state.pillar] || pillarTopics.psicoterapia;
    const selected = getCurrentTopics();

    if (topicsLabel) topicsLabel.textContent = config.label;
    if (countEl) {
      countEl.textContent = `${selected.length} ${selected.length === 1 ? "selecionado" : "selecionados"}`;
    }

    if (!chipsContainer) return;

    chipsContainer.innerHTML = "";
    config.items.forEach((item) => {
      const isSelected = selected.includes(item.full);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.setAttribute("aria-pressed", String(isSelected));
      btn.setAttribute("data-topic", item.full);
      btn.disabled = state.discreet;
      btn.textContent = item.short;
      chipsContainer.appendChild(btn);
    });
  }

  function setActivePillar(pillarValue) {
    state.pillar = pillarValue;

    const shell = document.querySelector(".checkin-shell");
    if (shell) {
      shell.setAttribute("data-active-pillar", pillarValue);
    }

    const radio = document.querySelector(`input[name="checkin-pillar"][value="${pillarValue}"]`);
    if (radio) {
      radio.checked = true;
    }

    renderTopicChips();
    syncSignalsUI();
    renderMessage(true);
  }

  function toggleTopic(pillar, topic) {
    const list = state.topicsByPillar[pillar] || [];
    const idx = list.indexOf(topic);

    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(topic);
    }

    renderTopicChips();
    syncSignalsUI();
    renderMessage(true);
  }

  function initCheckin() {
    renderTopicChips();
    syncSignalsUI();

    // Radios nativos de Frente (suporte nativo a setas e teclado)
    document.querySelectorAll('input[name="checkin-pillar"]').forEach((input) => {
      input.addEventListener("change", () => {
        if (input.checked) {
          setActivePillar(input.value);
        }
      });
    });

    // Radios nativos de Turno (permanecem ativos no Modo Discreto!)
    document.querySelectorAll('input[name="checkin-period"]').forEach((input) => {
      input.addEventListener("change", () => {
        if (input.checked) {
          state.period = input.value;
          renderMessage(true);
        }
      });
    });

    // Ponte dos Pilares (Díptico Marsala / Oliva / Corporativo) -> Check-in
    document.querySelectorAll("[data-select-pillar]").forEach((cta) => {
      cta.addEventListener("click", () => {
        const targetPillar = cta.getAttribute("data-select-pillar");
        const targetTopic = cta.getAttribute("data-select-topic");
        if (targetPillar) {
          setActivePillar(targetPillar);
          if (targetTopic) {
            const list = state.topicsByPillar[targetPillar] || [];
            if (!list.includes(targetTopic)) {
              toggleTopic(targetPillar, targetTopic);
            }
          }
        }
      });
    });

    // Ponte do Espelho da Rotina (#sinais) -> Check-in
    const signalsLedger = document.getElementById("signals-ledger");
    if (signalsLedger) {
      signalsLedger.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-signal-topic]");
        if (!btn) return;
        const pillar = btn.getAttribute("data-signal-pillar") || "psicoterapia";
        const topic = btn.getAttribute("data-signal-topic");

        // Se estiver adicionando um sinal de outra frente, alinha a frente ativa sem apagar seleções
        const list = state.topicsByPillar[pillar] || [];
        const isAdding = !list.includes(topic);
        if (isAdding && state.pillar !== pillar) {
          state.pillar = pillar;
          const shell = document.querySelector(".checkin-shell");
          if (shell) shell.setAttribute("data-active-pillar", pillar);
          const radio = document.querySelector(`input[name="checkin-pillar"][value="${pillar}"]`);
          if (radio) radio.checked = true;
        }
        toggleTopic(pillar, topic);
      });
    }

    // Modo Discreto (colapsa #topics-group, mantém #period-group ativo!)
    const discreetToggle = document.getElementById("discreet-toggle");
    const topicsGroup = document.getElementById("topics-group");
    if (discreetToggle) {
      discreetToggle.addEventListener("change", () => {
        state.discreet = discreetToggle.checked;
        if (topicsGroup) {
          topicsGroup.hidden = state.discreet;
        }
        renderTopicChips();
        renderMessage(true);
      });
    }

    // Chips de demandas (sem remoção silenciosa — trava no 3/3)
    const chipsContainer = document.getElementById("topic-chips");
    if (chipsContainer) {
      chipsContainer.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-topic]");
        if (!chip || chip.disabled || state.discreet) return;
        toggleTopic(state.pillar, chip.getAttribute("data-topic"));
      });
    }

    // Edição livre na prévia + restaurar sugestão
    const textarea = document.getElementById("message-preview");
    const resetBtn = document.getElementById("reset-message-btn");
    if (textarea) {
      textarea.addEventListener("input", () => {
        state.customEdited = true;
        if (resetBtn) resetBtn.hidden = false;
        updateWhatsappLink(textarea.value);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        renderMessage(true);
      });
    }

    // Copiar texto com fallback seguro para WebViews (Instagram)
    const copyBtn = document.getElementById("copy-message-btn");
    const copyLabel = document.getElementById("copy-message-label");
    const copyLive = document.getElementById("copy-status-live");
    if (copyBtn && copyLabel && textarea) {
      copyBtn.addEventListener("click", async () => {
        const text = textarea.value;
        let copied = false;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
            copied = true;
          }
        } catch {
          copied = false;
        }

        if (!copied) {
          textarea.focus();
          textarea.select();
          try {
            copied = document.execCommand("copy");
          } catch {
            copied = false;
          }
        }

        const feedback = copied ? "Mensagem copiada" : "Texto selecionado. Toque em Copiar";
        copyLabel.textContent = feedback;
        if (copyLive) copyLive.textContent = feedback;
        setTimeout(() => {
          copyLabel.textContent = "Copiar texto";
        }, 2400);
      });
    }

    renderMessage(true);
  }

  // 3. Accordion FAQ
  function initFaq() {
    const faqList = document.getElementById("faq-list");
    if (!faqList) return;

    faqList.addEventListener("click", (e) => {
      const trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;

      const panelId = trigger.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      if (!panel) return;

      const expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  }

  // 4. Header, Drawer Mobile (overlay + clique fora), Active Nav & FAB inteligente
  function initChrome() {
    const header = document.getElementById("topo");
    const fab = document.getElementById("fab-whatsapp");
    const mobileBar = document.getElementById("mobile-checkin-bar");
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    let checkinVisible = false;
    let footerVisible = false;
    let controlsVisible = false;
    let previewVisible = false;

    function updateFloatingUI() {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle("is-scrolled", y > 24);

      if (mobileBar) {
        const showBar = controlsVisible && !previewVisible;
        mobileBar.hidden = !showBar;
      }

      if (fab && features.floatingWhatsapp !== false) {
        const hideFab = y < 460 || checkinVisible || footerVisible || (controlsVisible && !previewVisible);
        fab.hidden = hideFab;
      }
    }

    window.addEventListener("scroll", updateFloatingUI, { passive: true });
    updateFloatingUI();

    if ("IntersectionObserver" in window) {
      // Oculta FAB quando #checkin ou rodapé estão na tela
      const hideObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target.id === "checkin") checkinVisible = entry.isIntersecting;
            if (entry.target.tagName === "FOOTER") footerVisible = entry.isIntersecting;
          });
          updateFloatingUI();
        },
        { threshold: 0.08 }
      );
      const checkinEl = document.getElementById("checkin");
      const footerEl = document.querySelector("footer.site-footer");
      if (checkinEl) hideObserver.observe(checkinEl);
      if (footerEl) hideObserver.observe(footerEl);

      // Mostra barra compacta mobile quando usuário está marcando chips e a prévia ainda está abaixo da dobra
      const previewObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target.classList.contains("checkin-controls")) {
              controlsVisible = entry.isIntersecting;
            }
            if (entry.target.id === "checkin-preview-box") {
              previewVisible = entry.isIntersecting;
            }
          });
          updateFloatingUI();
        },
        { threshold: 0.12 }
      );
      const controlsEl = document.querySelector(".checkin-controls");
      const previewBox = document.getElementById("checkin-preview-box");
      if (controlsEl) previewObserver.observe(controlsEl);
      if (previewBox) previewObserver.observe(previewBox);

      // Destaque ativo na navegação desktop
      const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const match = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("is-current", match);
              if (match) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );

      ["sinais", "atuacao", "processo", "sobre", "duvidas"].forEach((id) => {
        const sec = document.getElementById(id);
        if (sec) navObserver.observe(sec);
      });
    }

    if (menuBtn && drawer) {
      const setDrawer = (open) => {
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
        drawer.hidden = !open;
      };

      menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
        setDrawer(!isOpen);
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setDrawer(false));
      });

      document.addEventListener("click", (e) => {
        if (!drawer.hidden && !drawer.contains(e.target) && !menuBtn.contains(e.target)) {
          setDrawer(false);
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !drawer.hidden) {
          setDrawer(false);
          menuBtn.focus();
        }
      });
    }
  }

  // Inicialização
  hydrateConfig();
  initCheckin();
  initFaq();
  initChrome();
})();
