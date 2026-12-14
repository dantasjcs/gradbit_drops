/**
 * Universal Interaction Helpers for Gradbit Drops (Brilliant-style interactive engine).
 * 
 * Fornece mecânicas robustas, testadas e blindadas para:
 * 1. getSVGPoint: conversão de coordenadas de tela para viewBox SVG com alta resiliência.
 * 2. makeDraggable: drag-and-drop em SVG/DOM com PointerEvents, touch-action, bounds,
 *    detecção precisa de clique vs arrasto e encaixe magnético suave.
 * 3. makeSVGSlider: sliders vetoriais contínuos ou discretos com snap e som de tick.
 * 4. setupMultiSelect: controle seguro de seleção múltipla sem mutação de estado.
 * 5. setupBuckets: classificação em baldes conceituais com dual-mode (arraste e toque).
 * 6. setupOrderList: reordenação sequencial vertical com botões táteis e teclado.
 * 7. setupDragMatch: pareamento tátil de cartões com slots receptores.
 * 8. setupBeforeAfter: comparador deslizante antes vs depois com clip-path.
 * 9. setupFormulaBuilder: montador visual de fórmulas com tokens e slots.
 */

(function(global) {
  'use strict';

  const InteractionHelpers = {
    /**
     * Converte com precisão coordenadas de evento do ponteiro para o sistema de coordenadas do SVG viewBox.
     */
    getSVGPoint: function(svg, e) {
      if (!svg) return { x: 0, y: 0 };
      try {
        const pt = svg.createSVGPoint();
        pt.x = (e && typeof e.clientX === 'number') ? e.clientX : 0;
        pt.y = (e && typeof e.clientY === 'number') ? e.clientY : 0;
        const ctm = svg.getScreenCTM();
        if (ctm) {
          return pt.matrixTransform(ctm.inverse());
        }
      } catch (err) {}

      // Fallback robusto por bounding box caso getScreenCTM falhe
      const rect = svg.getBoundingClientRect();
      const vb = svg.viewBox && svg.viewBox.baseVal;
      const vbW = (vb && vb.width > 0) ? vb.width : rect.width;
      const vbH = (vb && vb.height > 0) ? vb.height : rect.height;
      const scaleX = rect.width > 0 ? vbW / rect.width : 1;
      const scaleY = rect.height > 0 ? vbH / rect.height : 1;
      const clientX = (e && typeof e.clientX === 'number') ? e.clientX : 0;
      const clientY = (e && typeof e.clientY === 'number') ? e.clientY : 0;
      return {
        x: (clientX - rect.left) * scaleX + (vb ? vb.x : 0),
        y: (clientY - rect.top) * scaleY + (vb ? vb.y : 0)
      };
    },

    /**
     * Transforma qualquer elemento SVG (<g>, <rect>, <circle>) ou elemento DOM em um objeto arrastável perfeito.
     * 
     * Opções:
     * - svg: referência ao SVG pai (para converter coordenadas).
     * - bounds: { minX, maxX, minY, maxY } (opcional, limites para clamping).
     * - getPos: () => ({ x, y }) retorna posição atual.
     * - setPos: (x, y) => void atualiza posição visual.
     * - onStart: (startPos, event) => void disparado no pointerdown.
     * - onMove: (currentPos, meta, event) => void disparado a cada pixel movido.
     * - onEnd: (finalPos, meta, event) => void disparado ao soltar (meta.wasDragged é true se moveu > 6px).
     * - playSound: função para tocar áudio (ex: helpers.playSound).
     */
    makeDraggable: function(element, options) {
      if (!element) return;
      options = options || {};
      const svg = options.svg || element.ownerSVGElement || element.closest('svg');
      const playSound = options.playSound || (window.audioEngine ? (t) => {
        if (t === 'grab') window.audioEngine.playGrab();
        if (t === 'release') window.audioEngine.playRelease();
        if (t === 'snap') window.audioEngine.playSnap();
      } : null);

      element.style.touchAction = 'none';
      element.style.userSelect = 'none';
      element.style.cursor = 'grab';

      let isDragging = false;
      let startPt = { x: 0, y: 0 };
      let startElementPos = { x: 0, y: 0 };
      let offsetX = 0;
      let offsetY = 0;
      let moved = false;
      let currentPos = { x: 0, y: 0 };

      const defaultGetPos = function() {
        const tf = element.getAttribute('transform') || '';
        const match = /translate\(\s*([-\d.]+)[,\s]+([-\d.]+)\s*\)/i.exec(tf);
        if (match) {
          return { x: parseFloat(match[1]) || 0, y: parseFloat(match[2]) || 0 };
        }
        return { x: 0, y: 0 };
      };

      const defaultSetPos = function(x, y) {
        element.setAttribute('transform', 'translate(' + x + ',' + y + ')');
      };

      const getPos = typeof options.getPos === 'function' ? options.getPos : defaultGetPos;
      const setPos = typeof options.setPos === 'function' ? options.setPos : defaultSetPos;

      element.addEventListener('pointerdown', function(e) {
        if (e.button !== undefined && e.button !== 0) return; // apenas botão principal
        e.preventDefault();
        e.stopPropagation();

        element.style.transition = 'none';
        try {
          element.setPointerCapture(e.pointerId);
        } catch (err) {}

        isDragging = true;
        moved = false;
        element.style.cursor = 'grabbing';

        const pt = InteractionHelpers.getSVGPoint(svg, e);
        startPt = { x: pt.x, y: pt.y };
        startElementPos = getPos();
        currentPos = { x: startElementPos.x, y: startElementPos.y };
        offsetX = pt.x - startElementPos.x;
        offsetY = pt.y - startElementPos.y;

        if (playSound) playSound('grab');
        if (typeof options.onStart === 'function') {
          options.onStart(startElementPos, e);
        }
      });

      element.addEventListener('pointermove', function(e) {
        if (!isDragging) return;
        e.preventDefault();
        const pt = InteractionHelpers.getSVGPoint(svg, e);
        const dist = Math.hypot(pt.x - startPt.x, pt.y - startPt.y);
        if (dist > 6) {
          moved = true;
        }

        let nx = pt.x - offsetX;
        let ny = pt.y - offsetY;

        if (options.bounds) {
          if (typeof options.bounds.minX === 'number') nx = Math.max(options.bounds.minX, nx);
          if (typeof options.bounds.maxX === 'number') nx = Math.min(options.bounds.maxX, nx);
          if (typeof options.bounds.minY === 'number') ny = Math.max(options.bounds.minY, ny);
          if (typeof options.bounds.maxY === 'number') ny = Math.min(options.bounds.maxY, ny);
        }

        currentPos = { x: nx, y: ny };
        setPos(nx, ny);

        if (typeof options.onMove === 'function') {
          options.onMove(currentPos, {
            dx: pt.x - startPt.x,
            dy: pt.y - startPt.y,
            dist: dist,
            wasDragged: moved,
            startPos: startElementPos
          }, e);
        }
      });

      function handleDragEnd(e) {
        if (!isDragging) return;
        isDragging = false;
        element.style.cursor = 'grab';
        try {
          element.releasePointerCapture(e.pointerId);
        } catch (err) {}

        const dist = Math.hypot(currentPos.x - startElementPos.x, currentPos.y - startElementPos.y);
        const finalWasDragged = moved || dist > 6;

        if (typeof options.onEnd === 'function') {
          options.onEnd(currentPos, {
            wasDragged: finalWasDragged,
            dist: dist,
            startPos: startElementPos
          }, e);
        }
      }

      element.addEventListener('pointerup', handleDragEnd);
      element.addEventListener('pointercancel', handleDragEnd);

      return {
        snapTo: function(x, y, duration) {
          duration = duration || 180;
          element.style.transition = 'transform ' + duration + 'ms cubic-bezier(0.2, 0.8, 0.2, 1)';
          setPos(x, y);
          setTimeout(function() {
            element.style.transition = 'none';
          }, duration + 20);
        },
        destroy: function() {
          element.removeEventListener('pointerup', handleDragEnd);
          element.removeEventListener('pointercancel', handleDragEnd);
        }
      };
    },

    /**
     * Cria um Slider interativo em SVG para alças, alavancas e controles de simulação.
     * Totalmente blindado contra saltos, duplicações de translação e perda de eixos ortogonais.
     */
    makeSVGSlider: function(handleElement, options) {
      if (!handleElement) return;
      options = options || {};
      const svg = options.svg || handleElement.ownerSVGElement || handleElement.closest('svg');
      if (!svg) return;

      const axis = options.axis || 'x';
      const minPos = options.minPos !== undefined ? options.minPos : 40;
      const maxPos = options.maxPos !== undefined ? options.maxPos : 340;
      const minValue = options.minValue !== undefined ? options.minValue : 0;
      const maxValue = options.maxValue !== undefined ? options.maxValue : 100;
      const step = options.step || 0;
      let currentValue = options.initialValue !== undefined ? options.initialValue : minValue;
      const playSound = options.playSound || (window.audioEngine ? (t) => {
        if (t === 'tick') window.audioEngine.playStepTick();
        if (t === 'grab') window.audioEngine.playGrab();
        if (t === 'release') window.audioEngine.playRelease();
        if (t === 'snap') window.audioEngine.playSnap();
      } : null);

      // Descobrir a coordenada fixa no outro eixo (preservar Y se axis='x', preservar X se axis='y')
      let fixedOrthogonal = 0;
      const initTf = handleElement.getAttribute('transform') || '';
      const tfMatch = /translate\(\s*([-\d.]+)[,\s]+([-\d.]+)\s*\)/i.exec(initTf);
      if (tfMatch) {
        fixedOrthogonal = axis === 'x' ? parseFloat(tfMatch[2]) || 0 : parseFloat(tfMatch[1]) || 0;
      }

      // Detecta se os filhos de handleElement já possuem coordenadas absolutas no eixo de movimento.
      // Se sim (ex: <circle cx="268" cy="110">), a função de renderização/onChange do desenvolvedor
      // manipula as coordenadas diretamente; portanto, NÃO devemos aplicar 'transform: translate' no grupo pai
      // para não duplicar o deslocamento da alça.
      let shouldAutoTransform = options.autoTransform;
      if (shouldAutoTransform === undefined) {
        const hasAbsChildren = (function() {
          const circles = handleElement.querySelectorAll('circle');
          for (let i = 0; i < circles.length; i++) {
            const v = parseFloat(circles[i].getAttribute(axis === 'x' ? 'cx' : 'cy'));
            if (!isNaN(v) && Math.abs(v) > 2) return true;
          }
          const rects = handleElement.querySelectorAll('rect');
          for (let i = 0; i < rects.length; i++) {
            const v = parseFloat(rects[i].getAttribute(axis === 'x' ? 'x' : 'y'));
            if (!isNaN(v) && Math.abs(v) > 2) return true;
          }
          return false;
        })();
        shouldAutoTransform = !hasAbsChildren;
      }

      function valueToPos(val) {
        const spanVal = maxValue - minValue;
        const ratio = spanVal === 0 ? 0 : (val - minValue) / spanVal;
        return minPos + ratio * (maxPos - minPos);
      }

      function posToValue(pos) {
        const pMin = Math.min(minPos, maxPos);
        const pMax = Math.max(minPos, maxPos);
        const clampedPos = Math.max(pMin, Math.min(pMax, pos));
        const spanPos = maxPos - minPos;
        const ratio = spanPos === 0 ? 0 : (clampedPos - minPos) / spanPos;
        let rawVal = minValue + ratio * (maxValue - minValue);
        if (step > 0) {
          rawVal = Math.round((rawVal - minValue) / step) * step + minValue;
        }
        const vMin = Math.min(minValue, maxValue);
        const vMax = Math.max(minValue, maxValue);
        return Math.max(vMin, Math.min(vMax, rawVal));
      }

      function updateThumbPos(val, exactPos) {
        const p = exactPos !== undefined ? exactPos : valueToPos(val);
        if (shouldAutoTransform) {
          if (axis === 'x') {
            handleElement.setAttribute('transform', 'translate(' + p + ', ' + fixedOrthogonal + ')');
          } else {
            handleElement.setAttribute('transform', 'translate(' + fixedOrthogonal + ', ' + p + ')');
          }
        }
      }

      // Posiciona inicialmente se necessário
      const initialPos = valueToPos(currentValue);
      updateThumbPos(currentValue, initialPos);

      // Controle tátil direto com PointerEvents (1D estrito, imune a erros de 2D)
      handleElement.style.touchAction = 'none';
      handleElement.style.userSelect = 'none';
      handleElement.style.cursor = 'grab';

      let isDragging = false;
      let grabOffset = 0;

      function getPointerAxisCoord(e) {
        const pt = InteractionHelpers.getSVGPoint(svg, e);
        return axis === 'x' ? pt.x : pt.y;
      }

      handleElement.addEventListener('pointerdown', function(e) {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();

        try {
          handleElement.setPointerCapture(e.pointerId);
        } catch (err) {}

        isDragging = true;
        handleElement.style.cursor = 'grabbing';

        const currentPos = valueToPos(currentValue);
        const pointerPos = getPointerAxisCoord(e);
        grabOffset = pointerPos - currentPos;

        if (playSound) playSound('grab');
      });

      handleElement.addEventListener('pointermove', function(e) {
        if (!isDragging) return;
        e.preventDefault();

        const pointerPos = getPointerAxisCoord(e);
        const targetPos = pointerPos - grabOffset;
        const newVal = posToValue(targetPos);
        const exactPos = valueToPos(newVal);

        if (newVal !== currentValue) {
          currentValue = newVal;
          if (playSound) playSound('tick');
        }

        updateThumbPos(currentValue, exactPos);

        if (typeof options.onChange === 'function') {
          options.onChange(currentValue, exactPos);
        }
      });

      function handleDragEnd(e) {
        if (!isDragging) return;
        isDragging = false;
        handleElement.style.cursor = 'grab';

        try {
          handleElement.releasePointerCapture(e.pointerId);
        } catch (err) {}

        if (playSound) playSound('release');

        const exactPos = valueToPos(currentValue);
        updateThumbPos(currentValue, exactPos);

        if (typeof options.onCommit === 'function') {
          options.onCommit(currentValue);
        }
      }

      handleElement.addEventListener('pointerup', handleDragEnd);
      handleElement.addEventListener('pointercancel', handleDragEnd);

      if (options.trackElement) {
        options.trackElement.style.cursor = 'pointer';
        options.trackElement.addEventListener('click', function(e) {
          const pointerPos = getPointerAxisCoord(e);
          const newVal = posToValue(pointerPos);
          const exactPos = valueToPos(newVal);
          currentValue = newVal;
          if (playSound) playSound('tick');
          updateThumbPos(currentValue, exactPos);
          if (typeof options.onChange === 'function') {
            options.onChange(currentValue, exactPos);
          }
          if (typeof options.onCommit === 'function') {
            options.onCommit(currentValue);
          }
        });
      }

      return {
        getValue: function() { return currentValue; },
        setValue: function(val) {
          const vMin = Math.min(minValue, maxValue);
          const vMax = Math.max(minValue, maxValue);
          currentValue = Math.max(vMin, Math.min(vMax, val));
          const p = valueToPos(currentValue);
          updateThumbPos(currentValue, p);
        }
      };
    },

    /**
     * Gerencia a seleção múltipla de cards ou itens SVG de forma reativa e segura.
     */
    setupMultiSelect: function(cardsList, options) {
      options = options || {};
      const state = options.state || {};
      const stateKey = options.stateKey || 'selectedOptions';
      const onInteract = options.onInteract || function() {};
      const playSound = options.playSound || (window.audioEngine ? () => window.audioEngine.playClick() : null);

      if (!Array.isArray(state[stateKey])) {
        state[stateKey] = [];
      }

      function updateCardVisuals() {
        const currentArr = Array.isArray(state[stateKey]) ? state[stateKey] : [];
        cardsList.forEach(card => {
          const id = card.getAttribute('data-opt-id') || card.dataset.id || card.id;
          if (currentArr.includes(id)) {
            card.classList.add('selected');
            card.setAttribute('aria-selected', 'true');
          } else {
            card.classList.remove('selected');
            card.setAttribute('aria-selected', 'false');
          }
        });
      }

      cardsList.forEach(card => {
        card.addEventListener('click', function(e) {
          e.preventDefault();
          const id = card.getAttribute('data-opt-id') || card.dataset.id || card.id;
          if (!id) return;

          let arr = Array.isArray(state[stateKey]) ? state[stateKey].slice() : [];
          const idx = arr.indexOf(id);
          if (idx >= 0) {
            arr.splice(idx, 1);
          } else {
            arr.push(id);
          }
          state[stateKey] = arr;

          if (playSound) playSound();
          updateCardVisuals();

          if (typeof options.onToggle === 'function') {
            options.onToggle(id, idx === -1, arr);
          }

          onInteract(Object.assign({}, state));
        });
      });

      updateCardVisuals();
    },

    /**
     * Gerencia classificação em baldes ('categorize_buckets') com dual-mode perfeito:
     * - Arrastar do pool para um balde.
     * - Toque no item para selecionar -> Toque no balde receptor para transferir.
     * - Toque no item dentro do balde para devolvê-lo ao pool.
     */
    setupBuckets: function(containerEl, options) {
      options = options || {};
      const state = options.state || {};
      const onInteract = options.onInteract || function() {};
      const playSound = options.playSound || (window.audioEngine ? (t) => {
        if (t === 'snap') window.audioEngine.playSnap();
        if (t === 'release') window.audioEngine.playRelease();
        if (t === 'click') window.audioEngine.playClick();
      } : null);

      let selectedItemId = null;

      function renderUI() {
        containerEl.innerHTML = '';
        const board = document.createElement('div');
        board.className = 'buckets-board';

        // Bandeja / Pool de itens disponíveis
        const poolWrap = document.createElement('div');
        poolWrap.className = 'buckets-pool';

        const poolItems = (options.items || []).filter(item => {
          return !Object.values(state.buckets || {}).some(arr => (arr || []).includes(item.id));
        });

        poolItems.forEach(item => {
          const itemEl = document.createElement('div');
          itemEl.className = 'bucket-item' + (selectedItemId === item.id ? ' selected' : '');
          itemEl.setAttribute('data-item-id', item.id);
          itemEl.textContent = item.label;

          itemEl.addEventListener('click', () => {
            if (selectedItemId === item.id) {
              selectedItemId = null;
              if (playSound) playSound('release');
            } else {
              selectedItemId = item.id;
              if (playSound) playSound('click');
            }
            renderUI();
          });

          poolWrap.appendChild(itemEl);
        });

        board.appendChild(poolWrap);

        // Grid com os baldes receptores
        const bucketsGrid = document.createElement('div');
        bucketsGrid.className = 'buckets-grid';

        (options.buckets || []).forEach(bDef => {
          const col = document.createElement('div');
          col.className = 'bucket-col';

          const header = document.createElement('div');
          header.className = 'bucket-header';
          header.textContent = bDef.title;
          col.appendChild(header);

          const zone = document.createElement('div');
          zone.className = 'bucket-zone' + (selectedItemId ? ' active-target' : '');
          zone.setAttribute('data-bucket-id', bDef.id);

          const assigned = (state.buckets && state.buckets[bDef.id]) ? state.buckets[bDef.id] : [];
          assigned.forEach(itemId => {
            const itDef = (options.items || []).find(i => i.id === itemId);
            if (!itDef) return;

            const dropped = document.createElement('div');
            dropped.className = 'bucket-item dropped';
            dropped.textContent = itDef.label;
            dropped.title = 'Toque para devolver à mesa';

            dropped.addEventListener('click', (e) => {
              e.stopPropagation();
              // Remove do balde e devolve ao pool
              state.buckets[bDef.id] = (state.buckets[bDef.id] || []).filter(id => id !== itemId);
              if (playSound) playSound('release');
              onInteract(Object.assign({}, state));
              renderUI();
            });

            zone.appendChild(dropped);
          });

          // Toque na zona do balde recebe o item selecionado
          zone.addEventListener('click', () => {
            if (!selectedItemId) return;
            if (!state.buckets) state.buckets = {};
            if (!state.buckets[bDef.id]) state.buckets[bDef.id] = [];

            // Remove de qualquer outro balde
            Object.keys(state.buckets).forEach(k => {
              state.buckets[k] = (state.buckets[k] || []).filter(id => id !== selectedItemId);
            });

            state.buckets[bDef.id].push(selectedItemId);
            selectedItemId = null;
            if (playSound) playSound('snap');
            onInteract(Object.assign({}, state));
            renderUI();
          });

          col.appendChild(zone);
          bucketsGrid.appendChild(col);
        });

        board.appendChild(bucketsGrid);
        containerEl.appendChild(board);
      }

      renderUI();
    },

    /**
     * Gerencia listas de reordenação vertical ('drag_order') de forma elegante.
     */
    setupOrderList: function(containerEl, options) {
      options = options || {};
      const state = options.state || {};
      const onInteract = options.onInteract || function() {};
      const playSound = options.playSound || (window.audioEngine ? (t) => window.audioEngine.playStepTick() : null);

      function renderList() {
        containerEl.innerHTML = '';
        const list = document.createElement('div');
        list.className = 'order-list';

        const order = Array.isArray(state.order) ? state.order : (options.items || []).map(i => i.id);

        order.forEach((id, idx) => {
          const it = (options.items || []).find(x => x.id === id);
          if (!it) return;

          const row = document.createElement('div');
          row.className = 'order-item';

          const badge = document.createElement('div');
          badge.className = 'order-badge-idx';
          badge.textContent = idx + 1;
          row.appendChild(badge);

          const txt = document.createElement('div');
          txt.className = 'order-item-text';
          txt.textContent = it.text || it.label;
          row.appendChild(txt);

          const controls = document.createElement('div');
          controls.className = 'order-controls';

          if (idx > 0) {
            const btnUp = document.createElement('button');
            btnUp.className = 'btn-order-move btn-order-up';
            btnUp.innerHTML = '&#9650;';
            btnUp.title = 'Mover para cima';
            btnUp.addEventListener('click', (e) => {
              e.preventDefault();
              const newOrder = order.slice();
              const tmp = newOrder[idx - 1];
              newOrder[idx - 1] = newOrder[idx];
              newOrder[idx] = tmp;
              state.order = newOrder;
              if (playSound) playSound('tick');
              onInteract(Object.assign({}, state));
              renderList();
            });
            controls.appendChild(btnUp);
          }

          if (idx < order.length - 1) {
            const btnDown = document.createElement('button');
            btnDown.className = 'btn-order-move btn-order-down';
            btnDown.innerHTML = '&#9660;';
            btnDown.title = 'Mover para baixo';
            btnDown.addEventListener('click', (e) => {
              e.preventDefault();
              const newOrder = order.slice();
              const tmp = newOrder[idx + 1];
              newOrder[idx + 1] = newOrder[idx];
              newOrder[idx] = tmp;
              state.order = newOrder;
              if (playSound) playSound('tick');
              onInteract(Object.assign({}, state));
              renderList();
            });
            controls.appendChild(btnDown);
          }

          row.appendChild(controls);
          list.appendChild(row);
        });

        containerEl.appendChild(list);
      }

      renderList();
    },

    /**
     * Gerencia pareamento tátil de correspondências ('drag_match') com dual-mode perfeito:
     * - Tap no card da bandeja -> .selected -> Tap no slot de destino -> encaixa com som snap.
     * - Tap no card já encaixado -> desemparelha e volta à bandeja com som release.
     * - Substituição limpa: se o slot já tinha um card, o antigo volta à bandeja.
     */
    setupDragMatch: function(containerEl, options) {
      options = options || {};
      const state = options.state || {};
      if (!state.matches) state.matches = {};
      const onInteract = options.onInteract || function() {};
      const playSound = options.playSound || (window.audioEngine ? (t) => {
        if (t === 'grab') window.audioEngine.playGrab();
        if (t === 'snap') window.audioEngine.playSnap();
        if (t === 'release') window.audioEngine.playRelease();
        if (t === 'click') window.audioEngine.playClick();
      } : null);

      let selectedCardId = null;

      function renderBoard() {
        containerEl.innerHTML = '';
        const board = document.createElement('div');
        board.className = 'match-board';

        // 1. Bandeja com cards disponíveis
        const pool = document.createElement('div');
        pool.className = 'match-pool';

        const matchedCardIds = Object.values(state.matches || {}).filter(Boolean);
        const availableCards = (options.cards || []).filter(c => !matchedCardIds.includes(c.id));

        availableCards.forEach(c => {
          const cardEl = document.createElement('div');
          cardEl.className = 'match-card' + (selectedCardId === c.id ? ' selected' : '');
          cardEl.setAttribute('data-card-id', c.id);
          cardEl.textContent = c.text || c.label;

          cardEl.addEventListener('click', (e) => {
            e.preventDefault();
            if (selectedCardId === c.id) {
              selectedCardId = null;
              if (playSound) playSound('release');
            } else {
              selectedCardId = c.id;
              if (playSound) playSound('grab');
            }
            renderBoard();
          });

          pool.appendChild(cardEl);
        });

        board.appendChild(pool);

        // 2. Coluna com as linhas de pareamento (label fixo + slot receptor)
        const slotsGrid = document.createElement('div');
        slotsGrid.className = 'match-slots-grid';

        (options.pairs || []).forEach(p => {
          const row = document.createElement('div');
          row.className = 'match-pair-row';

          const label = document.createElement('div');
          label.className = 'match-target-label';
          label.textContent = p.label || p.text;
          row.appendChild(label);

          const slot = document.createElement('div');
          slot.className = 'match-slot' + (selectedCardId ? ' active-target' : '');
          slot.setAttribute('data-slot-id', p.id);

          const matchedCardId = state.matches[p.id];
          if (matchedCardId) {
            const cDef = (options.cards || []).find(x => x.id === matchedCardId);
            if (cDef) {
              const slottedCard = document.createElement('div');
              slottedCard.className = 'match-card';
              slottedCard.textContent = cDef.text || cDef.label;
              slottedCard.title = 'Toque para desemparelhar';
              slottedCard.addEventListener('click', (e) => {
                e.stopPropagation();
                delete state.matches[p.id];
                if (playSound) playSound('release');
                onInteract(Object.assign({}, state));
                renderBoard();
              });
              slot.appendChild(slottedCard);
            }
          }

          slot.addEventListener('click', () => {
            if (!selectedCardId) return;
            // Se este card já estava em outro slot, remove de lá
            Object.keys(state.matches).forEach(k => {
              if (state.matches[k] === selectedCardId) delete state.matches[k];
            });
            state.matches[p.id] = selectedCardId;
            selectedCardId = null;
            if (playSound) playSound('snap');
            onInteract(Object.assign({}, state));
            renderBoard();
          });

          row.appendChild(slot);
          slotsGrid.appendChild(row);
        });

        board.appendChild(slotsGrid);
        containerEl.appendChild(board);
      }

      renderBoard();
    },

    /**
     * Gerencia comparador visual Antes vs Depois ('before_after_slider') com alça deslizante fluida.
     */
    setupBeforeAfter: function(containerEl, options) {
      options = options || {};
      const state = options.state || {};
      const onInteract = options.onInteract || function() {};
      const playSound = options.playSound || (window.audioEngine ? (t) => window.audioEngine.playStepTick() : null);

      let pos = (typeof state.sliderPosition === 'number') ? state.sliderPosition : 50;
      pos = Math.max(0, Math.min(100, pos));

      containerEl.innerHTML = '';
      const wrap = document.createElement('div');
      wrap.className = 'comparison-container';

      // Normaliza SVG em camadas comparativas para ocupar o mesmo quadro sem distorcer ou vazar fundo transparente
      function normalizeComparisonLayer(layerEl) {
        if (!layerEl) return;
        const svg = layerEl.querySelector('svg');
        if (svg) {
          svg.style.width = '100%';
          svg.style.height = '100%';
          svg.style.display = 'block';
          if (!svg.getAttribute('preserveAspectRatio')) {
            svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
          }
        }
      }

      // Camada "Antes" (esquerda: 0% até pos%)
      const layerBefore = document.createElement('div');
      layerBefore.className = 'comparison-layer-before';
      if (typeof options.beforeContent === 'function') {
        options.beforeContent(layerBefore);
      } else if (options.beforeContent instanceof Element) {
        layerBefore.appendChild(options.beforeContent);
      } else if (typeof options.beforeContent === 'string') {
        layerBefore.innerHTML = options.beforeContent;
      }
      normalizeComparisonLayer(layerBefore);

      if (options.beforeLabel) {
        const lblB = document.createElement('div');
        lblB.className = 'comparison-label-before';
        lblB.textContent = options.beforeLabel;
        layerBefore.appendChild(lblB);
      }
      wrap.appendChild(layerBefore);

      // Camada "Depois" (direita: pos% até 100%, com fundo opaco e clip-path simétrico)
      const layerAfter = document.createElement('div');
      layerAfter.className = 'comparison-layer-after';
      if (typeof options.afterContent === 'function') {
        options.afterContent(layerAfter);
      } else if (options.afterContent instanceof Element) {
        layerAfter.appendChild(options.afterContent);
      } else if (typeof options.afterContent === 'string') {
        layerAfter.innerHTML = options.afterContent;
      }
      normalizeComparisonLayer(layerAfter);

      if (options.afterLabel) {
        const lblA = document.createElement('div');
        lblA.className = 'comparison-label-after';
        lblA.textContent = options.afterLabel;
        layerAfter.appendChild(lblA);
      }
      wrap.appendChild(layerAfter);

      // Barra divisória e handle
      const track = document.createElement('div');
      track.className = 'comparison-slider-track';

      const handle = document.createElement('div');
      handle.className = 'comparison-handle';
      handle.innerHTML = '&#9664; &#9654;';
      track.appendChild(handle);
      wrap.appendChild(track);

      function applyPos(p) {
        pos = Math.max(0, Math.min(100, p));
        track.style.left = pos + '%';
        const beforeClip = 'polygon(0% 0%, ' + pos + '% 0%, ' + pos + '% 100%, 0% 100%)';
        const afterClip = 'polygon(' + pos + '% 0%, 100% 0%, 100% 100%, ' + pos + '% 100%)';
        layerBefore.style.clipPath = beforeClip;
        layerBefore.style.webkitClipPath = beforeClip;
        layerAfter.style.clipPath = afterClip;
        layerAfter.style.webkitClipPath = afterClip;

        state.sliderPosition = pos;
        state.minSeen = (typeof state.minSeen === 'number') ? Math.min(state.minSeen, pos) : pos;
        state.maxSeen = (typeof state.maxSeen === 'number') ? Math.max(state.maxSeen, pos) : pos;
      }

      applyPos(pos);

      let isDragging = false;
      let lastTickPos = pos;

      function updateFromPointer(e) {
        const rect = wrap.getBoundingClientRect();
        if (rect.width <= 0) return;
        const clientX = (e && typeof e.clientX === 'number') ? e.clientX : 0;
        const newPos = Math.round(((clientX - rect.left) / rect.width) * 100);
        applyPos(newPos);
        if (Math.abs(newPos - lastTickPos) >= 5) {
          lastTickPos = newPos;
          if (playSound) playSound('tick');
        }
      }

      wrap.style.touchAction = 'none';

      wrap.addEventListener('pointerdown', (e) => {
        isDragging = true;
        try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
        updateFromPointer(e);
      });

      wrap.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        updateFromPointer(e);
      });

      function handleEnd(e) {
        if (!isDragging) return;
        isDragging = false;
        try { wrap.releasePointerCapture(e.pointerId); } catch (err) {}
        state.sliderPosition = pos;
        state.minSeen = (typeof state.minSeen === 'number') ? Math.min(state.minSeen, pos) : pos;
        state.maxSeen = (typeof state.maxSeen === 'number') ? Math.max(state.maxSeen, pos) : pos;
        onInteract(Object.assign({}, state));
      }

      wrap.addEventListener('pointerup', handleEnd);
      wrap.addEventListener('pointercancel', handleEnd);

      containerEl.appendChild(wrap);
    },

    /**
     * Gerencia o montador visual de fórmulas ('formula_builder'):
     * - Montagem tátil em slots receptores com fichas/tokens.
     * - Contraste e legibilidade impecáveis (padrão Brilliant).
     * - Dual-mode (toque no token -> .selected -> toque no slot; toque no token já encaixado para devolver).
     */
    setupFormulaBuilder: function(containerEl, options) {
      options = options || {};
      const state = options.state || {};
      if (!state.slots) state.slots = {};
      const onInteract = options.onInteract || function() {};
      const playSound = options.playSound || (window.audioEngine ? (t) => {
        if (t === 'grab') window.audioEngine.playGrab();
        if (t === 'snap') window.audioEngine.playSnap();
        if (t === 'release') window.audioEngine.playRelease();
      } : null);

      let selectedTokenId = null;

      function renderBoard() {
        containerEl.innerHTML = '';
        const board = document.createElement('div');
        board.className = 'formula-board';

        // 1. Linha da equação
        const eqWrap = document.createElement('div');
        eqWrap.className = 'formula-equation-wrapper';

        (options.equation || []).forEach(item => {
          if (item.type === 'symbol') {
            const sym = document.createElement('span');
            sym.className = 'formula-symbol';
            sym.textContent = item.text || item.symbol || '=';
            eqWrap.appendChild(sym);
          } else if (item.type === 'slot') {
            const slot = document.createElement('div');
            const filledTokenId = state.slots[item.id];
            slot.className = 'formula-slot' + (filledTokenId ? ' filled occupied' : '') + (selectedTokenId ? ' active-target' : '');
            slot.setAttribute('data-slot-id', item.id);

            if (filledTokenId) {
              const tDef = (options.tokens || []).find(t => t.id === filledTokenId);
              if (tDef) {
                const tokenEl = document.createElement('div');
                tokenEl.className = 'formula-token';
                tokenEl.textContent = tDef.text || tDef.label;
                tokenEl.title = 'Toque para remover da equação';
                tokenEl.addEventListener('click', (e) => {
                  e.stopPropagation();
                  delete state.slots[item.id];
                  if (playSound) playSound('release');
                  onInteract(Object.assign({}, state));
                  renderBoard();
                });
                slot.appendChild(tokenEl);
              }
            }

            slot.addEventListener('click', (e) => {
              e.stopPropagation();
              if (!selectedTokenId) return;
              // Se o token já estiver em outro slot, remove de lá
              Object.keys(state.slots).forEach(k => {
                if (state.slots[k] === selectedTokenId) delete state.slots[k];
              });
              state.slots[item.id] = selectedTokenId;
              selectedTokenId = null;
              if (playSound) playSound('snap');
              onInteract(Object.assign({}, state));
              renderBoard();
            });

            eqWrap.appendChild(slot);
          }
        });

        board.appendChild(eqWrap);

        // 2. Bandeja de fichas disponíveis
        const pool = document.createElement('div');
        pool.className = 'formula-tokens-pool';

        const placedTokenIds = Object.values(state.slots || {}).filter(Boolean);
        const availableTokens = (options.tokens || []).filter(t => !placedTokenIds.includes(t.id));

        availableTokens.forEach(t => {
          const tokenEl = document.createElement('div');
          tokenEl.className = 'formula-token' + (selectedTokenId === t.id ? ' selected' : '');
          tokenEl.setAttribute('data-token-id', t.id);
          tokenEl.textContent = t.text || t.label;

          tokenEl.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (selectedTokenId === t.id) {
              selectedTokenId = null;
              if (playSound) playSound('release');
            } else {
              selectedTokenId = t.id;
              if (playSound) playSound('grab');
            }
            renderBoard();
          });

          pool.appendChild(tokenEl);
        });

        board.appendChild(pool);
        containerEl.appendChild(board);
      }

      renderBoard();
    },

    /**
     * Gerencia alvos clicáveis no SVG ('hotspot_click'):
     * - Camada de toque transparente (56px) para touch target ergonômico.
     * - Halo luminoso discreto.
     * - Marcador visual central com destaque no selecionado.
     */
    setupHotspots: function(svgEl, options) {
      options = options || {};
      const state = options.state || {};
      const onInteract = options.onInteract || function() {};
      const playSound = options.playSound || (window.audioEngine ? () => window.audioEngine.playClick() : null);

      const hotspots = options.hotspots || [];
      const isMulti = Boolean(options.multiSelect || Array.isArray(state.selectedHotspots));
      if (isMulti && !Array.isArray(state.selectedHotspots)) {
        state.selectedHotspots = [];
      }

      const vb = svgEl && svgEl.viewBox && svgEl.viewBox.baseVal;
      const vbX = (vb && vb.width > 0) ? vb.x : 0;
      const vbY = (vb && vb.height > 0) ? vb.y : 0;
      const vbW = (vb && vb.width > 0) ? vb.width : 500;
      const vbH = (vb && vb.height > 0) ? vb.height : 320;
      const placedBoxes = [];

      function resolveNonOverlappingCenter(cx, cy, w, h) {
        let bx = Math.max(vbX + w / 2 + 6, Math.min(vbX + vbW - w / 2 - 6, cx));
        let by = Math.max(vbY + h / 2 + 6, Math.min(vbY + vbH - h / 2 - 6, cy));
        for (let iter = 0; iter < 6; iter++) {
          let collided = false;
          for (let j = 0; j < placedBoxes.length; j++) {
            const p = placedBoxes[j];
            const ox = Math.min(bx + w / 2, p.x + p.w / 2) - Math.max(bx - w / 2, p.x - p.w / 2);
            const oy = Math.min(by + h / 2, p.y + p.h / 2) - Math.max(by - h / 2, p.y - p.h / 2);
            if (ox > -4 && oy > -4) {
              collided = true;
              const shiftY = (by >= p.y) ? (oy + 8) : -(oy + 8);
              const candY = by + shiftY;
              if (candY >= vbY + h / 2 + 6 && candY <= vbY + vbH - h / 2 - 6) {
                by = candY;
              } else {
                bx = Math.max(vbX + w / 2 + 6, Math.min(vbX + vbW - w / 2 - 6, bx + (bx >= p.x ? 1 : -1) * (w / 2 + 10)));
              }
            }
          }
          if (!collided) break;
        }
        placedBoxes.push({ x: bx, y: by, w: w, h: h });
        return { x: bx, y: by };
      }

      hotspots.forEach(spot => {
        let g = svgEl.querySelector('.hotspot-zone[data-hotspot-id="' + spot.id + '"]');
        if (!g) {
          g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          g.setAttribute('class', 'hotspot-zone');
          g.setAttribute('data-hotspot-id', spot.id);

          const labelStr = spot.label ? String(spot.label).trim() : '';
          const isPill = labelStr.length > 2;

          if (isPill) {
            const pillW = Math.max(48, Math.round(labelStr.length * 7.2 + 20));
            const pillH = 26;
            const pos = resolveNonOverlappingCenter(spot.cx, spot.cy, pillW, pillH);

            // Se o marcador foi deslocado para não sobrepor outro, cria pino âncora discreto no ponto real
            if (Math.hypot(pos.x - spot.cx, pos.y - spot.cy) > 6) {
              const guideLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
              guideLine.setAttribute('x1', spot.cx);
              guideLine.setAttribute('y1', spot.cy);
              guideLine.setAttribute('x2', pos.x);
              guideLine.setAttribute('y2', pos.y);
              guideLine.setAttribute('stroke', '#94a3b8');
              guideLine.setAttribute('stroke-width', '1.5');
              guideLine.setAttribute('stroke-dasharray', '3,2');
              g.appendChild(guideLine);
            }

            const touchRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            touchRect.setAttribute('class', 'hotspot-touch-area');
            touchRect.setAttribute('x', pos.x - Math.max(28, pillW / 2 + 6));
            touchRect.setAttribute('y', pos.y - 24);
            touchRect.setAttribute('width', Math.max(56, pillW + 12));
            touchRect.setAttribute('height', 48);
            touchRect.setAttribute('fill', 'transparent');
            touchRect.setAttribute('stroke', 'transparent');
            g.appendChild(touchRect);

            const pillRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            pillRect.setAttribute('class', 'hotspot-visual');
            pillRect.setAttribute('x', pos.x - pillW / 2);
            pillRect.setAttribute('y', pos.y - pillH / 2);
            pillRect.setAttribute('width', pillW);
            pillRect.setAttribute('height', pillH);
            pillRect.setAttribute('rx', '13');
            pillRect.setAttribute('fill', '#ffffff');
            pillRect.setAttribute('stroke', '#334155');
            pillRect.setAttribute('stroke-width', '2');
            g.appendChild(pillRect);

            const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            txt.setAttribute('class', 'hotspot-label');
            txt.setAttribute('x', pos.x);
            txt.setAttribute('y', pos.y);
            txt.setAttribute('text-anchor', 'middle');
            txt.setAttribute('dominant-baseline', 'central');
            txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
            txt.setAttribute('font-size', '11.5');
            txt.setAttribute('font-weight', '700');
            txt.setAttribute('fill', '#0f172a');
            txt.textContent = labelStr;
            g.appendChild(txt);
          } else {
            const rVis = spot.rVisual || 14;
            placedBoxes.push({ x: spot.cx, y: spot.cy, w: rVis * 2, h: rVis * 2 });

            const touchCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            touchCircle.setAttribute('class', 'hotspot-touch-area');
            touchCircle.setAttribute('cx', spot.cx);
            touchCircle.setAttribute('cy', spot.cy);
            touchCircle.setAttribute('r', spot.rTouch || 28);
            touchCircle.setAttribute('fill', 'transparent');
            touchCircle.setAttribute('stroke', 'transparent');
            g.appendChild(touchCircle);

            const halo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            halo.setAttribute('class', 'hotspot-halo');
            halo.setAttribute('cx', spot.cx);
            halo.setAttribute('cy', spot.cy);
            halo.setAttribute('r', spot.rHalo || 20);
            g.appendChild(halo);

            const visual = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            visual.setAttribute('class', 'hotspot-visual');
            visual.setAttribute('cx', spot.cx);
            visual.setAttribute('cy', spot.cy);
            visual.setAttribute('r', rVis);
            visual.setAttribute('fill', '#ffffff');
            visual.setAttribute('stroke', '#334155');
            visual.setAttribute('stroke-width', '2.5');
            g.appendChild(visual);

            if (labelStr) {
              const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
              txt.setAttribute('class', 'hotspot-label');
              txt.setAttribute('x', spot.cx);
              txt.setAttribute('y', spot.cy);
              txt.setAttribute('text-anchor', 'middle');
              txt.setAttribute('dominant-baseline', 'central');
              txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
              txt.setAttribute('font-size', '13');
              txt.setAttribute('font-weight', '700');
              txt.setAttribute('fill', '#0f172a');
              txt.textContent = labelStr;
              g.appendChild(txt);
            }
          }

          svgEl.appendChild(g);
        }

        const isSelected = isMulti
          ? (Array.isArray(state.selectedHotspots) && state.selectedHotspots.includes(spot.id))
          : (state.selectedHotspot === spot.id);
        g.classList.toggle('selected', isSelected);

        g.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (isMulti) {
            if (!Array.isArray(state.selectedHotspots)) state.selectedHotspots = [];
            const idx = state.selectedHotspots.indexOf(spot.id);
            if (idx >= 0) {
              state.selectedHotspots.splice(idx, 1);
            } else {
              state.selectedHotspots.push(spot.id);
            }
            svgEl.querySelectorAll('.hotspot-zone').forEach(el => {
              const hid = el.getAttribute('data-hotspot-id');
              el.classList.toggle('selected', state.selectedHotspots.includes(hid));
            });
          } else {
            state.selectedHotspot = spot.id;
            svgEl.querySelectorAll('.hotspot-zone').forEach(el => {
              el.classList.toggle('selected', el.getAttribute('data-hotspot-id') === spot.id);
            });
          }
          if (playSound) playSound();

          if (typeof options.onSelect === 'function') {
            options.onSelect(spot.id);
          }
          onInteract(Object.assign({}, state));
        });
      });
    },

    /**
     * Gerencia coloração/ativação tátil de fatias, blocos ou peças ('Tap-to-Shade'):
     * Muito usado em frações, porcentagens e contagem geométrica.
     */
    setupTapToShade: function(elements, options) {
      options = options || {};
      const state = options.state || {};
      const stateKey = options.stateKey || 'shadedPieces';
      const onInteract = options.onInteract || function() {};
      const playSound = options.playSound || (window.audioEngine ? () => window.audioEngine.playClick() : null);

      const fillActive = options.fillActive || '#2563eb';
      const fillInactive = options.fillInactive || '#f1f5f9';
      const strokeActive = options.strokeActive || '#1d4ed8';
      const strokeInactive = options.strokeInactive || '#cbd5e1';

      if (!Array.isArray(state[stateKey])) {
        state[stateKey] = [];
      }

      function updateVisuals() {
        const arr = Array.isArray(state[stateKey]) ? state[stateKey] : [];
        elements.forEach((el, idx) => {
          const id = el.getAttribute('data-piece-id') || el.id || String(idx);
          const isShaded = arr.includes(id);

          el.classList.toggle('shaded', isShaded);
          el.classList.toggle('interactive-piece', true);
          el.style.cursor = 'pointer';

          if (el instanceof SVGElement) {
            el.setAttribute('fill', isShaded ? fillActive : fillInactive);
            el.setAttribute('stroke', isShaded ? strokeActive : strokeInactive);
          }
        });
      }

      elements.forEach((el, idx) => {
        const id = el.getAttribute('data-piece-id') || el.id || String(idx);

        el.addEventListener('click', (e) => {
          e.preventDefault();
          let arr = Array.isArray(state[stateKey]) ? state[stateKey].slice() : [];
          const itemIdx = arr.indexOf(id);
          if (itemIdx >= 0) {
            arr.splice(itemIdx, 1);
          } else {
            arr.push(id);
          }
          state[stateKey] = arr;
          if (options.countKey) {
            state[options.countKey] = arr.length;
          }

          if (playSound) playSound();
          updateVisuals();

          if (typeof options.onToggle === 'function') {
            options.onToggle(id, itemIdx === -1, arr);
          }
          onInteract(Object.assign({}, state));
        });
      });

      updateVisuals();
    },

    /**
     * Renderizador Universal Declarativo (Arquitetura Declarativa Orientada a Schemas).
     * Renderiza e gerencia automaticamente passos padronizados sem exigir código imperativo livre.
     */
    renderDeclarativeStep: function(stepType, config, containerEl, state, onInteract, helpers) {
      if (!containerEl) return;
      containerEl.innerHTML = '';
      config = config || {};
      state = state || {};
      helpers = helpers || ((typeof window !== 'undefined' && window.InteractionHelpers) ? window.InteractionHelpers : {});
      const playSound = (helpers && typeof helpers.playSound === 'function') ? helpers.playSound : (window.audioEngine ? (t) => window.audioEngine.playClick() : null);

      // 1. Renderiza SVG ilustrativo opcional no topo (e garante contraste em fundos escuros legados)
      function ensureSvgContrast(rootEl) {
        if (!rootEl) return;
        const svgs = rootEl.querySelectorAll('svg');
        svgs.forEach(svg => {
          svg.style.maxWidth = '100%';
          if (!svg.style.height) svg.style.height = 'auto';
          const rects = svg.querySelectorAll('rect');
          let hasDarkBg = false;
          rects.forEach(r => {
            const fill = (r.getAttribute('fill') || '').toLowerCase();
            const w = r.getAttribute('width') || '';
            if (/^#(0[0-9a-f]{5}|1[0-9a-f]{5})$/.test(fill) && (w === '100%' || parseFloat(w) >= 350)) {
              hasDarkBg = true;
            }
          });
          if (hasDarkBg) {
            svg.querySelectorAll('text').forEach(t => {
              if (t.classList.contains('hotspot-label')) return;
              const tf = (t.getAttribute('fill') || '').toLowerCase();
              if (tf === '#64748b' || tf === '#475569' || tf === '#334155') {
                t.setAttribute('fill', '#cbd5e1');
              }
            });
          }
        });
      }

      if (config.svg) {
        const svgWrap = document.createElement('div');
        svgWrap.className = 'declarative-svg-top';
        svgWrap.style.width = '100%';
        svgWrap.style.maxWidth = '420px';
        svgWrap.style.margin = '0 auto 12px';
        svgWrap.style.display = 'flex';
        svgWrap.style.justifyContent = 'center';
        svgWrap.innerHTML = config.svg;
        ensureSvgContrast(svgWrap);
        containerEl.appendChild(svgWrap);
      }

      // 2. Renderiza citação ou enunciado conceitual se houver (fallback textual para conceptual_screen sem SVG)
      const statementText = config.statement || config.quote || (stepType === 'conceptual_screen' ? (config.text || config.body || config.explanation || '') : '');
      if (statementText) {
        const quoteEl = document.createElement('div');
        quoteEl.className = 'statement-quote';
        quoteEl.textContent = statementText;
        containerEl.appendChild(quoteEl);
      }

      // 3. Renderização específica pelo tipo de schema
      switch (stepType) {
        case 'multiple_choice': {
          const grid = document.createElement('div');
          grid.className = 'options-grid';
          const options = config.options || [];

          options.forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.setAttribute('data-opt-id', opt.id);
            btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
            btn.innerHTML = '<span class="option-text">' + (opt.text || opt.label || '') + '</span>';

            btn.addEventListener('click', (e) => {
              e.preventDefault();
              if (playSound) playSound('click');
              state.selectedOption = opt.id;
              grid.querySelectorAll('.option-card').forEach(b => b.classList.remove('selected'));
              btn.classList.add('selected');
              onInteract(Object.assign({}, state));
            });

            grid.appendChild(btn);
          });

          containerEl.appendChild(grid);
          break;
        }

        case 'true_false': {
          const row = document.createElement('div');
          row.className = 'tf-options-row';

          const tfOptions = [
            { id: 'opt-true', label: 'Verdadeiro' },
            { id: 'opt-false', label: 'Falso' }
          ];

          tfOptions.forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'tf-card' + (state.selectedOption === opt.id ? ' selected' : '');
            btn.setAttribute('data-opt-id', opt.id);
            btn.textContent = opt.label;

            btn.addEventListener('click', (e) => {
              e.preventDefault();
              if (playSound) playSound('click');
              state.selectedOption = opt.id;
              row.querySelectorAll('.tf-card').forEach(b => b.classList.remove('selected'));
              btn.classList.add('selected');
              onInteract(Object.assign({}, state));
            });

            row.appendChild(btn);
          });

          containerEl.appendChild(row);
          break;
        }

        case 'multi_select': {
          const grid = document.createElement('div');
          grid.className = 'options-grid';
          const options = config.options || [];
          const cardNodes = [];

          options.forEach(opt => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'option-card multi';
            btn.setAttribute('data-opt-id', opt.id);
            btn.innerHTML = '<span class="option-checkbox-indicator">&#10003;</span><span class="option-text">' + (opt.text || opt.label || '') + '</span>';
            grid.appendChild(btn);
            cardNodes.push(btn);
          });

          containerEl.appendChild(grid);
          InteractionHelpers.setupMultiSelect(cardNodes, {
            state: state,
            onInteract: onInteract,
            playSound: playSound
          });
          break;
        }

        case 'drag_match': {
          InteractionHelpers.setupDragMatch(containerEl, Object.assign({}, config, {
            state: state,
            onInteract: onInteract,
            playSound: playSound
          }));
          break;
        }

        case 'drag_order': {
          InteractionHelpers.setupOrderList(containerEl, Object.assign({}, config, {
            state: state,
            onInteract: onInteract,
            playSound: playSound
          }));
          break;
        }

        case 'categorize_buckets': {
          InteractionHelpers.setupBuckets(containerEl, Object.assign({}, config, {
            state: state,
            onInteract: onInteract,
            playSound: playSound
          }));
          break;
        }

        case 'formula_builder': {
          InteractionHelpers.setupFormulaBuilder(containerEl, Object.assign({}, config, {
            state: state,
            onInteract: onInteract,
            playSound: playSound
          }));
          break;
        }

        case 'before_after_slider': {
          InteractionHelpers.setupBeforeAfter(containerEl, Object.assign({}, config, {
            state: state,
            onInteract: onInteract,
            playSound: playSound
          }));
          break;
        }

        case 'hotspot_click': {
          const svgEl = containerEl.querySelector('svg');
          if (svgEl) {
            InteractionHelpers.setupHotspots(svgEl, Object.assign({}, config, {
              state: state,
              onInteract: onInteract,
              playSound: playSound
            }));
          }
          break;
        }

        case 'fill_in_the_blank': {
          const wrap = document.createElement('div');
          wrap.className = 'fill-blank-container';
          wrap.style.display = 'flex';
          wrap.style.flexDirection = 'column';
          wrap.style.alignItems = 'center';
          wrap.style.gap = '14px';
          wrap.style.width = '100%';
          wrap.style.maxWidth = '460px';
          wrap.style.margin = '10px auto';

          const inputEl = document.createElement('input');
          inputEl.type = (config.inputType || 'text');
          inputEl.className = 'fill-blank-input';
          inputEl.placeholder = config.placeholder || 'Digite sua resposta...';
          inputEl.value = state.input_value || state.input || '';
          inputEl.autocomplete = 'off';
          inputEl.spellcheck = false;
          inputEl.style.width = '100%';
          inputEl.style.minHeight = '48px';
          inputEl.style.padding = '10px 16px';
          inputEl.style.fontSize = '18px';
          inputEl.style.fontWeight = '600';
          inputEl.style.textAlign = 'center';
          inputEl.style.border = '2px solid #cbd5e1';
          inputEl.style.borderRadius = '12px';
          inputEl.style.outline = 'none';
          inputEl.style.boxSizing = 'border-box';
          inputEl.style.transition = 'border-color 0.2s ease, box-shadow 0.2s ease';

          inputEl.addEventListener('focus', () => {
            inputEl.style.borderColor = '#2563eb';
            inputEl.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.15)';
          });
          inputEl.addEventListener('blur', () => {
            inputEl.style.borderColor = '#cbd5e1';
            inputEl.style.boxShadow = 'none';
          });

          inputEl.addEventListener('input', (e) => {
            const val = e.target.value;
            state.input_value = val;
            onInteract(Object.assign({}, state, { input_value: val, input: val }));
          });

          inputEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              const checkBtn = document.getElementById('btnCheckAnswer') || document.querySelector('.btn-check-answer');
              if (checkBtn && !checkBtn.disabled) checkBtn.click();
            }
          });

          wrap.appendChild(inputEl);
          containerEl.appendChild(wrap);
          break;
        }

        case 'conceptual_screen': {
          // SVG e Citação já renderizados no topo
          break;
        }

        default: {
          if (typeof config.render === 'function') {
            config.render(containerEl, state, onInteract, helpers);
          }
        }
      }
    },

    /**
     * Biblioteca de Primitivas e Construtores SVG Parametrizados (Design System).
     * Permite a criação instantânea e de alto padrão de componentes visuais sem código manual verboso.
     */
    svg: {
      ns: 'http://www.w3.org/2000/svg',

      createEl: function(name, attrs) {
        const el = document.createElementNS('http://www.w3.org/2000/svg', name);
        if (attrs) {
          for (let k in attrs) {
            if (attrs[k] !== undefined && attrs[k] !== null) {
              el.setAttribute(k, String(attrs[k]));
            }
          }
        }
        return el;
      },

      /**
       * Cria grade cartesiana com eixos e demarcações.
       */
      createCartesianGrid: function(options) {
        options = options || {};
        const g = InteractionHelpers.svg.createEl('g', { class: 'svg-cartesian-grid' });
        const x1 = options.x1 !== undefined ? options.x1 : 40;
        const y1 = options.y1 !== undefined ? options.y1 : 20;
        const x2 = options.x2 !== undefined ? options.x2 : 340;
        const y2 = options.y2 !== undefined ? options.y2 : 220;
        const step = options.step || 30;
        const gridColor = options.gridColor || '#e2e8f0';
        const axisColor = options.axisColor || '#94a3b8';

        // Linhas verticais
        for (let x = x1; x <= x2; x += step) {
          g.appendChild(InteractionHelpers.svg.createEl('line', {
            x1: x, y1: y1, x2: x, y2: y2,
            stroke: gridColor, 'stroke-width': 1, 'stroke-dasharray': '3,3'
          }));
        }
        // Linhas horizontais
        for (let y = y1; y <= y2; y += step) {
          g.appendChild(InteractionHelpers.svg.createEl('line', {
            x1: x1, y1: y, x2: x2, y2: y,
            stroke: gridColor, 'stroke-width': 1, 'stroke-dasharray': '3,3'
          }));
        }
        // Eixo X central ou base
        const cy = options.originY !== undefined ? options.originY : ((y1 + y2) / 2);
        g.appendChild(InteractionHelpers.svg.createEl('line', {
          x1: x1 - 10, y1: cy, x2: x2 + 10, y2: cy,
          stroke: axisColor, 'stroke-width': 2
        }));
        // Eixo Y central ou esquerdo
        const cx = options.originX !== undefined ? options.originX : ((x1 + x2) / 2);
        g.appendChild(InteractionHelpers.svg.createEl('line', {
          x1: cx, y1: y2 + 10, x2: cx, y2: y1 - 10,
          stroke: axisColor, 'stroke-width': 2
        }));

        return g;
      },

      /**
       * Cria seta vetorial com ponteira nítida e rótulo descritivo.
       */
      createVectorArrow: function(options) {
        options = options || {};
        const g = InteractionHelpers.svg.createEl('g', { class: 'svg-vector-arrow' });
        const x1 = options.x1 || 0;
        const y1 = options.y1 || 0;
        const x2 = options.x2 || 100;
        const y2 = options.y2 || 0;
        const color = options.color || '#2563eb';
        const width = options.width || 3;
        const label = options.label || '';

        // Linha principal
        g.appendChild(InteractionHelpers.svg.createEl('line', {
          x1: x1, y1: y1, x2: x2, y2: y2,
          stroke: color, 'stroke-width': width, 'stroke-linecap': 'round'
        }));

        // Ponteira triangular
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const headLen = options.headLength || 12;
        const a1 = angle - Math.PI / 6;
        const a2 = angle + Math.PI / 6;
        const hx1 = x2 - headLen * Math.cos(a1);
        const hy1 = y2 - headLen * Math.sin(a1);
        const hx2 = x2 - headLen * Math.cos(a2);
        const hy2 = y2 - headLen * Math.sin(a2);

        const headPath = `M ${x2} ${y2} L ${hx1} ${hy1} L ${hx2} ${hy2} Z`;
        g.appendChild(InteractionHelpers.svg.createEl('path', {
          d: headPath, fill: color, stroke: color, 'stroke-linejoin': 'round'
        }));

        // Rótulo opcional
        if (label) {
          const mx = (x1 + x2) / 2 - Math.sin(angle) * 16;
          const my = (y1 + y2) / 2 + Math.cos(angle) * 16;
          const text = InteractionHelpers.svg.createEl('text', {
            x: mx, y: my, 'text-anchor': 'middle', 'dominant-baseline': 'central',
            fill: color, 'font-size': '15', 'font-weight': '700',
            'font-family': 'system-ui, sans-serif'
          });
          text.textContent = label;
          g.appendChild(text);
        }

        return g;
      },

      /**
       * Cria círculo de frações tátil com fatias clicáveis e estados de preenchimento.
       */
      createFractionCircle: function(options) {
        options = options || {};
        const g = InteractionHelpers.svg.createEl('g', { class: 'svg-fraction-circle' });
        const cx = options.cx || 190;
        const cy = options.cy || 120;
        const r = options.r || 80;
        const parts = Math.max(1, options.parts || 4);
        const filled = options.filled || []; // índices ou set
        const activeColor = options.activeColor || '#2563eb';
        const emptyColor = options.emptyColor || '#f8fafc';
        const strokeColor = options.strokeColor || '#94a3b8';
        const onSliceClick = options.onSliceClick;

        const sliceAngle = (2 * Math.PI) / parts;
        const startOffset = -Math.PI / 2; // começa no topo (12 horas)

        for (let i = 0; i < parts; i++) {
          const a1 = startOffset + i * sliceAngle;
          const a2 = startOffset + (i + 1) * sliceAngle;
          const x1 = cx + r * Math.cos(a1);
          const y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2);
          const y2 = cy + r * Math.sin(a2);
          const largeArc = sliceAngle > Math.PI ? 1 : 0;

          const isFilled = Array.isArray(filled) ? filled.includes(i) : (typeof filled === 'number' ? i < filled : false);

          let d = '';
          if (parts === 1) {
            d = `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
          } else {
            d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
          }

          const slice = InteractionHelpers.svg.createEl('path', {
            d: d,
            fill: isFilled ? activeColor : emptyColor,
            stroke: strokeColor,
            'stroke-width': 2,
            'stroke-linejoin': 'round',
            class: 'interactive-piece' + (isFilled ? ' selected' : ''),
            style: 'cursor: pointer; transition: fill 0.2s ease, filter 0.2s ease;'
          });

          if (typeof onSliceClick === 'function') {
            slice.addEventListener('click', (e) => {
              e.preventDefault();
              if (window.audioEngine) window.audioEngine.playClick();
              onSliceClick(i, slice);
            });
          }

          g.appendChild(slice);
        }

        return g;
      },

      /**
       * Cria barra retangular de frações particionada.
       */
      createFractionBar: function(options) {
        options = options || {};
        const g = InteractionHelpers.svg.createEl('g', { class: 'svg-fraction-bar' });
        const x = options.x || 40;
        const y = options.y || 80;
        const w = options.width || 300;
        const h = options.height || 60;
        const parts = Math.max(1, options.parts || 5);
        const filled = options.filled || [];
        const activeColor = options.activeColor || '#2563eb';
        const emptyColor = options.emptyColor || '#f8fafc';
        const strokeColor = options.strokeColor || '#94a3b8';
        const partW = w / parts;

        // Fundo com cantos arredondados
        g.appendChild(InteractionHelpers.svg.createEl('rect', {
          x: x, y: y, width: w, height: h, rx: 8, fill: emptyColor,
          stroke: strokeColor, 'stroke-width': 2
        }));

        for (let i = 0; i < parts; i++) {
          const px = x + i * partW;
          const isFilled = Array.isArray(filled) ? filled.includes(i) : (typeof filled === 'number' ? i < filled : false);

          const partRect = InteractionHelpers.svg.createEl('rect', {
            x: px, y: y, width: partW, height: h,
            fill: isFilled ? activeColor : emptyColor,
            stroke: strokeColor,
            'stroke-width': 1.5,
            class: 'interactive-piece' + (isFilled ? ' selected' : ''),
            style: 'cursor: pointer; transition: fill 0.2s ease;'
          });

          if (i === 0) partRect.setAttribute('rx', '8');
          if (i === parts - 1) partRect.setAttribute('rx', '8');

          if (typeof options.onPartClick === 'function') {
            partRect.addEventListener('click', (e) => {
              e.preventDefault();
              if (window.audioEngine) window.audioEngine.playClick();
              options.onPartClick(i, partRect);
            });
          }

          g.appendChild(partRect);
        }

        return g;
      },

      /**
       * Cria balança de precisão de dois pratos com inclinação angular suave.
       */
      createScale: function(options) {
        options = options || {};
        const g = InteractionHelpers.svg.createEl('g', { class: 'svg-precision-scale' });
        const cx = options.cx || 190;
        const cy = options.cy || 140;
        const beamLen = options.beamLength || 220;
        const tiltDeg = options.tiltAngle || 0; // graus (-15 a 15)
        const rad = (tiltDeg * Math.PI) / 180;

        const leftWeight = options.leftWeight || '';
        const rightWeight = options.rightWeight || '';

        // Base / pedestal da balança
        g.appendChild(InteractionHelpers.svg.createEl('polygon', {
          points: `${cx},${cy} ${cx - 24},${cy + 70} ${cx + 24},${cy + 70}`,
          fill: '#1e293b'
        }));
        g.appendChild(InteractionHelpers.svg.createEl('rect', {
          x: cx - 40, y: cy + 70, width: 80, height: 10, rx: 4, fill: '#0f172a'
        }));
        // Pivô central
        g.appendChild(InteractionHelpers.svg.createEl('circle', {
          cx: cx, cy: cy, r: 8, fill: '#f59e0b', stroke: '#d97706', 'stroke-width': 2
        }));

        // Travessão inclinável
        const hBeam = beamLen / 2;
        const xL = cx - hBeam * Math.cos(rad);
        const yL = cy - hBeam * Math.sin(rad);
        const xR = cx + hBeam * Math.cos(rad);
        const yR = cy + hBeam * Math.sin(rad);

        g.appendChild(InteractionHelpers.svg.createEl('line', {
          x1: xL, y1: yL, x2: xR, y2: yR,
          stroke: '#334155', 'stroke-width': 6, 'stroke-linecap': 'round'
        }));

        // Prato Esquerdo
        const dropL = 50;
        g.appendChild(InteractionHelpers.svg.createEl('line', {
          x1: xL, y1: yL, x2: xL - 25, y2: yL + dropL, stroke: '#94a3b8', 'stroke-width': 1.5
        }));
        g.appendChild(InteractionHelpers.svg.createEl('line', {
          x1: xL, y1: yL, x2: xL + 25, y2: yL + dropL, stroke: '#94a3b8', 'stroke-width': 1.5
        }));
        g.appendChild(InteractionHelpers.svg.createEl('path', {
          d: `M ${xL - 35} ${yL + dropL} Q ${xL} ${yL + dropL + 16} ${xL + 35} ${yL + dropL} Z`,
          fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 2
        }));
        if (leftWeight) {
          const tL = InteractionHelpers.svg.createEl('text', {
            x: xL, y: yL + dropL - 10, 'text-anchor': 'middle', fill: '#0f172a',
            'font-size': '15', 'font-weight': '700'
          });
          tL.textContent = leftWeight;
          g.appendChild(tL);
        }

        // Prato Direito
        const dropR = 50;
        g.appendChild(InteractionHelpers.svg.createEl('line', {
          x1: xR, y1: yR, x2: xR - 25, y2: yR + dropR, stroke: '#94a3b8', 'stroke-width': 1.5
        }));
        g.appendChild(InteractionHelpers.svg.createEl('line', {
          x1: xR, y1: yR, x2: xR + 25, y2: yR + dropR, stroke: '#94a3b8', 'stroke-width': 1.5
        }));
        g.appendChild(InteractionHelpers.svg.createEl('path', {
          d: `M ${xR - 35} ${yR + dropR} Q ${xR} ${yR + dropR + 16} ${xR + 35} ${yR + dropR} Z`,
          fill: '#cbd5e1', stroke: '#64748b', 'stroke-width': 2
        }));
        if (rightWeight) {
          const tR = InteractionHelpers.svg.createEl('text', {
            x: xR, y: yR + dropR - 10, 'text-anchor': 'middle', fill: '#0f172a',
            'font-size': '15', 'font-weight': '700'
          });
          tR.textContent = rightWeight;
          g.appendChild(tR);
        }

        return g;
      },

      /**
       * Cria béquer / proveta graduada de laboratório.
       */
      createBeaker: function(options) {
        options = options || {};
        const g = InteractionHelpers.svg.createEl('g', { class: 'svg-beaker' });
        const x = options.x || 140;
        const y = options.y || 40;
        const w = options.width || 100;
        const h = options.height || 150;
        const fillPct = Math.max(0, Math.min(100, options.levelPercent !== undefined ? options.levelPercent : 50));
        const liquidColor = options.liquidColor || 'rgba(37, 99, 235, 0.4)';
        const borderColor = options.borderColor || '#64748b';

        // Líquido
        if (fillPct > 0) {
          const liquidH = (h - 10) * (fillPct / 100);
          const liquidY = y + h - liquidH;
          g.appendChild(InteractionHelpers.svg.createEl('rect', {
            x: x + 4, y: liquidY, width: w - 8, height: liquidH, rx: 4,
            fill: liquidColor, style: 'transition: height 0.3s ease, y 0.3s ease;'
          }));
        }

        // Graduações / marcas
        const marks = options.marks || 5;
        for (let i = 1; i <= marks; i++) {
          const my = y + h - (h / (marks + 1)) * i;
          g.appendChild(InteractionHelpers.svg.createEl('line', {
            x1: x + 6, y1: my, x2: x + 20, y2: my,
            stroke: '#94a3b8', 'stroke-width': 1.5
          }));
        }

        // Corpo do béquer (aberto em cima com bico vertedor)
        const pathD = `M ${x - 8} ${y} L ${x} ${y + 8} L ${x} ${y + h - 8} Q ${x} ${y + h} ${x + 8} ${y + h} L ${x + w - 8} ${y + h} Q ${x + w} ${y + h} ${x + w} ${y + h - 8} L ${x + w} ${y + 8} L ${x + w + 8} ${y}`;
        g.appendChild(InteractionHelpers.svg.createEl('path', {
          d: pathD, fill: 'none', stroke: borderColor, 'stroke-width': 3, 'stroke-linecap': 'round'
        }));

        return g;
      }
    }
  };

  global.InteractionHelpers = InteractionHelpers;

})(typeof window !== 'undefined' ? window : this);
