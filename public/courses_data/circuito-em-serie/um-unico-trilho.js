/**
 * Módulo de Lição Interativa: Um Único Trilho
 * Curso: circuito-em-serie
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-serie",
  lessonId: "um-unico-trilho",
  title: "Um Único Trilho",
  description: "Monte duas lâmpadas em fila no mesmo fio e descubra como o brilho delas muda quando dividem o mesmo caminho.",
  steps: [
    {
      stepId: "acendendo-uma-lampada",
      stepType: "svg_interactive",
      title: "O Ponto de Partida",
      pedagogicalIntent: "Perceber que a eletricidade precisa de um caminho contínuo e fechado para fazer uma lâmpada brilhar com força total.",
      hook: "Pense na eletricidade como um trem que só consegue andar se os trilhos formarem uma volta completa.",
      instruction: "Arraste a ponta solta do fio até a base da lâmpada para fechar o caminho e veja o que acontece.",
      fillBlankTarget: "",
      initialState: {"wireX": 200, "wireY": 200, "connected": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 250');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';

  const targetX = 295;
  const targetY = 175;

  const isConn = !!(state && state.connected);
  const curX = state && typeof state.wireX === 'number' ? state.wireX : 195;
  const curY = state && typeof state.wireY === 'number' ? state.wireY : 195;

  const glowCircle = document.createElementNS(svgNS, 'circle');
  glowCircle.setAttribute('cx', '295');
  glowCircle.setAttribute('cy', '100');
  glowCircle.setAttribute('r', '52');
  glowCircle.setAttribute('fill', '#fde047');
  glowCircle.setAttribute('opacity', isConn ? '0.45' : '0');
  svg.appendChild(glowCircle);

  const topWire = document.createElementNS(svgNS, 'path');
  topWire.setAttribute('d', 'M 75 72 L 75 38 L 295 38 L 295 65');
  topWire.setAttribute('fill', 'none');
  topWire.setAttribute('stroke', '#1e293b');
  topWire.setAttribute('stroke-width', '4');
  topWire.setAttribute('stroke-linecap', 'round');
  topWire.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(topWire);

  const bulbRightLead = document.createElementNS(svgNS, 'path');
  bulbRightLead.setAttribute('d', 'M 295 65 L 315 65 L 315 148 L 308 148');
  bulbRightLead.setAttribute('fill', 'none');
  bulbRightLead.setAttribute('stroke', '#334155');
  bulbRightLead.setAttribute('stroke-width', '3.5');
  bulbRightLead.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(bulbRightLead);

  const batG = document.createElementNS(svgNS, 'g');
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '45');
  batShadow.setAttribute('y', '84');
  batShadow.setAttribute('width', '60');
  batShadow.setAttribute('height', '102');
  batShadow.setAttribute('rx', '10');
  batShadow.setAttribute('fill', '#0f172a');
  batG.appendChild(batShadow);

  const batCapPos = document.createElementNS(svgNS, 'rect');
  batCapPos.setAttribute('x', '65');
  batCapPos.setAttribute('y', '70');
  batCapPos.setAttribute('width', '20');
  batCapPos.setAttribute('height', '12');
  batCapPos.setAttribute('rx', '3');
  batCapPos.setAttribute('fill', '#94a3b8');
  batG.appendChild(batCapPos);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '45');
  batBody.setAttribute('y', '78');
  batBody.setAttribute('width', '60');
  batBody.setAttribute('height', '100');
  batBody.setAttribute('rx', '10');
  batBody.setAttribute('fill', '#1e293b');
  batG.appendChild(batBody);

  const batTopBand = document.createElementNS(svgNS, 'path');
  batTopBand.setAttribute('d', 'M 45 88 Q 45 78 55 78 L 95 78 Q 105 78 105 88 L 105 112 L 45 112 Z');
  batTopBand.setAttribute('fill', '#f59e0b');
  batG.appendChild(batTopBand);

  const plusTxt = document.createElementNS(svgNS, 'text');
  plusTxt.setAttribute('x', '75');
  plusTxt.setAttribute('y', '96');
  plusTxt.setAttribute('fill', '#0f172a');
  plusTxt.setAttribute('font-size', '22');
  plusTxt.setAttribute('font-weight', '700');
  plusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  plusTxt.setAttribute('text-anchor', 'middle');
  plusTxt.setAttribute('dominant-baseline', 'central');
  plusTxt.textContent = '+';
  batG.appendChild(plusTxt);

  const minusTxt = document.createElementNS(svgNS, 'text');
  minusTxt.setAttribute('x', '75');
  minusTxt.setAttribute('y', '156');
  minusTxt.setAttribute('fill', '#f8fafc');
  minusTxt.setAttribute('font-size', '24');
  minusTxt.setAttribute('font-weight', '700');
  minusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  minusTxt.setAttribute('text-anchor', 'middle');
  minusTxt.setAttribute('dominant-baseline', 'central');
  minusTxt.textContent = '-';
  batG.appendChild(minusTxt);

  const batCapNeg = document.createElementNS(svgNS, 'rect');
  batCapNeg.setAttribute('x', '65');
  batCapNeg.setAttribute('y', '184');
  batCapNeg.setAttribute('width', '20');
  batCapNeg.setAttribute('height', '8');
  batCapNeg.setAttribute('rx', '2');
  batCapNeg.setAttribute('fill', '#94a3b8');
  batG.appendChild(batCapNeg);
  svg.appendChild(batG);

  const targetRing = document.createElementNS(svgNS, 'circle');
  targetRing.setAttribute('cx', String(targetX));
  targetRing.setAttribute('cy', String(targetY));
  targetRing.setAttribute('r', '17');
  targetRing.setAttribute('fill', '#f1f5f9');
  targetRing.setAttribute('stroke', '#94a3b8');
  targetRing.setAttribute('stroke-width', '2');
  targetRing.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(targetRing);

  const bulbG = document.createElementNS(svgNS, 'g');
  const bulbGlass = document.createElementNS(svgNS, 'circle');
  bulbGlass.setAttribute('cx', '295');
  bulbGlass.setAttribute('cy', '100');
  bulbGlass.setAttribute('r', '32');
  bulbGlass.setAttribute('fill', isConn ? '#fef08a' : '#f8fafc');
  bulbGlass.setAttribute('stroke', isConn ? '#eab308' : '#94a3b8');
  bulbGlass.setAttribute('stroke-width', '2.5');
  bulbG.appendChild(bulbGlass);

  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 285 130 L 285 102 L 290 92 L 295 104 L 300 92 L 305 102 L 305 130');
  filament.setAttribute('fill', 'none');
  filament.setAttribute('stroke', isConn ? '#ca8a04' : '#64748b');
  filament.setAttribute('stroke-width', isConn ? '3' : '2');
  filament.setAttribute('stroke-linejoin', 'round');
  bulbG.appendChild(filament);

  const bulbBase = document.createElementNS(svgNS, 'rect');
  bulbBase.setAttribute('x', '281');
  bulbBase.setAttribute('y', '128');
  bulbBase.setAttribute('width', '28');
  bulbBase.setAttribute('height', '28');
  bulbBase.setAttribute('rx', '4');
  bulbBase.setAttribute('fill', '#64748b');
  bulbBase.setAttribute('stroke', '#334155');
  bulbBase.setAttribute('stroke-width', '2');
  bulbG.appendChild(bulbBase);

  const thread1 = document.createElementNS(svgNS, 'line');
  thread1.setAttribute('x1', '281'); thread1.setAttribute('y1', '137');
  thread1.setAttribute('x2', '309'); thread1.setAttribute('y2', '137');
  thread1.setAttribute('stroke', '#334155'); thread1.setAttribute('stroke-width', '2');
  bulbG.appendChild(thread1);

  const thread2 = document.createElementNS(svgNS, 'line');
  thread2.setAttribute('x1', '281'); thread2.setAttribute('y1', '146');
  thread2.setAttribute('x2', '309'); thread2.setAttribute('y2', '146');
  thread2.setAttribute('stroke', '#334155'); thread2.setAttribute('stroke-width', '2');
  bulbG.appendChild(thread2);

  const baseTip = document.createElementNS(svgNS, 'path');
  baseTip.setAttribute('d', 'M 286 156 L 304 156 L 300 166 L 290 166 Z');
  baseTip.setAttribute('fill', '#1e293b');
  bulbG.appendChild(baseTip);

  const contactPoint = document.createElementNS(svgNS, 'circle');
  contactPoint.setAttribute('cx', String(targetX));
  contactPoint.setAttribute('cy', String(targetY));
  contactPoint.setAttribute('r', '6');
  contactPoint.setAttribute('fill', '#475569');
  bulbG.appendChild(contactPoint);
  svg.appendChild(bulbG);

  const bottomWire = document.createElementNS(svgNS, 'path');
  bottomWire.setAttribute('fill', 'none');
  bottomWire.setAttribute('stroke', '#1e293b');
  bottomWire.setAttribute('stroke-width', '4');
  bottomWire.setAttribute('stroke-linecap', 'round');
  svg.appendChild(bottomWire);

  function updateWireVisuals(x, y, connected) {
    const midX = (75 + x) / 2;
    const ctrlY = Math.max(225, y + 25);
    bottomWire.setAttribute('d', 'M 75 192 L 75 212 Q ' + midX + ' ' + ctrlY + ' ' + x + ' ' + y);
    glowCircle.setAttribute('opacity', connected ? '0.45' : '0');
    bulbGlass.setAttribute('fill', connected ? '#fef08a' : '#f8fafc');
    bulbGlass.setAttribute('stroke', connected ? '#eab308' : '#94a3b8');
    filament.setAttribute('stroke', connected ? '#ca8a04' : '#64748b');
    filament.setAttribute('stroke-width', connected ? '3' : '2');
  }

  updateWireVisuals(curX, curY, isConn);

  const handleG = document.createElementNS(svgNS, 'g');
  handleG.style.cursor = 'grab';
  handleG.setAttribute('transform', 'translate(' + curX + ',' + curY + ')');

  const touchCircle = document.createElementNS(svgNS, 'circle');
  touchCircle.setAttribute('cx', '0');
  touchCircle.setAttribute('cy', '0');
  touchCircle.setAttribute('r', '28');
  touchCircle.setAttribute('fill', 'transparent');
  handleG.appendChild(touchCircle);

  const haloCircle = document.createElementNS(svgNS, 'circle');
  haloCircle.setAttribute('cx', '0');
  haloCircle.setAttribute('cy', '0');
  haloCircle.setAttribute('r', '20');
  haloCircle.setAttribute('fill', '#2563eb');
  haloCircle.setAttribute('opacity', '0.18');
  handleG.appendChild(haloCircle);

  const visualCircle = document.createElementNS(svgNS, 'circle');
  visualCircle.setAttribute('cx', '0');
  visualCircle.setAttribute('cy', '0');
  visualCircle.setAttribute('r', '15');
  visualCircle.setAttribute('fill', '#2563eb');
  visualCircle.setAttribute('stroke', '#ffffff');
  visualCircle.setAttribute('stroke-width', '2.5');
  handleG.appendChild(visualCircle);

  const innerDot = document.createElementNS(svgNS, 'circle');
  innerDot.setAttribute('cx', '0');
  innerDot.setAttribute('cy', '0');
  innerDot.setAttribute('r', '5');
  innerDot.setAttribute('fill', '#f59e0b');
  handleG.appendChild(innerDot);
  svg.appendChild(handleG);

  const dragCtrl = helpers.makeDraggable(handleG, {
    svg: svg,
    bounds: { minX: 110, maxX: 345, minY: 130, maxY: 225 },
    getPos: () => ({ x: state.wireX || 195, y: state.wireY || 195 }),
    setPos: (x, y) => {
      handleG.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    },
    onMove: (pos) => {
      const dist = Math.hypot(pos.x - targetX, pos.y - targetY);
      const conn = dist <= 25;
      state.wireX = pos.x;
      state.wireY = pos.y;
      state.connected = conn;
      updateWireVisuals(pos.x, pos.y, conn);
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const dist = Math.hypot(pos.x - targetX, pos.y - targetY);
      if (dist <= 25) {
        helpers.playSound('snap');
        state.wireX = targetX;
        state.wireY = targetY;
        state.connected = true;
        handleG.setAttribute('transform', 'translate(' + targetX + ',' + targetY + ')');
        updateWireVisuals(targetX, targetY, true);
      } else {
        helpers.playSound('release');
        state.wireX = pos.x;
        state.wireY = pos.y;
        state.connected = false;
        updateWireVisuals(pos.x, pos.y, false);
      }
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const x = state && typeof state.wireX === 'number' ? state.wireX : 200;
  const y = state && typeof state.wireY === 'number' ? state.wireY : 200;
  const dist = Math.hypot(x - 295, y - 175);
  if ((state && state.connected) || dist <= 25) {
    return {
      isCorrect: true,
      title: 'Caminho Fechado!',
      message: 'Ao encostar o fio na base da lâmpada, você completou um caminho contínuo de ida e volta até a pilha, permitindo que a lâmpada se acenda.'
    };
  }
  return {
    isCorrect: false,
    title: 'O circuito ainda está aberto',
    message: 'A eletricidade não consegue pular pelo ar. Encoste a ponta do fio exatamente no contato da base da lâmpada para fechar o percurso.'
  };
}
    },
    {
      stepId: "colocando-duas-na-fila",
      stepType: "svg_interactive",
      title: "Duas Lâmpadas no Mesmo Fio",
      pedagogicalIntent: "Descobrir empiricamente que colocar duas lâmpadas em sequência no mesmo fio faz com que ambas fiquem mais fracas.",
      hook: "E se colocarmos duas lâmpadas em fila indiana, forçando a eletricidade a atravessar uma depois da outra?",
      instruction: "Arraste a segunda lâmpada para o espaço vazio do fio para colocá-la na mesma fila da primeira.",
      fillBlankTarget: "",
      initialState: {"bulb2X": 185, "bulb2Y": 205, "placed": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';

  const slotX = 185;
  const slotY = 58;

  const isPlaced = !!(state && state.placed);
  const curX = state && typeof state.bulb2X === 'number' ? state.bulb2X : 185;
  const curY = state && typeof state.bulb2Y === 'number' ? state.bulb2Y : 205;

  const trayRect = document.createElementNS(svgNS, 'rect');
  trayRect.setAttribute('x', '125');
  trayRect.setAttribute('y', '165');
  trayRect.setAttribute('width', '120');
  trayRect.setAttribute('height', '82');
  trayRect.setAttribute('rx', '12');
  trayRect.setAttribute('fill', '#f8fafc');
  trayRect.setAttribute('stroke', '#cbd5e1');
  trayRect.setAttribute('stroke-width', '2');
  trayRect.setAttribute('stroke-dasharray', '5,5');
  svg.appendChild(trayRect);

  const wireLeftTop = document.createElementNS(svgNS, 'path');
  wireLeftTop.setAttribute('d', 'M 65 72 L 65 58 L 145 58');
  wireLeftTop.setAttribute('fill', 'none');
  wireLeftTop.setAttribute('stroke', '#1e293b');
  wireLeftTop.setAttribute('stroke-width', '4');
  wireLeftTop.setAttribute('stroke-linecap', 'round');
  wireLeftTop.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wireLeftTop);

  const wireRightTop = document.createElementNS(svgNS, 'path');
  wireRightTop.setAttribute('d', 'M 225 58 L 275 58');
  wireRightTop.setAttribute('fill', 'none');
  wireRightTop.setAttribute('stroke', '#1e293b');
  wireRightTop.setAttribute('stroke-width', '4');
  wireRightTop.setAttribute('stroke-linecap', 'round');
  svg.appendChild(wireRightTop);

  const wireBottom = document.createElementNS(svgNS, 'path');
  wireBottom.setAttribute('d', 'M 335 58 L 350 58 L 350 150 L 65 150 L 65 142');
  wireBottom.setAttribute('fill', 'none');
  wireBottom.setAttribute('stroke', '#1e293b');
  wireBottom.setAttribute('stroke-width', '4');
  wireBottom.setAttribute('stroke-linecap', 'round');
  wireBottom.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wireBottom);

  const slotBox = document.createElementNS(svgNS, 'rect');
  slotBox.setAttribute('x', '145');
  slotBox.setAttribute('y', '22');
  slotBox.setAttribute('width', '80');
  slotBox.setAttribute('height', '68');
  slotBox.setAttribute('rx', '10');
  slotBox.setAttribute('fill', '#f1f5f9');
  slotBox.setAttribute('stroke', '#94a3b8');
  slotBox.setAttribute('stroke-width', '2');
  slotBox.setAttribute('stroke-dasharray', '5,5');
  svg.appendChild(slotBox);

  const termLeft = document.createElementNS(svgNS, 'circle');
  termLeft.setAttribute('cx', '145'); termLeft.setAttribute('cy', '58'); termLeft.setAttribute('r', '5');
  termLeft.setAttribute('fill', '#475569');
  svg.appendChild(termLeft);

  const termRight = document.createElementNS(svgNS, 'circle');
  termRight.setAttribute('cx', '225'); termRight.setAttribute('cy', '58'); termRight.setAttribute('r', '5');
  termRight.setAttribute('fill', '#475569');
  svg.appendChild(termRight);

  const batG = document.createElementNS(svgNS, 'g');
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '41'); batShadow.setAttribute('y', '78');
  batShadow.setAttribute('width', '48'); batShadow.setAttribute('height', '66');
  batShadow.setAttribute('rx', '8'); batShadow.setAttribute('fill', '#0f172a');
  batG.appendChild(batShadow);

  const batCap = document.createElementNS(svgNS, 'rect');
  batCap.setAttribute('x', '57'); batCap.setAttribute('y', '66');
  batCap.setAttribute('width', '16'); batCap.setAttribute('height', '10');
  batCap.setAttribute('rx', '2'); batCap.setAttribute('fill', '#94a3b8');
  batG.appendChild(batCap);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '41'); batBody.setAttribute('y', '73');
  batBody.setAttribute('width', '48'); batBody.setAttribute('height', '65');
  batBody.setAttribute('rx', '8'); batBody.setAttribute('fill', '#1e293b');
  batG.appendChild(batBody);

  const batTop = document.createElementNS(svgNS, 'path');
  batTop.setAttribute('d', 'M 41 81 Q 41 73 49 73 L 81 73 Q 89 73 89 81 L 89 96 L 41 96 Z');
  batTop.setAttribute('fill', '#f59e0b');
  batG.appendChild(batTop);

  const plusT = document.createElementNS(svgNS, 'text');
  plusT.setAttribute('x', '65'); plusT.setAttribute('y', '85');
  plusT.setAttribute('fill', '#0f172a'); plusT.setAttribute('font-size', '18');
  plusT.setAttribute('font-weight', '700'); plusT.setAttribute('font-family', 'system-ui, sans-serif');
  plusT.setAttribute('text-anchor', 'middle'); plusT.setAttribute('dominant-baseline', 'central');
  plusT.textContent = '+';
  batG.appendChild(plusT);

  const minusT = document.createElementNS(svgNS, 'text');
  minusT.setAttribute('x', '65'); minusT.setAttribute('y', '122');
  minusT.setAttribute('fill', '#f8fafc'); minusT.setAttribute('font-size', '20');
  minusT.setAttribute('font-weight', '700'); minusT.setAttribute('font-family', 'system-ui, sans-serif');
  minusT.setAttribute('text-anchor', 'middle'); minusT.setAttribute('dominant-baseline', 'central');
  minusT.textContent = '-';
  batG.appendChild(minusT);
  svg.appendChild(batG);

  function createBulbGroup(isInteractive) {
    const g = document.createElementNS(svgNS, 'g');
    const glow = document.createElementNS(svgNS, 'circle');
    glow.setAttribute('cx', '0'); glow.setAttribute('cy', '-14');
    glow.setAttribute('r', '32'); glow.setAttribute('fill', '#fde047');
    glow.setAttribute('opacity', '0');
    g.appendChild(glow);

    const leadL = document.createElementNS(svgNS, 'line');
    leadL.setAttribute('x1', '-30'); leadL.setAttribute('y1', '0');
    leadL.setAttribute('x2', '-12'); leadL.setAttribute('y2', '0');
    leadL.setAttribute('stroke', '#334155'); leadL.setAttribute('stroke-width', '4');
    leadL.setAttribute('stroke-linecap', 'round');
    g.appendChild(leadL);

    const leadR = document.createElementNS(svgNS, 'line');
    leadR.setAttribute('x1', '12'); leadR.setAttribute('y1', '0');
    leadR.setAttribute('x2', '30'); leadR.setAttribute('y2', '0');
    leadR.setAttribute('stroke', '#334155'); leadR.setAttribute('stroke-width', '4');
    leadR.setAttribute('stroke-linecap', 'round');
    g.appendChild(leadR);

    const glass = document.createElementNS(svgNS, 'circle');
    glass.setAttribute('cx', '0'); glass.setAttribute('cy', '-16');
    glass.setAttribute('r', '20'); glass.setAttribute('fill', '#f8fafc');
    glass.setAttribute('stroke', '#94a3b8'); glass.setAttribute('stroke-width', '2.5');
    g.appendChild(glass);

    const fil = document.createElementNS(svgNS, 'path');
    fil.setAttribute('d', 'M -7 0 L -7 -15 L -3 -22 L 0 -14 L 3 -22 L 7 -15 L 7 0');
    fil.setAttribute('fill', 'none'); fil.setAttribute('stroke', '#64748b');
    fil.setAttribute('stroke-width', '2'); fil.setAttribute('stroke-linejoin', 'round');
    g.appendChild(fil);

    const base = document.createElementNS(svgNS, 'rect');
    base.setAttribute('x', '-12'); base.setAttribute('y', '-4');
    base.setAttribute('width', '24'); base.setAttribute('height', '16');
    base.setAttribute('rx', '3'); base.setAttribute('fill', '#64748b');
    base.setAttribute('stroke', '#334155'); base.setAttribute('stroke-width', '2');
    g.appendChild(base);

    if (isInteractive) {
      const touch = document.createElementNS(svgNS, 'circle');
      touch.setAttribute('cx', '0'); touch.setAttribute('cy', '-8');
      touch.setAttribute('r', '34'); touch.setAttribute('fill', 'transparent');
      g.appendChild(touch);

      const badgeHalo = document.createElementNS(svgNS, 'circle');
      badgeHalo.setAttribute('cx', '0'); badgeHalo.setAttribute('cy', '16');
      badgeHalo.setAttribute('r', '14'); badgeHalo.setAttribute('fill', '#2563eb');
      badgeHalo.setAttribute('opacity', '0.18');
      g.appendChild(badgeHalo);

      const badge = document.createElementNS(svgNS, 'circle');
      badge.setAttribute('cx', '0'); badge.setAttribute('cy', '16');
      badge.setAttribute('r', '10'); badge.setAttribute('fill', '#2563eb');
      badge.setAttribute('stroke', '#ffffff'); badge.setAttribute('stroke-width', '2');
      g.appendChild(badge);
    }

    return { g: g, glow: glow, glass: glass, fil: fil };
  }

  const bulb1 = createBulbGroup(false);
  bulb1.g.setAttribute('transform', 'translate(305, 58)');
  svg.appendChild(bulb1.g);

  const bulb2 = createBulbGroup(true);
  bulb2.g.style.cursor = 'grab';
  bulb2.g.setAttribute('transform', 'translate(' + curX + ',' + curY + ')');
  svg.appendChild(bulb2.g);

  function updateBulbsState(lit) {
    [bulb1, bulb2].forEach(b => {
      b.glow.setAttribute('opacity', lit ? '0.38' : '0');
      b.glass.setAttribute('fill', lit ? '#fef08a' : '#f8fafc');
      b.glass.setAttribute('stroke', lit ? '#eab308' : '#94a3b8');
      b.fil.setAttribute('stroke', lit ? '#ca8a04' : '#64748b');
      b.fil.setAttribute('stroke-width', lit ? '2.5' : '2');
    });
  }

  updateBulbsState(isPlaced);

  helpers.makeDraggable(bulb2.g, {
    svg: svg,
    bounds: { minX: 60, maxX: 320, minY: 40, maxY: 220 },
    getPos: () => ({ x: state.bulb2X || 185, y: state.bulb2Y || 205 }),
    setPos: (x, y) => {
      bulb2.g.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    },
    onMove: (pos) => {
      const dist = Math.hypot(pos.x - slotX, pos.y - slotY);
      const near = dist <= 28;
      state.bulb2X = pos.x;
      state.bulb2Y = pos.y;
      state.placed = near;
      updateBulbsState(near);
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const dist = Math.hypot(pos.x - slotX, pos.y - slotY);
      if (dist <= 32) {
        helpers.playSound('snap');
        state.bulb2X = slotX;
        state.bulb2Y = slotY;
        state.placed = true;
        bulb2.g.setAttribute('transform', 'translate(' + slotX + ',' + slotY + ')');
        updateBulbsState(true);
      } else {
        helpers.playSound('release');
        state.bulb2X = pos.x;
        state.bulb2Y = pos.y;
        state.placed = false;
        updateBulbsState(false);
      }
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const x = state && typeof state.bulb2X === 'number' ? state.bulb2X : 185;
  const y = state && typeof state.bulb2Y === 'number' ? state.bulb2Y : 205;
  const dist = Math.hypot(x - 185, y - 58);
  if ((state && state.placed) || dist <= 32) {
    return {
      isCorrect: true,
      title: 'Duas Lâmpadas em Série!',
      message: 'Excelente! Agora as duas lâmpadas compartilham exatamente o mesmo fio, formando um único caminho contínuo para a corrente elétrica.'
    };
  }
  return {
    isCorrect: false,
    title: 'Posicione na fila',
    message: 'Para que as duas fiquem em sequência, encaixe a lâmpada exatamente no espaço aberto do fio.'
  };
}
    },
    {
      stepId: "comparando-o-brilho",
      stepType: "multiple_choice",
      title: "Quem Brilha Mais?",
      pedagogicalIntent: "Desconstruir a ideia intuitiva errada de que a primeira lâmpada da fila 'gasta' a energia antes de passar para a segunda.",
      hook: "Muitas pessoas acham que a primeira lâmpada consome a força primeiro e deixa apenas as sobras para a segunda.",
      instruction: "Olhe atentamente para as duas lâmpadas que você acabou de ligar em fila. Qual delas está brilhando com mais força?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "As duas brilham exatamente igual, porém ambas estão mais fracas que antes."}, {"id": "opt-2", "text": "A primeira lâmpada brilha mais, porque recebe a eletricidade primeiro."}, {"id": "opt-3", "text": "A segunda lâmpada brilha mais, porque acumula a força que vem da primeira."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "As duas brilham exatamente igual, porém ambas estão mais fracas que antes."}, {"id": "opt-2", "text": "A primeira lâmpada brilha mais, porque recebe a eletricidade primeiro."}, {"id": "opt-3", "text": "A segunda lâmpada brilha mais, porque acumula a força que vem da primeira."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (state && state.selectedOption === 'opt-1') {
    return {
      isCorrect: true,
      title: 'Brilho idêntico e compartilhado',
      message: 'Exatamente! A corrente elétrica percorre todo o circuito ao mesmo tempo. Como as duas lâmpadas dividem a mesma fonte de energia, elas brilham com a mesma intensidade, de forma mais suave.'
    };
  }
  if (state && state.selectedOption === 'opt-2') {
    return {
      isCorrect: false,
      title: 'Observe os halos de luz',
      message: 'Será que uma está realmente mais forte que a outra? Olhe o brilho ao redor de cada bulbo: a corrente passa por todo o percurso ao mesmo tempo, sem gastar os elétrons no caminho.'
    };
  }
  if (state && state.selectedOption === 'opt-3') {
    return {
      isCorrect: false,
      title: 'A corrente não se acumula',
      message: 'A eletricidade não para nem se junta na segunda lâmpada. O fluxo é contínuo e constante em toda a extensão do fio.'
    };
  }
  return {
    isCorrect: false,
    title: 'Escolha uma opção',
    message: 'Selecione a alternativa que melhor descreve o brilho observado nas lâmpadas.'
  };
}
    },
    {
      stepId: "comparador-uma-ou-duas",
      stepType: "before_after_slider",
      title: "O Efeito da Fila",
      pedagogicalIntent: "Perceber o contraste imediato entre o brilho de 1 lâmpada e o brilho compartilhado de 2 lâmpadas no mesmo circuito.",
      hook: "Colocar obstáculos em fila faz a pilha inteira ter que se esforçar o dobro para empurrar a corrente.",
      instruction: "Arraste o divisor para a esquerda e para a direita para comparar o circuito de uma lâmpada com o de duas lâmpadas em fila.",
      fillBlankTarget: "",
      declarativeConfig: {"beforeLabel": "1 Lâmpada (Intenso)", "afterLabel": "2 Lâmpadas em Fila (Suave)", "beforeContent": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#090d16\" rx=\"16\"/><rect x=\"40\" y=\"110\" width=\"44\" height=\"100\" rx=\"6\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"54\" y=\"96\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#e2e8f0\"/><text x=\"62\" y=\"165\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1.5V</text><path d=\"M 62 96 L 62 50 L 330 50 L 330 115\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 330 205 L 330 270 L 62 270 L 62 210\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"330\" cy=\"160\" r=\"75\" fill=\"#fbbf24\" opacity=\"0.22\"/><circle cx=\"330\" cy=\"160\" r=\"50\" fill=\"#fef08a\" opacity=\"0.45\"/><circle cx=\"330\" cy=\"160\" r=\"32\" fill=\"#fef9c3\" stroke=\"#f59e0b\" stroke-width=\"3\"/><path d=\"M 322 170 Q 330 142 338 170\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"320\" y=\"185\" width=\"20\" height=\"20\" fill=\"#64748b\" rx=\"3\"/><line x1=\"330\" y1=\"70\" x2=\"330\" y2=\"92\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"330\" y1=\"228\" x2=\"330\" y2=\"250\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"160\" x2=\"262\" y2=\"160\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"398\" y1=\"160\" x2=\"420\" y2=\"160\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"330\" y=\"300\" fill=\"#fbbf24\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1 Lâmpada: Brilho Máximo</text></svg>", "afterContent": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#090d16\" rx=\"16\"/><rect x=\"40\" y=\"110\" width=\"44\" height=\"100\" rx=\"6\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"54\" y=\"96\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#e2e8f0\"/><text x=\"62\" y=\"165\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1.5V</text><path d=\"M 62 96 L 62 50 L 230 50 L 230 115\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 230 205 L 230 235 L 390 235 L 390 205\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 390 115 L 390 50 L 460 50 L 460 270 L 62 270 L 62 210\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"230\" cy=\"160\" r=\"38\" fill=\"#fbbf24\" opacity=\"0.15\"/><circle cx=\"230\" cy=\"160\" r=\"26\" fill=\"#fef08a\" opacity=\"0.25\"/><circle cx=\"230\" cy=\"160\" r=\"24\" fill=\"#fef9c3\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M 224 168 Q 230 148 236 168\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"222\" y=\"182\" width=\"16\" height=\"16\" fill=\"#64748b\" rx=\"2\"/><circle cx=\"390\" cy=\"160\" r=\"38\" fill=\"#fbbf24\" opacity=\"0.15\"/><circle cx=\"390\" cy=\"160\" r=\"26\" fill=\"#fef08a\" opacity=\"0.25\"/><circle cx=\"390\" cy=\"160\" r=\"24\" fill=\"#fef9c3\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M 384 168 Q 390 148 396 168\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"382\" y=\"182\" width=\"16\" height=\"16\" fill=\"#64748b\" rx=\"2\"/><text x=\"310\" y=\"300\" fill=\"#fde047\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">2 Lâmpadas: Luz Dividida e Suave</text></svg>"},
      initialState: {"sliderPosition": 50, "minSeen": 50, "maxSeen": 50},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("before_after_slider", {"beforeLabel": "1 Lâmpada (Intenso)", "afterLabel": "2 Lâmpadas em Fila (Suave)", "beforeContent": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#090d16\" rx=\"16\"/><rect x=\"40\" y=\"110\" width=\"44\" height=\"100\" rx=\"6\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"54\" y=\"96\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#e2e8f0\"/><text x=\"62\" y=\"165\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1.5V</text><path d=\"M 62 96 L 62 50 L 330 50 L 330 115\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 330 205 L 330 270 L 62 270 L 62 210\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"330\" cy=\"160\" r=\"75\" fill=\"#fbbf24\" opacity=\"0.22\"/><circle cx=\"330\" cy=\"160\" r=\"50\" fill=\"#fef08a\" opacity=\"0.45\"/><circle cx=\"330\" cy=\"160\" r=\"32\" fill=\"#fef9c3\" stroke=\"#f59e0b\" stroke-width=\"3\"/><path d=\"M 322 170 Q 330 142 338 170\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"3\"/><rect x=\"320\" y=\"185\" width=\"20\" height=\"20\" fill=\"#64748b\" rx=\"3\"/><line x1=\"330\" y1=\"70\" x2=\"330\" y2=\"92\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"330\" y1=\"228\" x2=\"330\" y2=\"250\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"240\" y1=\"160\" x2=\"262\" y2=\"160\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"398\" y1=\"160\" x2=\"420\" y2=\"160\" stroke=\"#fbbf24\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"330\" y=\"300\" fill=\"#fbbf24\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">1 Lâmpada: Brilho Máximo</text></svg>", "afterContent": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#090d16\" rx=\"16\"/><rect x=\"40\" y=\"110\" width=\"44\" height=\"100\" rx=\"6\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"54\" y=\"96\" width=\"16\" height=\"14\" rx=\"3\" fill=\"#e2e8f0\"/><text x=\"62\" y=\"165\" fill=\"#f8fafc\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\">1.5V</text><path d=\"M 62 96 L 62 50 L 230 50 L 230 115\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 230 205 L 230 235 L 390 235 L 390 205\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M 390 115 L 390 50 L 460 50 L 460 270 L 62 270 L 62 210\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"230\" cy=\"160\" r=\"38\" fill=\"#fbbf24\" opacity=\"0.15\"/><circle cx=\"230\" cy=\"160\" r=\"26\" fill=\"#fef08a\" opacity=\"0.25\"/><circle cx=\"230\" cy=\"160\" r=\"24\" fill=\"#fef9c3\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M 224 168 Q 230 148 236 168\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"222\" y=\"182\" width=\"16\" height=\"16\" fill=\"#64748b\" rx=\"2\"/><circle cx=\"390\" cy=\"160\" r=\"38\" fill=\"#fbbf24\" opacity=\"0.15\"/><circle cx=\"390\" cy=\"160\" r=\"26\" fill=\"#fef08a\" opacity=\"0.25\"/><circle cx=\"390\" cy=\"160\" r=\"24\" fill=\"#fef9c3\" stroke=\"#b45309\" stroke-width=\"2\"/><path d=\"M 384 168 Q 390 148 396 168\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"382\" y=\"182\" width=\"16\" height=\"16\" fill=\"#64748b\" rx=\"2\"/><text x=\"310\" y=\"300\" fill=\"#fde047\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\">2 Lâmpadas: Luz Dividida e Suave</text></svg>"}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (state && ((state.minSeen !== undefined && state.minSeen <= 25 && state.maxSeen >= 75) || (state.sliderPosition !== undefined && (state.sliderPosition < 25 || state.sliderPosition > 75)))) {
    return {
      isCorrect: true,
      title: 'Diferença Notável',
      message: 'Perfeito! Com apenas uma lâmpada, todo o fluxo passa por ela com força total. Ao colocar duas em fila, o esforço da pilha é dividido igualmente e ambas passam a emitir uma luz mais branda.'
    };
  }
  return {
    isCorrect: false,
    title: 'Explore os dois lados',
    message: 'Mova o divisor totalmente para os dois lados para enxergar com clareza a diferença de intensidade entre os circuitos.'
  };
}
    },
    {
      stepId: "desafio-do-caminho-unico",
      stepType: "multiple_choice",
      title: "A Regra do Trilho Único",
      pedagogicalIntent: "Consolidar a lei intuitiva do circuito em série: há apenas um único caminho para a corrente, então tudo o que acontece nele afeta igualmente todas as lâmpadas.",
      hook: "Quando tudo está em um único trilho, ninguém anda sozinho.",
      instruction: "Com base em tudo o que você experimentou, o que acontece quando ligamos lâmpadas em fila no mesmo fio?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-a", "text": "As lâmpadas dividem o mesmo caminho e a mesma energia da pilha, por isso brilham igualmente com menos força."}, {"id": "opt-b", "text": "A primeira lâmpada fica com toda a energia e a segunda serve apenas para fechar o contato."}, {"id": "opt-c", "text": "O brilho de cada lâmpada dobra, porque ter duas lâmpadas puxa o dobro de luz da pilha."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-a", "text": "As lâmpadas dividem o mesmo caminho e a mesma energia da pilha, por isso brilham igualmente com menos força."}, {"id": "opt-b", "text": "A primeira lâmpada fica com toda a energia e a segunda serve apenas para fechar o contato."}, {"id": "opt-c", "text": "O brilho de cada lâmpada dobra, porque ter duas lâmpadas puxa o dobro de luz da pilha."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (state && state.selectedOption === 'opt-a') {
    return {
      isCorrect: true,
      title: 'Regra do Circuito em Série',
      message: 'Exatamente! Em um caminho único, toda a corrente é obrigada a passar pelas duas lâmpadas em fila. Elas compartilham a tensão da pilha e brilham com a mesma intensidade, dividindo o esforço.'
    };
  }
  if (state && state.selectedOption === 'opt-b') {
    return {
      isCorrect: false,
      title: 'Lembre-se do que você viu',
      message: 'Na etapa prática, a segunda lâmpada também acendeu com o mesmíssimo brilho da primeira. Elas dividem o caminho de forma totalmente igualitária.'
    };
  }
  if (state && state.selectedOption === 'opt-c') {
    return {
      isCorrect: false,
      title: 'Pense no esforço da pilha',
      message: 'A pilha tem uma quantidade limitada de força para empurrar. Se ela precisa empurrar duas lâmpadas ao invés de uma só, cada uma receberá mais ou menos força?'
    };
  }
  return {
    isCorrect: false,
    title: 'Selecione uma alternativa',
    message: 'Escolha a afirmativa que resume o que você descobriu sobre lâmpadas ligadas em fila.'
  };
}
    }
  ]
};
