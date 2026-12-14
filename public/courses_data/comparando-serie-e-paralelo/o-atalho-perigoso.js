/**
 * Módulo de Lição Interativa: O Atalho Perigoso
 * Curso: comparando-serie-e-paralelo
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "comparando-serie-e-paralelo",
  lessonId: "o-atalho-perigoso",
  title: "O Atalho Perigoso",
  description: "Descubra o que acontece quando criamos um caminho livre ligando diretamente os dois polos da bateria sem passar por nenhuma lâmpada.",
  steps: [
    {
      stepId: "step-1-o-caminho-livre",
      stepType: "svg_interactive",
      title: "A lâmpada e a encruzilhada",
      pedagogicalIntent: "Perceber de forma intuitiva que a corrente elétrica se divide e sempre opta pelo caminho mais fácil quando tem escolhas.",
      hook: "Nas lições anteriores, você descobriu que os elétrons adoram ter caminhos independentes para viajar.",
      instruction: "Feche o circuito principal tocando na chave seletora para ligar a lâmpada à bateria e veja a corrente começar a circular.",
      fillBlankTarget: "",
      initialState: {"switchClosed": false, "clickedBulb": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 260');
  svg.style.width = '100%';
  svg.style.maxWidth = '520px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';

  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', '4');
  bg.setAttribute('y', '4');
  bg.setAttribute('width', '472');
  bg.setAttribute('height', '252');
  bg.setAttribute('rx', '16');
  bg.setAttribute('fill', '#f8fafc');
  bg.setAttribute('stroke', '#e2e8f0');
  bg.setAttribute('stroke-width', '2');
  svg.appendChild(bg);

  const wireLeft = document.createElementNS(svgNS, 'path');
  wireLeft.setAttribute('d', 'M 80 92 L 80 66 L 198 66');
  wireLeft.setAttribute('fill', 'none');
  wireLeft.setAttribute('stroke', '#475569');
  wireLeft.setAttribute('stroke-width', '6');
  wireLeft.setAttribute('stroke-linecap', 'round');
  wireLeft.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wireLeft);

  const wireRight = document.createElementNS(svgNS, 'path');
  wireRight.setAttribute('d', 'M 282 66 L 392 66 L 392 102');
  wireRight.setAttribute('fill', 'none');
  wireRight.setAttribute('stroke', '#475569');
  wireRight.setAttribute('stroke-width', '6');
  wireRight.setAttribute('stroke-linecap', 'round');
  wireRight.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wireRight);

  const wireBottom = document.createElementNS(svgNS, 'path');
  wireBottom.setAttribute('d', 'M 392 184 L 392 220 L 80 220 L 80 198');
  wireBottom.setAttribute('fill', 'none');
  wireBottom.setAttribute('stroke', '#475569');
  wireBottom.setAttribute('stroke-width', '6');
  wireBottom.setAttribute('stroke-linecap', 'round');
  wireBottom.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wireBottom);

  const currentFlow = document.createElementNS(svgNS, 'path');
  currentFlow.setAttribute('d', 'M 80 92 L 80 66 L 392 66 L 392 220 L 80 220 L 80 198');
  currentFlow.setAttribute('fill', 'none');
  currentFlow.setAttribute('stroke', '#38bdf8');
  currentFlow.setAttribute('stroke-width', '3.5');
  currentFlow.setAttribute('stroke-dasharray', '8 14');
  currentFlow.setAttribute('stroke-linecap', 'round');
  currentFlow.setAttribute('opacity', '0');
  const anim = document.createElementNS(svgNS, 'animate');
  anim.setAttribute('attributeName', 'stroke-dashoffset');
  anim.setAttribute('from', '22');
  anim.setAttribute('to', '0');
  anim.setAttribute('dur', '0.7s');
  anim.setAttribute('repeatCount', 'indefinite');
  currentFlow.appendChild(anim);
  svg.appendChild(currentFlow);

  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '48');
  batShadow.setAttribute('y', '98');
  batShadow.setAttribute('width', '64');
  batShadow.setAttribute('height', '104');
  batShadow.setAttribute('rx', '10');
  batShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(batShadow);

  const batCap = document.createElementNS(svgNS, 'rect');
  batCap.setAttribute('x', '66');
  batCap.setAttribute('y', '84');
  batCap.setAttribute('width', '28');
  batCap.setAttribute('height', '10');
  batCap.setAttribute('rx', '3');
  batCap.setAttribute('fill', '#94a3b8');
  svg.appendChild(batCap);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '46');
  batBody.setAttribute('y', '92');
  batBody.setAttribute('width', '68');
  batBody.setAttribute('height', '106');
  batBody.setAttribute('rx', '10');
  batBody.setAttribute('fill', '#1e293b');
  svg.appendChild(batBody);

  const batStripe = document.createElementNS(svgNS, 'rect');
  batStripe.setAttribute('x', '46');
  batStripe.setAttribute('y', '134');
  batStripe.setAttribute('width', '68');
  batStripe.setAttribute('height', '22');
  batStripe.setAttribute('fill', '#334155');
  svg.appendChild(batStripe);

  const plusBadge = document.createElementNS(svgNS, 'circle');
  plusBadge.setAttribute('cx', '80');
  plusBadge.setAttribute('cy', '114');
  plusBadge.setAttribute('r', '11');
  plusBadge.setAttribute('fill', '#ef4444');
  svg.appendChild(plusBadge);

  const plusTxt = document.createElementNS(svgNS, 'text');
  plusTxt.setAttribute('x', '80');
  plusTxt.setAttribute('y', '114');
  plusTxt.setAttribute('text-anchor', 'middle');
  plusTxt.setAttribute('dominant-baseline', 'central');
  plusTxt.setAttribute('fill', '#ffffff');
  plusTxt.setAttribute('font-size', '18');
  plusTxt.setAttribute('font-weight', '700');
  plusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  plusTxt.textContent = '+';
  svg.appendChild(plusTxt);

  const minusBadge = document.createElementNS(svgNS, 'circle');
  minusBadge.setAttribute('cx', '80');
  minusBadge.setAttribute('cy', '176');
  minusBadge.setAttribute('r', '11');
  minusBadge.setAttribute('fill', '#3b82f6');
  svg.appendChild(minusBadge);

  const minusTxt = document.createElementNS(svgNS, 'text');
  minusTxt.setAttribute('x', '80');
  minusTxt.setAttribute('y', '176');
  minusTxt.setAttribute('text-anchor', 'middle');
  minusTxt.setAttribute('dominant-baseline', 'central');
  minusTxt.setAttribute('fill', '#ffffff');
  minusTxt.setAttribute('font-size', '18');
  minusTxt.setAttribute('font-weight', '700');
  minusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  minusTxt.textContent = '-';
  svg.appendChild(minusTxt);

  const bulbGroup = document.createElementNS(svgNS, 'g');
  bulbGroup.style.cursor = 'pointer';

  const bulbAura = document.createElementNS(svgNS, 'circle');
  bulbAura.setAttribute('cx', '392');
  bulbAura.setAttribute('cy', '132');
  bulbAura.setAttribute('r', '52');
  bulbAura.setAttribute('fill', '#fde047');
  bulbAura.setAttribute('opacity', '0');
  bulbGroup.appendChild(bulbAura);

  const bulbGlass = document.createElementNS(svgNS, 'circle');
  bulbGlass.setAttribute('cx', '392');
  bulbGlass.setAttribute('cy', '132');
  bulbGlass.setAttribute('r', '32');
  bulbGlass.setAttribute('fill', '#ffffff');
  bulbGlass.setAttribute('fill-opacity', '0.9');
  bulbGlass.setAttribute('stroke', '#94a3b8');
  bulbGlass.setAttribute('stroke-width', '2.5');
  bulbGroup.appendChild(bulbGlass);

  const bulbBase = document.createElementNS(svgNS, 'rect');
  bulbBase.setAttribute('x', '376');
  bulbBase.setAttribute('y', '160');
  bulbBase.setAttribute('width', '32');
  bulbBase.setAttribute('height', '24');
  bulbBase.setAttribute('rx', '5');
  bulbBase.setAttribute('fill', '#64748b');
  bulbGroup.appendChild(bulbBase);

  const screw1 = document.createElementNS(svgNS, 'line');
  screw1.setAttribute('x1', '378'); screw1.setAttribute('y1', '168');
  screw1.setAttribute('x2', '406'); screw1.setAttribute('y2', '168');
  screw1.setAttribute('stroke', '#cbd5e1'); screw1.setAttribute('stroke-width', '2');
  bulbGroup.appendChild(screw1);

  const screw2 = document.createElementNS(svgNS, 'line');
  screw2.setAttribute('x1', '378'); screw2.setAttribute('y1', '176');
  screw2.setAttribute('x2', '406'); screw2.setAttribute('y2', '176');
  screw2.setAttribute('stroke', '#cbd5e1'); screw2.setAttribute('stroke-width', '2');
  bulbGroup.appendChild(screw2);

  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 384 160 L 384 134 L 388 124 L 392 134 L 396 124 L 400 134 L 400 160');
  filament.setAttribute('fill', 'none');
  filament.setAttribute('stroke', '#94a3b8');
  filament.setAttribute('stroke-width', '2.5');
  filament.setAttribute('stroke-linejoin', 'round');
  bulbGroup.appendChild(filament);

  const bulbTouch = document.createElementNS(svgNS, 'circle');
  bulbTouch.setAttribute('cx', '392');
  bulbTouch.setAttribute('cy', '140');
  bulbTouch.setAttribute('r', '44');
  bulbTouch.setAttribute('fill', 'transparent');
  bulbGroup.appendChild(bulbTouch);
  svg.appendChild(bulbGroup);

  const switchGroup = document.createElementNS(svgNS, 'g');
  switchGroup.style.cursor = 'pointer';

  const termLeft = document.createElementNS(svgNS, 'circle');
  termLeft.setAttribute('cx', '198');
  termLeft.setAttribute('cy', '66');
  termLeft.setAttribute('r', '8');
  termLeft.setAttribute('fill', '#cbd5e1');
  termLeft.setAttribute('stroke', '#1e293b');
  termLeft.setAttribute('stroke-width', '2.5');
  switchGroup.appendChild(termLeft);

  const termRight = document.createElementNS(svgNS, 'circle');
  termRight.setAttribute('cx', '282');
  termRight.setAttribute('cy', '66');
  termRight.setAttribute('r', '8');
  termRight.setAttribute('fill', '#cbd5e1');
  termRight.setAttribute('stroke', '#1e293b');
  termRight.setAttribute('stroke-width', '2.5');
  switchGroup.appendChild(termRight);

  const leverGroup = document.createElementNS(svgNS, 'g');
  const leverBar = document.createElementNS(svgNS, 'line');
  leverBar.setAttribute('x1', '198');
  leverBar.setAttribute('y1', '66');
  leverBar.setAttribute('x2', '282');
  leverBar.setAttribute('y2', '66');
  leverBar.setAttribute('stroke', '#1e293b');
  leverBar.setAttribute('stroke-width', '6');
  leverBar.setAttribute('stroke-linecap', 'round');
  leverGroup.appendChild(leverBar);

  const handleHalo = document.createElementNS(svgNS, 'circle');
  handleHalo.setAttribute('cx', '274');
  handleHalo.setAttribute('cy', '66');
  handleHalo.setAttribute('r', '22');
  handleHalo.setAttribute('fill', '#2563eb');
  handleHalo.setAttribute('opacity', '0.18');
  leverGroup.appendChild(handleHalo);

  const handleKnob = document.createElementNS(svgNS, 'circle');
  handleKnob.setAttribute('cx', '274');
  handleKnob.setAttribute('cy', '66');
  handleKnob.setAttribute('r', '14');
  handleKnob.setAttribute('fill', '#2563eb');
  handleKnob.setAttribute('stroke', '#ffffff');
  handleKnob.setAttribute('stroke-width', '2.5');
  leverGroup.appendChild(handleKnob);

  switchGroup.appendChild(leverGroup);

  const switchTouch = document.createElementNS(svgNS, 'rect');
  switchTouch.setAttribute('x', '176');
  switchTouch.setAttribute('y', '10');
  switchTouch.setAttribute('width', '136');
  switchTouch.setAttribute('height', '92');
  switchTouch.setAttribute('fill', 'transparent');
  switchGroup.appendChild(switchTouch);
  svg.appendChild(switchGroup);

  function updateVisuals() {
    const closed = Boolean(state.switchClosed);
    leverGroup.setAttribute('transform', closed ? 'rotate(0 198 66)' : 'rotate(-28 198 66)');
    currentFlow.setAttribute('opacity', closed ? '1' : '0');
    bulbAura.setAttribute('opacity', closed ? '0.5' : '0');
    bulbGlass.setAttribute('fill', closed ? '#fef08a' : '#ffffff');
    bulbGlass.setAttribute('stroke', closed ? '#f59e0b' : '#94a3b8');
    filament.setAttribute('stroke', closed ? '#ea580c' : '#94a3b8');
  }

  switchGroup.addEventListener('click', function() {
    state.switchClosed = !state.switchClosed;
    state.clickedBulb = false;
    helpers.playSound(state.switchClosed ? 'snap' : 'click');
    updateVisuals();
    onInteract(Object.assign({}, state));
  });

  bulbGroup.addEventListener('click', function() {
    if (!state.switchClosed) {
      state.clickedBulb = true;
      helpers.playSound('tick');
      onInteract(Object.assign({}, state));
    } else {
      helpers.playSound('click');
    }
  });

  updateVisuals();
  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.switchClosed === true) {
    return {
      isCorrect: true,
      title: 'Circuito fechado',
      message: 'Com a chave fechada, o caminho ficou contínuo e a corrente elétrica pôde atravessar a lâmpada.'
    };
  }
  if (state && state.clickedBulb) {
    return {
      isCorrect: false,
      title: 'Onde está a interrupção?',
      message: 'A lâmpada precisa de passagem contínua para receber energia. Onde o fio está cortado neste momento?'
    };
  }
  return {
    isCorrect: false,
    title: 'O circuito continua aberto',
    message: 'Observe o ramo superior entre a bateria e a lâmpada. O que impede a corrente de completar o caminho?'
  };
}
    },
    {
      stepId: "step-2-o-desvio-surpresa",
      stepType: "svg_interactive",
      title: "Criando um atalho sem obstáculos",
      pedagogicalIntent: "Descobrir empiricamente que um fio livre em paralelo com uma lâmpada faz a lâmpada apagar instantaneamente (efeito do curto-circuito).",
      hook: "E se oferecermos à corrente um caminho alternativo totalmente vazio, sem lâmpadas no meio?",
      instruction: "Arraste o conector do fio azul central até o polo oposto para criar um atalho direto entre os terminais da bateria.",
      fillBlankTarget: "",
      initialState: {"bypassConnected": false, "handleX": 235, "handleY": 126, "attemptedWrongDrop": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 280');
  svg.style.width = '100%';
  svg.style.maxWidth = '520px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';

  const TARGET_X = 235;
  const TARGET_Y = 228;

  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', '4');
  bg.setAttribute('y', '4');
  bg.setAttribute('width', '472');
  bg.setAttribute('height', '272');
  bg.setAttribute('rx', '16');
  bg.setAttribute('fill', '#f8fafc');
  bg.setAttribute('stroke', '#e2e8f0');
  bg.setAttribute('stroke-width', '2');
  svg.appendChild(bg);

  const mainCircuitWire = document.createElementNS(svgNS, 'path');
  mainCircuitWire.setAttribute('d', 'M 78 88 L 78 52 L 396 52 L 396 104 M 396 186 L 396 228 L 78 228 L 78 194');
  mainCircuitWire.setAttribute('fill', 'none');
  mainCircuitWire.setAttribute('stroke', '#475569');
  mainCircuitWire.setAttribute('stroke-width', '6');
  mainCircuitWire.setAttribute('stroke-linecap', 'round');
  mainCircuitWire.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(mainCircuitWire);

  const mainFlow = document.createElementNS(svgNS, 'path');
  mainFlow.setAttribute('d', 'M 78 88 L 78 52 L 396 52 L 396 228 L 78 228 L 78 194');
  mainFlow.setAttribute('fill', 'none');
  mainFlow.setAttribute('stroke', '#38bdf8');
  mainFlow.setAttribute('stroke-width', '3.5');
  mainFlow.setAttribute('stroke-dasharray', '8 14');
  mainFlow.setAttribute('stroke-linecap', 'round');
  const animMain = document.createElementNS(svgNS, 'animate');
  animMain.setAttribute('attributeName', 'stroke-dashoffset');
  animMain.setAttribute('from', '22');
  animMain.setAttribute('to', '0');
  animMain.setAttribute('dur', '0.75s');
  animMain.setAttribute('repeatCount', 'indefinite');
  mainFlow.appendChild(animMain);
  svg.appendChild(mainFlow);

  const shortFlow = document.createElementNS(svgNS, 'path');
  shortFlow.setAttribute('d', 'M 78 88 L 78 52 L 235 52 L 235 228 L 78 228 L 78 194');
  shortFlow.setAttribute('fill', 'none');
  shortFlow.setAttribute('stroke', '#93c5fd');
  shortFlow.setAttribute('stroke-width', '4');
  shortFlow.setAttribute('stroke-dasharray', '10 10');
  shortFlow.setAttribute('stroke-linecap', 'round');
  shortFlow.setAttribute('opacity', '0');
  const animShort = document.createElementNS(svgNS, 'animate');
  animShort.setAttribute('attributeName', 'stroke-dashoffset');
  animShort.setAttribute('from', '20');
  animShort.setAttribute('to', '0');
  animShort.setAttribute('dur', '0.28s');
  animShort.setAttribute('repeatCount', 'indefinite');
  shortFlow.appendChild(animShort);
  svg.appendChild(shortFlow);

  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '46');
  batShadow.setAttribute('y', '94');
  batShadow.setAttribute('width', '64');
  batShadow.setAttribute('height', '104');
  batShadow.setAttribute('rx', '10');
  batShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(batShadow);

  const batCap = document.createElementNS(svgNS, 'rect');
  batCap.setAttribute('x', '64');
  batCap.setAttribute('y', '80');
  batCap.setAttribute('width', '28');
  batCap.setAttribute('height', '10');
  batCap.setAttribute('rx', '3');
  batCap.setAttribute('fill', '#94a3b8');
  svg.appendChild(batCap);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '44');
  batBody.setAttribute('y', '88');
  batBody.setAttribute('width', '68');
  batBody.setAttribute('height', '106');
  batBody.setAttribute('rx', '10');
  batBody.setAttribute('fill', '#1e293b');
  svg.appendChild(batBody);

  const batStripe = document.createElementNS(svgNS, 'rect');
  batStripe.setAttribute('x', '44');
  batStripe.setAttribute('y', '130');
  batStripe.setAttribute('width', '68');
  batStripe.setAttribute('height', '22');
  batStripe.setAttribute('fill', '#334155');
  svg.appendChild(batStripe);

  const plusBadge = document.createElementNS(svgNS, 'circle');
  plusBadge.setAttribute('cx', '78'); plusBadge.setAttribute('cy', '110'); plusBadge.setAttribute('r', '11');
  plusBadge.setAttribute('fill', '#ef4444');
  svg.appendChild(plusBadge);
  const plusTxt = document.createElementNS(svgNS, 'text');
  plusTxt.setAttribute('x', '78'); plusTxt.setAttribute('y', '110');
  plusTxt.setAttribute('text-anchor', 'middle'); plusTxt.setAttribute('dominant-baseline', 'central');
  plusTxt.setAttribute('fill', '#ffffff'); plusTxt.setAttribute('font-size', '18'); plusTxt.setAttribute('font-weight', '700');
  plusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  plusTxt.textContent = '+';
  svg.appendChild(plusTxt);

  const minusBadge = document.createElementNS(svgNS, 'circle');
  minusBadge.setAttribute('cx', '78'); minusBadge.setAttribute('cy', '172'); minusBadge.setAttribute('r', '11');
  minusBadge.setAttribute('fill', '#3b82f6');
  svg.appendChild(minusBadge);
  const minusTxt = document.createElementNS(svgNS, 'text');
  minusTxt.setAttribute('x', '78'); minusTxt.setAttribute('y', '172');
  minusTxt.setAttribute('text-anchor', 'middle'); minusTxt.setAttribute('dominant-baseline', 'central');
  minusTxt.setAttribute('fill', '#ffffff'); minusTxt.setAttribute('font-size', '18'); minusTxt.setAttribute('font-weight', '700');
  minusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  minusTxt.textContent = '-';
  svg.appendChild(minusTxt);

  const bulbAura = document.createElementNS(svgNS, 'circle');
  bulbAura.setAttribute('cx', '396'); bulbAura.setAttribute('cy', '134'); bulbAura.setAttribute('r', '52');
  bulbAura.setAttribute('fill', '#fde047');
  svg.appendChild(bulbAura);

  const bulbGlass = document.createElementNS(svgNS, 'circle');
  bulbGlass.setAttribute('cx', '396'); bulbGlass.setAttribute('cy', '134'); bulbGlass.setAttribute('r', '32');
  bulbGlass.setAttribute('stroke-width', '2.5');
  svg.appendChild(bulbGlass);

  const bulbBase = document.createElementNS(svgNS, 'rect');
  bulbBase.setAttribute('x', '380'); bulbBase.setAttribute('y', '162'); bulbBase.setAttribute('width', '32'); bulbBase.setAttribute('height', '24'); bulbBase.setAttribute('rx', '5');
  bulbBase.setAttribute('fill', '#64748b');
  svg.appendChild(bulbBase);

  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 388 162 L 388 136 L 392 126 L 396 136 L 400 126 L 404 136 L 404 162');
  filament.setAttribute('fill', 'none');
  filament.setAttribute('stroke-width', '2.5');
  filament.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(filament);

  const topNode = document.createElementNS(svgNS, 'circle');
  topNode.setAttribute('cx', String(TARGET_X));
  topNode.setAttribute('cy', '52');
  topNode.setAttribute('r', '7');
  topNode.setAttribute('fill', '#2563eb');
  topNode.setAttribute('stroke', '#ffffff');
  topNode.setAttribute('stroke-width', '2');
  svg.appendChild(topNode);

  const targetRing = document.createElementNS(svgNS, 'circle');
  targetRing.setAttribute('cx', String(TARGET_X));
  targetRing.setAttribute('cy', String(TARGET_Y));
  targetRing.setAttribute('r', '20');
  targetRing.setAttribute('fill', 'none');
  targetRing.setAttribute('stroke', '#94a3b8');
  targetRing.setAttribute('stroke-width', '2');
  targetRing.setAttribute('stroke-dasharray', '4 4');
  svg.appendChild(targetRing);

  const targetNode = document.createElementNS(svgNS, 'circle');
  targetNode.setAttribute('cx', String(TARGET_X));
  targetNode.setAttribute('cy', String(TARGET_Y));
  targetNode.setAttribute('r', '11');
  targetNode.setAttribute('fill', '#f8fafc');
  targetNode.setAttribute('stroke', '#64748b');
  targetNode.setAttribute('stroke-width', '3.5');
  svg.appendChild(targetNode);

  const bypassWire = document.createElementNS(svgNS, 'path');
  bypassWire.setAttribute('fill', 'none');
  bypassWire.setAttribute('stroke', '#2563eb');
  bypassWire.setAttribute('stroke-width', '6');
  bypassWire.setAttribute('stroke-linecap', 'round');
  svg.appendChild(bypassWire);

  const handleG = document.createElementNS(svgNS, 'g');
  handleG.style.cursor = 'grab';

  const handleTouch = document.createElementNS(svgNS, 'circle');
  handleTouch.setAttribute('cx', '0'); handleTouch.setAttribute('cy', '0'); handleTouch.setAttribute('r', '32');
  handleTouch.setAttribute('fill', 'transparent');
  handleG.appendChild(handleTouch);

  const handleHalo = document.createElementNS(svgNS, 'circle');
  handleHalo.setAttribute('cx', '0'); handleHalo.setAttribute('cy', '0'); handleHalo.setAttribute('r', '24');
  handleHalo.setAttribute('fill', '#2563eb');
  handleHalo.setAttribute('opacity', '0.18');
  handleG.appendChild(handleHalo);

  const handleCircle = document.createElementNS(svgNS, 'circle');
  handleCircle.setAttribute('cx', '0'); handleCircle.setAttribute('cy', '0'); handleCircle.setAttribute('r', '16');
  handleCircle.setAttribute('fill', '#2563eb');
  handleCircle.setAttribute('stroke', '#ffffff');
  handleCircle.setAttribute('stroke-width', '3');
  handleG.appendChild(handleCircle);

  const handlePin = document.createElementNS(svgNS, 'circle');
  handlePin.setAttribute('cx', '0'); handlePin.setAttribute('cy', '0'); handlePin.setAttribute('r', '5');
  handlePin.setAttribute('fill', '#ffffff');
  handleG.appendChild(handlePin);
  svg.appendChild(handleG);

  function updateVisuals(x, y, connected) {
    handleG.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    const bend = connected ? 0 : -18;
    const midX = TARGET_X + (x - TARGET_X) * 0.4 + bend;
    const midY = (52 + y) / 2;
    bypassWire.setAttribute('d', 'M ' + TARGET_X + ' 52 Q ' + midX + ' ' + midY + ' ' + x + ' ' + y);

    bulbAura.setAttribute('opacity', connected ? '0' : '0.55');
    bulbGlass.setAttribute('fill', connected ? '#ffffff' : '#fef08a');
    bulbGlass.setAttribute('stroke', connected ? '#94a3b8' : '#f59e0b');
    filament.setAttribute('stroke', connected ? '#94a3b8' : '#ea580c');
    mainFlow.setAttribute('opacity', connected ? '0' : '1');
    shortFlow.setAttribute('opacity', connected ? '1' : '0');
    targetNode.setAttribute('stroke', connected ? '#2563eb' : '#64748b');
  }

  const initX = state.bypassConnected ? TARGET_X : (typeof state.handleX === 'number' ? state.handleX : 235);
  const initY = state.bypassConnected ? TARGET_Y : (typeof state.handleY === 'number' ? state.handleY : 126);
  updateVisuals(initX, initY, Boolean(state.bypassConnected));

  helpers.makeDraggable(handleG, {
    svg: svg,
    bounds: { minX: 140, maxX: 330, minY: 85, maxY: 245 },
    getPos: function() {
      return { x: state.handleX, y: state.handleY };
    },
    setPos: function(x, y) {
      const dist = Math.hypot(x - TARGET_X, y - TARGET_Y);
      updateVisuals(x, y, dist <= 28);
    },
    onMove: function(pos) {
      state.handleX = pos.x;
      state.handleY = pos.y;
      const dist = Math.hypot(pos.x - TARGET_X, pos.y - TARGET_Y);
      state.bypassConnected = dist <= 28;
      updateVisuals(pos.x, pos.y, state.bypassConnected);
      onInteract(Object.assign({}, state));
    },
    onEnd: function(pos) {
      const dist = Math.hypot(pos.x - TARGET_X, pos.y - TARGET_Y);
      if (dist <= 34) {
        state.handleX = TARGET_X;
        state.handleY = TARGET_Y;
        state.bypassConnected = true;
        state.attemptedWrongDrop = false;
        helpers.playSound('snap');
        updateVisuals(TARGET_X, TARGET_Y, true);
      } else {
        state.handleX = pos.x;
        state.handleY = pos.y;
        state.bypassConnected = false;
        state.attemptedWrongDrop = true;
        helpers.playSound('release');
        updateVisuals(pos.x, pos.y, false);
      }
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.bypassConnected === true) {
    return {
      isCorrect: true,
      title: 'Atalho conectado',
      message: 'Ao criar um caminho direto sem a resistência da lâmpada, a corrente se desviou pelo fio central e a lâmpada se apagou.'
    };
  }
  if (state && state.attemptedWrongDrop) {
    return {
      isCorrect: false,
      title: 'Atalho incompleto',
      message: 'Para a corrente escolher esse atalho, o fio precisa encostar no outro lado do circuito. Encaixe a ponta azul no conector cinza central.'
    };
  }
  return {
    isCorrect: false,
    title: 'Fio ainda desconectado',
    message: 'Arraste a ponta azul do fio central até o conector cinza no ramo inferior para completar o desvio.'
  };
}
    },
    {
      stepId: "step-3-a-razao-da-escolha",
      stepType: "multiple_choice",
      title: "Por que a lâmpada apagou?",
      pedagogicalIntent: "Compreender que as cargas elétricas seguem o caminho de menor dificuldade (resistência nula ou quase nula).",
      hook: "A bateria continuava cheia de energia, mas a lâmpada se apagou no mesmo instante em que você encostou o fio.",
      instruction: "Por que a corrente elétrica deixou de passar pela lâmpada depois que o atalho foi criado?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "A lâmpada queimou na hora porque o fio novo cortou a fabricação de energia da bateria."}, {"id": "opt-2", "text": "Os polos da bateria trocaram de lugar, fazendo a corrente andar no sentido contrário."}, {"id": "opt-3", "text": "O fio de atalho não oferece resistência nenhuma, atraindo praticamente todo o fluxo de elétrons."}, {"id": "opt-4", "text": "A corrente sempre divide sua força igualmente por todos os caminhos, independente do que há neles."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "A lâmpada queimou na hora porque o fio novo cortou a fabricação de energia da bateria."}, {"id": "opt-2", "text": "Os polos da bateria trocaram de lugar, fazendo a corrente andar no sentido contrário."}, {"id": "opt-3", "text": "O fio de atalho não oferece resistência nenhuma, atraindo praticamente todo o fluxo de elétrons."}, {"id": "opt-4", "text": "A corrente sempre divide sua força igualmente por todos os caminhos, independente do que há neles."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: 'Selecione uma opção',
      message: 'Escolha uma das alternativas para explicar o comportamento da corrente.'
    };
  }
  if (state.selectedOption === 'opt-3') {
    return {
      isCorrect: true,
      title: 'Compreensão Perfeita!',
      message: 'Exatamente! A corrente elétrica sempre prioriza o caminho de menor resistência. Como o fio de atalho quase não impõe oposição, praticamente toda a corrente desvia por ele, deixando a lâmpada sem fluxo suficiente para acender.'
    };
  }
  if (state.selectedOption === 'opt-4') {
    return {
      isCorrect: false,
      title: 'Caminhos iguais ou diferentes?',
      message: 'A corrente só se divide igualmente se os dois caminhos oferecerem a mesma dificuldade. Um fio vazio oferece a mesma dificuldade que uma lâmpada?'
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: false,
      title: 'Será que queimou?',
      message: 'Se você retirar o atalho, a lâmpada voltará a acender. O problema não foi a destruição da lâmpada, mas sim para onde a energia foi desviada.'
    };
  }
  return {
    isCorrect: false,
    title: 'Analise o Circuito',
    message: 'A ligação física da bateria continuou a mesma. O que mudou de fato quando conectamos um fio condutor livre em paralelo com a lâmpada?'
  };
}
    },
    {
      stepId: "step-4-o-calor-do-atalho",
      stepType: "svg_interactive",
      title: "A consequência perigosa",
      pedagogicalIntent: "Constatar que corrente em excesso num fio sem carga gera calor perigoso e descarrega a bateria quase instantaneamente.",
      hook: "Se o fio não tem lâmpada para gastar a energia, para onde vai essa avalanche descontrolada de elétrons?",
      instruction: "Puxe o controle deslizante de tempo para manter o atalho conectado por alguns instantes e observe o que acontece com o fio.",
      fillBlankTarget: "",
      initialState: {"timeSlider": 0},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 260');
  svg.style.width = '100%';
  svg.style.maxWidth = '520px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';

  const MIN_X = 95;
  const MAX_X = 385;
  const SLIDER_Y = 222;

  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', '4'); bg.setAttribute('y', '4');
  bg.setAttribute('width', '472'); bg.setAttribute('height', '252');
  bg.setAttribute('rx', '16'); bg.setAttribute('fill', '#f8fafc');
  bg.setAttribute('stroke', '#e2e8f0'); bg.setAttribute('stroke-width', '2');
  svg.appendChild(bg);

  const mainWire = document.createElementNS(svgNS, 'path');
  mainWire.setAttribute('d', 'M 74 56 L 74 28 L 398 28 L 398 66 M 398 134 L 398 168 L 74 168 L 74 146');
  mainWire.setAttribute('fill', 'none');
  mainWire.setAttribute('stroke', '#475569');
  mainWire.setAttribute('stroke-width', '5.5');
  mainWire.setAttribute('stroke-linecap', 'round');
  mainWire.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(mainWire);

  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '46'); batShadow.setAttribute('y', '60');
  batShadow.setAttribute('width', '58'); batShadow.setAttribute('height', '90');
  batShadow.setAttribute('rx', '8'); batShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(batShadow);

  const batCap = document.createElementNS(svgNS, 'rect');
  batCap.setAttribute('x', '62'); batCap.setAttribute('y', '48');
  batCap.setAttribute('width', '24'); batCap.setAttribute('height', '8');
  batCap.setAttribute('rx', '2'); batCap.setAttribute('fill', '#94a3b8');
  svg.appendChild(batCap);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '44'); batBody.setAttribute('y', '55');
  batBody.setAttribute('width', '60'); batBody.setAttribute('height', '92');
  batBody.setAttribute('rx', '8'); batBody.setAttribute('fill', '#1e293b');
  svg.appendChild(batBody);

  const plusBadge = document.createElementNS(svgNS, 'circle');
  plusBadge.setAttribute('cx', '74'); plusBadge.setAttribute('cy', '75'); plusBadge.setAttribute('r', '10');
  plusBadge.setAttribute('fill', '#ef4444');
  svg.appendChild(plusBadge);
  const plusTxt = document.createElementNS(svgNS, 'text');
  plusTxt.setAttribute('x', '74'); plusTxt.setAttribute('y', '75');
  plusTxt.setAttribute('text-anchor', 'middle'); plusTxt.setAttribute('dominant-baseline', 'central');
  plusTxt.setAttribute('fill', '#ffffff'); plusTxt.setAttribute('font-size', '16'); plusTxt.setAttribute('font-weight', '700');
  plusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  plusTxt.textContent = '+';
  svg.appendChild(plusTxt);

  const minusBadge = document.createElementNS(svgNS, 'circle');
  minusBadge.setAttribute('cx', '74'); minusBadge.setAttribute('cy', '127'); minusBadge.setAttribute('r', '10');
  minusBadge.setAttribute('fill', '#3b82f6');
  svg.appendChild(minusBadge);
  const minusTxt = document.createElementNS(svgNS, 'text');
  minusTxt.setAttribute('x', '74'); minusTxt.setAttribute('y', '127');
  minusTxt.setAttribute('text-anchor', 'middle'); minusTxt.setAttribute('dominant-baseline', 'central');
  minusTxt.setAttribute('fill', '#ffffff'); minusTxt.setAttribute('font-size', '16'); minusTxt.setAttribute('font-weight', '700');
  minusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  minusTxt.textContent = '-';
  svg.appendChild(minusTxt);

  const bulbGlass = document.createElementNS(svgNS, 'circle');
  bulbGlass.setAttribute('cx', '398'); bulbGlass.setAttribute('cy', '92'); bulbGlass.setAttribute('r', '24');
  bulbGlass.setAttribute('fill', '#ffffff'); bulbGlass.setAttribute('stroke', '#94a3b8'); bulbGlass.setAttribute('stroke-width', '2.5');
  svg.appendChild(bulbGlass);

  const bulbBase = document.createElementNS(svgNS, 'rect');
  bulbBase.setAttribute('x', '386'); bulbBase.setAttribute('y', '114');
  bulbBase.setAttribute('width', '24'); bulbBase.setAttribute('height', '18');
  bulbBase.setAttribute('rx', '4'); bulbBase.setAttribute('fill', '#64748b');
  svg.appendChild(bulbBase);

  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 392 114 L 392 94 L 396 86 L 400 94 L 404 86 L 404 114');
  filament.setAttribute('fill', 'none'); filament.setAttribute('stroke', '#94a3b8'); filament.setAttribute('stroke-width', '2');
  svg.appendChild(filament);

  const heatGlow = document.createElementNS(svgNS, 'line');
  heatGlow.setAttribute('x1', '196'); heatGlow.setAttribute('y1', '34');
  heatGlow.setAttribute('x2', '196'); heatGlow.setAttribute('y2', '162');
  heatGlow.setAttribute('stroke', '#ef4444');
  heatGlow.setAttribute('stroke-width', '20');
  heatGlow.setAttribute('stroke-linecap', 'round');
  heatGlow.setAttribute('opacity', '0');
  svg.appendChild(heatGlow);

  const bypassWire = document.createElementNS(svgNS, 'line');
  bypassWire.setAttribute('x1', '196'); bypassWire.setAttribute('y1', '28');
  bypassWire.setAttribute('x2', '196'); bypassWire.setAttribute('y2', '168');
  bypassWire.setAttribute('stroke', '#2563eb');
  bypassWire.setAttribute('stroke-width', '7');
  bypassWire.setAttribute('stroke-linecap', 'round');
  svg.appendChild(bypassWire);

  const nodeTop = document.createElementNS(svgNS, 'circle');
  nodeTop.setAttribute('cx', '196'); nodeTop.setAttribute('cy', '28'); nodeTop.setAttribute('r', '6');
  nodeTop.setAttribute('fill', '#1e293b');
  svg.appendChild(nodeTop);

  const nodeBot = document.createElementNS(svgNS, 'circle');
  nodeBot.setAttribute('cx', '196'); nodeBot.setAttribute('cy', '168'); nodeBot.setAttribute('r', '6');
  nodeBot.setAttribute('fill', '#1e293b');
  svg.appendChild(nodeBot);

  const vaporGroup = document.createElementNS(svgNS, 'g');
  vaporGroup.setAttribute('opacity', '0');
  const vPaths = [
    'M 176 74 Q 168 62 176 50 Q 184 38 176 26',
    'M 162 114 Q 154 102 162 90 Q 170 78 162 66',
    'M 178 148 Q 170 136 178 124 Q 186 112 178 100'
  ];
  vPaths.forEach(function(d) {
    const p = document.createElementNS(svgNS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', 'none');
    p.setAttribute('stroke', '#94a3b8');
    p.setAttribute('stroke-width', '2.5');
    p.setAttribute('stroke-linecap', 'round');
    vaporGroup.appendChild(p);
  });
  svg.appendChild(vaporGroup);

  const probeLine = document.createElementNS(svgNS, 'line');
  probeLine.setAttribute('x1', '200'); probeLine.setAttribute('y1', '98');
  probeLine.setAttribute('x2', '234'); probeLine.setAttribute('y2', '98');
  probeLine.setAttribute('stroke', '#64748b'); probeLine.setAttribute('stroke-width', '4');
  svg.appendChild(probeLine);

  const thermoShadow = document.createElementNS(svgNS, 'rect');
  thermoShadow.setAttribute('x', '236'); thermoShadow.setAttribute('y', '72');
  thermoShadow.setAttribute('width', '108'); thermoShadow.setAttribute('height', '60');
  thermoShadow.setAttribute('rx', '12'); thermoShadow.setAttribute('fill', '#cbd5e1');
  svg.appendChild(thermoShadow);

  const thermoBox = document.createElementNS(svgNS, 'rect');
  thermoBox.setAttribute('x', '234'); thermoBox.setAttribute('y', '68');
  thermoBox.setAttribute('width', '108'); thermoBox.setAttribute('height', '60');
  thermoBox.setAttribute('rx', '12'); thermoBox.setAttribute('fill', '#1e293b');
  svg.appendChild(thermoBox);

  const thermoScreen = document.createElementNS(svgNS, 'rect');
  thermoScreen.setAttribute('x', '242'); thermoScreen.setAttribute('y', '76');
  thermoScreen.setAttribute('width', '92'); thermoScreen.setAttribute('height', '44');
  thermoScreen.setAttribute('rx', '7'); thermoScreen.setAttribute('fill', '#0f172a');
  svg.appendChild(thermoScreen);

  const tempText = document.createElementNS(svgNS, 'text');
  tempText.setAttribute('x', '288'); tempText.setAttribute('y', '98');
  tempText.setAttribute('text-anchor', 'middle'); tempText.setAttribute('dominant-baseline', 'central');
  tempText.setAttribute('fill', '#ffffff'); tempText.setAttribute('font-size', '22'); tempText.setAttribute('font-weight', '700');
  tempText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tempText.textContent = '25 °C';
  svg.appendChild(tempText);

  const timeReadout = document.createElementNS(svgNS, 'text');
  timeReadout.setAttribute('x', '240'); timeReadout.setAttribute('y', '193');
  timeReadout.setAttribute('text-anchor', 'middle'); timeReadout.setAttribute('dominant-baseline', 'central');
  timeReadout.setAttribute('fill', '#0f172a'); timeReadout.setAttribute('font-size', '16'); timeReadout.setAttribute('font-weight', '700');
  timeReadout.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  timeReadout.textContent = '0 s';
  svg.appendChild(timeReadout);

  const sliderRow = document.createElementNS(svgNS, 'g');
  sliderRow.setAttribute('transform', 'translate(0, ' + SLIDER_Y + ')');

  const lblMin = document.createElementNS(svgNS, 'text');
  lblMin.setAttribute('x', '58'); lblMin.setAttribute('y', '0');
  lblMin.setAttribute('text-anchor', 'middle'); lblMin.setAttribute('dominant-baseline', 'central');
  lblMin.setAttribute('fill', '#475569'); lblMin.setAttribute('font-size', '16'); lblMin.setAttribute('font-weight', '700');
  lblMin.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lblMin.textContent = '0 s';
  sliderRow.appendChild(lblMin);

  const lblMax = document.createElementNS(svgNS, 'text');
  lblMax.setAttribute('x', '422'); lblMax.setAttribute('y', '0');
  lblMax.setAttribute('text-anchor', 'middle'); lblMax.setAttribute('dominant-baseline', 'central');
  lblMax.setAttribute('fill', '#475569'); lblMax.setAttribute('font-size', '16'); lblMax.setAttribute('font-weight', '700');
  lblMax.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  lblMax.textContent = '10 s';
  sliderRow.appendChild(lblMax);

  const trackBg = document.createElementNS(svgNS, 'line');
  trackBg.setAttribute('x1', String(MIN_X)); trackBg.setAttribute('y1', '0');
  trackBg.setAttribute('x2', String(MAX_X)); trackBg.setAttribute('y2', '0');
  trackBg.setAttribute('stroke', '#cbd5e1'); trackBg.setAttribute('stroke-width', '8'); trackBg.setAttribute('stroke-linecap', 'round');
  sliderRow.appendChild(trackBg);

  const activeTrack = document.createElementNS(svgNS, 'line');
  activeTrack.setAttribute('x1', String(MIN_X)); activeTrack.setAttribute('y1', '0');
  activeTrack.setAttribute('x2', String(MIN_X)); activeTrack.setAttribute('y2', '0');
  activeTrack.setAttribute('stroke', '#2563eb'); activeTrack.setAttribute('stroke-width', '8'); activeTrack.setAttribute('stroke-linecap', 'round');
  sliderRow.appendChild(activeTrack);

  const trackHit = document.createElementNS(svgNS, 'rect');
  trackHit.setAttribute('x', String(MIN_X - 10)); trackHit.setAttribute('y', '-22');
  trackHit.setAttribute('width', String(MAX_X - MIN_X + 20)); trackHit.setAttribute('height', '44');
  trackHit.setAttribute('fill', 'transparent');
  trackHit.style.cursor = 'pointer';
  sliderRow.appendChild(trackHit);

  const handleG = document.createElementNS(svgNS, 'g');
  handleG.style.cursor = 'grab';

  const hTouch = document.createElementNS(svgNS, 'circle');
  hTouch.setAttribute('cx', '0'); hTouch.setAttribute('cy', '0'); hTouch.setAttribute('r', '28');
  hTouch.setAttribute('fill', 'transparent');
  handleG.appendChild(hTouch);

  const hHalo = document.createElementNS(svgNS, 'circle');
  hHalo.setAttribute('cx', '0'); hHalo.setAttribute('cy', '0'); hHalo.setAttribute('r', '22');
  hHalo.setAttribute('fill', '#2563eb'); hHalo.setAttribute('opacity', '0.18');
  handleG.appendChild(hHalo);

  const hCircle = document.createElementNS(svgNS, 'circle');
  hCircle.setAttribute('cx', '0'); hCircle.setAttribute('cy', '0'); hCircle.setAttribute('r', '16');
  hCircle.setAttribute('fill', '#2563eb'); hCircle.setAttribute('stroke', '#ffffff'); hCircle.setAttribute('stroke-width', '3');
  handleG.appendChild(hCircle);

  sliderRow.appendChild(handleG);
  svg.appendChild(sliderRow);

  function interpolateWireColor(ratio) {
    const r = Math.round(37 + (220 - 37) * ratio);
    const g = Math.round(99 + (38 - 99) * ratio);
    const b = Math.round(235 + (38 - 235) * ratio);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  let lastVal = state.timeSlider || 0;

  function updateVisuals(val, pos) {
    const clamped = Math.max(0, Math.min(10, val));
    const ratio = clamped / 10;
    activeTrack.setAttribute('x2', String(pos));
    bypassWire.setAttribute('stroke', interpolateWireColor(ratio));
    heatGlow.setAttribute('opacity', String((ratio * 0.35).toFixed(2)));
    const vaporOpacity = clamped < 3 ? 0 : Math.min(0.95, (clamped - 2) / 6);
    vaporGroup.setAttribute('opacity', String(vaporOpacity.toFixed(2)));
    vaporGroup.setAttribute('transform', 'translate(0,' + (-clamped * 0.8).toFixed(1) + ')');
    const tempC = Math.round(25 + clamped * 16);
    tempText.textContent = tempC + ' °C';
    tempText.setAttribute('fill', clamped >= 7 ? '#fca5a5' : '#ffffff');
    timeReadout.textContent = clamped + ' s';
  }

  const initVal = typeof state.timeSlider === 'number' ? state.timeSlider : 0;
  const initPos = MIN_X + (initVal / 10) * (MAX_X - MIN_X);
  updateVisuals(initVal, initPos);

  helpers.makeSVGSlider(handleG, {
    axis: 'x',
    minPos: MIN_X,
    maxPos: MAX_X,
    minValue: 0,
    maxValue: 10,
    step: 1,
    initialValue: initVal,
    trackElement: trackHit,
    onChange: function(val, pos) {
      if (val !== lastVal) {
        helpers.playSound('tick');
        lastVal = val;
      }
      state.timeSlider = val;
      updateVisuals(val, pos);
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const t = state && typeof state.timeSlider === 'number' ? state.timeSlider : 0;
  if (t >= 8) {
    return {
      isCorrect: true,
      title: 'Superaquecimento observado',
      message: 'Com a corrente intensa passando pelo atalho sem obstáculos, o fio aqueceu rapidamente a temperaturas perigosas.'
    };
  }
  if (t < 5) {
    return {
      isCorrect: false,
      title: 'Avanço insuficiente',
      message: 'O aquecimento precisa de alguns instantes de passagem de corrente contínua para se manifestar. Avance o controle de tempo mais um pouco.'
    };
  }
  return {
    isCorrect: false,
    title: 'Observe por mais alguns instantes',
    message: 'A temperatura já está subindo, mas ainda não atingiu o estágio mais intenso. Deslize o controle de tempo mais para a direita.'
  };
}
    },
    {
      stepId: "step-5-identificando-curtos",
      stepType: "categorize_buckets",
      title: "Funcionamento seguro ou perigo?",
      pedagogicalIntent: "Diferenciar um circuito em paralelo legítimo e seguro de uma ligação em curto-circuito.",
      hook: "Nem todo circuito com dois caminhos é perigoso. O perigo surge apenas quando um dos caminhos não tem aparelho algum.",
      instruction: "Classifique cada situação analisando se ela funciona de forma segura ou se representa um curto-circuito perigoso.",
      fillBlankTarget: "",
      declarativeConfig: {"buckets": [{"id": "seguro", "title": "Funcionamento Seguro"}, {"id": "curto", "title": "Curto-Circuito Perigoso"}], "items": [{"id": "item-lampadas-paralelo", "label": "Duas lâmpadas acesas em paralelo"}, {"id": "item-aparelhos-casa", "label": "Ventilador e TV ligados em tomadas separadas"}, {"id": "item-fio-desencapado", "label": "Fio desencapado ligando os dois polos direto"}, {"id": "item-chave-tomada", "label": "Chave de metal caída encostando nos dois polos da tomada"}]},
      initialState: {"buckets": {"seguro": [], "curto": []}},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("categorize_buckets", {"buckets": [{"id": "seguro", "title": "Funcionamento Seguro"}, {"id": "curto", "title": "Curto-Circuito Perigoso"}], "items": [{"id": "item-lampadas-paralelo", "label": "Duas lâmpadas acesas em paralelo"}, {"id": "item-aparelhos-casa", "label": "Ventilador e TV ligados em tomadas separadas"}, {"id": "item-fio-desencapado", "label": "Fio desencapado ligando os dois polos direto"}, {"id": "item-chave-tomada", "label": "Chave de metal caída encostando nos dois polos da tomada"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  const b = (state && state.buckets) ? state.buckets : {};
  const seguro = new Set(b.seguro || []);
  const curto = new Set(b.curto || []);
  const totalClassificados = seguro.size + curto.size;
  if (totalClassificados < 4) {
    return {
      isCorrect: false,
      title: 'Classificação Incompleta',
      message: 'Arraste ou toque em todos os cartões para classificá-los antes de verificar.'
    };
  }
  if (curto.has('item-lampadas-paralelo')) {
    return {
      isCorrect: false,
      title: 'Existe aparelho no caminho?',
      message: 'Em paralelo normal, cada ramo possui uma lâmpada para consumir energia. Para ser um curto, um dos caminhos precisa estar completamente livre de aparelhos.'
    };
  }
  if (seguro.has('item-fio-desencapado') || seguro.has('item-chave-tomada')) {
    return {
      isCorrect: false,
      title: 'Atenção aos condutores diretos',
      message: 'Metais ou fios ligando diretamente os dois polos sem nenhum resistor ou aparelho no meio criam um caminho de resistência quase nula. O que acontece com a corrente nesse caso?'
    };
  }
  if (curto.has('item-aparelhos-casa')) {
    return {
      isCorrect: false,
      title: 'Eletrodomésticos nas tomadas',
      message: 'Aparelhos como TV e ventilador têm resistências planejadas para consumir energia ordenadamente. Eles representam um atalho sem resistência?'
    };
  }
  if (seguro.has('item-lampadas-paralelo') && seguro.has('item-aparelhos-casa') && curto.has('item-fio-desencapado') && curto.has('item-chave-tomada') && seguro.size === 2 && curto.size === 2) {
    return {
      isCorrect: true,
      title: 'Classificação Perfeita!',
      message: 'Excelente distinção! Sempre que há aparelhos para frear a corrente elétrica, a instalação opera em segurança. Um curto-circuito só ocorre quando surge um atalho puramente condutor conectando os polos sem nenhuma carga para resistir.'
    };
  }
  return {
    isCorrect: false,
    title: 'Revise os Caminhos',
    message: 'Observe atentamente quais situações contêm cargas consumidoras de energia e quais criam conexões diretas de resistência nula entre os polos.'
  };
}
    },
    {
      stepId: "step-6-o-guardiao-do-circuito",
      stepType: "conceptual_screen",
      title: "O que é o curto-circuito?",
      pedagogicalIntent: "Formalizar o conceito de curto-circuito e compreender por que nossas casas usam disjuntores e fusíveis como protetores automáticos.",
      hook: "Você acabou de descobrir o famoso 'curto-circuito': o caminho mais curto e sem obstáculos entre os polos da energia.",
      instruction: "Compreenda como os disjuntores e fusíveis protegem sua casa contra o superaquecimento dos fios.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"472\" height=\"232\" rx=\"16\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><rect x=\"28\" y=\"46\" width=\"114\" height=\"152\" rx=\"12\" fill=\"#cbd5e1\"/><rect x=\"24\" y=\"40\" width=\"114\" height=\"152\" rx=\"12\" fill=\"#334155\"/><rect x=\"36\" y=\"52\" width=\"90\" height=\"128\" rx=\"8\" fill=\"#475569\"/><rect x=\"56\" y=\"80\" width=\"50\" height=\"76\" rx=\"6\" fill=\"#1e293b\"/><rect x=\"62\" y=\"122\" width=\"38\" height=\"30\" rx=\"6\" fill=\"#991b1b\"/><rect x=\"62\" y=\"116\" width=\"38\" height=\"30\" rx=\"6\" fill=\"#ef4444\"/><text x=\"81\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">OFF</text><line x1=\"138\" y1=\"98\" x2=\"190\" y2=\"98\" stroke=\"#ef4444\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"192\" cy=\"98\" r=\"6\" fill=\"#ef4444\"/><line x1=\"192\" y1=\"98\" x2=\"224\" y2=\"74\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"238\" cy=\"98\" r=\"6\" fill=\"#94a3b8\"/><line x1=\"244\" y1=\"98\" x2=\"292\" y2=\"98\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-dasharray=\"6 6\" stroke-linecap=\"round\"/><line x1=\"138\" y1=\"154\" x2=\"292\" y2=\"154\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"292\" y=\"84\" width=\"38\" height=\"84\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2.5\"/><circle cx=\"311\" cy=\"112\" r=\"4.5\" fill=\"#1e293b\"/><circle cx=\"311\" cy=\"140\" r=\"4.5\" fill=\"#1e293b\"/><text x=\"215\" y=\"186\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Corte</text><rect x=\"350\" y=\"40\" width=\"106\" height=\"152\" rx=\"12\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><text x=\"403\" y=\"62\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Bimetal</text><rect x=\"384\" y=\"164\" width=\"38\" height=\"14\" rx=\"3\" fill=\"#64748b\"/><circle cx=\"374\" cy=\"100\" r=\"6\" fill=\"#1e293b\"/><path d=\"M 400 164 Q 402 128 424 94\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M 406 164 Q 408 130 430 98\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M 366 138 Q 361 130 366 122 M 374 144 Q 369 136 374 128\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "quote": "Um curto-circuito ocorre quando a corrente encontra um atalho quase sem resistência, multiplicando o fluxo elétrico e aquecendo os fios perigosamente. Disjuntores e fusíveis existem para detectar esse excesso de calor e interromper o circuito automaticamente antes que ocorra um incêndio."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"472\" height=\"232\" rx=\"16\" fill=\"#f8fafc\" stroke=\"#e2e8f0\" stroke-width=\"2\"/><rect x=\"28\" y=\"46\" width=\"114\" height=\"152\" rx=\"12\" fill=\"#cbd5e1\"/><rect x=\"24\" y=\"40\" width=\"114\" height=\"152\" rx=\"12\" fill=\"#334155\"/><rect x=\"36\" y=\"52\" width=\"90\" height=\"128\" rx=\"8\" fill=\"#475569\"/><rect x=\"56\" y=\"80\" width=\"50\" height=\"76\" rx=\"6\" fill=\"#1e293b\"/><rect x=\"62\" y=\"122\" width=\"38\" height=\"30\" rx=\"6\" fill=\"#991b1b\"/><rect x=\"62\" y=\"116\" width=\"38\" height=\"30\" rx=\"6\" fill=\"#ef4444\"/><text x=\"81\" y=\"68\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">OFF</text><line x1=\"138\" y1=\"98\" x2=\"190\" y2=\"98\" stroke=\"#ef4444\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"192\" cy=\"98\" r=\"6\" fill=\"#ef4444\"/><line x1=\"192\" y1=\"98\" x2=\"224\" y2=\"74\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"238\" cy=\"98\" r=\"6\" fill=\"#94a3b8\"/><line x1=\"244\" y1=\"98\" x2=\"292\" y2=\"98\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-dasharray=\"6 6\" stroke-linecap=\"round\"/><line x1=\"138\" y1=\"154\" x2=\"292\" y2=\"154\" stroke=\"#64748b\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"292\" y=\"84\" width=\"38\" height=\"84\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2.5\"/><circle cx=\"311\" cy=\"112\" r=\"4.5\" fill=\"#1e293b\"/><circle cx=\"311\" cy=\"140\" r=\"4.5\" fill=\"#1e293b\"/><text x=\"215\" y=\"186\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Corte</text><rect x=\"350\" y=\"40\" width=\"106\" height=\"152\" rx=\"12\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"2\"/><text x=\"403\" y=\"62\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Bimetal</text><rect x=\"384\" y=\"164\" width=\"38\" height=\"14\" rx=\"3\" fill=\"#64748b\"/><circle cx=\"374\" cy=\"100\" r=\"6\" fill=\"#1e293b\"/><path d=\"M 400 164 Q 402 128 424 94\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M 406 164 Q 408 130 430 98\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M 366 138 Q 361 130 366 122 M 374 144 Q 369 136 374 128\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg>", "quote": "Um curto-circuito ocorre quando a corrente encontra um atalho quase sem resistência, multiplicando o fluxo elétrico e aquecendo os fios perigosamente. Disjuntores e fusíveis existem para detectar esse excesso de calor e interromper o circuito automaticamente antes que ocorra um incêndio."}, containerEl, state, onInteract, helpers);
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
