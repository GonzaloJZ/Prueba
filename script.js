document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. NAVEGACIÓN ENTRE LAS 3 INTERFACES (P4 / Parte II)
     ======================================================================== */
  const navTabs = document.querySelectorAll(".nav-tab");
  const viewPanels = document.querySelectorAll(".view-panel");

  navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      navTabs.forEach((t) => t.classList.remove("active"));
      viewPanels.forEach((p) => p.classList.remove("active"));

      tab.classList.add("active");
      const targetId = tab.getAttribute("data-target");
      document.getElementById(targetId).classList.add("active");
    });
  });

  /* ========================================================================
     2. INTERACCIONES VISTA 1 — SEGMENTO 1 (MÓVIL)
     ======================================================================== */
  // Buscador y filtros tipo chip (Clasificación Múltiple)
  const searchInput = document.getElementById("mobile-search");
  const filterChips = document.querySelectorAll(".chip");
  const mobileCards = document.querySelectorAll(".m-card");
  let activeCategory = "todos";

  function filterMobileCards() {
    const query = searchInput.value.toLowerCase().trim();
    mobileCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const categories = card.getAttribute("data-category");
      const matchesQuery = text.includes(query);
      const matchesCat = activeCategory === "todos" || categories.includes(activeCategory);
      card.style.display = matchesQuery && matchesCat ? "block" : "none";
    });
  }

  searchInput.addEventListener("input", filterMobileCards);

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeCategory = chip.getAttribute("data-filter");
      filterMobileCards();
    });
  });

  // Glosario interactivo de términos técnicos
  document.querySelectorAll(".glossary-term").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".m-card");
      const popover = card.querySelector(".glossary-popover");
      const definition = btn.getAttribute("data-term");

      if (!popover.hidden && popover.textContent === definition) {
        popover.hidden = true;
      } else {
        popover.textContent = "📘 " + definition;
        popover.hidden = false;
      }
    });
  });

  // Principio de Revelación (Disclosure) para requisitos
  document.querySelectorAll(".btn-disclosure").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".m-card");
      const details = card.querySelector(".disclosure-content");
      details.hidden = !details.hidden;
      btn.textContent = details.hidden ? "Ver requisitos" : "Ocultar requisitos";
    });
  });

  // Guardar alertas de fecha límite (Feedback inmediato)
  const savedBadge = document.getElementById("saved-counter-badge");
  document.querySelectorAll(".btn-save").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("saved");
      const isSaved = btn.classList.contains("saved");
      btn.textContent = isSaved ? "Guardado ✓" : "Guardar alerta";

      const totalSaved = document.querySelectorAll(".btn-save.saved").length;
      savedBadge.textContent = `Guardados: ${totalSaved}`;
    });
  });

  // Control del usuario sobre el Asistente IA de Ruta Formativa (P3)
  const goalSelect = document.getElementById("goal-select");
  const aiExplainV1 = document.getElementById("ai-explanation-v1");
  const toggleAiV1 = document.getElementById("toggle-ai-v1");

  const aiRoutes = {
    web: "<strong>Sugerido porque:</strong> Buscas prácticas en <em>Desarrollo Web</em> y reforzar <strong>SQL Básico</strong> aumenta tu compatibilidad en un 35%.",
    datos: "<strong>Sugerido porque:</strong> Tu objetivo es <em>Analítica de Datos Jr.</em>; el <strong>Bootcamp SQL y ETL</strong> cubre el 80% de requisitos técnicos.",
    ux: "<strong>Sugerido porque:</strong> Elegiste <em>Diseño UX/UI</em>; te recomendamos una mentoría en <strong>Pruebas de Usabilidad y Accesibilidad</strong>."
  };

  goalSelect.addEventListener("change", (e) => {
    aiExplainV1.innerHTML = aiRoutes[e.target.value];
  });

  toggleAiV1.addEventListener("click", () => {
    const isHidden = aiExplainV1.hidden;
    aiExplainV1.hidden = !isHidden;
    toggleAiV1.textContent = isHidden ? "Ocultar" : "Mostrar IA";
  });

  /* ========================================================================
     3. INTERACCIONES VISTA 2 — SEGMENTO 2 (ESCRITORIO)
     ======================================================================== */
  // Control de privacidad granular
  const privacyToggles = document.querySelectorAll(".privacy-toggle");
  const privacyFeedback = document.getElementById("privacy-feedback");

  privacyToggles.forEach((toggle) => {
    toggle.addEventListener("change", () => {
      const activeCount = document.querySelectorAll(".privacy-toggle:checked").length;
      privacyFeedback.textContent = `Estado: ${activeCount} de 3 reglas de privacidad activas ✓`;
    });
  });

  // Motor IA de Habilidades Transferibles: calibración de pesos en tiempo real
  const weightSalary = document.getElementById("weight-salary");
  const weightSkills = document.getElementById("weight-skills");
  const weightRemote = document.getElementById("weight-remote");
  const resetWeightsBtn = document.getElementById("reset-ai-weights");

  function recalculateAiScores() {
    const s = Number(weightSalary.value);
    const k = Number(weightSkills.value);
    const r = Number(weightRemote.value);

    document.getElementById("val-salary").textContent = `${s}%`;
    document.getElementById("val-skills").textContent = `${k}%`;
    document.getElementById("val-remote").textContent = `${r}%`;

    const scoreA = Math.min(99, Math.round(70 + (k * 0.18) + (r * 0.12)));
    const scoreB = Math.min(95, Math.round(62 + (s * 0.20) + (k * 0.08)));

    document.getElementById("match-score-a").textContent = `Afinidad IA: ${scoreA}%`;
    document.getElementById("match-score-b").textContent = `Afinidad IA: ${scoreB}%`;
  }

  [weightSalary, weightSkills, weightRemote].forEach((slider) => {
    slider.addEventListener("input", recalculateAiScores);
  });

  resetWeightsBtn.addEventListener("click", () => {
    weightSalary.value = 50;
    weightSkills.value = 80;
    weightRemote.value = 70;
    recalculateAiScores();
  });

  // Postulación en 1 clic con feedback
  const btnApplyA = document.getElementById("btn-apply-a");
  const feedbackA = document.getElementById("feedback-a");

  btnApplyA.addEventListener("click", () => {
    btnApplyA.textContent = "Postulación Enviada ✓";
    feedbackA.textContent = "Confirmado: Tu perfil verificado fue enviado respetando tus reglas de privacidad.";
    feedbackA.hidden = false;
  });

  /* ========================================================================
     4. INTERACCIONES VISTA 3 — SEGMENTO 3 (ACCESIBLE Y GUIADO)
     ======================================================================== */
  const accessibleRoot = document.getElementById("accessible-root");
  const btnFont = document.getElementById("btn-toggle-font");
  const btnContrast = document.getElementById("btn-toggle-contrast");
  const btnReadAloud = document.getElementById("btn-read-aloud");

  btnFont.addEventListener("click", () => {
    accessibleRoot.classList.toggle("large-text");
    btnFont.textContent = accessibleRoot.classList.contains("large-text")
      ? "Aa- Letra Normal"
      : "Aa+ Aumentar Letra";
  });

  btnContrast.addEventListener("click", () => {
    accessibleRoot.classList.toggle("high-contrast");
  });

  btnReadAloud.addEventListener("click", () => {
    const message = "Paso 1: Verifica tus datos precargados y presiona el botón verde para confirmar tu postulación.";
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.lang = "es-ES";
      window.speechSynthesis.speak(utterance);
    } else {
      alert(message);
    }
  });

  // Simulación Interfaz Emergente por Voz (VUI) con confirmación humana
  const btnVoice = document.getElementById("btn-simulate-voice");
  const vuiResult = document.getElementById("vui-result");
  const btnVuiAccept = document.getElementById("btn-vui-accept");
  const btnVuiClear = document.getElementById("btn-vui-clear");

  btnVoice.addEventListener("click", () => {
    vuiResult.hidden = false;
  });

  btnVuiAccept.addEventListener("click", () => {
    vuiResult.innerHTML = "<p><strong>✓ Búsqueda confirmada:</strong> Mostrando vacante compatible en el Paso 1.</p>";
  });

  btnVuiClear.addEventListener("click", () => {
    vuiResult.hidden = true;
  });

  // Flujo guiado de 3 pasos con constancia y seguimiento
  const step1Box = document.getElementById("guided-step-1");
  const step3Box = document.getElementById("guided-step-3");
  const stepInd1 = document.getElementById("step-ind-1");
  const stepInd2 = document.getElementById("step-ind-2");
  const stepInd3 = document.getElementById("step-ind-3");

  document.getElementById("btn-confirm-submit").addEventListener("click", () => {
    step1Box.hidden = true;
    step3Box.hidden = false;

    stepInd1.classList.remove("active");
    stepInd1.classList.add("done");
    stepInd2.classList.add("done");
    stepInd3.classList.add("active");
  });

  document.getElementById("btn-reset-guided").addEventListener("click", () => {
    step3Box.hidden = true;
    step1Box.hidden = false;

    stepInd1.classList.remove("done");
    stepInd1.classList.add("active");
    stepInd2.classList.remove("done");
    stepInd3.classList.remove("active");
  });
});