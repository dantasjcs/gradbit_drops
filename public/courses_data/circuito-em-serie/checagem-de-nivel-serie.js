/**
 * Módulo de Lição Interativa: Checagem de Nível: O Enigma da Fila Indiana
 * Curso: circuito-em-serie
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-serie",
  lessonId: "checagem-de-nivel-serie",
  title: "Checagem de Nível: O Enigma da Fila Indiana",
  description: "Supere quebra-cabeças de pisca-piscas antigos e teste seu domínio sobre a corrente e o empurrão em circuitos em série.",
  steps: [
    {
      stepId: "step-1-o-misterio-do-pisca-pisca",
      stepType: "conceptual_screen",
      title: "O Mistério das Luzes Apagadas",
      pedagogicalIntent: "Conectar a experiência prática das lições anteriores a um problema clássico do cotidiano: o apagão completo de cordões de luz antigos quando apenas uma lâmpada queima.",
      hook: "Você pendura o cordão de luzes na árvore de Natal, coloca o plugue na tomada e nenhuma lâmpada acende por causa de um único defeito.",
      instruction: "Nas árvores de Natal antigas, dezenas de lâmpadas dividiam um único fio contínuo. Se o filamento de uma quebrar, todo o caminho se abre.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0b1329\" rx=\"16\"/><path d=\"M250 40 L285 100 L265 100 L300 160 L275 160 L320 230 L180 230 L225 160 L200 160 L235 100 L215 100 Z\" fill=\"#142542\" opacity=\"0.7\"/><path d=\"M40 180 Q100 230 160 170 T280 180 T400 170 T460 200\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"4\" stroke-linecap=\"round\"/><g transform=\"translate(80, 195)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M-5 -2 L0 5 L5 -2\" stroke=\"#94a3b8\" stroke-width=\"1.5\" fill=\"none\"/><rect x=\" -5\" y=\"-12\" width=\"10\" height=\"8\" fill=\"#94a3b8\" rx=\"2\"/></g><g transform=\"translate(160, 170)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M-5 -2 L0 5 L5 -2\" stroke=\"#94a3b8\" stroke-width=\"1.5\" fill=\"none\"/><rect x=\" -5\" y=\"-12\" width=\"10\" height=\"8\" fill=\"#94a3b8\" rx=\"2\"/></g><g transform=\"translate(250, 182)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#1e293b\" stroke=\"#f87171\" stroke-width=\"2.5\"/><circle cx=\"0\" cy=\"0\" r=\"38\" fill=\"#0f172a\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><line x1=\"-14\" y1=\"0\" x2=\"-4\" y2=\"0\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"4\" y1=\"0\" x2=\"14\" y2=\"0\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"0\" r=\"3\" fill=\"#ef4444\" opacity=\"0.3\"/><text x=\"0\" y=\"22\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\" font-weight=\"700\">FILAMENTO PARTIDO</text></g><g transform=\"translate(340, 172)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M-5 -2 L0 5 L5 -2\" stroke=\"#94a3b8\" stroke-width=\"1.5\" fill=\"none\"/><rect x=\" -5\" y=\"-12\" width=\"10\" height=\"8\" fill=\"#94a3b8\" rx=\"2\"/></g><g transform=\"translate(420, 185)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M-5 -2 L0 5 L5 -2\" stroke=\"#94a3b8\" stroke-width=\"1.5\" fill=\"none\"/><rect x=\" -5\" y=\"-12\" width=\"10\" height=\"8\" fill=\"#94a3b8\" rx=\"2\"/></g><rect x=\"80\" y=\"260\" width=\"340\" height=\"38\" rx=\"10\" fill=\"#1e293b\" stroke=\"#334155\"/><text x=\"250\" y=\"284\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"600\">Circuito Aberto: nenhuma carga consegue atravessar</text></svg>", "quote": "Nas árvores de Natal antigas, dezenas de lâmpadas dividiam um único fio contínuo. Se o filamento de apenas uma quebrar, todo o caminho se abre e a corrente para por completo."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0b1329\" rx=\"16\"/><path d=\"M250 40 L285 100 L265 100 L300 160 L275 160 L320 230 L180 230 L225 160 L200 160 L235 100 L215 100 Z\" fill=\"#142542\" opacity=\"0.7\"/><path d=\"M40 180 Q100 230 160 170 T280 180 T400 170 T460 200\" fill=\"none\" stroke=\"#15803d\" stroke-width=\"4\" stroke-linecap=\"round\"/><g transform=\"translate(80, 195)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M-5 -2 L0 5 L5 -2\" stroke=\"#94a3b8\" stroke-width=\"1.5\" fill=\"none\"/><rect x=\" -5\" y=\"-12\" width=\"10\" height=\"8\" fill=\"#94a3b8\" rx=\"2\"/></g><g transform=\"translate(160, 170)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M-5 -2 L0 5 L5 -2\" stroke=\"#94a3b8\" stroke-width=\"1.5\" fill=\"none\"/><rect x=\" -5\" y=\"-12\" width=\"10\" height=\"8\" fill=\"#94a3b8\" rx=\"2\"/></g><g transform=\"translate(250, 182)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#1e293b\" stroke=\"#f87171\" stroke-width=\"2.5\"/><circle cx=\"0\" cy=\"0\" r=\"38\" fill=\"#0f172a\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><line x1=\"-14\" y1=\"0\" x2=\"-4\" y2=\"0\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"4\" y1=\"0\" x2=\"14\" y2=\"0\" stroke=\"#ef4444\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"0\" cy=\"0\" r=\"3\" fill=\"#ef4444\" opacity=\"0.3\"/><text x=\"0\" y=\"22\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"10\" font-weight=\"700\">FILAMENTO PARTIDO</text></g><g transform=\"translate(340, 172)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M-5 -2 L0 5 L5 -2\" stroke=\"#94a3b8\" stroke-width=\"1.5\" fill=\"none\"/><rect x=\" -5\" y=\"-12\" width=\"10\" height=\"8\" fill=\"#94a3b8\" rx=\"2\"/></g><g transform=\"translate(420, 185)\"><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M-5 -2 L0 5 L5 -2\" stroke=\"#94a3b8\" stroke-width=\"1.5\" fill=\"none\"/><rect x=\" -5\" y=\"-12\" width=\"10\" height=\"8\" fill=\"#94a3b8\" rx=\"2\"/></g><rect x=\"80\" y=\"260\" width=\"340\" height=\"38\" rx=\"10\" fill=\"#1e293b\" stroke=\"#334155\"/><text x=\"250\" y=\"284\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\" font-weight=\"600\">Circuito Aberto: nenhuma carga consegue atravessar</text></svg>", "quote": "Nas árvores de Natal antigas, dezenas de lâmpadas dividiam um único fio contínuo. Se o filamento de apenas uma quebrar, todo o caminho se abre e a corrente para por completo."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'O Caminho Único',
    message: 'Em uma fila indiana, basta uma única interrupção para cortar o fluxo em todo o trajeto.'
  };
}
    },
    {
      stepId: "step-2-encontre-a-queimada",
      stepType: "svg_interactive",
      title: "O Teste da Lâmpada Queimada",
      pedagogicalIntent: "Identificar ativamente qual lâmpada causou a interrupção da corrente ao testar substituições em uma fila indiana.",
      hook: "Quatro lâmpadas dividem a mesma trilha, mas todas estão apagadas. Apenas uma delas está com o filamento rompido.",
      instruction: "Arraste a lâmpada de teste para o soquete que você suspeita estar defeituoso para reatar o caminho da corrente.",
      fillBlankTarget: "",
      initialState: {"dragged_item": null, "bulbX": 190, "bulbY": 220},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const sockets = [
    { id: 'socket_A', label: 'A', cx: 115, cy: 65, broken: false },
    { id: 'socket_B', label: 'B', cx: 185, cy: 65, broken: false },
    { id: 'socket_C', label: 'C', cx: 255, cy: 65, broken: true },
    { id: 'socket_D', label: 'D', cx: 325, cy: 65, broken: false }
  ];

  const wirePath = document.createElementNS(svgNS, 'path');
  wirePath.setAttribute('d', 'M 50 100 L 50 65 L 350 65 L 350 155 L 50 155 L 50 120');
  wirePath.setAttribute('fill', 'none');
  wirePath.setAttribute('stroke', '#334155');
  wirePath.setAttribute('stroke-width', '4');
  wirePath.setAttribute('stroke-linecap', 'round');
  wirePath.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wirePath);

  const batG = document.createElementNS(svgNS, 'g');
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '26');
  batShadow.setAttribute('y', '84');
  batShadow.setAttribute('width', '48');
  batShadow.setAttribute('height', '60');
  batShadow.setAttribute('rx', '8');
  batShadow.setAttribute('fill', '#0f172a');
  batG.appendChild(batShadow);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '26');
  batBody.setAttribute('y', '80');
  batBody.setAttribute('width', '48');
  batBody.setAttribute('height', '60');
  batBody.setAttribute('rx', '8');
  batBody.setAttribute('fill', '#1e293b');
  batBody.setAttribute('stroke', '#cbd5e1');
  batBody.setAttribute('stroke-width', '2');
  batG.appendChild(batBody);

  const batTop = document.createElementNS(svgNS, 'rect');
  batTop.setAttribute('x', '40');
  batTop.setAttribute('y', '74');
  batTop.setAttribute('width', '20');
  batTop.setAttribute('height', '6');
  batTop.setAttribute('rx', '2');
  batTop.setAttribute('fill', '#f59e0b');
  batG.appendChild(batTop);

  const batText = document.createElementNS(svgNS, 'text');
  batText.setAttribute('x', '50');
  batText.setAttribute('y', '110');
  batText.setAttribute('fill', '#f8fafc');
  batText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  batText.setAttribute('font-size', '16');
  batText.setAttribute('font-weight', '700');
  batText.setAttribute('text-anchor', 'middle');
  batText.setAttribute('dominant-baseline', 'central');
  batText.textContent = '12V';
  batG.appendChild(batText);
  svg.appendChild(batG);

  const socketVisuals = {};

  sockets.forEach(s => {
    const g = document.createElementNS(svgNS, 'g');

    const halo = document.createElementNS(svgNS, 'circle');
    halo.setAttribute('cx', s.cx);
    halo.setAttribute('cy', s.cy - 18);
    halo.setAttribute('r', '26');
    halo.setAttribute('fill', '#f59e0b');
    halo.setAttribute('opacity', '0');
    g.appendChild(halo);

    const glass = document.createElementNS(svgNS, 'circle');
    glass.setAttribute('cx', s.cx);
    glass.setAttribute('cy', s.cy - 18);
    glass.setAttribute('r', '18');
    glass.setAttribute('fill', '#f8fafc');
    glass.setAttribute('stroke', '#64748b');
    glass.setAttribute('stroke-width', '2.5');
    g.appendChild(glass);

    const filament = document.createElementNS(svgNS, 'path');
    filament.setAttribute('fill', 'none');
    filament.setAttribute('stroke', '#475569');
    filament.setAttribute('stroke-width', '2');
    filament.setAttribute('stroke-linecap', 'round');
    g.appendChild(filament);

    const baseRect = document.createElementNS(svgNS, 'rect');
    baseRect.setAttribute('x', s.cx - 10);
    baseRect.setAttribute('y', s.cy - 3);
    baseRect.setAttribute('width', '20');
    baseRect.setAttribute('height', '12');
    baseRect.setAttribute('rx', '3');
    baseRect.setAttribute('fill', '#475569');
    g.appendChild(baseRect);

    const labelBadge = document.createElementNS(svgNS, 'rect');
    labelBadge.setAttribute('x', s.cx - 13);
    labelBadge.setAttribute('y', s.cy + 14);
    labelBadge.setAttribute('width', '26');
    labelBadge.setAttribute('height', '22');
    labelBadge.setAttribute('rx', '6');
    labelBadge.setAttribute('fill', '#e2e8f0');
    g.appendChild(labelBadge);

    const labelText = document.createElementNS(svgNS, 'text');
    labelText.setAttribute('x', s.cx);
    labelText.setAttribute('y', s.cy + 25);
    labelText.setAttribute('fill', '#1e293b');
    labelText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    labelText.setAttribute('font-size', '15');
    labelText.setAttribute('font-weight', '700');
    labelText.setAttribute('text-anchor', 'middle');
    labelText.setAttribute('dominant-baseline', 'central');
    labelText.textContent = s.label;
    g.appendChild(labelText);

    const touchTarget = document.createElementNS(svgNS, 'circle');
    touchTarget.setAttribute('cx', s.cx);
    touchTarget.setAttribute('cy', s.cy - 10);
    touchTarget.setAttribute('r', '28');
    touchTarget.setAttribute('fill', 'transparent');
    touchTarget.style.cursor = 'pointer';
    touchTarget.addEventListener('click', () => {
      helpers.playSound('snap');
      state.dragged_item = s.id;
      state.bulbX = s.cx;
      state.bulbY = s.cy - 18;
      updateCircuitVisuals();
      onInteract(Object.assign({}, state));
    });
    g.appendChild(touchTarget);

    svg.appendChild(g);
    socketVisuals[s.id] = { halo, glass, filament, baseRect, spec: s };
  });

  const trayBg = document.createElementNS(svgNS, 'rect');
  trayBg.setAttribute('x', '105');
  trayBg.setAttribute('y', '182');
  trayBg.setAttribute('width', '170');
  trayBg.setAttribute('height', '68');
  trayBg.setAttribute('rx', '14');
  trayBg.setAttribute('fill', '#f8fafc');
  trayBg.setAttribute('stroke', '#cbd5e1');
  trayBg.setAttribute('stroke-width', '2');
  trayBg.setAttribute('stroke-dasharray', '5,5');
  svg.appendChild(trayBg);

  const spareG = document.createElementNS(svgNS, 'g');
  spareG.style.cursor = 'grab';

  const spareTouch = document.createElementNS(svgNS, 'circle');
  spareTouch.setAttribute('cx', '0');
  spareTouch.setAttribute('cy', '0');
  spareTouch.setAttribute('r', '30');
  spareTouch.setAttribute('fill', 'transparent');
  spareG.appendChild(spareTouch);

  const spareHalo = document.createElementNS(svgNS, 'circle');
  spareHalo.setAttribute('cx', '0');
  spareHalo.setAttribute('cy', '-4');
  spareHalo.setAttribute('r', '24');
  spareHalo.setAttribute('fill', '#2563eb');
  spareHalo.setAttribute('opacity', '0.18');
  spareG.appendChild(spareHalo);

  const spareGlass = document.createElementNS(svgNS, 'circle');
  spareGlass.setAttribute('cx', '0');
  spareGlass.setAttribute('cy', '-4');
  spareGlass.setAttribute('r', '18');
  spareGlass.setAttribute('fill', '#fef08a');
  spareGlass.setAttribute('stroke', '#2563eb');
  spareGlass.setAttribute('stroke-width', '2.5');
  spareG.appendChild(spareGlass);

  const spareFil = document.createElementNS(svgNS, 'path');
  spareFil.setAttribute('d', 'M -7 6 L -5 -8 L 0 -3 L 5 -8 L 7 6');
  spareFil.setAttribute('fill', 'none');
  spareFil.setAttribute('stroke', '#b45309');
  spareFil.setAttribute('stroke-width', '2.2');
  spareFil.setAttribute('stroke-linecap', 'round');
  spareFil.setAttribute('stroke-linejoin', 'round');
  spareG.appendChild(spareFil);

  const spareBase = document.createElementNS(svgNS, 'rect');
  spareBase.setAttribute('x', '-10');
  spareBase.setAttribute('y', '11');
  spareBase.setAttribute('width', '20');
  spareBase.setAttribute('height', '11');
  spareBase.setAttribute('rx', '3');
  spareBase.setAttribute('fill', '#2563eb');
  spareG.appendChild(spareBase);

  svg.appendChild(spareG);

  function updateCircuitVisuals() {
    const isCircuitClosed = state.dragged_item === 'socket_C';

    sockets.forEach(s => {
      const vis = socketVisuals[s.id];
      const isReplacedHere = state.dragged_item === s.id;
      const isIntact = !s.broken || isReplacedHere;

      if (isIntact) {
        vis.filament.setAttribute('d', `M ${s.cx - 7} ${s.cy - 8} L ${s.cx - 5} ${s.cy - 22} L ${s.cx} ${s.cy - 17} L ${s.cx + 5} ${s.cy - 22} L ${s.cx + 7} ${s.cy - 8}`);
      } else {
        vis.filament.setAttribute('d', `M ${s.cx - 7} ${s.cy - 8} L ${s.cx - 5} ${s.cy - 20} M ${s.cx + 5} ${s.cy - 20} L ${s.cx + 7} ${s.cy - 8}`);
      }

      if (isCircuitClosed) {
        vis.halo.setAttribute('opacity', '0.32');
        vis.glass.setAttribute('fill', '#fef08a');
        vis.glass.setAttribute('stroke', '#f59e0b');
        vis.filament.setAttribute('stroke', '#d97706');
      } else {
        vis.halo.setAttribute('opacity', '0');
        vis.glass.setAttribute('fill', '#f8fafc');
        vis.glass.setAttribute('stroke', isReplacedHere ? '#2563eb' : '#64748b');
        vis.filament.setAttribute('stroke', '#475569');
      }
    });

    const bx = state.bulbX !== undefined ? state.bulbX : 190;
    const by = state.bulbY !== undefined ? state.bulbY : 216;
    spareG.setAttribute('transform', `translate(${bx}, ${by})`);
  }

  updateCircuitVisuals();

  const draggable = helpers.makeDraggable(spareG, {
    svg: svg,
    bounds: { minX: 40, maxX: 340, minY: 30, maxY: 230 },
    getPos: () => ({
      x: state.bulbX !== undefined ? state.bulbX : 190,
      y: state.bulbY !== undefined ? state.bulbY : 216
    }),
    setPos: (x, y) => {
      spareG.setAttribute('transform', `translate(${x}, ${y})`);
    },
    onMove: (pos) => {
      state.bulbX = pos.x;
      state.bulbY = pos.y;
    },
    onEnd: (pos) => {
      let matchedSocket = null;
      let minDist = 999;
      sockets.forEach(s => {
        const dx = pos.x - s.cx;
        const dy = pos.y - (s.cy - 14);
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 42 && dist < minDist) {
          minDist = dist;
          matchedSocket = s;
        }
      });

      if (matchedSocket) {
        helpers.playSound('snap');
        state.dragged_item = matchedSocket.id;
        state.bulbX = matchedSocket.cx;
        state.bulbY = matchedSocket.cy - 14;
      } else {
        helpers.playSound('release');
        state.dragged_item = null;
        state.bulbX = 190;
        state.bulbY = 216;
      }
      updateCircuitVisuals();
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (!state || !state.dragged_item) {
    return {
      isCorrect: false,
      title: 'Posicione a Lâmpada de Teste',
      message: 'Arraste a lâmpada reserva da bandeja inferior até o soquete que apresenta o filamento interrompido.'
    };
  }
  if (state.dragged_item === 'socket_C') {
    return {
      isCorrect: true,
      title: 'Caminho Reatado!',
      message: 'Ao substituir a lâmpada com filamento partido no soquete C, você fechou o circuito em série e permitiu que a corrente passasse por todas as lâmpadas.'
    };
  }
  return {
    isCorrect: false,
    title: 'O circuito continua aberto',
    message: 'Essa lâmpada já estava inteira. Se o fio continuar interrompido em outro ponto da fila, nenhuma corrente consegue circular.'
  };
}
    },
    {
      stepId: "step-3-dividindo-o-empurrao",
      stepType: "svg_interactive",
      title: "Medindo as Fatias do Empurrão",
      pedagogicalIntent: "Demonstrar quantitativamente como o empurrão elétrico total da fonte é dividido em fatias iguais entre lâmpadas idênticas em série.",
      hook: "Uma bateria oferece um empurrão total de 12 volts. Quanto mais obstáculos colocamos na fila, menor fica a fatia de empurrão para cada um.",
      instruction: "Ajuste o número de lâmpadas na fila para que cada lâmpada receba exatamente um empurrão de 4 volts da bateria de 12 volts.",
      fillBlankTarget: "",
      initialState: {"bulb_count": 2},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  if (typeof state.bulb_count !== 'number') {
    state.bulb_count = 2;
  }

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const wirePath = document.createElementNS(svgNS, 'path');
  wirePath.setAttribute('d', 'M 48 100 L 48 75 L 352 75 L 352 160 L 48 160 L 48 130');
  wirePath.setAttribute('fill', 'none');
  wirePath.setAttribute('stroke', '#334155');
  wirePath.setAttribute('stroke-width', '4');
  wirePath.setAttribute('stroke-linecap', 'round');
  wirePath.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wirePath);

  const batG = document.createElementNS(svgNS, 'g');
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '22');
  batShadow.setAttribute('y', '91');
  batShadow.setAttribute('width', '52');
  batShadow.setAttribute('height', '56');
  batShadow.setAttribute('rx', '8');
  batShadow.setAttribute('fill', '#0f172a');
  batG.appendChild(batShadow);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '22');
  batBody.setAttribute('y', '87');
  batBody.setAttribute('width', '52');
  batBody.setAttribute('height', '56');
  batBody.setAttribute('rx', '8');
  batBody.setAttribute('fill', '#1e293b');
  batBody.setAttribute('stroke', '#cbd5e1');
  batBody.setAttribute('stroke-width', '2');
  batG.appendChild(batBody);

  const batTop = document.createElementNS(svgNS, 'rect');
  batTop.setAttribute('x', '38');
  batTop.setAttribute('y', '81');
  batTop.setAttribute('width', '20');
  batTop.setAttribute('height', '6');
  batTop.setAttribute('rx', '2');
  batTop.setAttribute('fill', '#f59e0b');
  batG.appendChild(batTop);

  const batText = document.createElementNS(svgNS, 'text');
  batText.setAttribute('x', '48');
  batText.setAttribute('y', '115');
  batText.setAttribute('fill', '#f8fafc');
  batText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  batText.setAttribute('font-size', '16');
  batText.setAttribute('font-weight', '700');
  batText.setAttribute('text-anchor', 'middle');
  batText.setAttribute('dominant-baseline', 'central');
  batText.textContent = '12V';
  batG.appendChild(batText);
  svg.appendChild(batG);

  const bulbsLayer = document.createElementNS(svgNS, 'g');
  svg.appendChild(bulbsLayer);

  const sliderY = 215;
  const trackMinX = 80;
  const trackMaxX = 300;

  const trackBg = document.createElementNS(svgNS, 'line');
  trackBg.setAttribute('x1', trackMinX);
  trackBg.setAttribute('y1', sliderY);
  trackBg.setAttribute('x2', trackMaxX);
  trackBg.setAttribute('y2', sliderY);
  trackBg.setAttribute('stroke', '#cbd5e1');
  trackBg.setAttribute('stroke-width', '6');
  trackBg.setAttribute('stroke-linecap', 'round');
  trackBg.style.cursor = 'pointer';
  svg.appendChild(trackBg);

  for (let i = 1; i <= 4; i++) {
    const tx = trackMinX + ((i - 1) / 3) * (trackMaxX - trackMinX);
    const tick = document.createElementNS(svgNS, 'circle');
    tick.setAttribute('cx', tx);
    tick.setAttribute('cy', sliderY);
    tick.setAttribute('r', '5');
    tick.setAttribute('fill', '#64748b');
    svg.appendChild(tick);

    const numLabel = document.createElementNS(svgNS, 'text');
    numLabel.setAttribute('x', tx);
    numLabel.setAttribute('y', sliderY + 25);
    numLabel.setAttribute('fill', '#334155');
    numLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    numLabel.setAttribute('font-size', '16');
    numLabel.setAttribute('font-weight', '700');
    numLabel.setAttribute('text-anchor', 'middle');
    numLabel.setAttribute('dominant-baseline', 'central');
    numLabel.textContent = String(i);
    svg.appendChild(numLabel);
  }

  const handleG = document.createElementNS(svgNS, 'g');
  handleG.style.cursor = 'grab';

  const handleTouch = document.createElementNS(svgNS, 'circle');
  handleTouch.setAttribute('cx', '0');
  handleTouch.setAttribute('cy', '0');
  handleTouch.setAttribute('r', '28');
  handleTouch.setAttribute('fill', 'transparent');
  handleG.appendChild(handleTouch);

  const handleHalo = document.createElementNS(svgNS, 'circle');
  handleHalo.setAttribute('cx', '0');
  handleHalo.setAttribute('cy', '0');
  handleHalo.setAttribute('r', '22');
  handleHalo.setAttribute('fill', '#2563eb');
  handleHalo.setAttribute('opacity', '0.18');
  handleG.appendChild(handleHalo);

  const handleCircle = document.createElementNS(svgNS, 'circle');
  handleCircle.setAttribute('cx', '0');
  handleCircle.setAttribute('cy', '0');
  handleCircle.setAttribute('r', '15');
  handleCircle.setAttribute('fill', '#2563eb');
  handleCircle.setAttribute('stroke', '#ffffff');
  handleCircle.setAttribute('stroke-width', '2.5');
  handleG.appendChild(handleCircle);

  svg.appendChild(handleG);

  function renderBulbs(count) {
    bulbsLayer.innerHTML = '';
    const voltagePerBulb = Math.round((12 / count) * 10) / 10;
    const startX = 110;
    const endX = 315;
    const span = endX - startX;

    const glowRadius = 18 + (voltagePerBulb / 12) * 16;
    const glowOpacity = 0.18 + (voltagePerBulb / 12) * 0.42;

    for (let i = 0; i < count; i++) {
      const bx = count === 1 ? (startX + endX) / 2 : startX + (i / (count - 1)) * span;
      const by = 75;

      const g = document.createElementNS(svgNS, 'g');

      const meterBox = document.createElementNS(svgNS, 'rect');
      meterBox.setAttribute('x', bx - 22);
      meterBox.setAttribute('y', by - 64);
      meterBox.setAttribute('width', '44');
      meterBox.setAttribute('height', '24');
      meterBox.setAttribute('rx', '6');
      meterBox.setAttribute('fill', '#0f172a');
      meterBox.setAttribute('stroke', '#93c5fd');
      meterBox.setAttribute('stroke-width', '1.5');
      g.appendChild(meterBox);

      const meterText = document.createElementNS(svgNS, 'text');
      meterText.setAttribute('x', bx);
      meterText.setAttribute('y', by - 52);
      meterText.setAttribute('fill', '#eff6ff');
      meterText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
      meterText.setAttribute('font-size', '14');
      meterText.setAttribute('font-weight', '700');
      meterText.setAttribute('text-anchor', 'middle');
      meterText.setAttribute('dominant-baseline', 'central');
      meterText.textContent = voltagePerBulb + 'V';
      g.appendChild(meterText);

      const halo = document.createElementNS(svgNS, 'circle');
      halo.setAttribute('cx', bx);
      halo.setAttribute('cy', by - 16);
      halo.setAttribute('r', String(glowRadius));
      halo.setAttribute('fill', '#f59e0b');
      halo.setAttribute('opacity', String(glowOpacity));
      g.appendChild(halo);

      const glass = document.createElementNS(svgNS, 'circle');
      glass.setAttribute('cx', bx);
      glass.setAttribute('cy', by - 16);
      glass.setAttribute('r', '16');
      glass.setAttribute('fill', '#fef08a');
      glass.setAttribute('stroke', '#f59e0b');
      glass.setAttribute('stroke-width', '2.5');
      g.appendChild(glass);

      const filament = document.createElementNS(svgNS, 'path');
      filament.setAttribute('d', `M ${bx - 6} ${by - 6} L ${bx - 4} ${by - 20} L ${bx} ${by - 15} L ${bx + 4} ${by - 20} L ${bx + 6} ${by - 6}`);
      filament.setAttribute('fill', 'none');
      filament.setAttribute('stroke', '#d97706');
      filament.setAttribute('stroke-width', '2');
      filament.setAttribute('stroke-linecap', 'round');
      g.appendChild(filament);

      const socketRect = document.createElementNS(svgNS, 'rect');
      socketRect.setAttribute('x', bx - 9);
      socketRect.setAttribute('y', by - 2);
      socketRect.setAttribute('width', '18');
      socketRect.setAttribute('height', '11');
      socketRect.setAttribute('rx', '3');
      socketRect.setAttribute('fill', '#475569');
      g.appendChild(socketRect);

      bulbsLayer.appendChild(g);
    }
  }

  renderBulbs(state.bulb_count);

  helpers.makeSVGSlider(handleG, {
    svg: svg,
    axis: 'x',
    minPos: trackMinX,
    maxPos: trackMaxX,
    minValue: 1,
    maxValue: 4,
    step: 1,
    fixedOrthoPos: sliderY,
    initialValue: state.bulb_count,
    trackElement: trackBg,
    onChange: (val) => {
      const count = Math.round(val);
      if (state.bulb_count !== count) {
        state.bulb_count = count;
        renderBulbs(count);
        onInteract(Object.assign({}, state));
      }
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const count = state && typeof state.bulb_count === 'number' ? state.bulb_count : 2;
  if (count === 3) {
    return {
      isCorrect: true,
      title: 'Divisão Exata!',
      message: 'Com 3 lâmpadas idênticas em série, a tensão total de 12 volts se reparte igualmente em três fatias de 4 volts para cada lâmpada.'
    };
  }
  if (count === 4) {
    return {
      isCorrect: false,
      title: 'Empurrão pequeno demais',
      message: 'Dividindo 12 volts por 4 lâmpadas, cada uma receberia apenas 3 volts, brilhando com menos força do que o desejado.'
    };
  }
  if (count === 2) {
    return {
      isCorrect: false,
      title: 'Empurrão ainda muito forte',
      message: 'Com apenas 2 lâmpadas, o empurrão total de 12 volts se divide em duas metades de 6 volts cada.'
    };
  }
  return {
    isCorrect: false,
    title: 'Empurrão concentrado em uma só',
    message: 'Com apenas 1 lâmpada no circuito, ela recebe todos os 12 volts sozinha. Quantas lâmpadas iguais dividem 12 volts em partes de 4 volts?'
  };
}
    },
    {
      stepId: "step-4-regras-da-fila",
      stepType: "categorize_buckets",
      title: "Verdades e Mitos da Fila Indiana",
      pedagogicalIntent: "Consolidar as duas propriedades fundamentais do circuito em série: corrente idêntica em todos os pontos e divisão da voltagem total.",
      hook: "Lâmpadas colocadas uma atrás da outra seguem regras muito rigorosas sobre corrente e empurrão.",
      instruction: "Separe cada comportamento na caixa correta de acordo com as leis do circuito em série.",
      fillBlankTarget: "",
      declarativeConfig: {"buckets": [{"id": "series_true", "title": "Acontece na Fila Indiana"}, {"id": "series_false", "title": "Não Acontece na Fila Indiana"}], "items": [{"id": "i1", "label": "O fluxo de elétrons é idêntico em todas as lâmpadas"}, {"id": "i2", "label": "A primeira lâmpada consome toda a corrente e a última não recebe nada"}, {"id": "i3", "label": "O empurrão da bateria é dividido entre as lâmpadas"}, {"id": "i4", "label": "Se uma lâmpada queimar, as outras continuam acesas"}]},
      initialState: {"buckets": {"series_true": [], "series_false": []}},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("categorize_buckets", {"buckets": [{"id": "series_true", "title": "Acontece na Fila Indiana"}, {"id": "series_false", "title": "Não Acontece na Fila Indiana"}], "items": [{"id": "i1", "label": "O fluxo de elétrons é idêntico em todas as lâmpadas"}, {"id": "i2", "label": "A primeira lâmpada consome toda a corrente e a última não recebe nada"}, {"id": "i3", "label": "O empurrão da bateria é dividido entre as lâmpadas"}, {"id": "i4", "label": "Se uma lâmpada queimar, as outras continuam acesas"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  const b = (state && state.buckets) ? state.buckets : {};
  const sTrue = new Set(b.series_true || []);
  const sFalse = new Set(b.series_false || []);

  if (sTrue.has('i2')) {
    return {
      isCorrect: false,
      title: 'Cargas não desaparecem',
      message: 'Lembre-se de que a corrente não é consumida pelas lâmpadas; ela passa por todas elas com a mesma intensidade contínua.'
    };
  }
  if (sTrue.has('i4')) {
    return {
      isCorrect: false,
      title: 'Pense no trilho único',
      message: 'Se uma lâmpada queima em uma fila única, o circuito é rompido naquele ponto e a circulação inteira é interrompida.'
    };
  }

  const isAllAssigned = (sTrue.size + sFalse.size) === 4;
  if (isAllAssigned && sTrue.has('i1') && sTrue.has('i3') && sFalse.has('i2') && sFalse.has('i4')) {
    return {
      isCorrect: true,
      title: 'Domínio das Regras em Série!',
      message: 'Perfeito! A corrente é idêntica por todo o fio único, a tensão é repartida entre os obstáculos e qualquer quebra interrompe o sistema inteiro.'
    };
  }

  return {
    isCorrect: false,
    title: 'Revise as caixas',
    message: 'Distribua todos os cartões analisando o que acontece quando existe apenas um caminho fechado para a eletricidade.'
  };
}
    },
    {
      stepId: "step-5-desafio-da-tomada",
      stepType: "multiple_choice",
      title: "O Desafio da Tomada de 120 Volts",
      pedagogicalIntent: "Aplicar a lógica indutiva de partilha de empurrão para projetar um cordão de pisca-pisca seguro conectado a uma tomada de 120 volts.",
      hook: "Você tem mini-lâmpadas muito frágeis que queimam na hora se receberem mais de 12 volts de empurrão.",
      instruction: "Para ligar essas lâmpadas em série com segurança em uma tomada de 120 volts, quantas lâmpadas idênticas precisam estar juntas na mesma fila?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "10 lâmpadas na fila"}, {"id": "opt-2", "text": "5 lâmpadas na fila"}, {"id": "opt-3", "text": "12 lâmpadas na fila"}, {"id": "opt-4", "text": "120 lâmpadas na fila"}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "10 lâmpadas na fila"}, {"id": "opt-2", "text": "5 lâmpadas na fila"}, {"id": "opt-3", "text": "12 lâmpadas na fila"}, {"id": "opt-4", "text": "120 lâmpadas na fila"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: 'Escolha uma alternativa',
      message: 'Selecione quantas lâmpadas de 12V precisam dividir os 120V da tomada.'
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: true,
      title: 'Divisão Perfeita!',
      message: 'Excelente! Ao colocar 10 lâmpadas idênticas em série, os 120 volts da tomada são divididos igualmente em 12 volts para cada uma (120 ÷ 10 = 12V), operando com segurança total.'
    };
  }
  if (state.selectedOption === 'opt-2') {
    return {
      isCorrect: false,
      title: 'Empurrão excessivo',
      message: 'Com apenas 5 lâmpadas, cada uma receberia 24 volts da tomada (120 ÷ 5 = 24V), o dobro do limite seguro, e todas queimariam instantaneamente.'
    };
  }
  if (state.selectedOption === 'opt-3') {
    return {
      isCorrect: false,
      title: 'Divisão aproximada',
      message: 'Com 12 lâmpadas, cada uma receberia 10 volts. Embora não queimassem, você não estaria aproveitando a capacidade máxima de 12 volts prevista.'
    };
  }
  return {
    isCorrect: false,
    title: 'Muito pouco empurrão',
    message: 'Com 120 lâmpadas, cada uma ficaria com apenas 1 volt da tomada, e a luz ficaria praticamente imperceptível.'
  };
}
    },
    {
      stepId: "step-6-diagnostico-com-voltimetro",
      stepType: "hotspot_click",
      title: "O Ponto de Acúmulo de Tensão",
      pedagogicalIntent: "Deduzir que, em um circuito em série interrompido, todo o empurrão da fonte aparece concentrado sobre o ponto aberto.",
      hook: "Quando a corrente para de passar por causa de uma lâmpada queimada, todo o empurrão da fonte fica represado exatamente onde o caminho se quebrou.",
      instruction: "Clique sobre a lâmpada que deve acusar a leitura completa de 12 volts nas pontas de prova do testador.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"16\"/><rect x=\"50\" y=\"50\" width=\"400\" height=\"220\" rx=\"12\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\"/><g transform=\"translate(50, 160)\"><rect x=\"-18\" y=\"-35\" width=\"36\" height=\"70\" rx=\"6\" fill=\"#1e293b\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"-12\" y1=\"-12\" x2=\"12\" y2=\"-12\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"-6\" y1=\"12\" x2=\"6\" y2=\"12\" stroke=\"#38bdf8\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"0\" y=\"-42\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"13\" font-weight=\"700\">12V</text></g><g transform=\"translate(140, 50)\"><circle cx=\"0\" cy=\"0\" r=\"22\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M-10 6 Q0 -12 10 6\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"0\" y=\"-30\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"600\">Lâmpada 1</text></g><g transform=\"translate(250, 50)\"><circle cx=\"0\" cy=\"0\" r=\"24\" fill=\"#1e293b\" stroke=\"#ef4444\" stroke-width=\"2.5\"/><path d=\"M-12 6 Q-6 -6 -2 0\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M2 4 Q6 -6 12 6\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"-3\" y1=\"-8\" x2=\"3\" y2=\"-2\" stroke=\"#f87171\" stroke-width=\"2\"/><text x=\"0\" y=\"-32\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"12\" font-weight=\"700\">Lâmpada 2 (Rompida)</text></g><g transform=\"translate(360, 50)\"><circle cx=\"0\" cy=\"0\" r=\"22\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M-10 6 Q0 -12 10 6\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"0\" y=\"-30\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"600\">Lâmpada 3</text></g><g transform=\"translate(250, 190)\"><rect x=\"-60\" y=\"-30\" width=\"120\" height=\"60\" rx=\"8\" fill=\"#0284c7\"/><rect x=\"-45\" y=\"-18\" width=\"90\" height=\"26\" rx=\"4\" fill=\"#082f49\"/><text x=\"0\" y=\"0\" text-anchor=\"middle\" fill=\"#38bdf8\" font-family=\"monospace\" font-size=\"16\" font-weight=\"700\">TESTADOR</text><text x=\"0\" y=\"20\" text-anchor=\"middle\" fill=\"#e0f2fe\" font-size=\"10\" font-weight=\"600\">Pontas de Prova</text></g></svg>", "hotspots": [{"id": "lamp_1", "cx": 140, "cy": 50, "label": "1"}, {"id": "lamp_2", "cx": 250, "cy": 50, "label": "2"}, {"id": "lamp_3", "cx": 360, "cy": 50, "label": "3"}]},
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("hotspot_click", {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"16\"/><rect x=\"50\" y=\"50\" width=\"400\" height=\"220\" rx=\"12\" fill=\"none\" stroke=\"#475569\" stroke-width=\"4\"/><g transform=\"translate(50, 160)\"><rect x=\"-18\" y=\"-35\" width=\"36\" height=\"70\" rx=\"6\" fill=\"#1e293b\" stroke=\"#0284c7\" stroke-width=\"2\"/><line x1=\"-12\" y1=\"-12\" x2=\"12\" y2=\"-12\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"-6\" y1=\"12\" x2=\"6\" y2=\"12\" stroke=\"#38bdf8\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"0\" y=\"-42\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"13\" font-weight=\"700\">12V</text></g><g transform=\"translate(140, 50)\"><circle cx=\"0\" cy=\"0\" r=\"22\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M-10 6 Q0 -12 10 6\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"0\" y=\"-30\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"600\">Lâmpada 1</text></g><g transform=\"translate(250, 50)\"><circle cx=\"0\" cy=\"0\" r=\"24\" fill=\"#1e293b\" stroke=\"#ef4444\" stroke-width=\"2.5\"/><path d=\"M-12 6 Q-6 -6 -2 0\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M2 4 Q6 -6 12 6\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"-3\" y1=\"-8\" x2=\"3\" y2=\"-2\" stroke=\"#f87171\" stroke-width=\"2\"/><text x=\"0\" y=\"-32\" text-anchor=\"middle\" fill=\"#fca5a5\" font-size=\"12\" font-weight=\"700\">Lâmpada 2 (Rompida)</text></g><g transform=\"translate(360, 50)\"><circle cx=\"0\" cy=\"0\" r=\"22\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M-10 6 Q0 -12 10 6\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><text x=\"0\" y=\"-30\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-size=\"12\" font-weight=\"600\">Lâmpada 3</text></g><g transform=\"translate(250, 190)\"><rect x=\"-60\" y=\"-30\" width=\"120\" height=\"60\" rx=\"8\" fill=\"#0284c7\"/><rect x=\"-45\" y=\"-18\" width=\"90\" height=\"26\" rx=\"4\" fill=\"#082f49\"/><text x=\"0\" y=\"0\" text-anchor=\"middle\" fill=\"#38bdf8\" font-family=\"monospace\" font-size=\"16\" font-weight=\"700\">TESTADOR</text><text x=\"0\" y=\"20\" text-anchor=\"middle\" fill=\"#e0f2fe\" font-size=\"10\" font-weight=\"600\">Pontas de Prova</text></g></svg>", "hotspots": [{"id": "lamp_1", "cx": 140, "cy": 50, "label": "1"}, {"id": "lamp_2", "cx": 250, "cy": 50, "label": "2"}, {"id": "lamp_3", "cx": 360, "cy": 50, "label": "3"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedHotspot) {
    return {
      isCorrect: false,
      title: 'Selecione uma lâmpada',
      message: 'Toque em uma das lâmpadas para encostar as pontas de prova do testador.'
    };
  }
  if (state.selectedHotspot === 'lamp_2') {
    return {
      isCorrect: true,
      title: 'Tensão Toda Concentrada no Rompimento!',
      message: 'Sensacional! Como o circuito está quebrado na Lâmpada 2, nenhuma corrente flui pelas outras. Todo o empurrão elétrico de 12V da bateria fica acumulado nos terminais da lâmpada rompida.'
    };
  }
  return {
    isCorrect: false,
    title: 'Sem empurrão nessa lâmpada',
    message: 'Como a corrente está zerada no circuito inteiro, não há fluxo passando por essa lâmpada intacta e o aparelho medirá zero volt sobre ela.'
  };
}
    },
    {
      stepId: "step-7-conclusao-e-sintese",
      stepType: "conceptual_screen",
      title: "Mestre da Fila Indiana",
      pedagogicalIntent: "Sintetizar as aprendizagens fundamentais da checagem de nível e coroar o domínio do estudante sobre circuitos em série.",
      hook: "Você desvendou todos os segredos dos circuitos em série: da corrente compartilhada à divisão milimétrica do empurrão.",
      instruction: "Um caminho só significa que todas as cargas caminham no mesmo ritmo, mas cada novo obstáculo exige que a fonte divida sua força.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#091322\" rx=\"16\"/><rect x=\"50\" y=\"40\" width=\"400\" height=\"140\" rx=\"12\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3.5\" stroke-dasharray=\"8 6\"/><g transform=\"translate(50, 110)\"><rect x=\"-16\" y=\"-26\" width=\"32\" height=\"52\" rx=\"6\" fill=\"#0369a1\"/><text x=\"0\" y=\"5\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"12\" font-weight=\"800\">V</text></g><g transform=\"translate(150, 40)\"><circle cx=\"0\" cy=\"0\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#f59e0b\" stroke=\"#fde68a\" stroke-width=\"2\"/><text x=\"0\" y=\"-24\" text-anchor=\"middle\" fill=\"#fef08a\" font-size=\"11\" font-weight=\"700\">1/3 V</text></g><g transform=\"translate(250, 40)\"><circle cx=\"0\" cy=\"0\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#f59e0b\" stroke=\"#fde68a\" stroke-width=\"2\"/><text x=\"0\" y=\"-24\" text-anchor=\"middle\" fill=\"#fef08a\" font-size=\"11\" font-weight=\"700\">1/3 V</text></g><g transform=\"translate(350, 40)\"><circle cx=\"0\" cy=\"0\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#f59e0b\" stroke=\"#fde68a\" stroke-width=\"2\"/><text x=\"0\" y=\"-24\" text-anchor=\"middle\" fill=\"#fef08a\" font-size=\"11\" font-weight=\"700\">1/3 V</text></g><rect x=\"50\" y=\"210\" width=\"185\" height=\"80\" rx=\"10\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"142\" y=\"238\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"13\" font-weight=\"700\">CORRENTE ÚNICA</text><text x=\"142\" y=\"262\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"11\">Mesmo fluxo em cada</text><text x=\"142\" y=\"278\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"11\">ponto do circuito</text><rect x=\"265\" y=\"210\" width=\"185\" height=\"80\" rx=\"10\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><text x=\"357\" y=\"238\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"13\" font-weight=\"700\">TENSÃO DIVIDIDA</text><text x=\"357\" y=\"262\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"11\">O empurrão da fonte se</text><text x=\"357\" y=\"278\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"11\">reparte entre as cargas</text></svg>", "quote": "Um caminho só significa que todas as cargas caminham no mesmo ritmo, mas cada novo obstáculo exige que a fonte divida sua força."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#091322\" rx=\"16\"/><rect x=\"50\" y=\"40\" width=\"400\" height=\"140\" rx=\"12\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3.5\" stroke-dasharray=\"8 6\"/><g transform=\"translate(50, 110)\"><rect x=\"-16\" y=\"-26\" width=\"32\" height=\"52\" rx=\"6\" fill=\"#0369a1\"/><text x=\"0\" y=\"5\" text-anchor=\"middle\" fill=\"#ffffff\" font-size=\"12\" font-weight=\"800\">V</text></g><g transform=\"translate(150, 40)\"><circle cx=\"0\" cy=\"0\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#f59e0b\" stroke=\"#fde68a\" stroke-width=\"2\"/><text x=\"0\" y=\"-24\" text-anchor=\"middle\" fill=\"#fef08a\" font-size=\"11\" font-weight=\"700\">1/3 V</text></g><g transform=\"translate(250, 40)\"><circle cx=\"0\" cy=\"0\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#f59e0b\" stroke=\"#fde68a\" stroke-width=\"2\"/><text x=\"0\" y=\"-24\" text-anchor=\"middle\" fill=\"#fef08a\" font-size=\"11\" font-weight=\"700\">1/3 V</text></g><g transform=\"translate(350, 40)\"><circle cx=\"0\" cy=\"0\" r=\"26\" fill=\"#fbbf24\" opacity=\"0.25\"/><circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#f59e0b\" stroke=\"#fde68a\" stroke-width=\"2\"/><text x=\"0\" y=\"-24\" text-anchor=\"middle\" fill=\"#fef08a\" font-size=\"11\" font-weight=\"700\">1/3 V</text></g><rect x=\"50\" y=\"210\" width=\"185\" height=\"80\" rx=\"10\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"142\" y=\"238\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"13\" font-weight=\"700\">CORRENTE ÚNICA</text><text x=\"142\" y=\"262\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"11\">Mesmo fluxo em cada</text><text x=\"142\" y=\"278\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"11\">ponto do circuito</text><rect x=\"265\" y=\"210\" width=\"185\" height=\"80\" rx=\"10\" fill=\"#1e293b\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><text x=\"357\" y=\"238\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"13\" font-weight=\"700\">TENSÃO DIVIDIDA</text><text x=\"357\" y=\"262\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"11\">O empurrão da fonte se</text><text x=\"357\" y=\"278\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"11\">reparte entre as cargas</text></svg>", "quote": "Um caminho só significa que todas as cargas caminham no mesmo ritmo, mas cada novo obstáculo exige que a fonte divida sua força."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'Mestre da Fila Indiana!',
    message: 'Você completou a Checagem de Nível e dominou o funcionamento essencial dos circuitos em série.'
  };
}
    }
  ]
};
