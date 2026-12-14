/**
 * Módulo de Lição Interativa: A Ponte Móvel do Circuito
 * Curso: circuito-fechado-e-corrente
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-fechado-e-corrente",
  lessonId: "abrindo-e-fechando",
  title: "A Ponte Móvel do Circuito",
  description: "Descubra como um interruptor funciona como uma ponte levadiça móvel, capaz de abrir ou fechar o caminho contínuo por onde as cargas elétricas circulam.",
  steps: [
    {
      stepId: "step-1-ponte-fechada",
      stepType: "svg_interactive",
      title: "A Ponte no Caminho",
      pedagogicalIntent: "Compreender intuitivamente que o interruptor atua como uma ponte física móvel que completa a trilha contínua necessária para as cargas circularem.",
      hook: "Uma lâmpada precisa de um caminho fechado e contínuo para acender. O que acontece se houver uma fresta no fio?",
      instruction: "Arraste a lâmina metálica móvel até encostar no contato livre para fechar a passagem do circuito.",
      fillBlankTarget: "",
      initialState: {"switchAngle": 40, "switchConnected": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => {
    const n = document.createElementNS(svgNS, tag);
    if (attrs) Object.keys(attrs).forEach(k => n.setAttribute(k, attrs[k]));
    return n;
  };

  const svg = el('svg', { viewBox: '0 0 480 280', width: '100%' });
  svg.style.maxWidth = '520px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const pivotX = 205;
  const pivotY = 220;
  const contactX = 275;
  const contactY = 220;
  const bladeLen = 70;

  // Fios do circuito retangular
  const wireTop = el('path', {
    d: 'M 80 100 L 80 68 L 214 68 M 266 68 L 400 68 L 400 220 L 275 220',
    fill: 'none', stroke: '#334155', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  const wireBottomLeft = el('path', {
    d: 'M 80 186 L 80 220 L 205 220',
    fill: 'none', stroke: '#334155', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  svg.appendChild(wireTop);
  svg.appendChild(wireBottomLeft);

  // Pilha editorial flat à esquerda
  const battG = el('g');
  battG.appendChild(el('rect', { x: '56', y: '104', width: '48', height: '82', rx: '8', fill: '#0f172a', opacity: '0.15', transform: 'translate(3, 4)' }));
  battG.appendChild(el('rect', { x: '68', y: '93', width: '24', height: '10', rx: '3', fill: '#cbd5e1', stroke: '#475569', 'stroke-width': '2' }));
  battG.appendChild(el('rect', { x: '56', y: '102', width: '48', height: '84', rx: '8', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2' }));
  battG.appendChild(el('rect', { x: '58', y: '104', width: '44', height: '24', rx: '6', fill: '#d97706' }));
  const plusTxt = el('text', { x: '80', y: '117', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700' });
  plusTxt.textContent = '+';
  const minusTxt = el('text', { x: '80', y: '170', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '20', 'font-weight': '700' });
  minusTxt.textContent = '−';
  battG.appendChild(plusTxt);
  battG.appendChild(minusTxt);
  svg.appendChild(battG);

  // Lâmpada no topo
  const lampG = el('g');
  const glowHalo = el('circle', { cx: '240', cy: '58', r: '36', fill: '#fde68a', opacity: '0' });
  lampG.appendChild(glowHalo);

  const raysG = el('g', { opacity: '0' });
  const rayAngles = [-145, -115, -90, -65, -35];
  rayAngles.forEach(a => {
    const rad = (a * Math.PI) / 180;
    raysG.appendChild(el('line', {
      x1: String(240 + Math.cos(rad) * 32),
      y1: String(56 + Math.sin(rad) * 32),
      x2: String(240 + Math.cos(rad) * 44),
      y2: String(56 + Math.sin(rad) * 44),
      stroke: '#f59e0b', 'stroke-width': '3', 'stroke-linecap': 'round'
    }));
  });
  lampG.appendChild(raysG);

  const bulb = el('circle', { cx: '240', cy: '56', r: '24', fill: '#f8fafc', stroke: '#64748b', 'stroke-width': '2.5' });
  lampG.appendChild(bulb);
  lampG.appendChild(el('rect', { x: '228', y: '76', width: '24', height: '14', rx: '4', fill: '#94a3b8', stroke: '#475569', 'stroke-width': '2' }));
  lampG.appendChild(el('line', { x1: '230', y1: '81', x2: '250', y2: '81', stroke: '#475569', 'stroke-width': '1.5' }));
  lampG.appendChild(el('line', { x1: '230', y1: '86', x2: '250', y2: '86', stroke: '#475569', 'stroke-width': '1.5' }));
  const filament = el('path', {
    d: 'M 233 76 L 233 60 L 237 54 L 240 60 L 243 54 L 247 60 L 247 76',
    fill: 'none', stroke: '#64748b', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  lampG.appendChild(filament);
  svg.appendChild(lampG);

  // Arco guia tracejado do movimento da lâmina
  const guideArc = el('path', {
    d: 'M 259 175 A 70 70 0 0 1 275 215',
    fill: 'none', stroke: '#cbd5e1', 'stroke-width': '2', 'stroke-dasharray': '5,5'
  });
  svg.appendChild(guideArc);

  // Terminais de cobre na base
  svg.appendChild(el('circle', { cx: String(contactX), cy: String(contactY), r: '10', fill: '#d97706', stroke: '#92400e', 'stroke-width': '2' }));
  svg.appendChild(el('circle', { cx: String(contactX), cy: String(contactY), r: '4', fill: '#fef3c7' }));

  // Lâmina metálica articulada
  const bladeG = el('g', { style: 'cursor: grab;' });
  const bladeBar = el('rect', { x: '0', y: '-5', width: String(bladeLen), height: '10', rx: '5', fill: '#475569', stroke: '#1e293b', 'stroke-width': '1.5' });
  const bladeShine = el('rect', { x: '8', y: '-2', width: String(bladeLen - 18), height: '3', rx: '1.5', fill: '#cbd5e1', opacity: '0.6' });
  const handleHalo = el('circle', { cx: String(bladeLen), cy: '0', r: '24', fill: '#2563eb', opacity: '0.18' });
  const handleVisual = el('circle', { cx: String(bladeLen), cy: '0', r: '14', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2.5' });
  const handleDot = el('circle', { cx: String(bladeLen), cy: '0', r: '4', fill: '#ffffff' });
  const touchTarget = el('circle', { cx: String(bladeLen), cy: '0', r: '34', fill: 'transparent' });

  bladeG.appendChild(bladeBar);
  bladeG.appendChild(bladeShine);
  bladeG.appendChild(handleHalo);
  bladeG.appendChild(handleVisual);
  bladeG.appendChild(handleDot);
  bladeG.appendChild(touchTarget);
  svg.appendChild(bladeG);

  // Pino do pivô esquerdo por cima da junção
  svg.appendChild(el('circle', { cx: String(pivotX), cy: String(pivotY), r: '10', fill: '#d97706', stroke: '#92400e', 'stroke-width': '2' }));
  svg.appendChild(el('circle', { cx: String(pivotX), cy: String(pivotY), r: '4', fill: '#fef3c7' }));

  function updateVisuals(angle, connected) {
    bladeG.setAttribute('transform', 'translate(' + pivotX + ',' + pivotY + ') rotate(' + (-angle) + ')');
    if (connected) {
      bulb.setAttribute('fill', '#fef3c7');
      bulb.setAttribute('stroke', '#f59e0b');
      filament.setAttribute('stroke', '#f59e0b');
      glowHalo.setAttribute('opacity', '0.55');
      raysG.setAttribute('opacity', '1');
    } else {
      bulb.setAttribute('fill', '#f8fafc');
      bulb.setAttribute('stroke', '#64748b');
      filament.setAttribute('stroke', '#64748b');
      glowHalo.setAttribute('opacity', '0');
      raysG.setAttribute('opacity', '0');
    }
  }

  if (typeof state.switchAngle !== 'number') state.switchAngle = 40;
  if (typeof state.switchConnected !== 'boolean') state.switchConnected = false;
  updateVisuals(state.switchAngle, state.switchConnected);

  let dragging = false;
  let lastTickAngle = state.switchAngle;

  function getSvgPoint(evt) {
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: pivotX + bladeLen, y: pivotY };
    const pt = svg.createSVGPoint();
    pt.x = evt.clientX;
    pt.y = evt.clientY;
    return pt.matrixTransform(ctm.inverse());
  }

  function applyAngleFromPointer(evt) {
    const p = getSvgPoint(evt);
    const dx = Math.max(5, p.x - pivotX);
    const dy = pivotY - p.y;
    let deg = Math.atan2(dy, dx) * (180 / Math.PI);
    deg = Math.max(0, Math.min(55, deg));
    const wasConnected = state.switchConnected;
    let connected = false;
    if (deg <= 5) {
      deg = 0;
      connected = true;
    }
    state.switchAngle = Math.round(deg);
    state.switchConnected = connected;
    updateVisuals(state.switchAngle, state.switchConnected);
    if (connected && !wasConnected) {
      if (helpers && helpers.playSound) helpers.playSound('snap');
    } else if (Math.abs(state.switchAngle - lastTickAngle) >= 8) {
      lastTickAngle = state.switchAngle;
      if (helpers && helpers.playSound) helpers.playSound('tick');
    }
    onInteract(Object.assign({}, state));
  }

  bladeG.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragging = true;
    bladeG.style.cursor = 'grabbing';
    if (bladeG.setPointerCapture) bladeG.setPointerCapture(e.pointerId);
    if (helpers && helpers.playSound) helpers.playSound('grab');
  });

  bladeG.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    e.preventDefault();
    applyAngleFromPointer(e);
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    bladeG.style.cursor = 'grab';
    if (bladeG.releasePointerCapture && e.pointerId !== undefined) {
      try { bladeG.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    if (helpers && helpers.playSound) helpers.playSound('release');
    onInteract(Object.assign({}, state));
  };

  bladeG.addEventListener('pointerup', endDrag);
  bladeG.addEventListener('pointercancel', endDrag);

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.switchConnected === true && state.switchAngle <= 5) {
    return {
      isCorrect: true,
      title: 'Ponte Fechada!',
      message: 'Com a lâmina metálica encostada no contato, o trajeto ficou contínuo e as cargas puderam circular até acender a lâmpada.'
    };
  }
  if (state && typeof state.switchAngle === 'number' && state.switchAngle < 38) {
    return {
      isCorrect: false,
      title: 'Ainda Existe um Vão',
      message: 'Observe o espaço entre a lâmina e o terminal. Se ainda restar ar entre eles, as cargas conseguem passar de um lado para o outro?'
    };
  }
  return {
    isCorrect: false,
    title: 'A Passagem Está Aberta',
    message: 'A lâmina metálica continua erguida. O que você precisa fazer com ela para unir os dois terminais de cobre?'
  };
}
    },
    {
      stepId: "step-2-circuito-aberto-vs-fechado",
      stepType: "before_after_slider",
      title: "Aberto versus Fechado",
      pedagogicalIntent: "Diferenciar os termos operacionais circuito aberto (interrompido/desligado) e circuito fechado (contínuo/ligado) através de manipulação tátil.",
      hook: "Na linguagem comum dizemos abrir a torneira para a água correr, mas na eletricidade o significado de aberto é bem diferente.",
      instruction: "Deslize o comparador para a esquerda e para a direita para examinar o que ocorre com o movimento das cargas quando a ponte se levanta.",
      fillBlankTarget: "",
      declarativeConfig: {"beforeLabel": "Circuito Aberto", "afterLabel": "Circuito Fechado", "beforeContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><path d=\"M 78 106 L 78 72 L 214 72 M 266 72 L 402 72 L 402 224 L 275 224 M 78 188 L 78 224 L 205 224\" fill=\"none\" stroke=\"#334155\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"66\" y=\"97\" width=\"24\" height=\"10\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"54\" y=\"106\" width=\"48\" height=\"82\" rx=\"8\" fill=\"#1e293b\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"56\" y=\"108\" width=\"44\" height=\"24\" rx=\"6\" fill=\"#d97706\"/><text x=\"78\" y=\"120\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"17\" font-weight=\"700\">+</text><text x=\"78\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"19\" font-weight=\"700\">−</text><circle cx=\"240\" cy=\"60\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><rect x=\"228\" y=\"80\" width=\"24\" height=\"13\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 233 80 L 233 64 L 237 58 L 240 64 L 243 58 L 247 64 L 247 80\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"115\" cy=\"72\" r=\"5\" fill=\"#64748b\"/><circle cx=\"165\" cy=\"72\" r=\"5\" fill=\"#64748b\"/><circle cx=\"315\" cy=\"72\" r=\"5\" fill=\"#64748b\"/><circle cx=\"365\" cy=\"72\" r=\"5\" fill=\"#64748b\"/><circle cx=\"402\" cy=\"120\" r=\"5\" fill=\"#64748b\"/><circle cx=\"402\" cy=\"174\" r=\"5\" fill=\"#64748b\"/><circle cx=\"340\" cy=\"224\" r=\"5\" fill=\"#64748b\"/><circle cx=\"140\" cy=\"224\" r=\"5\" fill=\"#64748b\"/><rect x=\"214\" y=\"206\" width=\"52\" height=\"30\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><text x=\"240\" y=\"254\" text-anchor=\"middle\" fill=\"#64748b\" font-family=\"system-ui, sans-serif\" font-size=\"15\" font-weight=\"700\">Ar bloqueia</text><g transform=\"translate(205,224) rotate(-38)\"><rect x=\"0\" y=\"-4.5\" width=\"70\" height=\"9\" rx=\"4.5\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"1.5\"/></g><circle cx=\"205\" cy=\"224\" r=\"9\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><circle cx=\"275\" cy=\"224\" r=\"9\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><text x=\"240\" y=\"152\" text-anchor=\"middle\" fill=\"#475569\" font-family=\"system-ui, sans-serif\" font-size=\"17\" font-weight=\"700\">Cargas imóveis</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><path d=\"M 78 106 L 78 72 L 214 72 M 266 72 L 402 72 L 402 224 L 275 224 M 78 188 L 78 224 L 205 224\" fill=\"none\" stroke=\"#334155\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"66\" y=\"97\" width=\"24\" height=\"10\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"54\" y=\"106\" width=\"48\" height=\"82\" rx=\"8\" fill=\"#1e293b\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"56\" y=\"108\" width=\"44\" height=\"24\" rx=\"6\" fill=\"#d97706\"/><text x=\"78\" y=\"120\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"17\" font-weight=\"700\">+</text><text x=\"78\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"19\" font-weight=\"700\">−</text><circle cx=\"240\" cy=\"60\" r=\"36\" fill=\"#fde68a\" opacity=\"0.6\"/><line x1=\"214\" y1=\"39\" x2=\"204\" y2=\"30\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"28\" x2=\"240\" y2=\"16\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"266\" y1=\"39\" x2=\"276\" y2=\"30\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"240\" cy=\"60\" r=\"24\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><rect x=\"228\" y=\"80\" width=\"24\" height=\"13\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 233 80 L 233 64 L 237 58 L 240 64 L 243 58 L 247 64 L 247 80\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"205\" y=\"219.5\" width=\"70\" height=\"9\" rx=\"4.5\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"205\" cy=\"224\" r=\"9\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><circle cx=\"275\" cy=\"224\" r=\"9\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><circle cx=\"115\" cy=\"72\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 134 72 L 152 72 M 147 67 L 153 72 L 147 77\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"175\" cy=\"72\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><circle cx=\"310\" cy=\"72\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 328 72 L 346 72 M 341 67 L 347 72 L 341 77\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"370\" cy=\"72\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><circle cx=\"402\" cy=\"120\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 402 138 L 402 156 M 397 151 L 402 157 L 407 151\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"402\" cy=\"178\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><circle cx=\"342\" cy=\"224\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 324 224 L 306 224 M 311 219 L 305 224 L 311 229\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"240\" cy=\"224\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 176 224 L 158 224 M 163 219 L 157 224 L 163 229\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"134\" cy=\"224\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"240\" y=\"254\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-family=\"system-ui, sans-serif\" font-size=\"15\" font-weight=\"700\">Ponte contínua</text><text x=\"240\" y=\"152\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-family=\"system-ui, sans-serif\" font-size=\"17\" font-weight=\"700\">Fluxo em sincronia</text></svg>"},
      initialState: {"sliderPosition": 50, "minSeen": 50, "maxSeen": 50},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("before_after_slider", {"beforeLabel": "Circuito Aberto", "afterLabel": "Circuito Fechado", "beforeContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><path d=\"M 78 106 L 78 72 L 214 72 M 266 72 L 402 72 L 402 224 L 275 224 M 78 188 L 78 224 L 205 224\" fill=\"none\" stroke=\"#334155\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"66\" y=\"97\" width=\"24\" height=\"10\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"54\" y=\"106\" width=\"48\" height=\"82\" rx=\"8\" fill=\"#1e293b\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"56\" y=\"108\" width=\"44\" height=\"24\" rx=\"6\" fill=\"#d97706\"/><text x=\"78\" y=\"120\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"17\" font-weight=\"700\">+</text><text x=\"78\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"19\" font-weight=\"700\">−</text><circle cx=\"240\" cy=\"60\" r=\"24\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2.5\"/><rect x=\"228\" y=\"80\" width=\"24\" height=\"13\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 233 80 L 233 64 L 237 58 L 240 64 L 243 58 L 247 64 L 247 80\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"115\" cy=\"72\" r=\"5\" fill=\"#64748b\"/><circle cx=\"165\" cy=\"72\" r=\"5\" fill=\"#64748b\"/><circle cx=\"315\" cy=\"72\" r=\"5\" fill=\"#64748b\"/><circle cx=\"365\" cy=\"72\" r=\"5\" fill=\"#64748b\"/><circle cx=\"402\" cy=\"120\" r=\"5\" fill=\"#64748b\"/><circle cx=\"402\" cy=\"174\" r=\"5\" fill=\"#64748b\"/><circle cx=\"340\" cy=\"224\" r=\"5\" fill=\"#64748b\"/><circle cx=\"140\" cy=\"224\" r=\"5\" fill=\"#64748b\"/><rect x=\"214\" y=\"206\" width=\"52\" height=\"30\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><text x=\"240\" y=\"254\" text-anchor=\"middle\" fill=\"#64748b\" font-family=\"system-ui, sans-serif\" font-size=\"15\" font-weight=\"700\">Ar bloqueia</text><g transform=\"translate(205,224) rotate(-38)\"><rect x=\"0\" y=\"-4.5\" width=\"70\" height=\"9\" rx=\"4.5\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"1.5\"/></g><circle cx=\"205\" cy=\"224\" r=\"9\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><circle cx=\"275\" cy=\"224\" r=\"9\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><text x=\"240\" y=\"152\" text-anchor=\"middle\" fill=\"#475569\" font-family=\"system-ui, sans-serif\" font-size=\"17\" font-weight=\"700\">Cargas imóveis</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><path d=\"M 78 106 L 78 72 L 214 72 M 266 72 L 402 72 L 402 224 L 275 224 M 78 188 L 78 224 L 205 224\" fill=\"none\" stroke=\"#334155\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"66\" y=\"97\" width=\"24\" height=\"10\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"54\" y=\"106\" width=\"48\" height=\"82\" rx=\"8\" fill=\"#1e293b\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"56\" y=\"108\" width=\"44\" height=\"24\" rx=\"6\" fill=\"#d97706\"/><text x=\"78\" y=\"120\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"17\" font-weight=\"700\">+</text><text x=\"78\" y=\"172\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"19\" font-weight=\"700\">−</text><circle cx=\"240\" cy=\"60\" r=\"36\" fill=\"#fde68a\" opacity=\"0.6\"/><line x1=\"214\" y1=\"39\" x2=\"204\" y2=\"30\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"28\" x2=\"240\" y2=\"16\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"266\" y1=\"39\" x2=\"276\" y2=\"30\" stroke=\"#f59e0b\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"240\" cy=\"60\" r=\"24\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><rect x=\"228\" y=\"80\" width=\"24\" height=\"13\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 233 80 L 233 64 L 237 58 L 240 64 L 243 58 L 247 64 L 247 80\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"205\" y=\"219.5\" width=\"70\" height=\"9\" rx=\"4.5\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><circle cx=\"205\" cy=\"224\" r=\"9\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><circle cx=\"275\" cy=\"224\" r=\"9\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2\"/><circle cx=\"115\" cy=\"72\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 134 72 L 152 72 M 147 67 L 153 72 L 147 77\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"175\" cy=\"72\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><circle cx=\"310\" cy=\"72\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 328 72 L 346 72 M 341 67 L 347 72 L 341 77\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"370\" cy=\"72\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><circle cx=\"402\" cy=\"120\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 402 138 L 402 156 M 397 151 L 402 157 L 407 151\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"402\" cy=\"178\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><circle cx=\"342\" cy=\"224\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 324 224 L 306 224 M 311 219 L 305 224 L 311 229\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"240\" cy=\"224\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><path d=\"M 176 224 L 158 224 M 163 219 L 157 224 L 163 229\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"134\" cy=\"224\" r=\"5.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><text x=\"240\" y=\"254\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-family=\"system-ui, sans-serif\" font-size=\"15\" font-weight=\"700\">Ponte contínua</text><text x=\"240\" y=\"152\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-family=\"system-ui, sans-serif\" font-size=\"17\" font-weight=\"700\">Fluxo em sincronia</text></svg>"}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (state && state.minSeen <= 30 && state.maxSeen >= 70) {
    return {
      isCorrect: true,
      title: 'Diferença Observada!',
      message: 'Quando a ponte se ergue, o fluxo para em todo o circuito ao mesmo tempo. Ao abaixá-la, todas as cargas voltam a circular juntas.'
    };
  }
  if (state && (state.minSeen <= 30 || state.maxSeen >= 70)) {
    return {
      isCorrect: false,
      title: 'Explore o Outro Lado',
      message: 'Você já examinou um dos estados do circuito. Agora deslize o comparador até o lado oposto para ver o contraste completo.'
    };
  }
  return {
    isCorrect: false,
    title: 'Compare os Dois Estados',
    message: 'Deslize o divisor vertical para a esquerda e para a direita para observar o comportamento das cargas nos dois cenários.'
  };
}
    },
    {
      stepId: "step-3-posicao-do-interruptor",
      stepType: "svg_interactive",
      title: "O Lugar da Chave",
      pedagogicalIntent: "Compreender que em um caminho simples de laço único, a posição do interruptor não altera seu controle: interromper qualquer ponto interrompe o fluxo no circuito inteiro.",
      hook: "Será que o interruptor só funciona se estiver posicionado exatamente antes da lâmpada?",
      instruction: "Mova o bloco do interruptor para o encaixe localizado depois da lâmpada e feche a chave.",
      fillBlankTarget: "",
      initialState: {"switchPosition": "slot-A", "switchClosed": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => {
    const n = document.createElementNS(svgNS, tag);
    if (attrs) Object.keys(attrs).forEach(k => n.setAttribute(k, attrs[k]));
    return n;
  };

  const svg = el('svg', { viewBox: '0 0 480 280', width: '100%' });
  svg.style.maxWidth = '520px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const slots = {
    'slot-A': { x: 146, y: 76, label: 'Posição A', ly: 118 },
    'slot-B': { x: 334, y: 76, label: 'Posição B', ly: 118 },
    'slot-C': { x: 240, y: 218, label: 'Posição C', ly: 258 }
  };

  // Circuito retangular com fios cinza ardósia
  const wirePath = el('path', {
    d: 'M 68 104 L 68 76 L 216 76 M 264 76 L 414 76 L 414 218 L 68 218 L 68 188',
    fill: 'none', stroke: '#334155', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  svg.appendChild(wirePath);

  // Bateria de 1,5V à esquerda
  const battG = el('g');
  battG.appendChild(el('rect', { x: '56', y: '95', width: '24', height: '10', rx: '3', fill: '#cbd5e1', stroke: '#475569', 'stroke-width': '2' }));
  battG.appendChild(el('rect', { x: '44', y: '104', width: '48', height: '84', rx: '8', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2' }));
  battG.appendChild(el('rect', { x: '46', y: '106', width: '44', height: '22', rx: '6', fill: '#d97706' }));
  const pTxt = el('text', { x: '68', y: '117', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-family': 'system-ui, sans-serif', 'font-size': '16', 'font-weight': '700' });
  pTxt.textContent = '+';
  const vTxt = el('text', { x: '68', y: '148', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#f8fafc', 'font-family': 'system-ui, sans-serif', 'font-size': '12', 'font-weight': '700' });
  vTxt.textContent = '1,5 V';
  const mTxt = el('text', { x: '68', y: '174', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-family': 'system-ui, sans-serif', 'font-size': '18', 'font-weight': '700' });
  mTxt.textContent = '−';
  battG.appendChild(pTxt);
  battG.appendChild(vTxt);
  battG.appendChild(mTxt);
  svg.appendChild(battG);

  // Lâmpada no topo centro
  const lampG = el('g');
  const glowHalo = el('circle', { cx: '240', cy: '60', r: '34', fill: '#fde68a', opacity: '0' });
  lampG.appendChild(glowHalo);
  const raysG = el('g', { opacity: '0' });
  [-140, -90, -40].forEach(a => {
    const rad = (a * Math.PI) / 180;
    raysG.appendChild(el('line', {
      x1: String(240 + Math.cos(rad) * 30),
      y1: String(58 + Math.sin(rad) * 30),
      x2: String(240 + Math.cos(rad) * 41),
      y2: String(58 + Math.sin(rad) * 41),
      stroke: '#f59e0b', 'stroke-width': '3', 'stroke-linecap': 'round'
    }));
  });
  lampG.appendChild(raysG);
  const bulb = el('circle', { cx: '240', cy: '58', r: '22', fill: '#f8fafc', stroke: '#64748b', 'stroke-width': '2.5' });
  lampG.appendChild(bulb);
  lampG.appendChild(el('rect', { x: '229', y: '76', width: '22', height: '13', rx: '4', fill: '#94a3b8', stroke: '#475569', 'stroke-width': '2' }));
  const filament = el('path', {
    d: 'M 234 76 L 234 62 L 238 56 L 240 62 L 242 56 L 246 62 L 246 76',
    fill: 'none', stroke: '#64748b', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  lampG.appendChild(filament);
  svg.appendChild(lampG);

  // Desenho dos três soquetes de encaixe
  const slotBoxes = {};
  Object.keys(slots).forEach(id => {
    const s = slots[id];
    const sg = el('g', { style: 'cursor: pointer;' });
    const box = el('rect', {
      x: String(s.x - 40), y: String(s.y - 24), width: '80', height: '48', rx: '10',
      fill: '#f8fafc', stroke: '#94a3b8', 'stroke-width': '2', 'stroke-dasharray': '6,4'
    });
    const wireBridge = el('line', {
      x1: String(s.x - 40), y1: String(s.y), x2: String(s.x + 40), y2: String(s.y),
      stroke: '#334155', 'stroke-width': '5'
    });
    const lbl = el('text', {
      x: String(s.x), y: String(s.ly), 'text-anchor': 'middle',
      fill: '#475569', 'font-family': 'system-ui, sans-serif', 'font-size': '14', 'font-weight': '700'
    });
    lbl.textContent = s.label;
    sg.appendChild(box);
    sg.appendChild(wireBridge);
    svg.appendChild(sg);
    svg.appendChild(lbl);
    slotBoxes[id] = box;

    sg.addEventListener('click', () => {
      if (state.switchPosition !== id) {
        state.switchPosition = id;
        if (dragApi && dragApi.snapTo) dragApi.snapTo(s.x, s.y, 180);
        else moduleG.setAttribute('transform', 'translate(' + s.x + ',' + s.y + ')');
        if (helpers && helpers.playSound) helpers.playSound('snap');
        updateVisuals();
        onInteract(Object.assign({}, state));
      }
    });
  });

  // Módulo móvel do interruptor
  const moduleG = el('g', { style: 'cursor: grab;' });
  moduleG.appendChild(el('rect', { x: '-38', y: '-22', width: '76', height: '44', rx: '10', fill: '#0f172a', opacity: '0.12', transform: 'translate(2, 4)' }));
  const modBody = el('rect', { x: '-38', y: '-22', width: '76', height: '44', rx: '10', fill: '#ffffff', stroke: '#2563eb', 'stroke-width': '2.5' });
  moduleG.appendChild(modBody);
  // Linhas de ligação laterais do módulo
  moduleG.appendChild(el('line', { x1: '-38', y1: '4', x2: '-22', y2: '4', stroke: '#334155', 'stroke-width': '4' }));
  moduleG.appendChild(el('line', { x1: '22', y1: '4', x2: '38', y2: '4', stroke: '#334155', 'stroke-width': '4' }));
  // Lâmina interna do módulo
  const modBladeG = el('g');
  modBladeG.appendChild(el('rect', { x: '0', y: '-3.5', width: '44', height: '7', rx: '3.5', fill: '#475569' }));
  modBladeG.appendChild(el('circle', { cx: '44', cy: '0', r: '7', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2' }));
  moduleG.appendChild(modBladeG);
  // Terminais de cobre do módulo
  moduleG.appendChild(el('circle', { cx: '-22', cy: '4', r: '6', fill: '#d97706', stroke: '#92400e', 'stroke-width': '1.5' }));
  moduleG.appendChild(el('circle', { cx: '22', cy: '4', r: '6', fill: '#d97706', stroke: '#92400e', 'stroke-width': '1.5' }));
  // Alça invisível generosa para toque
  moduleG.appendChild(el('rect', { x: '-44', y: '-30', width: '88', height: '60', rx: '12', fill: 'transparent' }));
  svg.appendChild(moduleG);

  if (!state.switchPosition || !slots[state.switchPosition]) state.switchPosition = 'slot-A';
  if (typeof state.switchClosed !== 'boolean') state.switchClosed = false;

  let currentX = slots[state.switchPosition].x;
  let currentY = slots[state.switchPosition].y;
  let isDraggingActive = false;
  let dragStartPos = null;
  let maxDragDist = 0;

  function updateVisuals(hoverSlotId) {
    const closed = state.switchClosed === true && !isDraggingActive;
    modBladeG.setAttribute('transform', 'translate(-22, 4) rotate(' + (state.switchClosed ? '0' : '-36') + ')');
    if (closed) {
      bulb.setAttribute('fill', '#fef3c7');
      bulb.setAttribute('stroke', '#f59e0b');
      filament.setAttribute('stroke', '#f59e0b');
      glowHalo.setAttribute('opacity', '0.55');
      raysG.setAttribute('opacity', '1');
    } else {
      bulb.setAttribute('fill', '#f8fafc');
      bulb.setAttribute('stroke', '#64748b');
      filament.setAttribute('stroke', '#64748b');
      glowHalo.setAttribute('opacity', '0');
      raysG.setAttribute('opacity', '0');
    }
    Object.keys(slotBoxes).forEach(id => {
      const box = slotBoxes[id];
      if (hoverSlotId === id) {
        box.setAttribute('fill', '#eff6ff');
        box.setAttribute('stroke', '#2563eb');
      } else {
        box.setAttribute('fill', '#f8fafc');
        box.setAttribute('stroke', '#94a3b8');
      }
    });
  }

  moduleG.setAttribute('transform', 'translate(' + currentX + ',' + currentY + ')');
  updateVisuals(null);

  function findNearestSlot(x, y) {
    let bestId = null;
    let bestDist = Infinity;
    Object.keys(slots).forEach(id => {
      const d = Math.hypot(x - slots[id].x, y - slots[id].y);
      if (d < bestDist) {
        bestDist = d;
        bestId = id;
      }
    });
    return bestDist <= 95 ? bestId : null;
  }

  const dragApi = helpers.makeDraggable(moduleG, {
    svg: svg,
    bounds: { minX: 90, maxX: 390, minY: 42, maxY: 238 },
    getPos: () => ({ x: currentX, y: currentY }),
    setPos: (x, y) => {
      currentX = x;
      currentY = y;
      moduleG.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    },
    onMove: (pos) => {
      if (!dragStartPos) {
        dragStartPos = { x: slots[state.switchPosition].x, y: slots[state.switchPosition].y };
        maxDragDist = 0;
      }
      const dist = Math.hypot(pos.x - dragStartPos.x, pos.y - dragStartPos.y);
      if (dist > maxDragDist) maxDragDist = dist;
      isDraggingActive = maxDragDist >= 10;
      const near = findNearestSlot(pos.x, pos.y);
      updateVisuals(near);
    },
    onEnd: (pos, meta) => {
      const wasClick = (meta && meta.wasDragged === false) || maxDragDist < 10;
      dragStartPos = null;
      maxDragDist = 0;
      isDraggingActive = false;
      if (wasClick) {
        state.switchClosed = !state.switchClosed;
        const home = slots[state.switchPosition];
        currentX = home.x;
        currentY = home.y;
        moduleG.setAttribute('transform', 'translate(' + currentX + ',' + currentY + ')');
        if (helpers && helpers.playSound) helpers.playSound(state.switchClosed ? 'snap' : 'click');
      } else {
        const near = findNearestSlot(pos.x, pos.y);
        if (near) {
          state.switchPosition = near;
          if (helpers && helpers.playSound) helpers.playSound('snap');
        } else {
          if (helpers && helpers.playSound) helpers.playSound('release');
        }
        const dest = slots[state.switchPosition];
        currentX = dest.x;
        currentY = dest.y;
        if (dragApi && dragApi.snapTo) dragApi.snapTo(dest.x, dest.y, 160);
        else moduleG.setAttribute('transform', 'translate(' + dest.x + ',' + dest.y + ')');
      }
      updateVisuals(null);
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.switchPosition === 'slot-B' && state.switchClosed === true) {
    return {
      isCorrect: true,
      title: 'A Posição Não Impede o Controle!',
      message: 'Mesmo instalado depois da lâmpada, o interruptor comanda o circuito inteiro porque todas as cargas circulam juntas em um caminho fechado.'
    };
  }
  if (state && state.switchPosition === 'slot-B' && !state.switchClosed) {
    return {
      isCorrect: false,
      title: 'Lembre-se da Ponte',
      message: 'O interruptor já está na nova posição, mas a haste ainda está levantada. O que precisa acontecer entre os dois terminais para a corrente passar?'
    };
  }
  return {
    isCorrect: false,
    title: 'Observe o Encaixe',
    message: 'Veja em qual soquete o bloco do interruptor está agora. Qual encaixe fica localizado logo depois da lâmpada no circuito?'
  };
}
    },
    {
      stepId: "step-4-desconstruindo-o-vazamento",
      stepType: "multiple_choice",
      title: "Para Onde Vão as Cargas?",
      pedagogicalIntent: "Desconstruir a concepção incorreta de que as cargas elétricas se acumulam ou vazam pela ponta do fio quando a chave é aberta.",
      hook: "Se você cortar um cano de água, a água jorra pelo buraco. O que acontece com a eletricidade quando você ergue a lâmina do interruptor?",
      instruction: "Selecione a explicação que descreve com precisão o que ocorre no fio assim que a chave se abre.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 200\" width=\"100%\" style=\"max-width:480px;display:block;margin:0 auto;\"><rect x=\"28\" y=\"122\" width=\"136\" height=\"28\" rx=\"6\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"3\"/><rect x=\"316\" y=\"122\" width=\"136\" height=\"28\" rx=\"6\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"3\"/><rect x=\"210\" y=\"96\" width=\"84\" height=\"66\" rx=\"12\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><text x=\"252\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#64748b\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"700\">Ar</text><g transform=\"translate(172,136) rotate(-36)\"><rect x=\"0\" y=\"-11\" width=\"108\" height=\"22\" rx=\"8\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"3\"/><circle cx=\"38\" cy=\"0\" r=\"7.5\" fill=\"#2563eb\"/><text x=\"38\" y=\"0\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\">−</text><circle cx=\"74\" cy=\"0\" r=\"7.5\" fill=\"#2563eb\"/><text x=\"74\" y=\"0\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\">−</text></g><circle cx=\"172\" cy=\"136\" r=\"15\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2.5\"/><circle cx=\"312\" cy=\"136\" r=\"15\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2.5\"/><circle cx=\"62\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"62\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"102\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"102\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"140\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"140\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"348\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"348\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"388\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"388\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"426\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"426\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text></svg>", "options": [{"id": "opt-1", "text": "As cargas continuam presas dentro do metal dos fios, mas simplesmente param de circular."}, {"id": "opt-2", "text": "As cargas escorrem pela ponta da lâmina e se perdem no ar ao redor."}, {"id": "opt-3", "text": "A lâmpada continua gastando as cargas que já estavam acumuladas dentro do filamento."}, {"id": "opt-4", "text": "Todas as cargas do circuito são puxadas de volta para dentro da bateria instantaneamente."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"svg": "<svg viewBox=\"0 0 480 200\" width=\"100%\" style=\"max-width:480px;display:block;margin:0 auto;\"><rect x=\"28\" y=\"122\" width=\"136\" height=\"28\" rx=\"6\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"3\"/><rect x=\"316\" y=\"122\" width=\"136\" height=\"28\" rx=\"6\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"3\"/><rect x=\"210\" y=\"96\" width=\"84\" height=\"66\" rx=\"12\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/><text x=\"252\" y=\"134\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#64748b\" font-family=\"system-ui, sans-serif\" font-size=\"18\" font-weight=\"700\">Ar</text><g transform=\"translate(172,136) rotate(-36)\"><rect x=\"0\" y=\"-11\" width=\"108\" height=\"22\" rx=\"8\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"3\"/><circle cx=\"38\" cy=\"0\" r=\"7.5\" fill=\"#2563eb\"/><text x=\"38\" y=\"0\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\">−</text><circle cx=\"74\" cy=\"0\" r=\"7.5\" fill=\"#2563eb\"/><text x=\"74\" y=\"0\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"13\" font-weight=\"700\">−</text></g><circle cx=\"172\" cy=\"136\" r=\"15\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2.5\"/><circle cx=\"312\" cy=\"136\" r=\"15\" fill=\"#d97706\" stroke=\"#92400e\" stroke-width=\"2.5\"/><circle cx=\"62\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"62\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"102\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"102\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"140\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"140\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"348\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"348\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"388\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"388\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text><circle cx=\"426\" cy=\"136\" r=\"8\" fill=\"#2563eb\"/><text x=\"426\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, sans-serif\" font-size=\"14\" font-weight=\"700\">−</text></svg>", "options": [{"id": "opt-1", "text": "As cargas continuam presas dentro do metal dos fios, mas simplesmente param de circular."}, {"id": "opt-2", "text": "As cargas escorrem pela ponta da lâmina e se perdem no ar ao redor."}, {"id": "opt-3", "text": "A lâmpada continua gastando as cargas que já estavam acumuladas dentro do filamento."}, {"id": "opt-4", "text": "Todas as cargas do circuito são puxadas de volta para dentro da bateria instantaneamente."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: 'Selecione uma Opção',
      message: 'Escolha uma das alternativas acima para verificar seu raciocínio.'
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: true,
      title: 'Dedução Precisa!',
      message: 'Exato! As cargas fazem parte do próprio metal dos fios. Sem uma ponte fechada, o ar bloqueia a passagem e elas apenas ficam imóveis no lugar.'
    };
  }
  if (state.selectedOption === 'opt-2') {
    return {
      isCorrect: false,
      title: 'O Ar Funciona como Parede',
      message: 'Na eletricidade comum de pilhas, o ar atua como uma barreira quase intransponível. As cargas não conseguem saltar livremente para fora do metal como água saindo de uma mangueira.'
    };
  }
  if (state.selectedOption === 'opt-4') {
    return {
      isCorrect: false,
      title: 'As Cargas Já Estão nos Fios',
      message: 'Lembre-se de que os fios sempre possuem suas próprias cargas. A bateria apenas empurra o conjunto; ela não suga de volta as partículas que formam a estrutura do cobre.'
    };
  }
  return {
    isCorrect: false,
    title: 'A Lâmpada Precisa de Fluxo',
    message: 'Reflita sobre o que vimos no comparador: quando a ponte abre, o filamento continua brilhando com cargas paradas ou todo o movimento cessa imediatamente?'
  };
}
    },
    {
      stepId: "step-5-controle-independente",
      stepType: "svg_interactive",
      title: "Duas Pontes, Duas Lâmpadas",
      pedagogicalIntent: "Consolidar a função da ponte móvel aplicando-a para controlar dois caminhos distintos alimentados pela mesma bateria.",
      hook: "Em uma casa, apagar a luz da cozinha não apaga a da sala. Como organizar as pontes para que cada lâmpada tenha seu próprio controle?",
      instruction: "Feche apenas a ponte que comanda a lâmpada amarela, mantendo a lâmpada azul apagada.",
      fillBlankTarget: "",
      initialState: {"switch1Closed": false, "switch2Closed": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => {
    const n = document.createElementNS(svgNS, tag);
    if (attrs) Object.keys(attrs).forEach(k => n.setAttribute(k, attrs[k]));
    return n;
  };

  const svg = el('svg', { viewBox: '0 0 480 280', width: '100%' });
  svg.style.maxWidth = '520px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  // Fios do circuito ramificado em paralelo (sem cruzamentos)
  const wires = el('path', {
    d: 'M 64 96 L 64 74 L 166 74 M 232 74 L 303 74 M 349 74 L 418 74 L 418 248 L 64 248 L 64 186 M 118 74 L 118 190 L 166 190 M 232 190 L 303 190 M 349 190 L 418 190',
    fill: 'none', stroke: '#334155', 'stroke-width': '5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  svg.appendChild(wires);

  // Nós de derivação
  svg.appendChild(el('circle', { cx: '118', cy: '74', r: '5', fill: '#334155' }));
  svg.appendChild(el('circle', { cx: '418', cy: '190', r: '5', fill: '#334155' }));

  // Bateria à esquerda
  const battG = el('g');
  battG.appendChild(el('rect', { x: '52', y: '88', width: '24', height: '10', rx: '3', fill: '#cbd5e1', stroke: '#475569', 'stroke-width': '2' }));
  battG.appendChild(el('rect', { x: '40', y: '97', width: '48', height: '89', rx: '8', fill: '#1e293b', stroke: '#0f172a', 'stroke-width': '2' }));
  battG.appendChild(el('rect', { x: '42', y: '99', width: '44', height: '24', rx: '6', fill: '#d97706' }));
  const plusT = el('text', { x: '64', y: '111', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-family': 'system-ui, sans-serif', 'font-size': '17', 'font-weight': '700' });
  plusT.textContent = '+';
  const minusT = el('text', { x: '64', y: '168', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-family': 'system-ui, sans-serif', 'font-size': '19', 'font-weight': '700' });
  minusT.textContent = '−';
  battG.appendChild(plusT);
  battG.appendChild(minusT);
  svg.appendChild(battG);

  function createColoredLamp(cx, cy, theme) {
    const g = el('g');
    const halo = el('circle', { cx: String(cx), cy: String(cy - 14), r: '34', fill: theme.halo, opacity: '0' });
    const rays = el('g', { opacity: '0' });
    [-145, -90, -35].forEach(a => {
      const rad = (a * Math.PI) / 180;
      rays.appendChild(el('line', {
        x1: String(cx + Math.cos(rad) * 28),
        y1: String((cy - 14) + Math.sin(rad) * 28),
        x2: String(cx + Math.cos(rad) * 39),
        y2: String((cy - 14) + Math.sin(rad) * 39),
        stroke: theme.ray, 'stroke-width': '3', 'stroke-linecap': 'round'
      }));
    });
    const bulb = el('circle', { cx: String(cx), cy: String(cy - 14), r: '22', fill: theme.offFill, stroke: theme.offStroke, 'stroke-width': '2.5' });
    const base = el('rect', { x: String(cx - 11), y: String(cy + 4), width: '22', height: '13', rx: '4', fill: '#94a3b8', stroke: '#475569', 'stroke-width': '2' });
    const fil = el('path', {
      d: 'M ' + (cx - 6) + ' ' + (cy + 4) + ' L ' + (cx - 6) + ' ' + (cy - 10) + ' L ' + (cx - 2) + ' ' + (cy - 16) + ' L ' + cx + ' ' + (cy - 10) + ' L ' + (cx + 2) + ' ' + (cy - 16) + ' L ' + (cx + 6) + ' ' + (cy - 10) + ' L ' + (cx + 6) + ' ' + (cy + 4),
      fill: 'none', stroke: '#64748b', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    });
    g.appendChild(halo);
    g.appendChild(rays);
    g.appendChild(bulb);
    g.appendChild(base);
    g.appendChild(fil);
    svg.appendChild(g);
    return {
      setLit: (lit) => {
        bulb.setAttribute('fill', lit ? theme.onFill : theme.offFill);
        bulb.setAttribute('stroke', lit ? theme.onStroke : theme.offStroke);
        fil.setAttribute('stroke', lit ? theme.onFil : '#64748b');
        halo.setAttribute('opacity', lit ? '0.6' : '0');
        rays.setAttribute('opacity', lit ? '1' : '0');
      }
    };
  }

  const yellowLamp = createColoredLamp(326, 74, {
    offFill: '#fefce8', offStroke: '#ca8a04', onFill: '#fde047', onStroke: '#d97706', onFil: '#b45309', halo: '#fef08a', ray: '#f59e0b'
  });
  const blueLamp = createColoredLamp(326, 190, {
    offFill: '#eff6ff', offStroke: '#2563eb', onFill: '#93c5fd', onStroke: '#1d4ed8', onFil: '#1e40af', halo: '#bfdbfe', ray: '#3b82f6'
  });

  function createInteractiveSwitch(pivotX, pivotY, labelText, stateKey) {
    const group = el('g', { style: 'cursor: pointer;' });
    const touchRect = el('rect', { x: String(pivotX - 16), y: String(pivotY - 46), width: '98', height: '70', rx: '12', fill: 'transparent' });
    const bladeG = el('g');
    bladeG.appendChild(el('rect', { x: '0', y: '-4.5', width: '66', height: '9', rx: '4.5', fill: '#475569', stroke: '#1e293b', 'stroke-width': '1.5' }));
    bladeG.appendChild(el('circle', { cx: '66', cy: '0', r: '18', fill: '#2563eb', opacity: '0.16' }));
    bladeG.appendChild(el('circle', { cx: '66', cy: '0', r: '11', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2' }));

    group.appendChild(el('circle', { cx: String(pivotX + 66), cy: String(pivotY), r: '8.5', fill: '#d97706', stroke: '#92400e', 'stroke-width': '2' }));
    group.appendChild(bladeG);
    group.appendChild(el('circle', { cx: String(pivotX), cy: String(pivotY), r: '8.5', fill: '#d97706', stroke: '#92400e', 'stroke-width': '2' }));
    group.appendChild(touchRect);

    const lbl = el('text', {
      x: String(pivotX + 33), y: String(pivotY + 28), 'text-anchor': 'middle',
      fill: '#475569', 'font-family': 'system-ui, sans-serif', 'font-size': '14', 'font-weight': '700'
    });
    lbl.textContent = labelText;
    svg.appendChild(group);
    svg.appendChild(lbl);

    let active = false;
    let startY = 0;
    let dragged = false;

    function getSvgY(evt) {
      const ctm = svg.getScreenCTM();
      if (!ctm) return pivotY;
      const pt = svg.createSVGPoint();
      pt.x = evt.clientX;
      pt.y = evt.clientY;
      return pt.matrixTransform(ctm.inverse()).y;
    }

    group.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      active = true;
      dragged = false;
      startY = getSvgY(e);
      if (group.setPointerCapture) group.setPointerCapture(e.pointerId);
      if (helpers && helpers.playSound) helpers.playSound('grab');
    });

    group.addEventListener('pointermove', (e) => {
      if (!active) return;
      e.preventDefault();
      const cy = getSvgY(e);
      if (Math.abs(cy - startY) > 10) {
        dragged = true;
        const shouldClose = cy >= pivotY - 12;
        if (state[stateKey] !== shouldClose) {
          state[stateKey] = shouldClose;
          if (helpers && helpers.playSound) helpers.playSound(shouldClose ? 'snap' : 'release');
          updateAll();
          onInteract(Object.assign({}, state));
        }
      }
    });

    const finish = (e) => {
      if (!active) return;
      active = false;
      if (group.releasePointerCapture && e.pointerId !== undefined) {
        try { group.releasePointerCapture(e.pointerId); } catch (err) {}
      }
      if (!dragged) {
        state[stateKey] = !state[stateKey];
        if (helpers && helpers.playSound) helpers.playSound(state[stateKey] ? 'snap' : 'click');
        updateAll();
        onInteract(Object.assign({}, state));
      }
    };

    group.addEventListener('pointerup', finish);
    group.addEventListener('pointercancel', finish);

    return {
      renderAngle: (closed) => {
        bladeG.setAttribute('transform', 'translate(' + pivotX + ',' + pivotY + ') rotate(' + (closed ? '0' : '-38') + ')');
      }
    };
  }

  const sw1 = createInteractiveSwitch(166, 74, 'Chave 1', 'switch1Closed');
  const sw2 = createInteractiveSwitch(166, 190, 'Chave 2', 'switch2Closed');

  if (typeof state.switch1Closed !== 'boolean') state.switch1Closed = false;
  if (typeof state.switch2Closed !== 'boolean') state.switch2Closed = false;

  function updateAll() {
    sw1.renderAngle(state.switch1Closed);
    sw2.renderAngle(state.switch2Closed);
    yellowLamp.setLit(state.switch1Closed === true);
    blueLamp.setLit(state.switch2Closed === true);
  }

  updateAll();
  containerEl.appendChild(svg);
},
      validate: function(state) {
  const s1 = state && state.switch1Closed === true;
  const s2 = state && state.switch2Closed === true;
  if (s1 && !s2) {
    return {
      isCorrect: true,
      title: 'Controle Independente!',
      message: 'Muito bem! Como os dois ramos oferecem caminhos separados a partir da bateria, fechar apenas a Chave 1 libera a circulação somente na lâmpada amarela.'
    };
  }
  if (s1 && s2) {
    return {
      isCorrect: false,
      title: 'Observe a Meta',
      message: 'Você fechou as duas pontes, de modo que ambos os caminhos ficaram contínuos. Como deixar a passagem liberada apenas para a lâmpada amarela?'
    };
  }
  if (!s1 && s2) {
    return {
      isCorrect: false,
      title: 'Siga o Trajeto do Fio',
      message: 'Acompanhe visualmente para qual lâmpada o fio da chave fechada se dirige. Essa é a lâmpada que você deseja acender?'
    };
  }
  return {
    isCorrect: false,
    title: 'Nenhuma Ponte Fechada',
    message: 'As duas chaves ainda estão levantadas. Acompanhe os fios desde a bateria e escolha qual ponte comanda a lâmpada amarela.'
  };
}
    }
  ]
};
