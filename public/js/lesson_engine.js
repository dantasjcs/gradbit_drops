/**
 * Universal Lesson Host Engine (Estilo Brilliant).
 * Renderiza os passos do plugin da licao, controla a barra segmentada de progresso,
 * gerencia os sons procedurais, o drawer de feedback maiêutico e a telemetria.
 */

class LessonEngine {
  constructor(lessonModule) {
    this.module = lessonModule;
    this.steps = lessonModule.steps || [];
    this.currentStepIdx = 0;
    this.currentState = null;
    this.isStepAnswered = false;
    this.isLessonFinished = false;

    // Inicializa a telemetria
    this.telemetry = new LessonTelemetry(lessonModule.courseId, lessonModule.lessonId);

    // Helpers unificados injetados para cada passo (Áudio + Física de Interação)
    const basePlaySound = (type) => {
      if (!window.audioEngine) return;
      if (type === 'click') window.audioEngine.playClick();
      else if (type === 'correct') window.audioEngine.playCorrect();
      else if (type === 'error') window.audioEngine.playError();
      else if (type === 'grab') window.audioEngine.playGrab();
      else if (type === 'release') window.audioEngine.playRelease();
      else if (type === 'snap') window.audioEngine.playSnap();
      else if (type === 'tick') window.audioEngine.playStepTick();
    };

    const ih = (typeof window !== 'undefined' && window.InteractionHelpers) ? window.InteractionHelpers : {};

    this.helpers = {
      playSound: basePlaySound,
      getSVGPoint: (svg, e) => ih.getSVGPoint ? ih.getSVGPoint(svg, e) : { x: 0, y: 0 },
      makeDraggable: (el, opts) => ih.makeDraggable ? ih.makeDraggable(el, Object.assign({ playSound: basePlaySound }, opts)) : null,
      makeSVGSlider: (el, opts) => ih.makeSVGSlider ? ih.makeSVGSlider(el, Object.assign({ playSound: basePlaySound }, opts)) : null,
      setupMultiSelect: (cards, opts) => ih.setupMultiSelect ? ih.setupMultiSelect(cards, Object.assign({ playSound: basePlaySound }, opts)) : null,
      setupBuckets: (container, opts) => ih.setupBuckets ? ih.setupBuckets(container, Object.assign({ playSound: basePlaySound }, opts)) : null,
      setupOrderList: (container, opts) => ih.setupOrderList ? ih.setupOrderList(container, Object.assign({ playSound: basePlaySound }, opts)) : null,
      setupDragMatch: (container, opts) => ih.setupDragMatch ? ih.setupDragMatch(container, Object.assign({ playSound: basePlaySound }, opts)) : null,
      setupBeforeAfter: (container, opts) => ih.setupBeforeAfter ? ih.setupBeforeAfter(container, Object.assign({ playSound: basePlaySound }, opts)) : null,
      setupFormulaBuilder: (container, opts) => ih.setupFormulaBuilder ? ih.setupFormulaBuilder(container, Object.assign({ playSound: basePlaySound }, opts)) : null,
      setupHotspots: (svg, opts) => ih.setupHotspots ? ih.setupHotspots(svg, Object.assign({ playSound: basePlaySound }, opts)) : null,
      setupTapToShade: (els, opts) => ih.setupTapToShade ? ih.setupTapToShade(els, Object.assign({ playSound: basePlaySound }, opts)) : null,
      renderDeclarativeStep: (...args) => ih.renderDeclarativeStep ? ih.renderDeclarativeStep(...args) : null
    };

    // Repassa dinamicamente quaisquer novos helpers disponíveis
    Object.keys(ih).forEach(key => {
      if (typeof ih[key] === 'function' && !this.helpers[key]) {
        this.helpers[key] = (...args) => {
          const last = args[args.length - 1];
          if (last && typeof last === 'object' && !Array.isArray(last) && !(last instanceof Element)) {
            if (!last.playSound) last.playSound = basePlaySound;
          }
          return ih[key](...args);
        };
      }
    });

    this.initDOM();
    this.loadStep(0);
  }

