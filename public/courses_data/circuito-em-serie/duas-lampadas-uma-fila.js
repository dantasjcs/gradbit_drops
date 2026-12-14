/**
 * Módulo de Lição Interativa: Duas Lâmpadas, Uma Fila
 * Curso: circuito-em-serie
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-serie",
  lessonId: "duas-lampadas-uma-fila",
  title: "Duas Lâmpadas, Uma Fila",
  description: "Descubra o que acontece com a intensidade da luz quando conectamos uma segunda lâmpada no mesmo caminho elétrico.",
  steps: [
    {
      stepId: "step-1-uma-lampada-brilhante",
      stepType: "svg_interactive",
      title: "O brilho de uma lâmpada",
      pedagogicalIntent: "Construir a linha de base intuitiva de que uma única lâmpada ligada à pilha recebe todo o impulso do circuito e brilha com intensidade máxima.",
      hook: "Uma lâmpada conectada sozinha a uma pilha brilha com força total.",
      instruction: "Arraste a ponta do fio solto até o terminal da lâmpada para fechar o circuito e observar a luz.",
      fillBlankTarget: "",
      initialState: {"contactAttached": false, "handleX": 275, "handleY": 44},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 280');
  svg.style.width = '100%';
  svg.style.maxWidth = '540px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const el = (tag, attrs, parent) => {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  };

  const TARGET_X = 338;
  const TARGET_Y = 128;
  const SNAP_DIST = 40;

  const wireLower = el('path', {
    d: 'M 68 192 L 68 232 Q 68 242 78 242 L 368 242 Q 378 242 378 232 L 378 164',
    fill: 'none', stroke: '#2563eb', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, svg);

  const wireUpperFixed = el('path', {
    d: 'M 68 92 L 68 62 Q 68 52 78 52 L 204 52',
    fill: 'none', stroke: '#2563eb', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, svg);

  el('circle', { cx: '204', cy: '52', r: '4', fill: '#1d4ed8' }, svg);

  const wireMovable = el('path', {
    d: '', fill: 'none', stroke: '#2563eb', 'stroke-width': '5', 'stroke-linecap': 'round'
  }, svg);

  const batteryG = el('g', {}, svg);
  el('rect', { x: '44', y: '104', width: '48', height: '90', rx: '10', fill: '#cbd5e1' }, batteryG);
  el('rect', { x: '58', y: '88', width: '20', height: '10', rx: '3', fill: '#94a3b8' }, batteryG);
  el('rect', { x: '58', y: '186', width: '20', height: '8', rx: '2', fill: '#94a3b8' }, batteryG);
  el('rect', { x: '44', y: '96', width: '48', height: '90', rx: '10', fill: '#1e293b' }, batteryG);
  el('rect', { x: '44', y: '96', width: '48', height: '24', rx: '8', fill: '#f59e0b' }, batteryG);
  el('rect', { x: '44', y: '112', width: '48', height: '10', fill: '#f59e0b' }, batteryG);
  const plusTxt = el('text', { x: '68', y: '109', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#0f172a', 'font-size': '16', 'font-weight': '800', 'font-family': 'system-ui, -apple-system, sans-serif' }, batteryG);
  plusTxt.textContent = '+';
  const voltTxt = el('text', { x: '68', y: '148', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '18', 'font-weight': '800', 'font-family': 'system-ui, -apple-system, sans-serif' }, batteryG);
  voltTxt.textContent = '9V';
  const minusTxt = el('text', { x: '68', y: '174', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#cbd5e1', 'font-size': '16', 'font-weight': '800', 'font-family': 'system-ui, -apple-system, sans-serif' }, batteryG);
  minusTxt.textContent = '−';

  const bulbCenterX = 378;
  const bulbCenterY = 104;

  const glowG = el('g', { opacity: '0', style: 'transition: opacity 0.2s ease;' }, svg);
  el('circle', { cx: String(bulbCenterX), cy: String(bulbCenterY), r: '62', fill: '#facc15', opacity: '0.22' }, glowG);
  el('circle', { cx: String(bulbCenterX), cy: String(bulbCenterY), r: '42', fill: '#facc15', opacity: '0.42' }, glowG);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const x1 = bulbCenterX + Math.cos(ang) * 34;
    const y1 = bulbCenterY + Math.sin(ang) * 34;
    const x2 = bulbCenterX + Math.cos(ang) * 52;
    const y2 = bulbCenterY + Math.sin(ang) * 52;
    el('line', { x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1), stroke: '#eab308', 'stroke-width': '3', 'stroke-linecap': 'round' }, glowG);
  }

  const bulbG = el('g', {}, svg);
  const glass = el('circle', { cx: String(bulbCenterX), cy: String(bulbCenterY), r: '26', fill: '#ffffff', stroke: '#64748b', 'stroke-width': '2.5' }, bulbG);
  const filament = el('path', {
    d: 'M 370 128 L 370 106 L 374 98 L 378 106 L 382 98 L 386 106 L 386 128',
    fill: 'none', stroke: '#94a3b8', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, bulbG);
  el('rect', { x: '360', y: '132', width: '36', height: '24', rx: '5', fill: '#94a3b8' }, bulbG);
  el('rect', { x: '362', y: '126', width: '32', height: '24', rx: '5', fill: '#64748b' }, bulbG);
  el('line', { x1: '366', y1: '134', x2: '390', y2: '134', stroke: '#cbd5e1', 'stroke-width': '2' }, bulbG);
  el('line', { x1: '366', y1: '142', x2: '390', y2: '142', stroke: '#cbd5e1', 'stroke-width': '2' }, bulbG);
  el('rect', { x: '370', y: '150', width: '16', height: '14', rx: '3', fill: '#334155' }, bulbG);

  el('line', { x1: String(TARGET_X), y1: String(TARGET_Y), x2: '362', y2: String(TARGET_Y), stroke: '#64748b', 'stroke-width': '5', 'stroke-linecap': 'round' }, svg);
  const targetRing = el('circle', { cx: String(TARGET_X), cy: String(TARGET_Y), r: '18', fill: 'none', stroke: '#94a3b8', 'stroke-width': '2', 'stroke-dasharray': '4,4' }, svg);
  el('circle', { cx: String(TARGET_X), cy: String(TARGET_Y), r: '8', fill: '#cbd5e1', stroke: '#475569', 'stroke-width': '2.5' }, svg);

  const handleG = el('g', { style: 'cursor: grab;' }, svg);
  el('circle', { cx: '0', cy: '0', r: '28', fill: 'transparent' }, handleG);
  el('circle', { cx: '0', cy: '0', r: '22', fill: '#2563eb', opacity: '0.18' }, handleG);
  el('circle', { cx: '0', cy: '0', r: '14', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2.5' }, handleG);
  el('circle', { cx: '0', cy: '0', r: '4', fill: '#ffffff' }, handleG);

  const updateVisuals = (x, y, attached) => {
    const ctrlX = (204 + x) / 2;
    const ctrlY = Math.min(52, y) - 10;
    wireMovable.setAttribute('d', 'M 204 52 Q ' + ctrlX.toFixed(1) + ' ' + ctrlY.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1));
    handleG.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')');
    if (attached) {
      glowG.setAttribute('opacity', '1');
      glass.setAttribute('fill', '#fef08a');
      glass.setAttribute('stroke', '#d97706');
      filament.setAttribute('stroke', '#ea580c');
      targetRing.setAttribute('opacity', '0');
    } else {
      glowG.setAttribute('opacity', '0');
      glass.setAttribute('fill', '#ffffff');
      glass.setAttribute('stroke', '#64748b');
      filament.setAttribute('stroke', '#94a3b8');
      targetRing.setAttribute('opacity', '1');
    }
  };

  const initX = state.contactAttached ? TARGET_X : (typeof state.handleX === 'number' ? state.handleX : 275);
  const initY = state.contactAttached ? TARGET_Y : (typeof state.handleY === 'number' ? state.handleY : 44);
  updateVisuals(initX, initY, !!state.contactAttached);

  helpers.makeDraggable(handleG, {
    svg: svg,
    bounds: { minX: 160, maxX: 356, minY: 28, maxY: 205 },
    getPos: () => ({ x: typeof state.handleX === 'number' ? state.handleX : initX, y: typeof state.handleY === 'number' ? state.handleY : initY }),
    setPos: (x, y) => {
      const d = Math.hypot(x - TARGET_X, y - TARGET_Y);
      updateVisuals(x, y, d <= SNAP_DIST);
    },
    onMove: (pos) => {
      const d = Math.hypot(pos.x - TARGET_X, pos.y - TARGET_Y);
      const near = d <= SNAP_DIST;
      if (near && !state.contactAttached) {
        helpers.playSound('tick');
      }
      state.handleX = pos.x;
      state.handleY = pos.y;
      state.contactAttached = near;
      updateVisuals(pos.x, pos.y, near);
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const d = Math.hypot(pos.x - TARGET_X, pos.y - TARGET_Y);
      if (d <= SNAP_DIST) {
        state.handleX = TARGET_X;
        state.handleY = TARGET_Y;
        state.contactAttached = true;
        helpers.playSound('snap');
        updateVisuals(TARGET_X, TARGET_Y, true);
      } else {
        state.handleX = pos.x;
        state.handleY = pos.y;
        state.contactAttached = false;
        helpers.playSound('release');
        updateVisuals(pos.x, pos.y, false);
      }
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.contactAttached === true) {
    return {
      isCorrect: true,
      title: 'Circuito fechado!',
      message: 'Excelente! Assim que o caminho metálico se completou sem interrupções, a eletricidade fluiu e acendeu a lâmpada com brilho intenso.'
    };
  }
  return {
    isCorrect: false,
    title: 'Circuito ainda aberto',
    message: 'A eletricidade só consegue fluir se houver uma trilha metálica sem nenhum corte. O que falta para fechar a volta completa até a lâmpada?'
  };
}
    },
    {
      stepId: "step-2-adicionando-segunda-lampada",
      stepType: "svg_interactive",
      title: "Abrindo espaço na fila",
      pedagogicalIntent: "Promover a virada de chave fundamental: ao colocar uma segunda lâmpada na mesma fila, o brilho de ambas diminui simultaneamente de forma perceptível.",
      hook: "O que acontece se colocarmos uma segunda lâmpada exatamente no mesmo caminho?",
      instruction: "Arraste a lâmpada da bandeja e encaixe-a no soquete vazio no meio do circuito.",
      fillBlankTarget: "",
      initialState: {"secondBulbInserted": false, "bulbX": 240, "bulbY": 234},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 280');
  svg.style.width = '100%';
  svg.style.maxWidth = '540px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const el = (tag, attrs, parent) => {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  };

  const SOCKET_X = 224;
  const SOCKET_Y = 92;
  const TRAY_X = 240;
  const TRAY_Y = 234;
  const SNAP_DIST = 44;

  el('path', {
    d: 'M 64 90 L 64 92 L 198 92',
    fill: 'none', stroke: '#2563eb', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, svg);

  el('path', {
    d: 'M 250 92 L 348 92',
    fill: 'none', stroke: '#2563eb', 'stroke-width': '5', 'stroke-linecap': 'round'
  }, svg);

  el('path', {
    d: 'M 400 92 L 424 92 Q 434 92 434 102 L 434 166 Q 434 176 424 176 L 74 176 Q 64 176 64 166 L 64 162',
    fill: 'none', stroke: '#2563eb', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, svg);

  const batteryG = el('g', {}, svg);
  el('rect', { x: '42', y: '98', width: '44', height: '74', rx: '9', fill: '#cbd5e1' }, batteryG);
  el('rect', { x: '54', y: '86', width: '20', height: '8', rx: '2', fill: '#94a3b8' }, batteryG);
  el('rect', { x: '54', y: '164', width: '20', height: '7', rx: '2', fill: '#94a3b8' }, batteryG);
  el('rect', { x: '42', y: '92', width: '44', height: '74', rx: '9', fill: '#1e293b' }, batteryG);
  el('rect', { x: '42', y: '92', width: '44', height: '20', rx: '7', fill: '#f59e0b' }, batteryG);
  el('rect', { x: '42', y: '104', width: '44', height: '9', fill: '#f59e0b' }, batteryG);
  const pTxt = el('text', { x: '64', y: '103', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#0f172a', 'font-size': '14', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batteryG);
  pTxt.textContent = '+';
  const vTxt = el('text', { x: '64', y: '134', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '16', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batteryG);
  vTxt.textContent = '9V';
  const mTxt = el('text', { x: '64', y: '154', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#cbd5e1', 'font-size': '14', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batteryG);
  mTxt.textContent = '−';

  const socketEmptyG = el('g', {}, svg);
  el('rect', { x: '196', y: '84', width: '56', height: '22', rx: '6', fill: '#e2e8f0', stroke: '#94a3b8', 'stroke-width': '2' }, socketEmptyG);
  el('circle', { cx: '198', cy: '92', r: '5', fill: '#64748b' }, socketEmptyG);
  el('circle', { cx: '250', cy: '92', r: '5', fill: '#64748b' }, socketEmptyG);
  const socketGuide = el('circle', { cx: String(SOCKET_X), cy: String(SOCKET_Y - 26), r: '24', fill: 'none', stroke: '#94a3b8', 'stroke-width': '2', 'stroke-dasharray': '5,5' }, socketEmptyG);

  const makeBulbVisuals = (parent, cx, cy) => {
    const glow = el('g', { opacity: '0', style: 'transition: opacity 0.2s ease;' }, parent);
    el('circle', { cx: String(cx), cy: String(cy - 26), r: '36', fill: '#fef08a', opacity: '0.45' }, glow);
    el('circle', { cx: String(cx), cy: String(cy - 26), r: '26', fill: '#fde047', opacity: '0.35' }, glow);
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      el('line', {
        x1: (cx + Math.cos(ang) * 26).toFixed(1),
        y1: (cy - 26 + Math.sin(ang) * 26).toFixed(1),
        x2: (cx + Math.cos(ang) * 34).toFixed(1),
        y2: (cy - 26 + Math.sin(ang) * 34).toFixed(1),
        stroke: '#eab308', 'stroke-width': '2.2', 'stroke-linecap': 'round'
      }, glow);
    }
    const glass = el('circle', { cx: String(cx), cy: String(cy - 26), r: '21', fill: '#ffffff', stroke: '#64748b', 'stroke-width': '2.5' }, parent);
    const fil = el('path', {
      d: 'M ' + (cx - 6) + ' ' + (cy - 6) + ' L ' + (cx - 6) + ' ' + (cy - 24) + ' L ' + (cx - 2) + ' ' + (cy - 30) + ' L ' + cx + ' ' + (cy - 24) + ' L ' + (cx + 2) + ' ' + (cy - 30) + ' L ' + (cx + 6) + ' ' + (cy - 24) + ' L ' + (cx + 6) + ' ' + (cy - 6),
      fill: 'none', stroke: '#94a3b8', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }, parent);
    el('rect', { x: String(cx - 12), y: String(cy - 8), width: '24', height: '18', rx: '4', fill: '#64748b' }, parent);
    el('line', { x1: String(cx - 9), y1: String(cy - 2), x2: String(cx + 9), y2: String(cy - 2), stroke: '#cbd5e1', 'stroke-width': '1.8' }, parent);
    el('line', { x1: String(cx - 9), y1: String(cy + 4), x2: String(cx + 9), y2: String(cy + 4), stroke: '#cbd5e1', 'stroke-width': '1.8' }, parent);
    return { glow, glass, fil };
  };

  const fixedSocketG = el('g', {}, svg);
  el('rect', { x: '346', y: '84', width: '56', height: '22', rx: '6', fill: '#e2e8f0', stroke: '#94a3b8', 'stroke-width': '2' }, fixedSocketG);
  el('circle', { cx: '348', cy: '92', r: '5', fill: '#64748b' }, fixedSocketG);
  el('circle', { cx: '400', cy: '92', r: '5', fill: '#64748b' }, fixedSocketG);
  const fixedBulb = makeBulbVisuals(fixedSocketG, 374, 92);

  const trayG = el('g', {}, svg);
  el('rect', { x: '150', y: '194', width: '180', height: '74', rx: '14', fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': '2', 'stroke-dasharray': '6,4' }, trayG);
  const trayLbl = el('text', { x: '172', y: '234', 'text-anchor': 'start', 'dominant-baseline': 'central', fill: '#64748b', 'font-size': '14', 'font-weight': '700', 'font-family': 'system-ui, sans-serif' }, trayG);
  trayLbl.textContent = 'Bandeja';

  const dragBulbG = el('g', { style: 'cursor: grab;' }, svg);
  el('circle', { cx: '0', cy: '-14', r: '34', fill: 'transparent' }, dragBulbG);
  const dragBulb = makeBulbVisuals(dragBulbG, 0, 0);

  const applyState = (x, y, inserted) => {
    dragBulbG.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ')');
    socketGuide.setAttribute('opacity', inserted ? '0' : '1');
    const bulbs = [fixedBulb, dragBulb];
    bulbs.forEach(b => {
      if (inserted) {
        b.glow.setAttribute('opacity', '1');
        b.glass.setAttribute('fill', '#fef9c3');
        b.glass.setAttribute('stroke', '#ca8a04');
        b.fil.setAttribute('stroke', '#f59e0b');
      } else {
        b.glow.setAttribute('opacity', '0');
        b.glass.setAttribute('fill', '#ffffff');
        b.glass.setAttribute('stroke', '#64748b');
        b.fil.setAttribute('stroke', '#94a3b8');
      }
    });
  };

  const initX = state.secondBulbInserted ? SOCKET_X : (typeof state.bulbX === 'number' ? state.bulbX : TRAY_X);
  const initY = state.secondBulbInserted ? SOCKET_Y : (typeof state.bulbY === 'number' ? state.bulbY : TRAY_Y);
  applyState(initX, initY, !!state.secondBulbInserted);

  helpers.makeDraggable(dragBulbG, {
    svg: svg,
    bounds: { minX: 110, maxX: 430, minY: 64, maxY: 256 },
    getPos: () => ({ x: typeof state.bulbX === 'number' ? state.bulbX : initX, y: typeof state.bulbY === 'number' ? state.bulbY : initY }),
    setPos: (x, y) => {
      const near = Math.hypot(x - SOCKET_X, y - SOCKET_Y) <= SNAP_DIST;
      applyState(x, y, near);
    },
    onMove: (pos) => {
      const near = Math.hypot(pos.x - SOCKET_X, pos.y - SOCKET_Y) <= SNAP_DIST;
      if (near && !state.secondBulbInserted) helpers.playSound('tick');
      state.bulbX = pos.x;
      state.bulbY = pos.y;
      state.secondBulbInserted = near;
      applyState(pos.x, pos.y, near);
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const near = Math.hypot(pos.x - SOCKET_X, pos.y - SOCKET_Y) <= SNAP_DIST;
      if (near) {
        state.bulbX = SOCKET_X;
        state.bulbY = SOCKET_Y;
        state.secondBulbInserted = true;
        helpers.playSound('snap');
        applyState(SOCKET_X, SOCKET_Y, true);
      } else {
        state.bulbX = pos.x;
        state.bulbY = pos.y;
        state.secondBulbInserted = false;
        helpers.playSound('release');
        applyState(pos.x, pos.y, false);
      }
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.secondBulbInserted === true) {
    return {
      isCorrect: true,
      title: 'Duas lâmpadas na fila!',
      message: 'Muito bem! Ao encaixar a nova lâmpada no vão aberto, o caminho se fechou novamente e as duas acenderam juntas, porém com uma luz mais suave.'
    };
  }
  return {
    isCorrect: false,
    title: 'Fora da trilha',
    message: 'Para que a eletricidade atravesse a nova lâmpada, ela precisa ser encaixada diretamente no vão aberto entre os fios.'
  };
}
    },
    {
      stepId: "step-3-comparando-brilho",
      stepType: "before_after_slider",
      title: "Forte contra suave",
      pedagogicalIntent: "Consolidar a evidência empírica comparando lado a lado a diferença dramática de intensidade entre o circuito com uma lâmpada e o circuito com duas lâmpadas na mesma fila.",
      hook: "A diferença salta aos olhos quando colocamos as duas situações lado a lado.",
      instruction: "Deslize o controle central para a esquerda e para a direita para comparar o brilho de uma lâmpada sozinha com o de duas lâmpadas na mesma fila.",
      fillBlankTarget: "",
      declarativeConfig: {"beforeLabel": "1 Lâmpada", "afterLabel": "2 Lâmpadas", "beforeContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><path d=\"M 68 106 L 68 102 L 424 102 Q 434 102 434 112 L 434 196 Q 434 206 424 206 L 78 206 Q 68 206 68 196 L 68 188\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"46\" y=\"114\" width=\"44\" height=\"76\" rx=\"9\" fill=\"#cbd5e1\"/><rect x=\"58\" y=\"100\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"58\" y=\"182\" width=\"20\" height=\"7\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"46\" y=\"108\" width=\"44\" height=\"76\" rx=\"9\" fill=\"#1e293b\"/><rect x=\"46\" y=\"108\" width=\"44\" height=\"20\" rx=\"7\" fill=\"#f59e0b\"/><rect x=\"46\" y=\"120\" width=\"44\" height=\"8\" fill=\"#f59e0b\"/><text x=\"68\" y=\"118\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"800\">+</text><text x=\"68\" y=\"152\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"800\">9V</text><text x=\"68\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#cbd5e1\" font-size=\"14\" font-weight=\"800\">−</text><circle cx=\"254\" cy=\"76\" r=\"58\" fill=\"#facc15\" opacity=\"0.26\"/><circle cx=\"254\" cy=\"76\" r=\"40\" fill=\"#eab308\" opacity=\"0.42\"/><line x1=\"254\" y1=\"42\" x2=\"254\" y2=\"24\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"220\" y1=\"76\" x2=\"202\" y2=\"76\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"288\" y1=\"76\" x2=\"306\" y2=\"76\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"52\" x2=\"217\" y2=\"39\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"278\" y1=\"52\" x2=\"291\" y2=\"39\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><rect x=\"226\" y=\"94\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"254\" cy=\"76\" r=\"23\" fill=\"#fef08a\" stroke=\"#d97706\" stroke-width=\"2.5\"/><path d=\"M 248 96 L 248 78 L 252 71 L 254 78 L 256 71 L 260 78 L 260 96\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"242\" y=\"94\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><text x=\"254\" y=\"246\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#b45309\" font-size=\"18\" font-weight=\"700\">Brilho intenso</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><path d=\"M 68 106 L 68 102 L 424 102 Q 434 102 434 112 L 434 196 Q 434 206 424 206 L 78 206 Q 68 206 68 196 L 68 188\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"46\" y=\"114\" width=\"44\" height=\"76\" rx=\"9\" fill=\"#cbd5e1\"/><rect x=\"58\" y=\"100\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"58\" y=\"182\" width=\"20\" height=\"7\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"46\" y=\"108\" width=\"44\" height=\"76\" rx=\"9\" fill=\"#1e293b\"/><rect x=\"46\" y=\"108\" width=\"44\" height=\"20\" rx=\"7\" fill=\"#f59e0b\"/><rect x=\"46\" y=\"120\" width=\"44\" height=\"8\" fill=\"#f59e0b\"/><text x=\"68\" y=\"118\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"800\">+</text><text x=\"68\" y=\"152\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"800\">9V</text><text x=\"68\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#cbd5e1\" font-size=\"14\" font-weight=\"800\">−</text><circle cx=\"194\" cy=\"76\" r=\"34\" fill=\"#fef08a\" opacity=\"0.48\"/><line x1=\"194\" y1=\"48\" x2=\"194\" y2=\"39\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"62\" x2=\"162\" y2=\"57\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"62\" x2=\"226\" y2=\"57\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"166\" y=\"94\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"194\" cy=\"76\" r=\"21\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><path d=\"M 188 96 L 188 78 L 192 71 L 194 78 L 196 71 L 200 78 L 200 96\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"182\" y=\"94\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><circle cx=\"334\" cy=\"76\" r=\"34\" fill=\"#fef08a\" opacity=\"0.48\"/><line x1=\"334\" y1=\"48\" x2=\"334\" y2=\"39\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"310\" y1=\"62\" x2=\"302\" y2=\"57\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"358\" y1=\"62\" x2=\"366\" y2=\"57\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"306\" y=\"94\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"334\" cy=\"76\" r=\"21\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><path d=\"M 328 96 L 328 78 L 332 71 L 334 78 L 336 71 L 340 78 L 340 96\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"322\" y=\"94\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><text x=\"254\" y=\"246\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#475569\" font-size=\"18\" font-weight=\"700\">Brilho suave e igual</text></svg>"},
      initialState: {"sliderPosition": 50, "minSeen": 50, "maxSeen": 50},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("before_after_slider", {"beforeLabel": "1 Lâmpada", "afterLabel": "2 Lâmpadas", "beforeContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><path d=\"M 68 106 L 68 102 L 424 102 Q 434 102 434 112 L 434 196 Q 434 206 424 206 L 78 206 Q 68 206 68 196 L 68 188\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"46\" y=\"114\" width=\"44\" height=\"76\" rx=\"9\" fill=\"#cbd5e1\"/><rect x=\"58\" y=\"100\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"58\" y=\"182\" width=\"20\" height=\"7\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"46\" y=\"108\" width=\"44\" height=\"76\" rx=\"9\" fill=\"#1e293b\"/><rect x=\"46\" y=\"108\" width=\"44\" height=\"20\" rx=\"7\" fill=\"#f59e0b\"/><rect x=\"46\" y=\"120\" width=\"44\" height=\"8\" fill=\"#f59e0b\"/><text x=\"68\" y=\"118\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"800\">+</text><text x=\"68\" y=\"152\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"800\">9V</text><text x=\"68\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#cbd5e1\" font-size=\"14\" font-weight=\"800\">−</text><circle cx=\"254\" cy=\"76\" r=\"58\" fill=\"#facc15\" opacity=\"0.26\"/><circle cx=\"254\" cy=\"76\" r=\"40\" fill=\"#eab308\" opacity=\"0.42\"/><line x1=\"254\" y1=\"42\" x2=\"254\" y2=\"24\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"220\" y1=\"76\" x2=\"202\" y2=\"76\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"288\" y1=\"76\" x2=\"306\" y2=\"76\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"230\" y1=\"52\" x2=\"217\" y2=\"39\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"278\" y1=\"52\" x2=\"291\" y2=\"39\" stroke=\"#eab308\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><rect x=\"226\" y=\"94\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"254\" cy=\"76\" r=\"23\" fill=\"#fef08a\" stroke=\"#d97706\" stroke-width=\"2.5\"/><path d=\"M 248 96 L 248 78 L 252 71 L 254 78 L 256 71 L 260 78 L 260 96\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"242\" y=\"94\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><text x=\"254\" y=\"246\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#b45309\" font-size=\"18\" font-weight=\"700\">Brilho intenso</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><path d=\"M 68 106 L 68 102 L 424 102 Q 434 102 434 112 L 434 196 Q 434 206 424 206 L 78 206 Q 68 206 68 196 L 68 188\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"46\" y=\"114\" width=\"44\" height=\"76\" rx=\"9\" fill=\"#cbd5e1\"/><rect x=\"58\" y=\"100\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"58\" y=\"182\" width=\"20\" height=\"7\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"46\" y=\"108\" width=\"44\" height=\"76\" rx=\"9\" fill=\"#1e293b\"/><rect x=\"46\" y=\"108\" width=\"44\" height=\"20\" rx=\"7\" fill=\"#f59e0b\"/><rect x=\"46\" y=\"120\" width=\"44\" height=\"8\" fill=\"#f59e0b\"/><text x=\"68\" y=\"118\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"800\">+</text><text x=\"68\" y=\"152\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"800\">9V</text><text x=\"68\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#cbd5e1\" font-size=\"14\" font-weight=\"800\">−</text><circle cx=\"194\" cy=\"76\" r=\"34\" fill=\"#fef08a\" opacity=\"0.48\"/><line x1=\"194\" y1=\"48\" x2=\"194\" y2=\"39\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"62\" x2=\"162\" y2=\"57\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"218\" y1=\"62\" x2=\"226\" y2=\"57\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"166\" y=\"94\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"194\" cy=\"76\" r=\"21\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><path d=\"M 188 96 L 188 78 L 192 71 L 194 78 L 196 71 L 200 78 L 200 96\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"182\" y=\"94\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><circle cx=\"334\" cy=\"76\" r=\"34\" fill=\"#fef08a\" opacity=\"0.48\"/><line x1=\"334\" y1=\"48\" x2=\"334\" y2=\"39\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"310\" y1=\"62\" x2=\"302\" y2=\"57\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><line x1=\"358\" y1=\"62\" x2=\"366\" y2=\"57\" stroke=\"#eab308\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"306\" y=\"94\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"334\" cy=\"76\" r=\"21\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><path d=\"M 328 96 L 328 78 L 332 71 L 334 78 L 336 71 L 340 78 L 340 96\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"322\" y=\"94\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><text x=\"254\" y=\"246\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#475569\" font-size=\"18\" font-weight=\"700\">Brilho suave e igual</text></svg>"}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (state && ((state.minSeen <= 30 && state.maxSeen >= 70) || (state.sliderMovedLeft === true && state.sliderMovedRight === true))) {
    return {
      isCorrect: true,
      title: 'Comparação explorada!',
      message: 'Você observou claramente o contraste: com duas lâmpadas na mesma fila, a intensidade da luz cai de forma equilibrada nas duas.'
    };
  }
  return {
    isCorrect: false,
    title: 'Explore os dois lados',
    message: 'Arraste o manípulo para as duas extremidades para observar bem a mudança na força da luz em cada caso.'
  };
}
    },
    {
      stepId: "step-4-desconstruindo-o-mito",
      stepType: "multiple_choice",
      title: "Quem ficou mais fraca?",
      pedagogicalIntent: "Desconstruir a falsa intuição comum de que a primeira lâmpada consome a eletricidade antes e deixa a segunda mais fraca, mostrando que ambas enfraquecem por igual porque formam uma fila única.",
      hook: "Olhando atentamente para as duas lâmpadas acesas na mesma fila, uma dúvida surge: quem perdeu mais brilho?",
      instruction: "Selecione a opção que descreve corretamente o comportamento das duas lâmpadas conectadas nessa fila.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 220\" width=\"100%\"><path d=\"M 68 92 L 68 88 L 424 88 Q 434 88 434 98 L 434 172 Q 434 182 424 182 L 78 182 Q 68 182 68 172 L 68 164\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"46\" y=\"100\" width=\"44\" height=\"70\" rx=\"9\" fill=\"#cbd5e1\"/><rect x=\"58\" y=\"86\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"58\" y=\"162\" width=\"20\" height=\"7\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"46\" y=\"94\" width=\"44\" height=\"70\" rx=\"9\" fill=\"#1e293b\"/><rect x=\"46\" y=\"94\" width=\"44\" height=\"18\" rx=\"7\" fill=\"#f59e0b\"/><rect x=\"46\" y=\"104\" width=\"44\" height=\"8\" fill=\"#f59e0b\"/><text x=\"68\" y=\"103\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"800\">+</text><text x=\"68\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"800\">9V</text><text x=\"68\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#cbd5e1\" font-size=\"14\" font-weight=\"800\">−</text><circle cx=\"198\" cy=\"62\" r=\"34\" fill=\"#fef08a\" opacity=\"0.5\"/><line x1=\"198\" y1=\"34\" x2=\"198\" y2=\"24\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"48\" x2=\"165\" y2=\"43\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"223\" y1=\"48\" x2=\"231\" y2=\"43\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"170\" y=\"80\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"198\" cy=\"62\" r=\"20\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><path d=\"M 192 82 L 192 64 L 196 58 L 198 64 L 200 58 L 204 64 L 204 82\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"186\" y=\"80\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><text x=\"198\" y=\"122\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#334155\" font-size=\"16\" font-weight=\"700\">1ª</text><circle cx=\"338\" cy=\"62\" r=\"34\" fill=\"#fef08a\" opacity=\"0.5\"/><line x1=\"338\" y1=\"34\" x2=\"338\" y2=\"24\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"313\" y1=\"48\" x2=\"305\" y2=\"43\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"363\" y1=\"48\" x2=\"371\" y2=\"43\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"310\" y=\"80\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"338\" cy=\"62\" r=\"20\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><path d=\"M 332 82 L 332 64 L 336 58 L 338 64 L 340 58 L 344 64 L 344 82\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"326\" y=\"80\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><text x=\"338\" y=\"122\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#334155\" font-size=\"16\" font-weight=\"700\">2ª</text></svg>", "options": [{"id": "opt-1", "text": "A primeira lâmpada brilha forte e a segunda fica quase apagada porque a energia foi gasta no início."}, {"id": "opt-2", "text": "Apenas a segunda lâmpada brilha com força, pois recebe a energia comprimida pela primeira."}, {"id": "opt-3", "text": "O brilho de ambas aumenta, pois duas lâmpadas puxam o dobro de força da pilha."}, {"id": "opt-4", "text": "As duas lâmpadas ficam exatamente com o mesmo brilho enfraquecido, dividindo o esforço do circuito."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"svg": "<svg viewBox=\"0 0 480 220\" width=\"100%\"><path d=\"M 68 92 L 68 88 L 424 88 Q 434 88 434 98 L 434 172 Q 434 182 424 182 L 78 182 Q 68 182 68 172 L 68 164\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"46\" y=\"100\" width=\"44\" height=\"70\" rx=\"9\" fill=\"#cbd5e1\"/><rect x=\"58\" y=\"86\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"58\" y=\"162\" width=\"20\" height=\"7\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"46\" y=\"94\" width=\"44\" height=\"70\" rx=\"9\" fill=\"#1e293b\"/><rect x=\"46\" y=\"94\" width=\"44\" height=\"18\" rx=\"7\" fill=\"#f59e0b\"/><rect x=\"46\" y=\"104\" width=\"44\" height=\"8\" fill=\"#f59e0b\"/><text x=\"68\" y=\"103\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"800\">+</text><text x=\"68\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"800\">9V</text><text x=\"68\" y=\"153\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#cbd5e1\" font-size=\"14\" font-weight=\"800\">−</text><circle cx=\"198\" cy=\"62\" r=\"34\" fill=\"#fef08a\" opacity=\"0.5\"/><line x1=\"198\" y1=\"34\" x2=\"198\" y2=\"24\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"173\" y1=\"48\" x2=\"165\" y2=\"43\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"223\" y1=\"48\" x2=\"231\" y2=\"43\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"170\" y=\"80\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"198\" cy=\"62\" r=\"20\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><path d=\"M 192 82 L 192 64 L 196 58 L 198 64 L 200 58 L 204 64 L 204 82\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"186\" y=\"80\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><text x=\"198\" y=\"122\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#334155\" font-size=\"16\" font-weight=\"700\">1ª</text><circle cx=\"338\" cy=\"62\" r=\"34\" fill=\"#fef08a\" opacity=\"0.5\"/><line x1=\"338\" y1=\"34\" x2=\"338\" y2=\"24\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"313\" y1=\"48\" x2=\"305\" y2=\"43\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><line x1=\"363\" y1=\"48\" x2=\"371\" y2=\"43\" stroke=\"#eab308\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><rect x=\"310\" y=\"80\" width=\"56\" height=\"20\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"338\" cy=\"62\" r=\"20\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><path d=\"M 332 82 L 332 64 L 336 58 L 338 64 L 340 58 L 344 64 L 344 82\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"326\" y=\"80\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#64748b\"/><text x=\"338\" y=\"122\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#334155\" font-size=\"16\" font-weight=\"700\">2ª</text></svg>", "options": [{"id": "opt-1", "text": "A primeira lâmpada brilha forte e a segunda fica quase apagada porque a energia foi gasta no início."}, {"id": "opt-2", "text": "Apenas a segunda lâmpada brilha com força, pois recebe a energia comprimida pela primeira."}, {"id": "opt-3", "text": "O brilho de ambas aumenta, pois duas lâmpadas puxam o dobro de força da pilha."}, {"id": "opt-4", "text": "As duas lâmpadas ficam exatamente com o mesmo brilho enfraquecido, dividindo o esforço do circuito."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: 'Selecione uma opção',
      message: 'Escolha uma das alternativas acima para verificar seu raciocínio.'
    };
  }
  if (state.selectedOption === 'opt-4') {
    return {
      isCorrect: true,
      title: 'Raciocínio certeiro!',
      message: 'Exato! Em uma fila única, a mesma eletricidade passa igualmente pelas duas lâmpadas, e elas dividem o esforço da pilha de maneira perfeitamente equilibrada.'
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: false,
      title: 'Pense no fluxo contínuo',
      message: 'Se a primeira lâmpada guardasse a eletricidade só para ela, a fila pararia. Olhe novamente para os halos de luz na imagem: eles não têm exatamente o mesmo tamanho?'
    };
  }
  if (state.selectedOption === 'opt-2') {
    return {
      isCorrect: false,
      title: 'Observe o equilíbrio',
      message: 'Compare os dois desenhos na trilha superior. Alguma das duas lâmpadas parece brilhar mais forte do que a outra?'
    };
  }
  return {
    isCorrect: false,
    title: 'Lembre-se do que você viu',
    message: 'Na comparação anterior com o controle deslizante, o brilho aumentou ou diminuiu quando colocamos a segunda lâmpada na mesma trilha?'
  };
}
    },
    {
      stepId: "step-5-testando-a-terceira-lampada",
      stepType: "svg_interactive",
      title: "A fila não para de crescer",
      pedagogicalIntent: "Generalizar a regra indutiva: cada lâmpada extra adicionada na mesma fila aumenta a dificuldade para o circuito inteiro, enfraquecendo ainda mais todas as lâmpadas.",
      hook: "Se duas lâmpadas já dividem a força da pilha, o que acontecerá se enfileirarmos uma terceira lâmpada?",
      instruction: "Use o botão circular com o sinal de adição sobre a trilha para adicionar a 3ª lâmpada e observe o que acontece com a intensidade de todas.",
      fillBlankTarget: "",
      initialState: {"lampCount": 2},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 280');
  svg.style.width = '100%';
  svg.style.maxWidth = '540px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.userSelect = 'none';

  const el = (tag, attrs, parent) => {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  };

  el('path', {
    d: 'M 64 106 L 64 102 L 430 102 Q 440 102 440 112 L 440 194 Q 440 204 430 204 L 74 204 Q 64 204 64 194 L 64 186',
    fill: 'none', stroke: '#2563eb', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  }, svg);

  const batteryG = el('g', {}, svg);
  el('rect', { x: '42', y: '112', width: '44', height: '76', rx: '9', fill: '#cbd5e1' }, batteryG);
  el('rect', { x: '54', y: '98', width: '20', height: '8', rx: '2', fill: '#94a3b8' }, batteryG);
  el('rect', { x: '54', y: '180', width: '20', height: '7', rx: '2', fill: '#94a3b8' }, batteryG);
  el('rect', { x: '42', y: '106', width: '44', height: '76', rx: '9', fill: '#1e293b' }, batteryG);
  el('rect', { x: '42', y: '106', width: '44', height: '20', rx: '7', fill: '#f59e0b' }, batteryG);
  el('rect', { x: '42', y: '118', width: '44', height: '8', fill: '#f59e0b' }, batteryG);
  const pTxt = el('text', { x: '64', y: '116', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#0f172a', 'font-size': '14', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batteryG);
  pTxt.textContent = '+';
  const vTxt = el('text', { x: '64', y: '150', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '16', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batteryG);
  vTxt.textContent = '9V';
  const mTxt = el('text', { x: '64', y: '170', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#cbd5e1', 'font-size': '14', 'font-weight': '800', 'font-family': 'system-ui, sans-serif' }, batteryG);
  mTxt.textContent = '−';

  const createBulbNode = (cx, cy) => {
    const g = el('g', {}, svg);
    const outerHalo = el('circle', { cx: String(cx), cy: String(cy - 26), r: '34', fill: '#fef08a', opacity: '0.45', style: 'transition: all 0.25s ease;' }, g);
    const innerHalo = el('circle', { cx: String(cx), cy: String(cy - 26), r: '25', fill: '#fde047', opacity: '0.3', style: 'transition: all 0.25s ease;' }, g);
    const raysG = el('g', { style: 'transition: opacity 0.25s ease;' }, g);
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      el('line', {
        x1: (cx + Math.cos(ang) * 24).toFixed(1),
        y1: (cy - 26 + Math.sin(ang) * 24).toFixed(1),
        x2: (cx + Math.cos(ang) * 32).toFixed(1),
        y2: (cy - 26 + Math.sin(ang) * 32).toFixed(1),
        stroke: '#eab308', 'stroke-width': '2', 'stroke-linecap': 'round'
      }, raysG);
    }
    el('rect', { x: String(cx - 26), y: String(cy - 8), width: '52', height: '20', rx: '6', fill: '#e2e8f0', stroke: '#94a3b8', 'stroke-width': '2' }, g);
    const glass = el('circle', { cx: String(cx), cy: String(cy - 26), r: '19', fill: '#fef9c3', stroke: '#ca8a04', 'stroke-width': '2.4', style: 'transition: all 0.25s ease;' }, g);
    const fil = el('path', {
      d: 'M ' + (cx - 5) + ' ' + (cy - 7) + ' L ' + (cx - 5) + ' ' + (cy - 24) + ' L ' + (cx - 2) + ' ' + (cy - 29) + ' L ' + cx + ' ' + (cy - 24) + ' L ' + (cx + 2) + ' ' + (cy - 29) + ' L ' + (cx + 5) + ' ' + (cy - 24) + ' L ' + (cx + 5) + ' ' + (cy - 7),
      fill: 'none', stroke: '#f59e0b', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }, g);
    el('rect', { x: String(cx - 11), y: String(cy - 8), width: '22', height: '16', rx: '4', fill: '#64748b' }, g);
    return { g, outerHalo, innerHalo, raysG, glass, fil };
  };

  const bulbs = [
    createBulbNode(162, 102),
    createBulbNode(268, 102),
    createBulbNode(374, 102)
  ];

  const addBtnG = el('g', { style: 'cursor: pointer;' }, svg);
  el('circle', { cx: '374', cy: '102', r: '30', fill: 'transparent' }, addBtnG);
  el('circle', { cx: '374', cy: '102', r: '24', fill: '#2563eb', opacity: '0.16' }, addBtnG);
  el('circle', { cx: '374', cy: '102', r: '20', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '3' }, addBtnG);
  const addPlus = el('text', { x: '374', y: '102', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '26', 'font-weight': '700', 'font-family': 'system-ui, sans-serif' }, addBtnG);
  addPlus.textContent = '+';

  const statusLabel = el('text', {
    x: '240', y: '246', 'text-anchor': 'middle', 'dominant-baseline': 'central',
    fill: '#334155', 'font-size': '17', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif'
  }, svg);

  const removeBtnG = el('g', { style: 'cursor: pointer;' }, svg);
  el('circle', { cx: '412', cy: '246', r: '26', fill: 'transparent' }, removeBtnG);
  el('circle', { cx: '412', cy: '246', r: '18', fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': '2' }, removeBtnG);
  const remTxt = el('text', { x: '412', y: '246', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#334155', 'font-size': '22', 'font-weight': '700', 'font-family': 'system-ui, sans-serif' }, removeBtnG);
  remTxt.textContent = '−';

  const syncVisuals = () => {
    const count = state.lampCount === 3 ? 3 : 2;
    bulbs[2].g.setAttribute('display', count === 3 ? 'inline' : 'none');
    addBtnG.setAttribute('display', count === 2 ? 'inline' : 'none');
    removeBtnG.setAttribute('display', count === 3 ? 'inline' : 'none');

    bulbs.forEach(b => {
      if (count === 2) {
        b.outerHalo.setAttribute('r', '34');
        b.outerHalo.setAttribute('fill', '#fef08a');
        b.outerHalo.setAttribute('opacity', '0.52');
        b.innerHalo.setAttribute('r', '25');
        b.innerHalo.setAttribute('opacity', '0.34');
        b.raysG.setAttribute('opacity', '0.9');
        b.glass.setAttribute('fill', '#fef9c3');
        b.glass.setAttribute('stroke', '#ca8a04');
        b.fil.setAttribute('stroke', '#f59e0b');
      } else {
        b.outerHalo.setAttribute('r', '25');
        b.outerHalo.setAttribute('fill', '#fef9c3');
        b.outerHalo.setAttribute('opacity', '0.42');
        b.innerHalo.setAttribute('r', '21');
        b.innerHalo.setAttribute('opacity', '0.18');
        b.raysG.setAttribute('opacity', '0.2');
        b.glass.setAttribute('fill', '#fefce8');
        b.glass.setAttribute('stroke', '#94a3b8');
        b.fil.setAttribute('stroke', '#fbbf24');
      }
    });

    statusLabel.textContent = count === 3 ? '3 lâmpadas na fila — brilho bem fraco' : '2 lâmpadas na fila — brilho moderado';
  };

  addBtnG.onclick = () => {
    if (state.lampCount !== 3) {
      state.lampCount = 3;
      helpers.playSound('snap');
      syncVisuals();
      onInteract(Object.assign({}, state));
    }
  };

  removeBtnG.onclick = () => {
    if (state.lampCount !== 2) {
      state.lampCount = 2;
      helpers.playSound('click');
      syncVisuals();
      onInteract(Object.assign({}, state));
    }
  };

  syncVisuals();
  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.lampCount === 3) {
    return {
      isCorrect: true,
      title: 'Padrão confirmado!',
      message: 'Excelente! Ao colocar a terceira lâmpada na mesma fila, todas ficaram ainda mais fracas e exatamente com o mesmo brilho sutil.'
    };
  }
  return {
    isCorrect: false,
    title: 'Adicione o terceiro elemento',
    message: 'Toque no botão de adição na bancada para inserir mais uma lâmpada na fila antes de concluir.'
  };
}
    },
    {
      stepId: "step-6-sintese-da-fila-unica",
      stepType: "conceptual_screen",
      title: "A regra da fila única",
      pedagogicalIntent: "Sintetizar o modelo mental de circuito em série: um único caminho onde todos os componentes compartilham a mesma corrente e a energia disponível da pilha é rateada.",
      hook: "Em uma trilha sem desvios, ninguém anda sozinho.",
      instruction: "Compreenda como os dois fatores centrais da ligação em fila definem o brilho de cada lâmpada.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\"><defs><marker id=\"arrow-flow\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><path d=\"M 64 88 L 64 82 L 430 82 Q 440 82 440 92 L 440 162 Q 440 172 430 172 L 74 172 Q 64 172 64 162 L 64 156\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"98\" y1=\"82\" x2=\"116\" y2=\"82\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#arrow-flow)\"/><line x1=\"276\" y1=\"172\" x2=\"254\" y2=\"172\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#arrow-flow)\"/><rect x=\"42\" y=\"94\" width=\"44\" height=\"66\" rx=\"9\" fill=\"#cbd5e1\"/><rect x=\"54\" y=\"80\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"54\" y=\"152\" width=\"20\" height=\"6\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"42\" y=\"88\" width=\"44\" height=\"66\" rx=\"9\" fill=\"#334155\"/><rect x=\"42\" y=\"88\" width=\"44\" height=\"18\" rx=\"7\" fill=\"#f59e0b\"/><rect x=\"42\" y=\"98\" width=\"44\" height=\"8\" fill=\"#f59e0b\"/><text x=\"64\" y=\"97\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"13\" font-weight=\"800\">+</text><text x=\"64\" y=\"125\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"15\" font-weight=\"800\">9V</text><text x=\"64\" y=\"143\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#cbd5e1\" font-size=\"13\" font-weight=\"800\">−</text><circle cx=\"166\" cy=\"58\" r=\"26\" fill=\"#facc15\" opacity=\"0.28\"/><rect x=\"144\" y=\"74\" width=\"44\" height=\"16\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><circle cx=\"166\" cy=\"58\" r=\"17\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.2\"/><path d=\"M 161 74 L 161 59 L 164 54 L 166 59 L 168 54 L 171 59 L 171 74\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"156\" y=\"74\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#475569\"/><circle cx=\"272\" cy=\"58\" r=\"26\" fill=\"#facc15\" opacity=\"0.28\"/><rect x=\"250\" y=\"74\" width=\"44\" height=\"16\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><circle cx=\"272\" cy=\"58\" r=\"17\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.2\"/><path d=\"M 267 74 L 267 59 L 270 54 L 272 59 L 274 54 L 277 59 L 277 74\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"262\" y=\"74\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#475569\"/><circle cx=\"378\" cy=\"58\" r=\"26\" fill=\"#facc15\" opacity=\"0.28\"/><rect x=\"356\" y=\"74\" width=\"44\" height=\"16\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><circle cx=\"378\" cy=\"58\" r=\"17\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.2\"/><path d=\"M 373 74 L 373 59 L 376 54 L 378 59 L 380 54 L 383 59 L 383 74\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"368\" y=\"74\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#475569\"/><rect x=\"36\" y=\"194\" width=\"186\" height=\"36\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"2\"/><text x=\"129\" y=\"212\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#1e40af\" font-size=\"16\" font-weight=\"700\">Mesmo Caminho</text><rect x=\"238\" y=\"194\" width=\"206\" height=\"36\" rx=\"10\" fill=\"#fefce8\" stroke=\"#fde047\" stroke-width=\"2\"/><text x=\"341\" y=\"212\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#854d0e\" font-size=\"16\" font-weight=\"700\">Energia Compartilhada</text></svg>", "quote": "Em uma ligação em fila única, toda a eletricidade percorre exatamente o mesmo caminho e divide seu esforço de maneira igual entre cada lâmpada. Quanto mais lâmpadas entram na fila, mais suave e equilibrado se torna o brilho de todas elas."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\"><defs><marker id=\"arrow-flow\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker></defs><path d=\"M 64 88 L 64 82 L 430 82 Q 440 82 440 92 L 440 162 Q 440 172 430 172 L 74 172 Q 64 172 64 162 L 64 156\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"98\" y1=\"82\" x2=\"116\" y2=\"82\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#arrow-flow)\"/><line x1=\"276\" y1=\"172\" x2=\"254\" y2=\"172\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#arrow-flow)\"/><rect x=\"42\" y=\"94\" width=\"44\" height=\"66\" rx=\"9\" fill=\"#cbd5e1\"/><rect x=\"54\" y=\"80\" width=\"20\" height=\"8\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"54\" y=\"152\" width=\"20\" height=\"6\" rx=\"2\" fill=\"#94a3b8\"/><rect x=\"42\" y=\"88\" width=\"44\" height=\"66\" rx=\"9\" fill=\"#334155\"/><rect x=\"42\" y=\"88\" width=\"44\" height=\"18\" rx=\"7\" fill=\"#f59e0b\"/><rect x=\"42\" y=\"98\" width=\"44\" height=\"8\" fill=\"#f59e0b\"/><text x=\"64\" y=\"97\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"13\" font-weight=\"800\">+</text><text x=\"64\" y=\"125\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"15\" font-weight=\"800\">9V</text><text x=\"64\" y=\"143\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#cbd5e1\" font-size=\"13\" font-weight=\"800\">−</text><circle cx=\"166\" cy=\"58\" r=\"26\" fill=\"#facc15\" opacity=\"0.28\"/><rect x=\"144\" y=\"74\" width=\"44\" height=\"16\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><circle cx=\"166\" cy=\"58\" r=\"17\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.2\"/><path d=\"M 161 74 L 161 59 L 164 54 L 166 59 L 168 54 L 171 59 L 171 74\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"156\" y=\"74\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#475569\"/><circle cx=\"272\" cy=\"58\" r=\"26\" fill=\"#facc15\" opacity=\"0.28\"/><rect x=\"250\" y=\"74\" width=\"44\" height=\"16\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><circle cx=\"272\" cy=\"58\" r=\"17\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.2\"/><path d=\"M 267 74 L 267 59 L 270 54 L 272 59 L 274 54 L 277 59 L 277 74\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"262\" y=\"74\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#475569\"/><circle cx=\"378\" cy=\"58\" r=\"26\" fill=\"#facc15\" opacity=\"0.28\"/><rect x=\"356\" y=\"74\" width=\"44\" height=\"16\" rx=\"5\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><circle cx=\"378\" cy=\"58\" r=\"17\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2.2\"/><path d=\"M 373 74 L 373 59 L 376 54 L 378 59 L 380 54 L 383 59 L 383 74\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"368\" y=\"74\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#475569\"/><rect x=\"36\" y=\"194\" width=\"186\" height=\"36\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"2\"/><text x=\"129\" y=\"212\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#1e40af\" font-size=\"16\" font-weight=\"700\">Mesmo Caminho</text><rect x=\"238\" y=\"194\" width=\"206\" height=\"36\" rx=\"10\" fill=\"#fefce8\" stroke=\"#fde047\" stroke-width=\"2\"/><text x=\"341\" y=\"212\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#854d0e\" font-size=\"16\" font-weight=\"700\">Energia Compartilhada</text></svg>", "quote": "Em uma ligação em fila única, toda a eletricidade percorre exatamente o mesmo caminho e divide seu esforço de maneira igual entre cada lâmpada. Quanto mais lâmpadas entram na fila, mais suave e equilibrado se torna o brilho de todas elas."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'Conceito assimilado',
    message: 'Continue explorando os próximos passos.'
  };
}
    }
  ]
};
