/**
 * Gradbit Drops - Gerenciador Central de Configurações
 * - Seletor de Tema (Claro como padrão, Escuro) com Anti-FOUC
 * - Slider de Volume do Web Audio Engine (0% a 100%) com feedback sonoro
 * - Redefinição de Progresso (Zerar Pontos e Lições Concluídas) com confirmação segura
 */

(function () {
  // 1. Aplicação Imediata de Tema Anti-FOUC
  try {
    const savedTheme = localStorage.getItem('gradbit_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
  } catch (e) {}

  // 2. Inicialização dos Componentes visuais quando o DOM estiver pronto
  function initSettings() {
    ensureGearButton();
    ensureModalDOM();
    bindEvents();
    syncUIState();
  }

  // Insere a engrenagem no cabeçalho se ela ainda não estiver lá
  function ensureGearButton() {
    if (document.getElementById('btnSettingsGear')) return;

    const scoreBadge = document.getElementById('playerScoreBadge') || document.querySelector('.user-score-badge');
    if (!scoreBadge) return;

    const btn = document.createElement('button');
    btn.className = 'btn-settings-gear';
    btn.id = 'btnSettingsGear';
    btn.setAttribute('aria-label', 'Configurações');
    btn.setAttribute('title', 'Configurações da Plataforma');
    btn.innerHTML = `
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
      </svg>
    `;

    // Insere ao lado do badge de pontuação
    scoreBadge.insertAdjacentElement('afterend', btn);
  }

  // Cria e injeta o modal na página
  function ensureModalDOM() {
    if (document.getElementById('settingsModalBackdrop')) return;

    const backdrop = document.createElement('div');
    backdrop.className = 'settings-backdrop';
    backdrop.id = 'settingsModalBackdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'settingsModalTitle');

    backdrop.innerHTML = `
      <div class="settings-modal" id="settingsModalCard">
        <div class="settings-header">
          <div class="settings-title" id="settingsModalTitle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"></circle>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
            <span>Configurações</span>
          </div>
          <button class="btn-close-settings" id="btnCloseSettings" aria-label="Fechar configurações">✕</button>
        </div>

        <div class="settings-body">
          <!-- 1. TEMA DE EXIBIÇÃO -->
          <div class="settings-section">
            <div class="settings-section-title">Tema Visual</div>
            <div class="settings-section-desc">Escolha a aparência da plataforma para o seu conforto visual.</div>
            <div class="theme-switch-group">
              <button class="btn-theme-option active" id="btnThemeLight" data-theme-val="light">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
                <span>Claro (Padrão)</span>
              </button>
              <button class="btn-theme-option" id="btnThemeDark" data-theme-val="dark">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
                <span>Escuro</span>
              </button>
            </div>
          </div>

          <!-- 2. VOLUME DOS EFEITOS -->
          <div class="settings-section">
            <div class="settings-section-title">Efeitos Sonoros</div>
            <div class="settings-section-desc">Ajuste o volume dos cliques, interações táteis e feedbacks.</div>
            <div class="volume-control-row">
              <div class="volume-icon" id="volumeIconWrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" id="volumeIconSvg">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                </svg>
              </div>
              <input type="range" min="0" max="100" value="80" class="volume-slider" id="settingsVolumeSlider" aria-label="Volume dos sons" />
              <div class="volume-percentage" id="settingsVolumeValue">80%</div>
            </div>
          </div>

          <!-- 3. APAGAR PROGRESSO -->
          <div class="settings-section">
            <div class="settings-section-title">Progresso e Dados</div>
            <div class="settings-section-desc">Zere sua pontuação acumulada e o histórico de lições concluídas.</div>
            <button class="btn-danger-outline" id="btnResetProgressTrigger">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="1 4 1 10 7 10"></polyline>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
              </svg>
              <span>Zerar Meu Progresso</span>
            </button>

            <!-- Confirmação de Segurança Inline -->
            <div class="reset-confirm-box" id="resetConfirmBox" style="display: none;">
              <div class="reset-confirm-msg">
                ⚠️ <strong>Atenção:</strong> Seus pontos e o progresso em todas as lições serão apagados. Deseja continuar?
              </div>
              <div class="reset-confirm-actions">
                <button class="btn-reset-cancel" id="btnCancelReset">Cancelar</button>
                <button class="btn-reset-confirm" id="btnConfirmReset">Sim, Zerar Tudo</button>
              </div>
            </div>

            <!-- Toast de Sucesso -->
            <div id="resetSuccessNotice" style="display: none; padding: 10px 14px; border-radius: 8px; background: #f0fdf4; border: 1px solid #86efac; color: #166534; font-size: 0.86rem; font-weight: 600; text-align: center;">
              ✓ Progresso zerado com sucesso!
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);
  }

  // Vincula todos os ouvintes de eventos
  function bindEvents() {
    const backdrop = document.getElementById('settingsModalBackdrop');
    const modal = document.getElementById('settingsModalCard');
    const btnClose = document.getElementById('btnCloseSettings');

    // Abre ao clicar na engrenagem (delegação de clique para robustez)
    document.addEventListener('click', (e) => {
      const gear = e.target.closest('#btnSettingsGear') || e.target.closest('.btn-settings-gear');
      if (gear) {
        e.preventDefault();
        openModal();
      }
    });

    if (btnClose) {
      btnClose.addEventListener('click', closeModal);
    }

    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
    }

    // Tecla Escape para fechar
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop && backdrop.classList.contains('open')) {
        closeModal();
      }
    });

    // 1. TEMA: Botões Claro / Escuro
    const btnLight = document.getElementById('btnThemeLight');
    const btnDark = document.getElementById('btnThemeDark');

    if (btnLight) {
      btnLight.addEventListener('click', () => applyTheme('light'));
    }
    if (btnDark) {
      btnDark.addEventListener('click', () => applyTheme('dark'));
    }

    // 2. VOLUME: Slider
    const volSlider = document.getElementById('settingsVolumeSlider');
    const volText = document.getElementById('settingsVolumeValue');

    if (volSlider) {
      volSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        if (volText) volText.textContent = `${val}%`;
        updateVolumeIcon(val);
        if (window.audioEngine) {
          window.audioEngine.setVolume(val / 100);
        }
      });

      volSlider.addEventListener('change', () => {
        if (window.audioEngine) {
          window.audioEngine.playSnap();
        }
      });
    }

    // 3. ZERAR PROGRESSO
    const btnTrigger = document.getElementById('btnResetProgressTrigger');
    const confirmBox = document.getElementById('resetConfirmBox');
    const btnCancel = document.getElementById('btnCancelReset');
    const btnConfirm = document.getElementById('btnConfirmReset');
    const successNotice = document.getElementById('resetSuccessNotice');

    if (btnTrigger && confirmBox) {
      btnTrigger.addEventListener('click', () => {
        btnTrigger.style.display = 'none';
        confirmBox.style.display = 'flex';
        if (successNotice) successNotice.style.display = 'none';
        if (window.audioEngine) window.audioEngine.playClick();
      });
    }

    if (btnCancel && confirmBox && btnTrigger) {
      btnCancel.addEventListener('click', () => {
        confirmBox.style.display = 'none';
        btnTrigger.style.display = 'flex';
        if (window.audioEngine) window.audioEngine.playClick();
      });
    }

    if (btnConfirm) {
      btnConfirm.addEventListener('click', () => {
        executeResetProgress();
      });
    }
  }

  function openModal() {
    const backdrop = document.getElementById('settingsModalBackdrop');
    if (!backdrop) return;
    syncUIState();
    backdrop.classList.add('open');
    if (window.audioEngine) window.audioEngine.playClick();
  }

  function closeModal() {
    const backdrop = document.getElementById('settingsModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('open');

    // Reseta estado do botão de confirmação
    const btnTrigger = document.getElementById('btnResetProgressTrigger');
    const confirmBox = document.getElementById('resetConfirmBox');
    const successNotice = document.getElementById('resetSuccessNotice');
    if (btnTrigger) btnTrigger.style.display = 'flex';
    if (confirmBox) confirmBox.style.display = 'none';
    if (successNotice) successNotice.style.display = 'none';
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    try {
      localStorage.setItem('gradbit_theme', normalized);
    } catch (e) {}

    const btnLight = document.getElementById('btnThemeLight');
    const btnDark = document.getElementById('btnThemeDark');
    if (btnLight) btnLight.classList.toggle('active', normalized === 'light');
    if (btnDark) btnDark.classList.toggle('active', normalized === 'dark');

    if (window.audioEngine) window.audioEngine.playClick();
  }

  function updateVolumeIcon(pct) {
    const svgWrap = document.getElementById('volumeIconWrap');
    if (!svgWrap) return;

    if (pct === 0) {
      svgWrap.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>
      `;
    } else if (pct < 50) {
      svgWrap.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        </svg>
      `;
    } else {
      svgWrap.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        </svg>
      `;
    }
  }

  function syncUIState() {
    // 1. Sincroniza Tema
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const btnLight = document.getElementById('btnThemeLight');
    const btnDark = document.getElementById('btnThemeDark');
    if (btnLight) btnLight.classList.toggle('active', currentTheme === 'light');
    if (btnDark) btnDark.classList.toggle('active', currentTheme === 'dark');

    // 2. Sincroniza Volume
    let curVol = 0.8;
    if (window.audioEngine) {
      curVol = window.audioEngine.getVolume();
    } else {
      try {
        const stored = localStorage.getItem('gradbit_volume');
        if (stored !== null) curVol = parseFloat(stored) || 0.8;
      } catch (e) {}
    }
    const pct = Math.round(curVol * 100);
    const volSlider = document.getElementById('settingsVolumeSlider');
    const volText = document.getElementById('settingsVolumeValue');
    if (volSlider) volSlider.value = pct;
    if (volText) volText.textContent = `${pct}%`;
    updateVolumeIcon(pct);
  }

  function executeResetProgress() {
    try {
      localStorage.setItem('gradbit_player_score', '0');
      localStorage.setItem('gradbit_completed_lessons', '[]');
    } catch (e) {}

    // Atualiza pontuação exibida no header imediatamente
    const scoreVal = document.getElementById('userScoreValue');
    if (scoreVal) scoreVal.textContent = '0';

    // Dispara eventos globais para que a esteira e catálogo se atualizem
    window.dispatchEvent(new CustomEvent('gradbit_score_updated', { detail: { score: 0 } }));
    window.dispatchEvent(new Event('gradbit_progress_cleared'));

    // Feedback sonoro e visual
    if (window.audioEngine) window.audioEngine.playCorrect();

    const confirmBox = document.getElementById('resetConfirmBox');
    const btnTrigger = document.getElementById('btnResetProgressTrigger');
    const successNotice = document.getElementById('resetSuccessNotice');

    if (confirmBox) confirmBox.style.display = 'none';
    if (successNotice) {
      successNotice.style.display = 'block';
      setTimeout(() => {
        if (successNotice) successNotice.style.display = 'none';
        if (btnTrigger) btnTrigger.style.display = 'flex';
      }, 2200);
    }
  }

  // Inicializa quando o DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSettings);
  } else {
    initSettings();
  }
})();