  initDOM() {
    this.dom = {
      stepperContainer: document.getElementById('stepperSegments'),
      stepperCounter: document.getElementById('stepperCounter'),
      lessonMetaTitle: document.getElementById('lessonMetaTitle'),
      stepCardContainer: document.getElementById('stepCardContainer'),
      feedbackDrawer: document.getElementById('feedbackDrawer'),
      feedbackTitle: document.getElementById('feedbackTitle'),
      feedbackMessage: document.getElementById('feedbackMessage'),
      btnFeedbackAction: document.getElementById('btnFeedbackAction'),
      completionModal: document.getElementById('completionModal')
    };

    if (this.dom.lessonMetaTitle) {
      this.dom.lessonMetaTitle.textContent = this.module.title || 'Lição Interativa';
    }

    // Monta os segmentos da barra de progresso
    if (this.dom.stepperContainer) {
      this.dom.stepperContainer.innerHTML = '';
      this.steps.forEach((s, idx) => {
        const seg = document.createElement('div');
        seg.className = `stepper-segment ${idx === 0 ? 'active' : ''}`;
        seg.id = `stepper-seg-${idx}`;
        seg.title = `Ir para etapa ${idx + 1}: ${s.title || ''}`;
        seg.style.cursor = 'pointer';
        seg.addEventListener('click', () => {
          this.loadStep(idx);
        });
        this.dom.stepperContainer.appendChild(seg);
      });
    }

    // Event listener do botao do drawer de feedback
    if (this.dom.btnFeedbackAction) {
      this.dom.btnFeedbackAction.addEventListener('click', () => {
        this.handleFeedbackAction();
      });
    }

    // Atalho global do teclado: Enter verifica atividades de texto ou avança drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        // Se a lição já foi finalizada ou o modal de conclusão está visível, jamais avalia ou incrementa pontos novamente
        if (this.isLessonFinished || (this.dom.completionModal && this.dom.completionModal.classList.contains('visible'))) {
          const returnLink = this.dom.completionModal ? this.dom.completionModal.querySelector('a.btn-primary') : null;
          if (returnLink) {
            e.preventDefault();
            returnLink.click();
          }
          return;
        }

        // 1. Se o drawer de feedback estiver visível, Enter avança para o próximo passo ou fecha o drawer
        if (this.dom.feedbackDrawer && this.dom.feedbackDrawer.classList.contains('visible')) {
          e.preventDefault();
          this.handleFeedbackAction();
          return;
        }

        // 2. Se o foco estiver em um input de texto ou textarea
        const activeTag = (document.activeElement && document.activeElement.tagName) ? document.activeElement.tagName.toLowerCase() : '';
        if (activeTag === 'input' || activeTag === 'textarea') {
          e.preventDefault();
          document.activeElement.dispatchEvent(new Event('input', { bubbles: true }));
          document.activeElement.dispatchEvent(new Event('change', { bubbles: true }));
          this.checkStepAnswer();
          return;
        }

        // 3. Se houver um input no viewport do passo atual, também verifica com Enter
        const currentViewport = document.getElementById(`viewport-${this.steps[this.currentStepIdx]?.stepId}`);
        const textInp = currentViewport ? currentViewport.querySelector('input') : null;
        if (textInp) {
          e.preventDefault();
          textInp.dispatchEvent(new Event('input', { bubbles: true }));
          textInp.dispatchEvent(new Event('change', { bubbles: true }));
          this.checkStepAnswer();
        }
      }
    });

    // Sincroniza a pontuação automaticamente com o localStorage
    window.addEventListener('storage', (e) => {
      if (e.key === 'gradbit_player_score' || !e.key) {
        this.updateUserScoreDisplay();
      }
    });

    window.addEventListener('gradbit_score_updated', () => {
      this.updateUserScoreDisplay();
    });

    window.addEventListener('gradbit_progress_cleared', () => {
      this.updateUserScoreDisplay();
    });

    // Inicializa o placar discreto no topo da lição
    this.updateUserScoreDisplay();
  }

  getUserScore() {
    const s = parseInt(localStorage.getItem('gradbit_player_score') || '0', 10);
    return isNaN(s) ? 0 : s;
  }

  updateUserScoreDisplay(animated = false) {
    const scoreValEl = document.getElementById('userScoreValue');
    if (scoreValEl) {
      scoreValEl.textContent = this.getUserScore().toLocaleString('pt-BR');
      if (animated) {
        scoreValEl.style.transition = 'transform 200ms ease, color 200ms ease';
        scoreValEl.style.transform = 'scale(1.25)';
        scoreValEl.style.color = '#15803d';
        setTimeout(() => {
          scoreValEl.style.transform = 'scale(1)';
          scoreValEl.style.color = '#713f12';
        }, 300);
      }
    }
  }

  updateStepper() {
    this.steps.forEach((_, idx) => {
      const seg = document.getElementById(`stepper-seg-${idx}`);
      if (!seg) return;
      seg.className = 'stepper-segment';
      if (idx < this.currentStepIdx) {
        seg.classList.add('completed');
      } else if (idx === this.currentStepIdx) {
        seg.classList.add('active');
      }
    });

    if (this.dom.stepperCounter) {
      this.dom.stepperCounter.textContent = `${this.currentStepIdx + 1} de ${this.steps.length}`;
    }
  }

  cleanInstruction(text) {
    if (!text || typeof text !== 'string') return '';
    let cleaned = text
      // Remove jargões de prompt que vazam para a interface
      .replace(/diagrama\s+editorial/gi, 'diagrama')
      .replace(/ilustra[çc][ãa]o\s+editorial(\s+flat)?/gi, 'ilustração')
      .replace(/estilo\s+editorial(\s+flat)?/gi, '')
      .replace(/infogr[áa]fico\s+editorial/gi, 'infográfico')
      // Remove ordens mecânicas repetitivas de clicar em Continuar
      .replace(/\s*(?:e\s+)?clique\s+em\s+["']?Continuar["']?(?:\s+para\s+[^.!?]+)?/gi, '')
      .replace(/\s*para\s+avançar\s*,?\s*clique\s+em\s+["']?Continuar["']?/gi, '')
      .trim();

    cleaned = cleaned.replace(/[,;]\s*$/, '.').replace(/\.{2,}/g, '.').trim();
    if (cleaned && !/[.!?]$/.test(cleaned)) {
      cleaned += '.';
    }
    return cleaned;
  }

  loadStep(idx) {
    if (idx >= this.steps.length) {
      this.finishLesson();
      return;
    }

    // Garante que qualquer nova tela da lição inicie rigorosamente no topo da página
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const stage = document.querySelector('.main-stage');
    if (stage) stage.scrollTop = 0;
    if (this.dom.stepCardContainer) this.dom.stepCardContainer.scrollTop = 0;

    // Garante que seleções de texto nativas ou marcas residuais não vazem para o próximo passo
    try {
      if (window.getSelection) {
        window.getSelection().removeAllRanges();
      }
    } catch (e) {}

    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });

    this.currentStepIdx = idx;
    this.isStepAnswered = false;
    this.currentStepErrorCount = 0;
    this.shouldAdvanceOnError = false;
    this.updateStepper();
    this.hideFeedbackDrawer();

    const step = this.steps[idx];
    this.currentState = JSON.parse(JSON.stringify(step.initialState || {}));

    // Inicia telemetria do passo
    this.telemetry.startStep(idx, step.stepId, step.stepType);

    // Monta o Card do Passo
    const card = document.createElement('div');
    card.className = 'step-card';

    // Cabecalho
    const cleanedInstruction = this.cleanInstruction(step.instruction);
    const header = document.createElement('div');
    header.className = 'step-header';
    header.innerHTML = `
      <div class="step-tag">${this.formatStepType(step.stepType)}</div>
      <h2 class="step-hook">${step.hook || step.title}</h2>
      ${cleanedInstruction ? `<p class="step-instruction">${cleanedInstruction}</p>` : ''}
    `;
    card.appendChild(header);

    // Viewport de Interacao
    const viewport = document.createElement('div');
    viewport.className = 'simulation-viewport';
    viewport.id = `viewport-${step.stepId}`;
    card.appendChild(viewport);

    // Barra de acao (Botao de Acao do Passo)
    const actionBar = document.createElement('div');
    actionBar.className = 'action-bar';
    const btnCheck = document.createElement('button');
    btnCheck.className = 'btn-primary';
    btnCheck.id = 'btnCheckAnswer';

    const isInfo = this.isInformationalStep(step);
    btnCheck.textContent = isInfo ? 'Continuar' : 'Verificar Resposta';
    if (isInfo) {
      btnCheck.classList.add('btn-continue');
      btnCheck.setAttribute('data-action', 'continue');
    }
    btnCheck.addEventListener('click', () => {
      this.checkStepAnswer();
    });
    actionBar.appendChild(btnCheck);
    card.appendChild(actionBar);

    // Substitui o conteudo no palco principal
    this.dom.stepCardContainer.innerHTML = '';
    this.dom.stepCardContainer.appendChild(card);

    // Executa a funcao de renderizacao do passo
    try {
      let interactionHandledDuringEvent = false;
      const onInteractCallback = (newState) => {
        interactionHandledDuringEvent = true;
        this.currentState = { ...this.currentState, ...newState };
      };

      if (step.declarativeConfig && typeof this.helpers.renderDeclarativeStep === 'function') {
        this.helpers.renderDeclarativeStep(step.stepType, step.declarativeConfig, viewport, this.currentState, onInteractCallback, this.helpers);
      } else if (typeof step.render === 'function') {
        step.render(viewport, this.currentState, onInteractCallback, this.helpers);
      }

      // Safety Fallback: delegação resiliente de clique em cards de opções, hotspots e botões de quiz
      // Só atua caso o próprio elemento não tenha manipulado o evento (evita double-toggle em multi_select e conflito de hotspots)
      viewport.addEventListener('click', (e) => {
        if (interactionHandledDuringEvent) {
          interactionHandledDuringEvent = false;
          return;
        }

        // Hotspots no SVG
        const hotspot = e.target.closest('.hotspot-zone');
        if (hotspot) {
          const spotId = hotspot.getAttribute('data-hotspot-id') || hotspot.dataset.id || hotspot.id;
          if (spotId) {
            const isMultiHotspot = Array.isArray(this.currentState.selectedHotspots);
            if (isMultiHotspot) {
              const idx = this.currentState.selectedHotspots.indexOf(spotId);
              if (idx >= 0) {
                this.currentState.selectedHotspots.splice(idx, 1);
                hotspot.classList.remove('selected');
              } else {
                this.currentState.selectedHotspots.push(spotId);
                hotspot.classList.add('selected');
              }
            } else {
              this.currentState.selectedHotspot = spotId;
              viewport.querySelectorAll('.hotspot-zone').forEach(h => h.classList.remove('selected'));
              hotspot.classList.add('selected');
            }
            if (window.audioEngine) window.audioEngine.playClick();
            return;
          }
        }

        // Fichas do Montador de Fórmulas (Tap-to-Place e Desencaixe)
        const formulaToken = e.target.closest('.formula-token');
        if (formulaToken) {
          const tokenId = formulaToken.getAttribute('data-token-id') || formulaToken.dataset.id || formulaToken.textContent.trim();
          const parentSlot = formulaToken.closest('.formula-slot');
          if (parentSlot) {
            const slotId = parentSlot.getAttribute('data-slot-id');
            if (slotId && this.currentState.slots && typeof this.currentState.slots === 'object' && !Array.isArray(this.currentState.slots)) {
              this.currentState.slots[slotId] = null;
              parentSlot.classList.remove('occupied');
              const pool = viewport.querySelector('.formula-tokens-pool');
              if (pool && !pool.contains(formulaToken)) {
                pool.appendChild(formulaToken);
              }
              if (window.audioEngine) window.audioEngine.playRelease();
              return;
            }
          }
          viewport.querySelectorAll('.formula-tokens-pool .formula-token').forEach(t => t.classList.remove('selected'));
          formulaToken.classList.add('selected');
          this.currentState.selectedFormulaToken = tokenId;
          if (window.audioEngine) window.audioEngine.playGrab();
          return;
        }

        // Slot Receptor de Fórmula
        const formulaSlot = e.target.closest('.formula-slot');
        if (formulaSlot && this.currentState.selectedFormulaToken) {
          const slotId = formulaSlot.getAttribute('data-slot-id');
          if (slotId) {
            if (!this.currentState.slots || Array.isArray(this.currentState.slots)) this.currentState.slots = {};
            this.currentState.slots[slotId] = this.currentState.selectedFormulaToken;
            formulaSlot.classList.add('occupied');
            const selectedEl = viewport.querySelector('.formula-tokens-pool .formula-token.selected');
            if (selectedEl) {
              selectedEl.classList.remove('selected');
              formulaSlot.innerHTML = '';
              formulaSlot.appendChild(selectedEl);
            }
            this.currentState.selectedFormulaToken = null;
            if (window.audioEngine) window.audioEngine.playSnap();
            return;
          }
        }

        // Cards de opções
        const optionCard = e.target.closest('.option-card, .tf-card');
        if (optionCard && optionCard.parentElement) {
          const optId = optionCard.getAttribute('data-opt-id') || optionCard.getAttribute('data-opt') || optionCard.dataset.id;
          if (optId) {
            const isMulti = step.stepType === 'multi_select' || optionCard.classList.contains('multi') || !!optionCard.closest('.options-grid.multi');
            if (isMulti) {
              if (!Array.isArray(this.currentState.selectedOptions)) {
                this.currentState.selectedOptions = [];
              }
              const alreadySelected = optionCard.classList.contains('selected');
              const inState = this.currentState.selectedOptions.includes(optId);
              if (alreadySelected && !inState) {
                this.currentState.selectedOptions.push(optId);
              } else if (!alreadySelected && inState) {
                const idx = this.currentState.selectedOptions.indexOf(optId);
                if (idx >= 0) this.currentState.selectedOptions.splice(idx, 1);
              } else {
                const idx = this.currentState.selectedOptions.indexOf(optId);
                if (idx >= 0) {
                  this.currentState.selectedOptions.splice(idx, 1);
                  optionCard.classList.remove('selected');
                } else {
                  this.currentState.selectedOptions.push(optId);
                  optionCard.classList.add('selected');
                }
              }
              if (window.audioEngine) window.audioEngine.playClick();
            } else {
              this.currentState.selectedOption = optId;
              optionCard.parentElement.querySelectorAll('.option-card, .tf-card').forEach(b => b.classList.remove('selected'));
              optionCard.classList.add('selected');
              if (window.audioEngine) window.audioEngine.playClick();
            }
          }
        }
      });

      // Garante vinculação direta de evento Enter em todos os inputs de texto presentes ou dinâmicos
      const attachEnterCheck = () => {
        viewport.querySelectorAll('input, textarea').forEach(inp => {
          if (inp.dataset.enterBound === 'true') return;
          inp.dataset.enterBound = 'true';
          inp.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              inp.dispatchEvent(new Event('input', { bubbles: true }));
              inp.dispatchEvent(new Event('change', { bubbles: true }));
              this.checkStepAnswer();
            }
          });
        });
      };

      attachEnterCheck();
      const observer = new MutationObserver(() => attachEnterCheck());
      observer.observe(viewport, { childList: true, subtree: true });

    } catch (err) {
      console.error('Erro ao renderizar step:', err);
      viewport.innerHTML = `<p style="color: red; padding: 20px;">Erro de renderização: ${err.message}</p>`;
    }
  }

  formatStepType(type) {
    const map = {
      'svg_interactive': 'Simulação Interativa',
      'multiple_choice': 'Desafio Conceitual',
      'fill_in_the_blank': 'Complete a Relação',
      'true_false': 'Verdadeiro ou Falso',
      'conceptual_screen': 'Princípio Fundamental',
      'drag_match': 'Pareamento Conceitual',
      'drag_order': 'Sequenciamento',
      'multi_select': 'Múltipla Seleção',
      'categorize_buckets': 'Classificação em Categorias',
      'hotspot_click': 'Identificação Visual',
      'before_after_slider': 'Comparação Visual',
      'formula_builder': 'Montador de Fórmulas'
    };
    return map[type] || 'Atividade';
  }

  isInformationalStep(step) {
    if (!step) return false;
    const type = String(step.stepType || '').toLowerCase().trim();
    if (['conceptual_screen', 'informative', 'explanation', 'info', 'tela_explicativa', 'explicacao'].includes(type)) {
      return true;
    }
    if (step.isInformative === true || step.isConceptual === true) {
      return true;
    }
    return false;
  }

  isTextInputStep(step) {
    if (!step) return false;
    const type = String(step.stepType || '').toLowerCase().trim();
    if (type === 'fill_in_the_blank') return true;
    const vp = document.getElementById(`viewport-${step.stepId}`);
    if (vp) {
      const hasInput = vp.querySelector('input[type="text"], input[type="number"], input:not([type]), textarea');
      const hasOptions = vp.querySelector('.options-grid, .option-card, .tf-card, .match-board, .buckets-board, .comparison-container, .formula-board');
      if (hasInput && !hasOptions) return true;
    }
    return false;
  }

  checkStepAnswer() {
    if (this.isStepAnswered) return;

    const step = this.steps[this.currentStepIdx];

    // Para telas puramente conceituais / explicativas (apenas informacao e imagens)
    if (this.isInformationalStep(step)) {
      if (window.audioEngine) window.audioEngine.playClick();
      this.isStepAnswered = true;
      this.telemetry.recordAttempt(true, this.currentState, {});
      this.telemetry.completeStep(this.currentState);
      this.loadStep(this.currentStepIdx + 1);
      return;
    }

    // Safety Fallback: Garante sincronização de selectedOption se algum card estiver visualmente selecionado
    const currentViewport = document.getElementById(`viewport-${step.stepId}`);
    if (currentViewport && (!this.currentState.selectedOption || this.currentState.selectedOption === null)) {
      const selectedEl = currentViewport.querySelector('.option-card.selected, .tf-card.selected, [aria-selected="true"]');
      if (selectedEl) {
        const fallbackId = selectedEl.getAttribute('data-opt-id') || selectedEl.getAttribute('data-opt') || selectedEl.dataset.id;
        if (fallbackId) {
          this.currentState.selectedOption = fallbackId;
        }
      }
    }

    // Safety Fallback: Garante sincronização de input_value se houver campo de texto preenchido
    if (currentViewport) {
      const inputEl = currentViewport.querySelector('input[type="text"], input[type="number"], input:not([type])');
      if (inputEl && inputEl.value !== undefined && inputEl.value !== '') {
        this.currentState.input_value = inputEl.value;
      }
    }

    // Executa a validacao maiêutica
    let result = { isCorrect: false, title: 'Revise sua lógica', message: 'Observe os detalhes da simulação.' };
    try {
      if (typeof step.validate === 'function') {
        result = step.validate(this.currentState);
      }
    } catch (err) {
      console.error('Erro na função validate:', err);
    }

    this.telemetry.recordAttempt(result.isCorrect, this.currentState, result);

    if (result.isCorrect) {
      window.audioEngine.playCorrect();
      this.isStepAnswered = true;
      this.shouldAdvanceOnError = false;
      this.telemetry.completeStep(this.currentState);
      this.showFeedbackDrawer(true, result.title, result.message, 'Continuar');
    } else {
      window.audioEngine.playError();
      const isTextInput = this.isTextInputStep(step);
      if (isTextInput) {
        this.currentStepErrorCount = (this.currentStepErrorCount || 0) + 1;
      }

      const shouldAdvance = Boolean(
        result.advance || 
        result.advanceOnError || 
        (isTextInput && this.currentStepErrorCount >= 3)
      );

      if (shouldAdvance) {
        this.shouldAdvanceOnError = true;
        this.isStepAnswered = true;
        this.telemetry.completeStep(this.currentState);

        let finalTitle = result.title || 'Resposta Correta';
        let finalMessage = result.message || '';

        // Se a mensagem ainda não revela explicitamente o gabarito e temos fillBlankTarget
        if (step.fillBlankTarget && !finalMessage.toLowerCase().includes(String(step.fillBlankTarget).toLowerCase())) {
          finalMessage = `A resposta correta é: ${step.fillBlankTarget}. ${finalMessage}`.trim();
        }

        this.showFeedbackDrawer(false, finalTitle, finalMessage, 'Continuar');
      } else {
        this.shouldAdvanceOnError = false;
        this.showFeedbackDrawer(false, result.title, result.message, 'Tentar Novamente');
      }
    }
  }

  showFeedbackDrawer(isCorrect, title, message, btnText) {
    this.dom.feedbackDrawer.className = `feedback-drawer visible ${isCorrect ? 'correct' : 'error'}`;
    this.dom.feedbackTitle.textContent = title;
    this.dom.feedbackMessage.textContent = message;
    this.dom.btnFeedbackAction.textContent = btnText;
    this.isCurrentEvaluationCorrect = isCorrect;

    const iconBadge = document.getElementById('feedbackIconBadge');
    if (iconBadge) {
      if (isCorrect) {
        iconBadge.innerHTML = `
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        `;
      } else {
        iconBadge.innerHTML = `
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
        `;
      }
    }
    // Suaviza a transição ocultando o botão de verificação do palco
    const btnCheck = document.getElementById('btnCheckAnswer');
    if (btnCheck) {
      btnCheck.style.opacity = '0';
      btnCheck.style.pointerEvents = 'none';
      btnCheck.style.transition = 'opacity 200ms ease';
    }
  }

  hideFeedbackDrawer() {
    this.dom.feedbackDrawer.className = 'feedback-drawer';
    const btnCheck = document.getElementById('btnCheckAnswer');
    if (btnCheck) {
      btnCheck.style.opacity = '1';
      btnCheck.style.pointerEvents = 'auto';
    }
  }

  handleFeedbackAction() {
    this.hideFeedbackDrawer();
    if (this.isCurrentEvaluationCorrect || this.shouldAdvanceOnError) {
      this.shouldAdvanceOnError = false;
      this.loadStep(this.currentStepIdx + 1);
    } else {
      // Permite ao aluno interagir novamente com foco reflexivo
      this.isStepAnswered = false;
    }
  }

  finishLesson() {
    if (this.isLessonFinished) return;
    this.isLessonFinished = true;

    const finalPayload = this.telemetry.compileFinalPayload(this.steps.length);
    console.log('[Analytics Final Payload]:', finalPayload);

    // Identifica o curso e a lição atual
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = this.module.courseId || urlParams.get('course') || 'curso-padrao';
    const lessonId = this.module.lessonId || this.module.id || urlParams.get('lesson') || 'licao-padrao';
    const lessonKey = `${courseId}/${lessonId}`;

    // Registra lição como concluída em localStorage
    let completed = [];
    try {
      completed = JSON.parse(localStorage.getItem('gradbit_completed_lessons') || '[]');
    } catch (e) {
      completed = [];
    }
    const isFirstCompletion = !completed.includes(lessonKey);
    if (isFirstCompletion) {
      completed.push(lessonKey);
      localStorage.setItem('gradbit_completed_lessons', JSON.stringify(completed));
    }

    // Calcula pontuação adquirida (bônus de primeira vez ou bônus de revisão)
    const basePoints = Math.max(50, finalPayload.summary.score || 100);
    const earnedPoints = isFirstCompletion ? basePoints : Math.max(25, Math.round(basePoints * 0.3));
    let currentScore = this.getUserScore();
    currentScore += earnedPoints;
    localStorage.setItem('gradbit_player_score', String(currentScore));

    // Atualiza placar na barra superior e notifica outras abas/janelas
    this.updateUserScoreDisplay(true);
    try {
      window.dispatchEvent(new Event('storage'));
      window.dispatchEvent(new CustomEvent('gradbit_score_updated', { detail: { score: currentScore, earned: earnedPoints } }));
    } catch (e) {}

    // Atualiza stepper para 100%
    this.steps.forEach((_, idx) => {
      const seg = document.getElementById(`stepper-seg-${idx}`);
      if (seg) seg.className = 'stepper-segment completed';
    });
    if (this.dom.stepperCounter) {
      this.dom.stepperCounter.textContent = 'Concluído';
    }

    // Renderiza Modal de Conclusao com metricas e pontuação
    if (this.dom.completionModal) {
      const modalBox = this.dom.completionModal.querySelector('.modal-box');
      if (modalBox) {
        modalBox.innerHTML = `
          <div style="text-align: center;">
            <div style="display: inline-flex; width: 64px; height: 64px; border-radius: 50%; background: #f0fdf4; border: 2px solid #86efac; align-items: center; justify-content: center; margin-bottom: 12px;">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#15803d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2 style="font-size: 1.6rem; font-weight: 800; color: #0f172a;">
              ${isFirstCompletion ? 'Lição Concluída com Sucesso' : 'Lição Revisada'}
            </h2>
            <p style="font-size: 0.95rem; color: #64748b; margin-top: 4px;">
              Você explorou com sucesso os fundamentos de <strong>${this.module.title}</strong>.
            </p>
          </div>

          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-value" style="color: #15803d;">+${earnedPoints}</div>
              <div class="stat-label">${isFirstCompletion ? 'Pontos Obtidos' : 'Bônus de Revisão'}</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">${currentScore}</div>
              <div class="stat-label">Total Acumulado</div>
            </div>
            <div class="stat-item">
              <div class="stat-value">${Math.round(finalPayload.summary.accuracy_rate * 100)}%</div>
              <div class="stat-label">Taxa de Acerto</div>
            </div>
          </div>

          <div style="display: flex; justify-content: center; margin-top: 22px;">
            <a href="course.html?id=${encodeURIComponent(courseId)}" class="btn-primary" style="text-decoration: none; padding: 14px 36px; font-size: 1rem;">
              Voltar ao Curso
            </a>
          </div>
        `;
      }

      this.dom.completionModal.classList.add('visible');
    }
  }
}

window.LessonEngine = LessonEngine;
