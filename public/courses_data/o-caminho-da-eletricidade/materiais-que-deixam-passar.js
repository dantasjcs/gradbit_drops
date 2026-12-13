/**
 * Módulo de Lição Interativa: Materiais que Deixam a Corrente Passar
 * Curso: o-caminho-da-eletricidade
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-caminho-da-eletricidade",
  lessonId: "materiais-que-deixam-passar",
  title: "Materiais que Deixam a Corrente Passar",
  description: "Descubra na prática por que alguns objetos comuns fecham o circuito elétrico e fazem a lâmpada acender, enquanto outros bloqueiam o caminho da eletricidade.",
  steps: [
    {
      stepId: "step-1-fechando-com-metal",
      stepType: "svg_interactive",
      title: "Uma ponte inesperada",
      pedagogicalIntent: "Perceber que um pedaço de metal comum pode servir como uma ponte para a eletricidade, fechando o circuito da mesma forma que um fio contínuo.",
      hook: "Quando abrimos um circuito, a lâmpada apaga. Mas será que apenas fios elétricos conseguem restabelecer essa passagem?",
      instruction: "Arraste o clipe de metal até o vão aberto entre as duas pontas soltas do circuito para ver o que acontece.",
      fillBlankTarget: "",
      initialState: {"clipX": 320, "clipY": 195, "clipe_posicionado_no_vao": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';

  const isConnected = !!state.clipe_posicionado_no_vao;

  // Fios do circuito
  const wireColor = isConnected ? '#2563eb' : '#64748b';
  const wire1 = document.createElementNS(svgNS, 'path');
  wire1.setAttribute('d', 'M 55 100 L 55 55 L 160 55');
  wire1.setAttribute('fill', 'none');
  wire1.setAttribute('stroke', wireColor);
  wire1.setAttribute('stroke-width', '4');
  wire1.setAttribute('stroke-linecap', 'round');
  wire1.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wire1);

  const wire2 = document.createElementNS(svgNS, 'path');
  wire2.setAttribute('d', 'M 200 55 L 250 55 L 250 195 L 215 195');
  wire2.setAttribute('fill', 'none');
  wire2.setAttribute('stroke', wireColor);
  wire2.setAttribute('stroke-width', '4');
  wire2.setAttribute('stroke-linecap', 'round');
  wire2.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wire2);

  const wire3 = document.createElementNS(svgNS, 'path');
  wire3.setAttribute('d', 'M 55 180 L 55 195 L 145 195');
  wire3.setAttribute('fill', 'none');
  wire3.setAttribute('stroke', wireColor);
  wire3.setAttribute('stroke-width', '4');
  wire3.setAttribute('stroke-linecap', 'round');
  wire3.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wire3);

  // Área tracejada do vão
  const gapZone = document.createElementNS(svgNS, 'rect');
  gapZone.setAttribute('x', '140');
  gapZone.setAttribute('y', '173');
  gapZone.setAttribute('width', '80');
  gapZone.setAttribute('height', '44');
  gapZone.setAttribute('rx', '10');
  gapZone.setAttribute('fill', isConnected ? '#eff6ff' : 'transparent');
  gapZone.setAttribute('stroke', '#cbd5e1');
  gapZone.setAttribute('stroke-width', '2');
  gapZone.setAttribute('stroke-dasharray', '5,5');
  svg.appendChild(gapZone);

  // Garras / Terminais metálicos em (145, 195) e (215, 195)
  [145, 215].forEach((tx, idx) => {
    const term = document.createElementNS(svgNS, 'g');
    const clamp = document.createElementNS(svgNS, 'path');
    if (idx === 0) {
      clamp.setAttribute('d', 'M 135 187 L 148 191 L 148 199 L 135 203 Z');
    } else {
      clamp.setAttribute('d', 'M 225 187 L 212 191 L 212 199 L 225 203 Z');
    }
    clamp.setAttribute('fill', '#475569');
    term.appendChild(clamp);

    const pin = document.createElementNS(svgNS, 'circle');
    pin.setAttribute('cx', String(tx));
    pin.setAttribute('cy', '195');
    pin.setAttribute('r', '6');
    pin.setAttribute('fill', '#94a3b8');
    pin.setAttribute('stroke', '#1e293b');
    pin.setAttribute('stroke-width', '2');
    term.appendChild(pin);
    svg.appendChild(term);
  });

  // Pilha na esquerda (x: 35, y: 100, w: 40, h: 80)
  const battG = document.createElementNS(svgNS, 'g');
  const battShadow = document.createElementNS(svgNS, 'rect');
  battShadow.setAttribute('x', '35'); battShadow.setAttribute('y', '104');
  battShadow.setAttribute('width', '40'); battShadow.setAttribute('height', '78');
  battShadow.setAttribute('rx', '6'); battShadow.setAttribute('fill', '#0f172a');
  battG.appendChild(battShadow);

  const battCap = document.createElementNS(svgNS, 'rect');
  battCap.setAttribute('x', '47'); battCap.setAttribute('y', '94');
  battCap.setAttribute('width', '16'); battCap.setAttribute('height', '8');
  battCap.setAttribute('rx', '2'); battCap.setAttribute('fill', '#94a3b8');
  battG.appendChild(battCap);

  const battBody = document.createElementNS(svgNS, 'rect');
  battBody.setAttribute('x', '35'); battBody.setAttribute('y', '100');
  battBody.setAttribute('width', '40'); battBody.setAttribute('height', '78');
  battBody.setAttribute('rx', '6'); battBody.setAttribute('fill', '#1e293b');
  battG.appendChild(battBody);

  const battTop = document.createElementNS(svgNS, 'rect');
  battTop.setAttribute('x', '35'); battTop.setAttribute('y', '100');
  battTop.setAttribute('width', '40'); battTop.setAttribute('height', '26');
  battTop.setAttribute('rx', '6'); battTop.setAttribute('fill', '#f59e0b');
  battG.appendChild(battTop);

  const plusTxt = document.createElementNS(svgNS, 'text');
  plusTxt.setAttribute('x', '55'); plusTxt.setAttribute('y', '114');
  plusTxt.setAttribute('fill', '#0f172a'); plusTxt.setAttribute('font-size', '18');
  plusTxt.setAttribute('font-weight', '700'); plusTxt.setAttribute('text-anchor', 'middle');
  plusTxt.setAttribute('dominant-baseline', 'central');
  plusTxt.textContent = '+';
  battG.appendChild(plusTxt);
  svg.appendChild(battG);

  // Lâmpada no centro superior (cx: 180, cy: 40)
  const bulbG = document.createElementNS(svgNS, 'g');
  const bulbGlow = document.createElementNS(svgNS, 'circle');
  bulbGlow.setAttribute('cx', '180'); bulbGlow.setAttribute('cy', '34');
  bulbGlow.setAttribute('r', '32');
  bulbGlow.setAttribute('fill', '#fbbf24');
  bulbGlow.setAttribute('opacity', isConnected ? '0.35' : '0');
  bulbG.appendChild(bulbGlow);

  const bulbBase = document.createElementNS(svgNS, 'rect');
  bulbBase.setAttribute('x', '168'); bulbBase.setAttribute('y', '48');
  bulbBase.setAttribute('width', '24'); bulbBase.setAttribute('height', '14');
  bulbBase.setAttribute('rx', '3'); bulbBase.setAttribute('fill', '#64748b');
  bulbG.appendChild(bulbBase);

  const bulbGlass = document.createElementNS(svgNS, 'circle');
  bulbGlass.setAttribute('cx', '180'); bulbGlass.setAttribute('cy', '32');
  bulbGlass.setAttribute('r', '20');
  bulbGlass.setAttribute('fill', isConnected ? '#fef08a' : '#f1f5f9');
  bulbGlass.setAttribute('stroke', isConnected ? '#f59e0b' : '#94a3b8');
  bulbGlass.setAttribute('stroke-width', '2.5');
  bulbG.appendChild(bulbGlass);

  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 173 48 L 173 33 L 180 26 L 187 33 L 187 48');
  filament.setAttribute('fill', 'none');
  filament.setAttribute('stroke', isConnected ? '#d97706' : '#94a3b8');
  filament.setAttribute('stroke-width', '2');
  bulbG.appendChild(filament);
  svg.appendChild(bulbG);

  // Suporte inicial do clipe à direita
  const tray = document.createElementNS(svgNS, 'rect');
  tray.setAttribute('x', '275'); tray.setAttribute('y', '165');
  tray.setAttribute('width', '90'); tray.setAttribute('height', '60');
  tray.setAttribute('rx', '12'); tray.setAttribute('fill', '#f8fafc');
  tray.setAttribute('stroke', '#cbd5e1'); tray.setAttribute('stroke-width', '2');
  svg.appendChild(tray);

  // Clipe de papel metálico arrastável
  const clipG = document.createElementNS(svgNS, 'g');
  clipG.style.cursor = 'grab';

  const hitRect = document.createElementNS(svgNS, 'rect');
  hitRect.setAttribute('x', '-42'); hitRect.setAttribute('y', '-28');
  hitRect.setAttribute('width', '84'); hitRect.setAttribute('height', '56');
  hitRect.setAttribute('fill', 'transparent');
  clipG.appendChild(hitRect);

  const clipShadow = document.createElementNS(svgNS, 'path');
  clipShadow.setAttribute('d', 'M -24 -5 L 22 -5 A 10 10 0 0 1 22 15 L -22 15 A 12 12 0 0 1 -22 -9 L 16 -9');
  clipShadow.setAttribute('fill', 'none');
  clipShadow.setAttribute('stroke', '#64748b');
  clipShadow.setAttribute('stroke-width', '5');
  clipShadow.setAttribute('stroke-linecap', 'round');
  clipG.appendChild(clipShadow);

  const clipMetal = document.createElementNS(svgNS, 'path');
  clipMetal.setAttribute('d', 'M -24 -7 L 22 -7 A 10 10 0 0 1 22 13 L -22 13 A 12 12 0 0 1 -22 -11 L 16 -11');
  clipMetal.setAttribute('fill', 'none');
  clipMetal.setAttribute('stroke', '#e2e8f0');
  clipMetal.setAttribute('stroke-width', '3.5');
  clipMetal.setAttribute('stroke-linecap', 'round');
  clipG.appendChild(clipMetal);

  const startX = typeof state.clipX === 'number' ? state.clipX : 320;
  const startY = typeof state.clipY === 'number' ? state.clipY : 195;
  clipG.setAttribute('transform', 'translate(' + startX + ',' + startY + ')');
  svg.appendChild(clipG);

  function updateCircuitVisuals(connected) {
    const wColor = connected ? '#2563eb' : '#64748b';
    wire1.setAttribute('stroke', wColor);
    wire2.setAttribute('stroke', wColor);
    wire3.setAttribute('stroke', wColor);
    gapZone.setAttribute('fill', connected ? '#eff6ff' : 'transparent');
    bulbGlow.setAttribute('opacity', connected ? '0.35' : '0');
    bulbGlass.setAttribute('fill', connected ? '#fef08a' : '#f1f5f9');
    bulbGlass.setAttribute('stroke', connected ? '#f59e0b' : '#94a3b8');
    filament.setAttribute('stroke', connected ? '#d97706' : '#94a3b8');
  }

  const dragCtrl = helpers.makeDraggable(clipG, {
    svg: svg,
    bounds: { minX: 50, maxX: 340, minY: 40, maxY: 230 },
    getPos: () => ({ x: state.clipX || 320, y: state.clipY || 195 }),
    setPos: (x, y) => clipG.setAttribute('transform', 'translate(' + x + ',' + y + ')'),
    onMove: (pos) => {
      state.clipX = pos.x;
      state.clipY = pos.y;
      const dist = Math.hypot(pos.x - 180, pos.y - 195);
      const isNowConn = dist <= 26;
      if (isNowConn !== state.clipe_posicionado_no_vao) {
        state.clipe_posicionado_no_vao = isNowConn;
        updateCircuitVisuals(isNowConn);
      }
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const dist = Math.hypot(pos.x - 180, pos.y - 195);
      if (dist <= 34) {
        helpers.playSound('snap');
        state.clipX = 180;
        state.clipY = 195;
        state.clipe_posicionado_no_vao = true;
        clipG.setAttribute('transform', 'translate(180,195)');
        updateCircuitVisuals(true);
      } else {
        helpers.playSound('release');
        state.clipX = pos.x;
        state.clipY = pos.y;
        state.clipe_posicionado_no_vao = false;
        updateCircuitVisuals(false);
      }
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.clipe_posicionado_no_vao === true) {
    return {
      isCorrect: true,
      title: 'Caminho Fechado!',
      message: 'Ao encostar o clipe de metal nos dois terminais ao mesmo tempo, você restaurou o caminho contínuo para a corrente elétrica acender a lâmpada.'
    };
  }
  return {
    isCorrect: false,
    title: 'Quase lá',
    message: 'Lembre-se de como a corrente viaja: ela precisa de um caminho contínuo de ponta a ponta. O clipe precisa tocar simultaneamente os dois terminais abertos.'
  };
}
    },
    {
      stepId: "step-2-testando-materiais",
      stepType: "svg_interactive",
      title: "Bancada de testes",
      pedagogicalIntent: "Constatar experimentalmente que materiais diferentes reagem de modos opostos: alguns mantêm a lâmpada acesa, enquanto outros a deixam apagada.",
      hook: "Será que qualquer objeto colocado no circuito faz a lâmpada acender?",
      instruction: "Encaixe cada um dos objetos no vão do circuito e selecione a peça que NÃO permite que a lâmpada acenda.",
      fillBlankTarget: "",
      initialState: {"objeto_conectado": null},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';

  const items = [
    { id: 'moeda', label: 'Moeda', homeX: 52, homeY: 212, conducts: true },
    { id: 'borracha', label: 'Borracha', homeX: 144, homeY: 212, conducts: false },
    { id: 'chave', label: 'Chave', homeX: 236, homeY: 212, conducts: true },
    { id: 'prego', label: 'Prego', homeX: 328, homeY: 212, conducts: true }
  ];

  function isLit() {
    const found = items.find(it => it.id === state.objeto_conectado);
    return found ? found.conducts : false;
  }

  const lit = isLit();
  const wireColor = lit ? '#2563eb' : '#64748b';

  // Fios do circuito superior
  const wire1 = document.createElementNS(svgNS, 'path');
  wire1.setAttribute('d', 'M 50 75 L 50 40 L 170 40');
  wire1.setAttribute('fill', 'none');
  wire1.setAttribute('stroke', wireColor);
  wire1.setAttribute('stroke-width', '4');
  wire1.setAttribute('stroke-linecap', 'round');
  svg.appendChild(wire1);

  const wire2 = document.createElementNS(svgNS, 'path');
  wire2.setAttribute('d', 'M 210 40 L 310 40 L 310 130 L 228 130');
  wire2.setAttribute('fill', 'none');
  wire2.setAttribute('stroke', wireColor);
  wire2.setAttribute('stroke-width', '4');
  wire2.setAttribute('stroke-linecap', 'round');
  svg.appendChild(wire2);

  const wire3 = document.createElementNS(svgNS, 'path');
  wire3.setAttribute('d', 'M 50 125 L 50 130 L 152 130');
  wire3.setAttribute('fill', 'none');
  wire3.setAttribute('stroke', wireColor);
  wire3.setAttribute('stroke-width', '4');
  wire3.setAttribute('stroke-linecap', 'round');
  svg.appendChild(wire3);

  // Vão central em (190, 130)
  const gapZone = document.createElementNS(svgNS, 'rect');
  gapZone.setAttribute('x', '146'); gapZone.setAttribute('y', '106');
  gapZone.setAttribute('width', '88'); gapZone.setAttribute('height', '48');
  gapZone.setAttribute('rx', '10');
  gapZone.setAttribute('fill', state.objeto_conectado ? '#eff6ff' : 'transparent');
  gapZone.setAttribute('stroke', '#cbd5e1');
  gapZone.setAttribute('stroke-width', '2');
  gapZone.setAttribute('stroke-dasharray', '5,5');
  svg.appendChild(gapZone);

  // Terminais em (152, 130) e (228, 130)
  [152, 228].forEach(tx => {
    const pin = document.createElementNS(svgNS, 'circle');
    pin.setAttribute('cx', String(tx));
    pin.setAttribute('cy', '130');
    pin.setAttribute('r', '6');
    pin.setAttribute('fill', '#94a3b8');
    pin.setAttribute('stroke', '#1e293b');
    pin.setAttribute('stroke-width', '2');
    svg.appendChild(pin);
  });

  // Pilha compacta à esquerda
  const battBody = document.createElementNS(svgNS, 'rect');
  battBody.setAttribute('x', '34'); battBody.setAttribute('y', '75');
  battBody.setAttribute('width', '32'); battBody.setAttribute('height', '52');
  battBody.setAttribute('rx', '5'); battBody.setAttribute('fill', '#1e293b');
  svg.appendChild(battBody);

  const battTop = document.createElementNS(svgNS, 'rect');
  battTop.setAttribute('x', '34'); battTop.setAttribute('y', '75');
  battTop.setAttribute('width', '32'); battTop.setAttribute('height', '18');
  battTop.setAttribute('rx', '5'); battTop.setAttribute('fill', '#f59e0b');
  svg.appendChild(battTop);

  // Lâmpada no topo (cx: 190, cy: 26)
  const bulbGlow = document.createElementNS(svgNS, 'circle');
  bulbGlow.setAttribute('cx', '190'); bulbGlow.setAttribute('cy', '24');
  bulbGlow.setAttribute('r', '26');
  bulbGlow.setAttribute('fill', '#fbbf24');
  bulbGlow.setAttribute('opacity', lit ? '0.4' : '0');
  svg.appendChild(bulbGlow);

  const bulbBase = document.createElementNS(svgNS, 'rect');
  bulbBase.setAttribute('x', '180'); bulbBase.setAttribute('y', '36');
  bulbBase.setAttribute('width', '20'); bulbBase.setAttribute('height', '10');
  bulbBase.setAttribute('rx', '2'); bulbBase.setAttribute('fill', '#64748b');
  svg.appendChild(bulbBase);

  const bulbGlass = document.createElementNS(svgNS, 'circle');
  bulbGlass.setAttribute('cx', '190'); bulbGlass.setAttribute('cy', '22');
  bulbGlass.setAttribute('r', '16');
  bulbGlass.setAttribute('fill', lit ? '#fef08a' : '#f1f5f9');
  bulbGlass.setAttribute('stroke', lit ? '#f59e0b' : '#94a3b8');
  bulbGlass.setAttribute('stroke-width', '2.5');
  svg.appendChild(bulbGlass);

  // Bandeja cinza inferior para os 4 materiais
  const tray = document.createElementNS(svgNS, 'rect');
  tray.setAttribute('x', '10'); tray.setAttribute('y', '175');
  tray.setAttribute('width', '360'); tray.setAttribute('height', '78');
  tray.setAttribute('rx', '12');
  tray.setAttribute('fill', '#f8fafc');
  tray.setAttribute('stroke', '#cbd5e1');
  tray.setAttribute('stroke-width', '2');
  svg.appendChild(tray);

  const itemGroups = {};
  const itemPos = {};

  function drawObjectShape(g, id) {
    if (id === 'moeda') {
      const c1 = document.createElementNS(svgNS, 'circle');
      c1.setAttribute('cx', '0'); c1.setAttribute('cy', '0'); c1.setAttribute('r', '18');
      c1.setAttribute('fill', '#d97706'); c1.setAttribute('stroke', '#92400e'); c1.setAttribute('stroke-width', '2');
      const c2 = document.createElementNS(svgNS, 'circle');
      c2.setAttribute('cx', '0'); c2.setAttribute('cy', '0'); c2.setAttribute('r', '13');
      c2.setAttribute('fill', '#f59e0b');
      g.appendChild(c1); g.appendChild(c2);
    } else if (id === 'borracha') {
      const r1 = document.createElementNS(svgNS, 'rect');
      r1.setAttribute('x', '-24'); r1.setAttribute('y', '-13');
      r1.setAttribute('width', '48'); r1.setAttribute('height', '26');
      r1.setAttribute('rx', '5'); r1.setAttribute('fill', '#10b981');
      r1.setAttribute('stroke', '#047857'); r1.setAttribute('stroke-width', '2');
      const sleeve = document.createElementNS(svgNS, 'rect');
      sleeve.setAttribute('x', '-8'); sleeve.setAttribute('y', '-13');
      sleeve.setAttribute('width', '16'); sleeve.setAttribute('height', '26');
      sleeve.setAttribute('fill', '#f8fafc');
      g.appendChild(r1); g.appendChild(sleeve);
    } else if (id === 'chave') {
      const ring = document.createElementNS(svgNS, 'circle');
      ring.setAttribute('cx', '-14'); ring.setAttribute('cy', '0'); ring.setAttribute('r', '11');
      ring.setAttribute('fill', '#94a3b8'); ring.setAttribute('stroke', '#475569'); ring.setAttribute('stroke-width', '2');
      const blade = document.createElementNS(svgNS, 'path');
      blade.setAttribute('d', 'M -3 -4 L 24 -4 L 24 4 L 18 4 L 18 8 L 12 8 L 12 4 L -3 4 Z');
      blade.setAttribute('fill', '#94a3b8'); blade.setAttribute('stroke', '#475569'); blade.setAttribute('stroke-width', '2');
      g.appendChild(blade); g.appendChild(ring);
    } else if (id === 'prego') {
      const shaft = document.createElementNS(svgNS, 'path');
      shaft.setAttribute('d', 'M -22 -3 L 18 -3 L 26 0 L 18 3 L -22 3 Z');
      shaft.setAttribute('fill', '#64748b'); shaft.setAttribute('stroke', '#334155'); shaft.setAttribute('stroke-width', '1.5');
      const head = document.createElementNS(svgNS, 'rect');
      head.setAttribute('x', '-25'); head.setAttribute('y', '-8');
      head.setAttribute('width', '5'); head.setAttribute('height', '16');
      head.setAttribute('rx', '2'); head.setAttribute('fill', '#475569');
      g.appendChild(shaft); g.appendChild(head);
    }
  }

  function refreshCircuitState() {
    const activeLit = isLit();
    const wCol = activeLit ? '#2563eb' : '#64748b';
    wire1.setAttribute('stroke', wCol);
    wire2.setAttribute('stroke', wCol);
    wire3.setAttribute('stroke', wCol);
    gapZone.setAttribute('fill', state.objeto_conectado ? '#eff6ff' : 'transparent');
    bulbGlow.setAttribute('opacity', activeLit ? '0.4' : '0');
    bulbGlass.setAttribute('fill', activeLit ? '#fef08a' : '#f1f5f9');
    bulbGlass.setAttribute('stroke', activeLit ? '#f59e0b' : '#94a3b8');
  }

  items.forEach(item => {
    // Rótulo fixo na bandeja
    const lbl = document.createElementNS(svgNS, 'text');
    lbl.setAttribute('x', String(item.homeX));
    lbl.setAttribute('y', '242');
    lbl.setAttribute('fill', '#475569');
    lbl.setAttribute('font-size', '14');
    lbl.setAttribute('font-weight', '700');
    lbl.setAttribute('text-anchor', 'middle');
    lbl.textContent = item.label;
    svg.appendChild(lbl);

    const g = document.createElementNS(svgNS, 'g');
    g.style.cursor = 'grab';
    const hit = document.createElementNS(svgNS, 'rect');
    hit.setAttribute('x', '-32'); hit.setAttribute('y', '-24');
    hit.setAttribute('width', '64'); hit.setAttribute('height', '48');
    hit.setAttribute('fill', 'transparent');
    g.appendChild(hit);
    drawObjectShape(g, item.id);

    const initX = state.objeto_conectado === item.id ? 190 : item.homeX;
    const initY = state.objeto_conectado === item.id ? 130 : item.homeY;
    itemPos[item.id] = { x: initX, y: initY };
    g.setAttribute('transform', 'translate(' + initX + ',' + initY + ')');
    itemGroups[item.id] = g;
    svg.appendChild(g);

    helpers.makeDraggable(g, {
      svg: svg,
      bounds: { minX: 35, maxX: 345, minY: 40, maxY: 230 },
      getPos: () => itemPos[item.id],
      setPos: (x, y) => {
        itemPos[item.id] = { x, y };
        g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
      },
      onMove: (pos) => {
        itemPos[item.id] = { x: pos.x, y: pos.y };
      },
      onEnd: (pos, meta) => {
        const distToGap = Math.hypot(pos.x - 190, pos.y - 130);
        const shouldConnect = distToGap <= 42 || (!meta.wasDragged && state.objeto_conectado !== item.id);

        if (shouldConnect) {
          // Devolve qualquer outro objeto para a bandeja
          items.forEach(other => {
            if (other.id !== item.id) {
              itemPos[other.id] = { x: other.homeX, y: other.homeY };
              itemGroups[other.id].setAttribute('transform', 'translate(' + other.homeX + ',' + other.homeY + ')');
            }
          });
          itemPos[item.id] = { x: 190, y: 130 };
          g.setAttribute('transform', 'translate(190,130)');
          state.objeto_conectado = item.id;
          helpers.playSound('snap');
        } else {
          itemPos[item.id] = { x: item.homeX, y: item.homeY };
          g.setAttribute('transform', 'translate(' + item.homeX + ',' + item.homeY + ')');
          if (state.objeto_conectado === item.id) {
            state.objeto_conectado = null;
          }
          helpers.playSound('release');
        }
        refreshCircuitState();
        onInteract(Object.assign({}, state));
      }
    });
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const obj = state ? state.objeto_conectado : null;
  if (!obj) {
    return {
      isCorrect: false,
      title: 'Nenhum Objeto no Vão',
      message: 'Encaixe um dos objetos da bandeja entre os dois terminais do circuito para testar se ele conduz corrente elétrica.'
    };
  }
  if (obj === 'borracha') {
    return {
      isCorrect: true,
      title: 'Isolante Identificado!',
      message: 'Exatamente! A borracha não permite a passagem da corrente elétrica, mantendo a lâmpada apagada mesmo com o espaço preenchido.'
    };
  }
  return {
    isCorrect: false,
    title: 'A lâmpada acendeu',
    message: 'Observe o brilho da lâmpada com esse objeto. Estamos procurando o material que impede a passagem da corrente, mantendo o circuito inativo.'
  };
}
    },
    {
      stepId: "step-3-separando-os-grupos",
      stepType: "categorize_buckets",
      title: "Organizando as descobertas",
      pedagogicalIntent: "Generalizar os resultados dos testes empíricos, separando os materiais pelo seu comportamento elétrico prático.",
      hook: "A natureza dos materiais divide o mundo elétrico em dois grandes grupos bem definidos.",
      instruction: "Separe cada objeto cotidiano na caixa correspondente ao efeito que ele produz no circuito.",
      fillBlankTarget: "",
      declarativeConfig: {"buckets": [{"id": "bucket_acende", "title": "Fazem a lâmpada acender"}, {"id": "bucket_apaga", "title": "Mantêm a lâmpada apagada"}], "items": [{"id": "fio_de_cobre", "label": "Fio de cobre"}, {"id": "pedaco_de_plastico", "label": "Pedaço de plástico"}, {"id": "anel_de_ouro", "label": "Anel de ouro"}, {"id": "palito_de_madeira", "label": "Palito de madeira"}]},
      initialState: {"buckets": {"bucket_acende": [], "bucket_apaga": []}},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("categorize_buckets", {"buckets": [{"id": "bucket_acende", "title": "Fazem a lâmpada acender"}, {"id": "bucket_apaga", "title": "Mantêm a lâmpada apagada"}], "items": [{"id": "fio_de_cobre", "label": "Fio de cobre"}, {"id": "pedaco_de_plastico", "label": "Pedaço de plástico"}, {"id": "anel_de_ouro", "label": "Anel de ouro"}, {"id": "palito_de_madeira", "label": "Palito de madeira"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  const b = (state && state.buckets) ? state.buckets : {};
  const acende = new Set(b.bucket_acende || []);
  const apaga = new Set(b.bucket_apaga || []);
  if (acende.has('palito_de_madeira')) {
    return {
      isCorrect: false,
      title: 'Pense no material',
      message: 'A madeira é semelhante à borracha ou aos metais que você testou antes? Lembre-se de quais substâncias permitiram a passagem da corrente.'
    };
  }
  if (apaga.has('anel_de_ouro')) {
    return {
      isCorrect: false,
      title: 'Propriedades metálicas',
      message: 'O ouro é um metal, assim como o cobre e o ferro. O que todos os metais demonstraram na bancada de testes?'
    };
  }
  if (acende.has('fio_de_cobre') && acende.has('anel_de_ouro') && apaga.has('pedaco_de_plastico') && apaga.has('palito_de_madeira') && acende.size === 2 && apaga.size === 2) {
    return {
      isCorrect: true,
      title: 'Classificação Perfeita!',
      message: 'Muito bem! Metais como cobre e ouro fecham o caminho elétrico, enquanto plástico e madeira mantêm a corrente interrompida.'
    };
  }
  return {
    isCorrect: false,
    title: 'Organize todos os itens',
    message: 'Arraste cada um dos quatro objetos para a caixa que corresponde ao que acontece com a lâmpada.'
  };
}
    },
    {
      stepId: "step-4-o-nome-das-coisas",
      stepType: "conceptual_screen",
      title: "Condutores e isolantes",
      pedagogicalIntent: "Apresentar formalmente os conceitos de condutor e isolante após a intuição prática ter sido construída de forma indutiva.",
      hook: "No estudo da eletricidade, os materiais ganham nomes especiais de acordo com o que fazem com a corrente.",
      instruction: "Condutores deixam a eletricidade viajar com facilidade através deles. Isolantes oferecem enorme resistência e praticamente bloqueiam essa passagem.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 260\" width=\"100%\" height=\"auto\"><rect x=\"10\" y=\"10\" width=\"480\" height=\"240\" rx=\"16\" fill=\"#0f172a\"/><rect x=\"40\" y=\"85\" width=\"190\" height=\"70\" rx=\"10\" fill=\"#334155\" stroke=\"#38bdf8\" stroke-width=\"2\"/><path d=\"M55 120 L195 120\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-dasharray=\"8 6\"/><polygon points=\"205,120 190,113 190,127\" fill=\"#38bdf8\"/><text x=\"135\" y=\"60\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"15\" font-weight=\"700\">CONDUTORES</text><text x=\"135\" y=\"185\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Cobre, Ouro, Alumínio</text><text x=\"135\" y=\"205\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"12\">A corrente flui livremente</text><rect x=\"270\" y=\"85\" width=\"190\" height=\"70\" rx=\"10\" fill=\"#292524\" stroke=\"#f97316\" stroke-width=\"2\"/><path d=\"M285 120 L335 120\" stroke=\"#f97316\" stroke-width=\"4\"/><line x1=\"345\" y1=\"105\" x2=\"345\" y2=\"135\" stroke=\"#ef4444\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"365\" y=\"60\" text-anchor=\"middle\" fill=\"#f97316\" font-size=\"15\" font-weight=\"700\">ISOLANTES</text><text x=\"365\" y=\"185\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Borracha, Plástico, Vidro</text><text x=\"365\" y=\"205\" text-anchor=\"middle\" fill=\"#f97316\" font-size=\"12\">A passagem fica bloqueada</text></svg>", "quote": "Condutores deixam a eletricidade viajar com facilidade através deles. Isolantes oferecem enorme resistência e praticamente bloqueiam essa passagem."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 260\" width=\"100%\" height=\"auto\"><rect x=\"10\" y=\"10\" width=\"480\" height=\"240\" rx=\"16\" fill=\"#0f172a\"/><rect x=\"40\" y=\"85\" width=\"190\" height=\"70\" rx=\"10\" fill=\"#334155\" stroke=\"#38bdf8\" stroke-width=\"2\"/><path d=\"M55 120 L195 120\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-dasharray=\"8 6\"/><polygon points=\"205,120 190,113 190,127\" fill=\"#38bdf8\"/><text x=\"135\" y=\"60\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"15\" font-weight=\"700\">CONDUTORES</text><text x=\"135\" y=\"185\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Cobre, Ouro, Alumínio</text><text x=\"135\" y=\"205\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"12\">A corrente flui livremente</text><rect x=\"270\" y=\"85\" width=\"190\" height=\"70\" rx=\"10\" fill=\"#292524\" stroke=\"#f97316\" stroke-width=\"2\"/><path d=\"M285 120 L335 120\" stroke=\"#f97316\" stroke-width=\"4\"/><line x1=\"345\" y1=\"105\" x2=\"345\" y2=\"135\" stroke=\"#ef4444\" stroke-width=\"4\" stroke-linecap=\"round\"/><text x=\"365\" y=\"60\" text-anchor=\"middle\" fill=\"#f97316\" font-size=\"15\" font-weight=\"700\">ISOLANTES</text><text x=\"365\" y=\"185\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Borracha, Plástico, Vidro</text><text x=\"365\" y=\"205\" text-anchor=\"middle\" fill=\"#f97316\" font-size=\"12\">A passagem fica bloqueada</text></svg>", "quote": "Condutores deixam a eletricidade viajar com facilidade através deles. Isolantes oferecem enorme resistência e praticamente bloqueiam essa passagem."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'Conceito Compreendido!',
    message: 'Agora que você conhece a diferença entre condutores e isolantes, veja como aplicamos isso na prática.'
  };
}
    },
    {
      stepId: "step-5-o-segredo-do-fio-encapado",
      stepType: "multiple_choice",
      title: "Por dentro do fio",
      pedagogicalIntent: "Compreender a aplicação prática conjunta de condutores e isolantes na segurança e no transporte de eletricidade.",
      hook: "Os cabos dos aparelhos da sua casa são feitos de metal por dentro, mas sempre envolvidos por plástico ou borracha por fora.",
      instruction: "Qual é a razão dessa combinação de dois materiais tão diferentes em um mesmo cabo elétrico?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "O metal conduz a corrente pelo caminho certo, e o plástico isolante impede que a corrente escape ou cause choques."}, {"id": "opt-2", "text": "O plástico serve apenas para dar cor ao fio, pois ele também conduz eletricidade perfeitamente."}, {"id": "opt-3", "text": "O plástico conduz a corrente principal e o metal serve apenas para dar firmeza mecânica ao cabo."}, {"id": "opt-4", "text": "Ambos os materiais são condutores idênticos, garantindo que o dobro de corrente viaje pela tomada."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "O metal conduz a corrente pelo caminho certo, e o plástico isolante impede que a corrente escape ou cause choques."}, {"id": "opt-2", "text": "O plástico serve apenas para dar cor ao fio, pois ele também conduz eletricidade perfeitamente."}, {"id": "opt-3", "text": "O plástico conduz a corrente principal e o metal serve apenas para dar firmeza mecânica ao cabo."}, {"id": "opt-4", "text": "Ambos os materiais são condutores idênticos, garantindo que o dobro de corrente viaje pela tomada."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: 'Selecione uma opção',
      message: 'Pense na utilidade prática de juntar metal e plástico em um cabo.'
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: true,
      title: 'Combinação Inteligente!',
      message: 'Exatamente! O cobre canaliza a corrente para o aparelho, enquanto o plástico encapado protege qualquer um que tocar no fio.'
    };
  }
  if (state.selectedOption === 'opt-2') {
    return {
      isCorrect: false,
      title: 'Lembre-se dos testes',
      message: 'O que aconteceu quando testamos borracha e plástico no circuito? Eles deixaram a corrente passar livremente como o metal fez?'
    };
  }
  if (state.selectedOption === 'opt-3') {
    return {
      isCorrect: false,
      title: 'Quem conduz quem?',
      message: 'Pense no teste da bancada: qual dos dois materiais fez a lâmpada acender quando colocado no circuito?'
    };
  }
  return {
    isCorrect: false,
    title: 'Materiais diferentes',
    message: 'O plástico e o metal possuem papéis opostos na circulação de eletricidade. Analise as funções de condutor e isolante.'
  };
}
    },
    {
      stepId: "step-6-o-teste-da-ferramenta",
      stepType: "hotspot_click",
      title: "A chave do eletricista",
      pedagogicalIntent: "Identificar pontualmente regiões condutoras e isolantes em uma ferramenta real de eletricista através da interação tátil.",
      hook: "Uma chave de fenda usada em reparos elétricos possui partes fabricadas estrategicamente com materiais opostos.",
      instruction: "Clique exatamente na parte da ferramenta que foi projetada para ser um isolante seguro para as mãos do profissional.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 240\" width=\"100%\" height=\"auto\"><rect x=\"10\" y=\"10\" width=\"480\" height=\"220\" rx=\"14\" fill=\"#0f172a\"/><rect x=\"70\" y=\"112\" width=\"190\" height=\"16\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><polygon points=\"70,112 52,120 70,128\" fill=\"#94a3b8\"/><rect x=\"250\" y=\"90\" width=\"170\" height=\"60\" rx=\"18\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"3\"/><rect x=\"280\" y=\"96\" width=\"20\" height=\"48\" rx=\"6\" fill=\"#1e293b\"/><rect x=\"320\" y=\"96\" width=\"20\" height=\"48\" rx=\"6\" fill=\"#1e293b\"/><rect x=\"360\" y=\"96\" width=\"20\" height=\"48\" rx=\"6\" fill=\"#1e293b\"/><text x=\"160\" y=\"160\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\">Haste de aço</text><text x=\"335\" y=\"180\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"13\">Cabo emborrachado</text></svg>", "hotspots": [{"id": "haste_metalica", "cx": 160, "cy": 120, "label": "Haste de Metal"}, {"id": "cabo_emborrachado", "cx": 335, "cy": 120, "label": "Cabo Isolante"}]},
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("hotspot_click", {"svg": "<svg viewBox=\"0 0 500 240\" width=\"100%\" height=\"auto\"><rect x=\"10\" y=\"10\" width=\"480\" height=\"220\" rx=\"14\" fill=\"#0f172a\"/><rect x=\"70\" y=\"112\" width=\"190\" height=\"16\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#94a3b8\" stroke-width=\"2\"/><polygon points=\"70,112 52,120 70,128\" fill=\"#94a3b8\"/><rect x=\"250\" y=\"90\" width=\"170\" height=\"60\" rx=\"18\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"3\"/><rect x=\"280\" y=\"96\" width=\"20\" height=\"48\" rx=\"6\" fill=\"#1e293b\"/><rect x=\"320\" y=\"96\" width=\"20\" height=\"48\" rx=\"6\" fill=\"#1e293b\"/><rect x=\"360\" y=\"96\" width=\"20\" height=\"48\" rx=\"6\" fill=\"#1e293b\"/><text x=\"160\" y=\"160\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"13\">Haste de aço</text><text x=\"335\" y=\"180\" text-anchor=\"middle\" fill=\"#fbbf24\" font-size=\"13\">Cabo emborrachado</text></svg>", "hotspots": [{"id": "haste_metalica", "cx": 160, "cy": 120, "label": "Haste de Metal"}, {"id": "cabo_emborrachado", "cx": 335, "cy": 120, "label": "Cabo Isolante"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedHotspot) {
    return {
      isCorrect: false,
      title: 'Selecione uma parte',
      message: 'Clique na área da ferramenta projetada para manter o profissional em segurança.'
    };
  }
  if (state.selectedHotspot === 'cabo_emborrachado') {
    return {
      isCorrect: true,
      title: 'Segurança em Primeiro Lugar!',
      message: 'Correto! O cabo de borracha e plástico espesso bloqueia a corrente elétrica, protegendo as mãos de quem segura a ferramenta.'
    };
  }
  if (state.selectedHotspot === 'haste_metalica') {
    return {
      isCorrect: false,
      title: 'Atenção ao perigo',
      message: 'A haste de aço é feita de metal, ou seja, é uma ótima condutora. Se houver eletricidade nela, tocar ali permitiria que a corrente passasse direto para o seu corpo.'
    };
  }
  return {
    isCorrect: false,
    title: 'Observe a ferramenta',
    message: 'Identifique onde ficam os materiais condutores e onde ficam os materiais isolantes.'
  };
}
    }
  ]
};
