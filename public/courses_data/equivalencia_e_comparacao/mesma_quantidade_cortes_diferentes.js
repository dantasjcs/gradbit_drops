/**
 * Módulo de Lição Interativa: Mesma Quantidade, Cortes Diferentes
 * Curso: equivalencia-e-comparacao
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "equivalencia-e-comparacao",
  lessonId: "mesma-quantidade-cortes-diferentes",
  title: "Mesma Quantidade, Cortes Diferentes",
  description: "Descubra como uma metade de uma pizza representa exatamente a mesma quantidade que dois quartos, mudando apenas o jeito de cortar.",
  steps: [
    {
      stepId: "step-1-acolhimento-metade",
      stepType: "hotspot_click",
      title: "O ponto de partida da pizza",
      pedagogicalIntent: "Ativar a intuição elementar de partilha e identificar visualmente a metade de uma pizza como um ponto de referência seguro.",
      hook: "Imagine que você acabou de pedir uma pizza redonda e deliciosa para dividir com seu melhor amigo.",
      instruction: "Toque na porção que representa exatamente a metade que ficou para você.",
      fillBlankTarget: "",
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.style.display = 'flex';
  wrapper.style.flexDirection = 'column';
  wrapper.style.alignItems = 'center';
  wrapper.style.width = '100%';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 250');
  svg.setAttribute('width', '100%');
  svg.style.maxWidth = '420px';
  svg.style.overflow = 'visible';
  svg.style.userSelect = 'none';

  const defs = document.createElementNS(svgNS, 'defs');
  const filter = document.createElementNS(svgNS, 'filter');
  filter.setAttribute('id', 'shadow-step1');
  filter.innerHTML = '<feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.15" />';
  defs.appendChild(filter);
  svg.appendChild(defs);

  const plate = document.createElementNS(svgNS, 'circle');
  plate.setAttribute('cx', '190');
  plate.setAttribute('cy', '125');
  plate.setAttribute('r', '96');
  plate.setAttribute('fill', '#1e293b');
  plate.setAttribute('filter', 'url(#shadow-step1)');
  svg.appendChild(plate);

  const plateInner = document.createElementNS(svgNS, 'circle');
  plateInner.setAttribute('cx', '190');
  plateInner.setAttribute('cy', '125');
  plateInner.setAttribute('r', '88');
  plateInner.setAttribute('fill', '#0f172a');
  svg.appendChild(plateInner);

  const gPizza = document.createElementNS(svgNS, 'g');
  gPizza.setAttribute('id', 'pizza-group');

  const leftHalf = document.createElementNS(svgNS, 'path');
  leftHalf.setAttribute('d', 'M 190 45 A 80 80 0 0 0 190 205 Z');
  const isLeftSelected = state.selectedHotspot === 'metade-esquerda';
  leftHalf.setAttribute('fill', isLeftSelected ? '#2563eb' : '#f59e0b');
  leftHalf.setAttribute('stroke', isLeftSelected ? '#ffffff' : '#ea580c');
  leftHalf.setAttribute('stroke-width', isLeftSelected ? '3' : '2');
  leftHalf.style.cursor = 'pointer';
  leftHalf.style.transition = 'fill 0.2s ease, stroke 0.2s ease';
  leftHalf.classList.add('hotspot-zone');
  leftHalf.setAttribute('data-hotspot-id', 'metade-esquerda');

  const rightHalf = document.createElementNS(svgNS, 'path');
  rightHalf.setAttribute('d', 'M 190 45 A 80 80 0 0 1 190 205 Z');
  const isRightSelected = state.selectedHotspot === 'metade-direita';
  rightHalf.setAttribute('fill', isRightSelected ? '#2563eb' : '#f8fafc');
  rightHalf.setAttribute('fill-opacity', isRightSelected ? '1' : '0.12');
  rightHalf.setAttribute('stroke', isRightSelected ? '#ffffff' : '#cbd5e1');
  rightHalf.setAttribute('stroke-width', '2');
  rightHalf.setAttribute('stroke-dasharray', isRightSelected ? 'none' : '4,4');
  rightHalf.style.cursor = 'pointer';
  rightHalf.style.transition = 'fill 0.2s ease, stroke 0.2s ease';
  rightHalf.classList.add('hotspot-zone');
  rightHalf.setAttribute('data-hotspot-id', 'metade-direita');

  const cutLine = document.createElementNS(svgNS, 'line');
  cutLine.setAttribute('x1', '190');
  cutLine.setAttribute('y1', '40');
  cutLine.setAttribute('x2', '190');
  cutLine.setAttribute('y2', '210');
  cutLine.setAttribute('stroke', '#cbd5e1');
  cutLine.setAttribute('stroke-width', '2');
  cutLine.setAttribute('stroke-dasharray', '5,5');
  cutLine.style.pointerEvents = 'none';

  leftHalf.addEventListener('click', function() {
    helpers.playSound('click');
    const next = Object.assign({}, state, { selectedHotspot: 'metade-esquerda' });
    onInteract(next);
  });

  rightHalf.addEventListener('click', function() {
    helpers.playSound('click');
    const next = Object.assign({}, state, { selectedHotspot: 'metade-direita' });
    onInteract(next);
  });

  gPizza.appendChild(leftHalf);
  gPizza.appendChild(rightHalf);
  svg.appendChild(gPizza);
  svg.appendChild(cutLine);
  wrapper.appendChild(svg);
  containerEl.appendChild(wrapper);
},
      validate: function(state) {
  if (!state || !state.selectedHotspot) {
    return {
      isCorrect: false,
      title: 'Observe a divisão',
      message: 'Uma das metades está delimitada na pizza. Experimente tocar sobre a porção visível que preenche meio prato.'
    };
  }
  if (state.selectedHotspot === 'metade-esquerda') {
    return {
      isCorrect: true,
      title: 'Percepção certeira',
      message: 'Você separou a pizza inteira em duas partes exatamente do mesmo tamanho. Cada uma dessas partes é uma metade.'
    };
  }
  return {
    isCorrect: false,
    title: 'Olhe para a massa',
    message: 'Procure tocar diretamente sobre a fatia que preenche o lado esquerdo da pizza dividida ao meio.'
  };
}
    },
    {
      stepId: "step-2-o-segundo-corte",
      stepType: "before_after_slider",
      title: "Passando a faca novamente",
      pedagogicalIntent: "Observar que fazer um novo corte sem retirar nem acrescentar massa preserva integralmente a quantidade total de pizza.",
      hook: "Se você passar a faca na horizontal, atravessando a pizza de ponta a ponta, a comida não diminui nem aumenta de tamanho.",
      instruction: "Deslize o controle para ver o que acontece quando dividimos cada metade ao meio mais uma vez.",
      fillBlankTarget: "",
      initialState: {"sliderProgress": 0},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.className = 'comparison-container';
  wrapper.style.display = 'flex';
  wrapper.style.flexDirection = 'column';
  wrapper.style.alignItems = 'center';
  wrapper.style.width = '100%';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 400 250');
  svg.setAttribute('width', '100%');
  svg.style.maxWidth = '440px';
  svg.style.userSelect = 'none';
  svg.style.touchAction = 'none';

  const uid = Math.random().toString(36).substring(2, 8);
  const clipLeftId = 'clip-left-' + uid;
  const clipRightId = 'clip-right-' + uid;

  const minX = 70;
  const maxX = 330;
  const initialProg = (state && typeof state.sliderProgress === 'number') ? state.sliderProgress : 0;
  let currentProgress = Math.max(0, Math.min(1, initialProg));
  let currentDividerX = minX + currentProgress * (maxX - minX);

  const defs = document.createElementNS(svgNS, 'defs');

  // Clip Left: revela a metade antes do corte
  const clipLeft = document.createElementNS(svgNS, 'clipPath');
  clipLeft.setAttribute('id', clipLeftId);
  const clipLeftRect = document.createElementNS(svgNS, 'rect');
  clipLeftRect.setAttribute('x', '0');
  clipLeftRect.setAttribute('y', '0');
  clipLeftRect.setAttribute('width', currentDividerX.toString());
  clipLeftRect.setAttribute('height', '250');
  clipLeft.appendChild(clipLeftRect);
  defs.appendChild(clipLeft);

  // Clip Right: revela a divisão com o segundo corte
  const clipRight = document.createElementNS(svgNS, 'clipPath');
  clipRight.setAttribute('id', clipRightId);
  const clipRightRect = document.createElementNS(svgNS, 'rect');
  clipRightRect.setAttribute('x', currentDividerX.toString());
  clipRightRect.setAttribute('y', '0');
  clipRightRect.setAttribute('width', Math.max(0, 400 - currentDividerX).toString());
  clipRightRect.setAttribute('height', '250');
  clipRight.appendChild(clipRightRect);
  defs.appendChild(clipRight);

  svg.appendChild(defs);

  // Prato base escuro
  const plate = document.createElementNS(svgNS, 'circle');
  plate.setAttribute('cx', '200');
  plate.setAttribute('cy', '105');
  plate.setAttribute('r', '88');
  plate.setAttribute('fill', '#1e293b');
  plate.setAttribute('stroke', '#334155');
  plate.setAttribute('stroke-width', '2');
  svg.appendChild(plate);

  // --- LADO ESQUERDO: Revela Pizza em 4 Quartos conforme o corte avança ---
  const gQuarters = document.createElementNS(svgNS, 'g');
  gQuarters.setAttribute('clip-path', 'url(#' + clipLeftId + ')');
  gQuarters.innerHTML = '<circle cx="200" cy="105" r="78" fill="#ea580c" stroke="#c2410c" stroke-width="2" />' +
    '<circle cx="200" cy="105" r="71" fill="#f59e0b" opacity="0.4" />' +
    '<line x1="200" y1="27" x2="200" y2="183" stroke="#0f172a" stroke-width="3" stroke-dasharray="4,3" />' +
    '<line x1="122" y1="105" x2="278" y2="105" stroke="#0f172a" stroke-width="3" stroke-dasharray="4,3" />' +
    '<rect x="145" y="58" width="34" height="22" rx="5" fill="#1e293b" fill-opacity="0.85" />' +
    '<text x="162" y="73" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#fef08a" text-anchor="middle">1/4</text>' +
    '<rect x="221" y="58" width="34" height="22" rx="5" fill="#1e293b" fill-opacity="0.85" />' +
    '<text x="238" y="73" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#fef08a" text-anchor="middle">1/4</text>' +
    '<rect x="145" y="128" width="34" height="22" rx="5" fill="#1e293b" fill-opacity="0.85" />' +
    '<text x="162" y="143" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#fef08a" text-anchor="middle">1/4</text>' +
    '<rect x="221" y="128" width="34" height="22" rx="5" fill="#1e293b" fill-opacity="0.85" />' +
    '<text x="238" y="143" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#fef08a" text-anchor="middle">1/4</text>';
  svg.appendChild(gQuarters);

  // --- LADO DIREITO: Pizza em 2 Metades (Corte Vertical original ainda não cortado) ---
  const gHalves = document.createElementNS(svgNS, 'g');
  gHalves.setAttribute('clip-path', 'url(#' + clipRightId + ')');
  gHalves.innerHTML = '<circle cx="200" cy="105" r="78" fill="#f59e0b" stroke="#ea580c" stroke-width="2" />' +
    '<circle cx="200" cy="105" r="71" fill="#ea580c" opacity="0.3" />' +
    '<line x1="200" y1="27" x2="200" y2="183" stroke="#0f172a" stroke-width="3" stroke-dasharray="4,3" />' +
    '<rect x="135" y="93" width="36" height="24" rx="6" fill="#1e293b" fill-opacity="0.85" />' +
    '<text x="153" y="109" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#f8fafc" text-anchor="middle">1/2</text>' +
    '<rect x="229" y="93" width="36" height="24" rx="6" fill="#1e293b" fill-opacity="0.85" />' +
    '<text x="247" y="109" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#f8fafc" text-anchor="middle">1/2</text>';
  svg.appendChild(gHalves);

  // --- TRILHO DO SLIDER (Track) ---
  const trackBg = document.createElementNS(svgNS, 'line');
  trackBg.setAttribute('x1', minX.toString());
  trackBg.setAttribute('y1', '218');
  trackBg.setAttribute('x2', maxX.toString());
  trackBg.setAttribute('y2', '218');
  trackBg.setAttribute('stroke', '#e2e8f0');
  trackBg.setAttribute('stroke-width', '8');
  trackBg.setAttribute('stroke-linecap', 'round');
  trackBg.style.cursor = 'pointer';
  svg.appendChild(trackBg);

  const trackFill = document.createElementNS(svgNS, 'line');
  trackFill.setAttribute('x1', minX.toString());
  trackFill.setAttribute('y1', '218');
  trackFill.setAttribute('x2', currentDividerX.toString());
  trackFill.setAttribute('y2', '218');
  trackFill.setAttribute('stroke', '#2563eb');
  trackFill.setAttribute('stroke-width', '8');
  trackFill.setAttribute('stroke-linecap', 'round');
  trackFill.style.cursor = 'pointer';
  svg.appendChild(trackFill);

  const labelLeft = document.createElementNS(svgNS, 'text');
  labelLeft.setAttribute('x', minX.toString());
  labelLeft.setAttribute('y', '242');
  labelLeft.setAttribute('font-family', 'system-ui, sans-serif');
  labelLeft.setAttribute('font-size', '11');
  labelLeft.setAttribute('font-weight', '700');
  labelLeft.setAttribute('fill', '#64748b');
  labelLeft.setAttribute('text-anchor', 'start');
  labelLeft.textContent = '2 Metades';
  svg.appendChild(labelLeft);

  const labelRight = document.createElementNS(svgNS, 'text');
  labelRight.setAttribute('x', maxX.toString());
  labelRight.setAttribute('y', '242');
  labelRight.setAttribute('font-family', 'system-ui, sans-serif');
  labelRight.setAttribute('font-size', '11');
  labelRight.setAttribute('font-weight', '700');
  labelRight.setAttribute('fill', '#64748b');
  labelRight.setAttribute('text-anchor', 'end');
  labelRight.textContent = '4 Quartos';
  svg.appendChild(labelRight);

  // Linha vertical divisória que acompanha o slider
  const divLine = document.createElementNS(svgNS, 'line');
  divLine.setAttribute('x1', currentDividerX.toString());
  divLine.setAttribute('y1', '18');
  divLine.setAttribute('x2', currentDividerX.toString());
  divLine.setAttribute('y2', '204');
  divLine.setAttribute('stroke', '#2563eb');
  divLine.setAttribute('stroke-width', '2.5');
  divLine.setAttribute('stroke-dasharray', '4,3');
  svg.appendChild(divLine);

  // Manípulo do Slider (Knob)
  const handleGroup = document.createElementNS(svgNS, 'g');
  handleGroup.style.cursor = 'grab';

  const touchTarget = document.createElementNS(svgNS, 'circle');
  touchTarget.setAttribute('cx', currentDividerX.toString());
  touchTarget.setAttribute('cy', '218');
  touchTarget.setAttribute('r', '32');
  touchTarget.setAttribute('fill', 'transparent');
  handleGroup.appendChild(touchTarget);

  const knobHalo = document.createElementNS(svgNS, 'circle');
  knobHalo.setAttribute('cx', currentDividerX.toString());
  knobHalo.setAttribute('cy', '218');
  knobHalo.setAttribute('r', '18');
  knobHalo.setAttribute('fill', '#2563eb');
  knobHalo.setAttribute('fill-opacity', '0.2');
  handleGroup.appendChild(knobHalo);

  const knobCircle = document.createElementNS(svgNS, 'circle');
  knobCircle.setAttribute('cx', currentDividerX.toString());
  knobCircle.setAttribute('cy', '218');
  knobCircle.setAttribute('r', '13');
  knobCircle.setAttribute('fill', '#2563eb');
  knobCircle.setAttribute('stroke', '#ffffff');
  knobCircle.setAttribute('stroke-width', '3');
  handleGroup.appendChild(knobCircle);

  const knobIcon = document.createElementNS(svgNS, 'text');
  knobIcon.setAttribute('x', currentDividerX.toString());
  knobIcon.setAttribute('y', '222');
  knobIcon.setAttribute('font-family', 'sans-serif');
  knobIcon.setAttribute('font-size', '10');
  knobIcon.setAttribute('font-weight', '900');
  knobIcon.setAttribute('fill', '#ffffff');
  knobIcon.setAttribute('text-anchor', 'middle');
  knobIcon.textContent = '⬌';
  handleGroup.appendChild(knobIcon);

  svg.appendChild(handleGroup);

  // --- LÓGICA DE CONTROLE E ARRASTE ROBUSTA ---
  let isDragging = false;
  let lastSoundTickProgress = currentProgress;
  let hasPlayedCompleteSound = (currentProgress >= 0.85);

  function applyProgress(newProgress, triggerSound) {
    if (triggerSound === undefined) triggerSound = true;
    currentProgress = Math.max(0, Math.min(1, newProgress));
    currentDividerX = minX + currentProgress * (maxX - minX);

    // 1. Atualiza visual do clipPath em tempo real
    clipLeftRect.setAttribute('width', currentDividerX.toString());
    clipRightRect.setAttribute('x', currentDividerX.toString());
    clipRightRect.setAttribute('width', Math.max(0, 400 - currentDividerX).toString());

    // 2. Atualiza a linha divisória
    divLine.setAttribute('x1', currentDividerX.toString());
    divLine.setAttribute('x2', currentDividerX.toString());

    // 3. Atualiza o trilho ativo
    trackFill.setAttribute('x2', currentDividerX.toString());

    // 4. Atualiza todas as partes do manípulo
    touchTarget.setAttribute('cx', currentDividerX.toString());
    knobHalo.setAttribute('cx', currentDividerX.toString());
    knobCircle.setAttribute('cx', currentDividerX.toString());
    knobIcon.setAttribute('x', currentDividerX.toString());

    // 5. Feedback sonoro procedural
    if (triggerSound) {
      if (Math.abs(currentProgress - lastSoundTickProgress) >= 0.08) {
        helpers.playSound('tick');
        lastSoundTickProgress = currentProgress;
      }
      if (currentProgress >= 0.85 && !hasPlayedCompleteSound) {
        helpers.playSound('snap');
        hasPlayedCompleteSound = true;
      } else if (currentProgress < 0.80) {
        hasPlayedCompleteSound = false;
      }
    }

    // 6. Notifica o LessonEngine com o novo estado
    state.sliderProgress = currentProgress;
    onInteract(Object.assign({}, state, { sliderProgress: currentProgress }));
  }

  function getProgressFromClientX(clientX) {
    const rect = svg.getBoundingClientRect();
    const scale = 400 / rect.width;
    const svgX = (clientX - rect.left) * scale;
    return (svgX - minX) / (maxX - minX);
  }

  // Interação global no SVG para nunca perder o arraste
  svg.addEventListener('pointerdown', function(e) {
    isDragging = true;
    if (svg.setPointerCapture) {
      svg.setPointerCapture(e.pointerId);
    }
    handleGroup.style.cursor = 'grabbing';
    helpers.playSound('grab');
    const p = getProgressFromClientX(e.clientX);
    applyProgress(p, true);
    e.preventDefault();
  });

  svg.addEventListener('pointermove', function(e) {
    if (!isDragging) return;
    const p = getProgressFromClientX(e.clientX);
    applyProgress(p, true);
  });

  function endDrag(e) {
    if (isDragging) {
      isDragging = false;
      handleGroup.style.cursor = 'grab';
      helpers.playSound('release');
    }
  }

  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  // Aplica a posição inicial
  applyProgress(currentProgress, false);

  wrapper.appendChild(svg);
  containerEl.appendChild(wrapper);
},
      validate: function(state) {
  const p = state && typeof state.sliderProgress === 'number' ? state.sliderProgress : 0;
  if (p >= 0.82) {
    return {
      isCorrect: true,
      title: 'Quantidade intacta',
      message: 'Ao fazer mais um corte, a quantidade total de massa continuou a mesma. O que mudou foi o número e o tamanho de cada fatia.'
    };
  }
  if (p > 0.15) {
    return {
      isCorrect: false,
      title: 'Vá até o final',
      message: 'Arraste o cursor suavemente até a outra extremidade para observar como o segundo corte redesenha as fatias.'
    };
  }
  return {
    isCorrect: false,
    title: 'Explore o movimento',
    message: 'Deslize a linha divisória de um lado para o outro para comparar a pizza em duas partes e em quatro partes.'
  };
}
    },
    {
      stepId: "step-3-reunindo-os-quartos",
      stepType: "svg_interactive",
      title: "Encaixando os pedaços",
      pedagogicalIntent: "Vivenciar que dois quartos cobrem com precisão milimétrica a mesma área que cobria uma metade.",
      hook: "Agora que a pizza tem quatro pedaços iguais, cada fatia é chamada de um quarto.",
      instruction: "Arraste o segundo quarto da pizza para o prato de teste para ver quantas fatias pequenas preenchem o mesmo espaço da metade original.",
      fillBlankTarget: "",
      initialState: {"draggedQuarterPlaced": false, "pieceX": 310, "pieceY": 180},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.style.display = 'flex';
  wrapper.style.flexDirection = 'column';
  wrapper.style.alignItems = 'center';
  wrapper.style.width = '100%';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 250');
  svg.setAttribute('width', '100%');
  svg.style.maxWidth = '420px';
  svg.style.userSelect = 'none';

  const plateA = document.createElementNS(svgNS, 'circle');
  plateA.setAttribute('cx', '105');
  plateA.setAttribute('cy', '120');
  plateA.setAttribute('r', '72');
  plateA.setAttribute('fill', '#1e293b');
  svg.appendChild(plateA);

  const halfTarget = document.createElementNS(svgNS, 'path');
  halfTarget.setAttribute('d', 'M 105 60 A 60 60 0 0 0 105 180 Z');
  halfTarget.setAttribute('fill', '#38bdf8');
  halfTarget.setAttribute('fill-opacity', '0.28');
  halfTarget.setAttribute('stroke', '#38bdf8');
  halfTarget.setAttribute('stroke-width', '2');
  halfTarget.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(halfTarget);

  const plateB = document.createElementNS(svgNS, 'circle');
  plateB.setAttribute('cx', '275');
  plateB.setAttribute('cy', '120');
  plateB.setAttribute('r', '72');
  plateB.setAttribute('fill', '#1e293b');
  svg.appendChild(plateB);

  const fixedQuarter = document.createElementNS(svgNS, 'path');
  fixedQuarter.setAttribute('d', 'M 275 120 L 215 120 A 60 60 0 0 1 275 60 Z');
  fixedQuarter.setAttribute('fill', '#f59e0b');
  fixedQuarter.setAttribute('stroke', '#d97706');
  fixedQuarter.setAttribute('stroke-width', '2');
  svg.appendChild(fixedQuarter);

  const targetSlot = document.createElementNS(svgNS, 'path');
  targetSlot.setAttribute('d', 'M 275 120 L 275 180 A 60 60 0 0 1 215 120 Z');
  targetSlot.setAttribute('fill', '#334155');
  targetSlot.setAttribute('stroke', '#64748b');
  targetSlot.setAttribute('stroke-width', '1.5');
  targetSlot.setAttribute('stroke-dasharray', '3,3');
  svg.appendChild(targetSlot);

  const targetCenter = { x: 275, y: 120 };
  const isPlaced = !!state.draggedQuarterPlaced;
  const curX = isPlaced ? targetCenter.x : (state.pieceX !== undefined ? state.pieceX : 310);
  const curY = isPlaced ? targetCenter.y : (state.pieceY !== undefined ? state.pieceY : 180);

  const dragGroup = document.createElementNS(svgNS, 'g');
  dragGroup.setAttribute('transform', 'translate(' + curX + ',' + curY + ')');
  dragGroup.style.cursor = isPlaced ? 'default' : 'grab';
  dragGroup.style.touchAction = 'none';

  const touchArea = document.createElementNS(svgNS, 'circle');
  touchArea.setAttribute('cx', '-20');
  touchArea.setAttribute('cy', '20');
  touchArea.setAttribute('r', '36');
  touchArea.setAttribute('fill', 'transparent');
  dragGroup.appendChild(touchArea);

  const quarterPath = document.createElementNS(svgNS, 'path');
  quarterPath.setAttribute('d', 'M 0 0 L 0 60 A 60 60 0 0 1 -60 0 Z');
  quarterPath.setAttribute('fill', '#ea580c');
  quarterPath.setAttribute('stroke', '#2563eb');
  quarterPath.setAttribute('stroke-width', '2.5');
  dragGroup.appendChild(quarterPath);

  let dragging = false;
  let startPointer = { x: 0, y: 0 };
  let startPiece = { x: curX, y: curY };

  dragGroup.addEventListener('pointerdown', function(e) {
    if (isPlaced) return;
    dragging = true;
    dragGroup.setPointerCapture(e.pointerId);
    dragGroup.style.cursor = 'grabbing';
    startPointer = { x: e.clientX, y: e.clientY };
    startPiece = { x: curX, y: curY };
    helpers.playSound('grab');
  });

  dragGroup.addEventListener('pointermove', function(e) {
    if (!dragging) return;
    const rect = svg.getBoundingClientRect();
    const dx = ((e.clientX - startPointer.x) / rect.width) * 380;
    const dy = ((e.clientY - startPointer.y) / rect.height) * 250;
    const newX = startPiece.x + dx;
    const newY = startPiece.y + dy;
    dragGroup.setAttribute('transform', 'translate(' + newX + ',' + newY + ')');
  });

  dragGroup.addEventListener('pointerup', function(e) {
    if (!dragging) return;
    dragging = false;
    dragGroup.style.cursor = 'grab';
    const rect = svg.getBoundingClientRect();
    const dx = ((e.clientX - startPointer.x) / rect.width) * 380;
    const dy = ((e.clientY - startPointer.y) / rect.height) * 250;
    const finalX = startPiece.x + dx;
    const finalY = startPiece.y + dy;
    const dist = Math.hypot(finalX - targetCenter.x, finalY - targetCenter.y);

    if (dist <= 30) {
      helpers.playSound('snap');
      onInteract(Object.assign({}, state, {
        draggedQuarterPlaced: true,
        pieceX: targetCenter.x,
        pieceY: targetCenter.y
      }));
    } else {
      helpers.playSound('release');
      onInteract(Object.assign({}, state, {
        draggedQuarterPlaced: false,
        pieceX: finalX,
        pieceY: finalY
      }));
    }
  });

  dragGroup.addEventListener('pointercancel', function() {
    dragging = false;
  });

  svg.appendChild(dragGroup);
  wrapper.appendChild(svg);
  containerEl.appendChild(wrapper);
},
      validate: function(state) {
  if (state && state.draggedQuarterPlaced === true) {
    return {
      isCorrect: true,
      title: 'Encaixe perfeito',
      message: 'Dois pedaços menores de um quarto se uniram para cobrir com exatidão a mesmíssima área ocupada por aquela única metade grande.'
    };
  }
  return {
    isCorrect: false,
    title: 'Quase no lugar',
    message: 'Tente soltar a fatia bem ao lado da outra, preenchendo a metade do prato da direita.'
  };
}
    },
    {
      stepId: "step-4-sintese-metade-e-quartos",
      stepType: "conceptual_screen",
      title: "O segredo dos nomes diferentes",
      pedagogicalIntent: "Consolidar a equivalência visual entre 1 parte de 2 e 2 partes de 4, percebendo que números diferentes podem descrever a mesmíssima quantia de alimento.",
      hook: "Uma metade é dois quartos parecem nomes distantes, mas no estômago eles ocupam exatamente o mesmo espaço.",
      instruction: "Análise como o mesmo prato de pizza pode ser descrito de duas formas equivalentes apenas variando o número de fatias.",
      fillBlankTarget: "",
      initialState: {"read": true},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.style.display = 'flex';
  wrapper.style.flexDirection = 'column';
  wrapper.style.alignItems = 'center';
  wrapper.style.width = '100%';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 250');
  svg.setAttribute('width', '100%');
  svg.style.maxWidth = '420px';
  svg.style.userSelect = 'none';

  const base = document.createElementNS(svgNS, 'path');
  base.setAttribute('d', 'M 140 220 L 240 220 L 205 160 L 175 160 Z');
  base.setAttribute('fill', '#1e293b');
  svg.appendChild(base);

  const pillar = document.createElementNS(svgNS, 'rect');
  pillar.setAttribute('x', '186');
  pillar.setAttribute('y', '90');
  pillar.setAttribute('width', '8');
  pillar.setAttribute('height', '70');
  pillar.setAttribute('fill', '#334155');
  pillar.setAttribute('rx', '4');
  svg.appendChild(pillar);

  const fulcrum = document.createElementNS(svgNS, 'circle');
  fulcrum.setAttribute('cx', '190');
  fulcrum.setAttribute('cy', '90');
  fulcrum.setAttribute('r', '8');
  fulcrum.setAttribute('fill', '#2563eb');
  svg.appendChild(fulcrum);

  const beam = document.createElementNS(svgNS, 'rect');
  beam.setAttribute('x', '50');
  beam.setAttribute('y', '87');
  beam.setAttribute('width', '280');
  beam.setAttribute('height', '6');
  beam.setAttribute('fill', '#0f172a');
  beam.setAttribute('rx', '3');
  svg.appendChild(beam);

  const stringL = document.createElementNS(svgNS, 'line');
  stringL.setAttribute('x1', '80');
  stringL.setAttribute('y1', '90');
  stringL.setAttribute('x2', '80');
  stringL.setAttribute('y2', '140');
  stringL.setAttribute('stroke', '#94a3b8');
  stringL.setAttribute('stroke-width', '1.5');
  svg.appendChild(stringL);

  const plateL = document.createElementNS(svgNS, 'ellipse');
  plateL.setAttribute('cx', '80');
  plateL.setAttribute('cy', '142');
  plateL.setAttribute('rx', '42');
  plateL.setAttribute('ry', '8');
  plateL.setAttribute('fill', '#1e293b');
  svg.appendChild(plateL);

  const sliceL = document.createElementNS(svgNS, 'path');
  sliceL.setAttribute('d', 'M 80 140 L 52 110 A 38 38 0 0 1 108 110 Z');
  sliceL.setAttribute('fill', '#f59e0b');
  sliceL.setAttribute('stroke', '#d97706');
  sliceL.setAttribute('stroke-width', '2');
  svg.appendChild(sliceL);

  const stringR = document.createElementNS(svgNS, 'line');
  stringR.setAttribute('x1', '300');
  stringR.setAttribute('y1', '90');
  stringR.setAttribute('x2', '300');
  stringR.setAttribute('y2', '140');
  stringR.setAttribute('stroke', '#94a3b8');
  stringR.setAttribute('stroke-width', '1.5');
  svg.appendChild(stringR);

  const plateR = document.createElementNS(svgNS, 'ellipse');
  plateR.setAttribute('cx', '300');
  plateR.setAttribute('cy', '142');
  plateR.setAttribute('rx', '42');
  plateR.setAttribute('ry', '8');
  plateR.setAttribute('fill', '#1e293b');
  svg.appendChild(plateR);

  const sliceR1 = document.createElementNS(svgNS, 'path');
  sliceR1.setAttribute('d', 'M 298 140 L 272 112 A 38 38 0 0 1 298 102 Z');
  sliceR1.setAttribute('fill', '#ea580c');
  sliceR1.setAttribute('stroke', '#c2410c');
  sliceR1.setAttribute('stroke-width', '1.5');
  svg.appendChild(sliceR1);

  const sliceR2 = document.createElementNS(svgNS, 'path');
  sliceR2.setAttribute('d', 'M 302 140 L 302 102 A 38 38 0 0 1 328 112 Z');
  sliceR2.setAttribute('fill', '#ea580c');
  sliceR2.setAttribute('stroke', '#c2410c');
  sliceR2.setAttribute('stroke-width', '1.5');
  svg.appendChild(sliceR2);

  const pin = document.createElementNS(svgNS, 'line');
  pin.setAttribute('x1', '190');
  pin.setAttribute('y1', '90');
  pin.setAttribute('x2', '190');
  pin.setAttribute('y2', '60');
  pin.setAttribute('stroke', '#ef4444');
  pin.setAttribute('stroke-width', '2.5');
  svg.appendChild(pin);

  wrapper.appendChild(svg);

  const quote = document.createElement('div');
  quote.className = 'statement-quote';
  quote.style.maxWidth = '460px';
  quote.style.marginTop = '12px';
  quote.style.padding = '14px 18px';
  quote.style.backgroundColor = '#f8fafc';
  quote.style.borderLeft = '4px solid #2563eb';
  quote.style.borderRadius = '6px';
  quote.style.fontSize = '15px';
  quote.style.color = '#334155';
  quote.style.lineHeight = '1.5';
  quote.innerText = '1 fatia de metade e 2 fatias de um quarto mantêm a balança em perfeito equilíbrio. A forma da divisão muda, mas a massa total permanece rigorosamente igual.';
  wrapper.appendChild(quote);

  containerEl.appendChild(wrapper);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'Equilíbrio absoluto',
    message: 'Você percebeu que falar em 1 de 2 metades ou em 2 de 4 quartos descreve exatamente a mesma quantidade real de comida.'
  };
}
    },
    {
      stepId: "step-5-desafio-da-fome",
      stepType: "multiple_choice",
      title: "Quem comeu mais pizza?",
      pedagogicalIntent: "Desconstruir o erro conceitual clássico de achar que mais pedaços sempre significam mais comida, confrontando diretamente a contagem com o tamanho das porções.",
      hook: "No jantar, Mariana comeu 1 fatia grande de uma pizza cortada em 2 metades. Lucas comeu 2 fatias de uma pizza idêntica que havia sido cortada em 4 quartos.",
      instruction: "Pensando na quantidade real de pizza que foi comida, quem comeu mais?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.style.display = 'flex';
  wrapper.style.flexDirection = 'column';
  wrapper.style.alignItems = 'center';
  wrapper.style.width = '100%';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 180');
  svg.setAttribute('width', '100%');
  svg.style.maxWidth = '400px';
  svg.style.userSelect = 'none';

  const plateL = document.createElementNS(svgNS, 'circle');
  plateL.setAttribute('cx', '100');
  plateL.setAttribute('cy', '85');
  plateL.setAttribute('r', '60');
  plateL.setAttribute('fill', '#1e293b');
  svg.appendChild(plateL);

  const sliceMariana = document.createElementNS(svgNS, 'path');
  sliceMariana.setAttribute('d', 'M 100 85 L 100 35 A 50 50 0 0 0 100 135 Z');
  sliceMariana.setAttribute('fill', '#f59e0b');
  sliceMariana.setAttribute('stroke', '#d97706');
  sliceMariana.setAttribute('stroke-width', '2');
  svg.appendChild(sliceMariana);

  const plateR = document.createElementNS(svgNS, 'circle');
  plateR.setAttribute('cx', '280');
  plateR.setAttribute('cy', '85');
  plateR.setAttribute('r', '60');
  plateR.setAttribute('fill', '#1e293b');
  svg.appendChild(plateR);

  const sliceLucas1 = document.createElementNS(svgNS, 'path');
  sliceLucas1.setAttribute('d', 'M 280 85 L 280 35 A 50 50 0 0 0 230 85 Z');
  sliceLucas1.setAttribute('fill', '#ea580c');
  sliceLucas1.setAttribute('stroke', '#0f172a');
  sliceLucas1.setAttribute('stroke-width', '2');
  svg.appendChild(sliceLucas1);

  const sliceLucas2 = document.createElementNS(svgNS, 'path');
  sliceLucas2.setAttribute('d', 'M 280 85 L 230 85 A 50 50 0 0 0 280 135 Z');
  sliceLucas2.setAttribute('fill', '#ea580c');
  sliceLucas2.setAttribute('stroke', '#0f172a');
  sliceLucas2.setAttribute('stroke-width', '2');
  svg.appendChild(sliceLucas2);

  wrapper.appendChild(svg);

  const options = [
    { id: 'opt-1', text: 'Lucas comeu mais, porque dois pedaços é sempre mais do que um pedaço.' },
    { id: 'opt-2', text: 'Mariana comeu mais, porque a fatia única dela era bem maior.' },
    { id: 'opt-3', text: 'Os dois comeram rigorosamente a mesma quantidade de pizza.' }
  ];

  const grid = document.createElement('div');
  grid.className = 'options-grid';
  grid.style.width = '100%';
  grid.style.maxWidth = '480px';
  grid.style.display = 'flex';
  grid.style.flexDirection = 'column';
  grid.style.gap = '10px';
  grid.style.marginTop = '12px';

  options.forEach(function(opt) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('data-opt-id', opt.id);
    btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
    btn.style.padding = '14px 16px';
    btn.style.border = state.selectedOption === opt.id ? '2px solid #2563eb' : '2px solid #e2e8f0';
    btn.style.borderRadius = '12px';
    btn.style.background = state.selectedOption === opt.id ? '#eff6ff' : '#ffffff';
    btn.style.textAlign = 'left';
    btn.style.cursor = 'pointer';
    btn.style.fontSize = '15px';
    btn.style.color = '#0f172a';
    btn.style.fontWeight = '500';
    btn.style.transition = 'border-color 0.18s ease, background-color 0.18s ease';

    btn.innerHTML = '<span class="option-text">' + opt.text + '</span>';

    btn.addEventListener('click', function() {
      helpers.playSound('click');
      const next = Object.assign({}, state, { selectedOption: opt.id });
      onInteract(next);
      grid.querySelectorAll('.option-card').forEach(function(b) {
        b.classList.remove('selected');
        b.style.border = '2px solid #e2e8f0';
        b.style.background = '#ffffff';
      });
      btn.classList.add('selected');
      btn.style.border = '2px solid #2563eb';
      btn.style.background = '#eff6ff';
    });

    grid.appendChild(btn);
  });

  wrapper.appendChild(grid);
  containerEl.appendChild(wrapper);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: 'Selecione uma opção',
      message: 'Escolha uma das alternativas acima para verificar seu raciocínio.'
    };
  }
  if (state.selectedOption === 'opt-3') {
    return {
      isCorrect: true,
      title: 'Raciocínio brilhante',
      message: 'Lucas tinha mais fatias na mão, mas cada fatia dele tinha metade do tamanho da fatia de Mariana. No final das contas, o volume total de pizza ingerido foi idêntico.'
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: false,
      title: 'Atenção ao tamanho',
      message: 'Ter mais pedaços garante mais comida se esses pedaços forem menores? Lembre-se de quantos quartos precisávamos para preencher uma metade inteira.'
    };
  }
  return {
    isCorrect: false,
    title: 'Junte os pedaços',
    message: 'A fatia de Mariana é grande, mas o que acontece se você juntar lado a lado as duas fatias menores de Lucas?'
  };
}
    },
    {
      stepId: "step-6-quantos-quartos-completam",
      stepType: "fill_in_the_blank",
      title: "A conta dos pedaços",
      pedagogicalIntent: "Fixar a relação numérica invariante de que são necessários exatamente 2 quartos para igualar 1 metade, consolidando a intuição por trás de 1/2 = 2/4.",
      hook: "Depois de observar e comparar os cortes, a regra fica muito clara para qualquer pizza redonda.",
      instruction: "Digite o número exato de quartos de pizza que você precisa juntar para conseguir exatamente 1 metade inteira.",
      fillBlankTarget: "2",
      initialState: {"input_value": "", "error_count": 0},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const wrapper = document.createElement('div');
  wrapper.style.display = 'flex';
  wrapper.style.flexDirection = 'column';
  wrapper.style.alignItems = 'center';
  wrapper.style.width = '100%';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 190');
  svg.setAttribute('width', '100%');
  svg.style.maxWidth = '380px';
  svg.style.userSelect = 'none';

  const plate = document.createElementNS(svgNS, 'circle');
  plate.setAttribute('cx', '190');
  plate.setAttribute('cy', '95');
  plate.setAttribute('r', '78');
  plate.setAttribute('fill', '#1e293b');
  svg.appendChild(plate);

  const topHalf = document.createElementNS(svgNS, 'path');
  topHalf.setAttribute('d', 'M 120 95 A 70 70 0 0 1 260 95 Z');
  topHalf.setAttribute('fill', '#f59e0b');
  topHalf.setAttribute('fill-opacity', '0.4');
  topHalf.setAttribute('stroke', '#f59e0b');
  topHalf.setAttribute('stroke-width', '2.5');
  svg.appendChild(topHalf);

  const bottomHalf = document.createElementNS(svgNS, 'path');
  bottomHalf.setAttribute('d', 'M 120 95 A 70 70 0 0 0 260 95 Z');
  bottomHalf.setAttribute('fill', '#0f172a');
  bottomHalf.setAttribute('stroke', '#334155');
  bottomHalf.setAttribute('stroke-width', '1.5');
  svg.appendChild(bottomHalf);

  const lineV = document.createElementNS(svgNS, 'line');
  lineV.setAttribute('x1', '190');
  lineV.setAttribute('y1', '25');
  lineV.setAttribute('x2', '190');
  lineV.setAttribute('y2', '165');
  lineV.setAttribute('stroke', '#cbd5e1');
  lineV.setAttribute('stroke-width', '2');
  lineV.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(lineV);

  const lineH = document.createElementNS(svgNS, 'line');
  lineH.setAttribute('x1', '120');
  lineH.setAttribute('y1', '95');
  lineH.setAttribute('x2', '260');
  lineH.setAttribute('y2', '95');
  lineH.setAttribute('stroke', '#cbd5e1');
  lineH.setAttribute('stroke-width', '2');
  lineH.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(lineH);

  wrapper.appendChild(svg);

  const inputRow = document.createElement('div');
  inputRow.style.display = 'flex';
  inputRow.style.alignItems = 'center';
  inputRow.style.justifyContent = 'center';
  inputRow.style.gap = '12px';
  inputRow.style.marginTop = '14px';
  inputRow.style.width = '100%';
  inputRow.style.maxWidth = '360px';

  const input = document.createElement('input');
  input.type = 'number';
  input.min = '1';
  input.max = '8';
  input.placeholder = 'Número';
  input.value = state.input_value || '';
  input.style.width = '120px';
  input.style.height = '48px';
  input.style.fontSize = '20px';
  input.style.fontWeight = '700';
  input.style.textAlign = 'center';
  input.style.border = '2px solid #cbd5e1';
  input.style.borderRadius = '10px';
  input.style.outline = 'none';
  input.style.color = '#0f172a';
  input.style.background = '#ffffff';

  input.addEventListener('focus', function() {
    input.style.borderColor = '#2563eb';
  });

  input.addEventListener('blur', function() {
    input.style.borderColor = '#cbd5e1';
  });

  input.addEventListener('input', function(e) {
    const next = Object.assign({}, state, { input_value: e.target.value });
    onInteract(next);
  });

  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      const btn = document.getElementById('btnCheckAnswer');
      if (btn) btn.click();
    }
  });

  const label = document.createElement('span');
  label.innerText = 'quartos de pizza';
  label.style.fontSize = '16px';
  label.style.fontWeight = '600';
  label.style.color = '#334155';

  inputRow.appendChild(input);
  inputRow.appendChild(label);
  wrapper.appendChild(inputRow);
  containerEl.appendChild(wrapper);
},
      validate: function(state) {
  const rawVal = (state.input_value || state.input || '').trim().toLowerCase();
  const normalizedVal = rawVal.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (normalizedVal === '2' || normalizedVal === 'dois') {
    return {
      isCorrect: true,
      title: 'Domínio completo',
      message: 'Exatamente dois pedaços de um quarto formam uma metade perfeita. O corte mudou, o número de fatias mudou, mas a quantidade de pizza continuou idêntica.'
    };
  }
  state.error_count = (state.error_count || 0) + 1;
  if (state.error_count >= 3) {
    return {
      isCorrect: false,
      advance: true,
      title: 'Resposta Correta',
      message: 'A resposta correta é: 2. Cada quarto representa a metade de uma metade, portanto são precisos exatamente 2 quartos para preencher 1 metade inteira.'
    };
  }
  if (normalizedVal === '4' || normalizedVal === 'quatro') {
    return {
      isCorrect: false,
      title: 'Atenção ao alvo',
      message: 'Quatro pedaços formariam a pizza inteira de ponta a ponta. Quantos pedaços bastam para preencher apenas metade dela?'
    };
  }
  if (normalizedVal === '1' || normalizedVal === 'um') {
    return {
      isCorrect: false,
      title: 'Pedaço pequeno',
      message: 'Um quarto sozinho preenche apenas um pedaço do prato. Quantos desses são precisos para alcançar a metade?'
    };
  }
  return {
    isCorrect: false,
    title: 'Revise o prato',
    message: 'Pense em quantas fatias pequenas de um quarto cabem lado a lado dentro de uma fatia de metade.'
  };
}
    }
  ]
};
