/**
 * Módulo de Lição Interativa: A Bateria Trabalha Mais
 * Curso: circuito-em-paralelo
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-paralelo",
  lessonId: "a-bateria-trabalha-mais",
  title: "A Bateria Trabalha Mais",
  description: "Descubra por que adicionar mais caminhos independentes exige mais esforço da fonte e faz a bateria esgotar mais depressa.",
  steps: [
    {
      stepId: "step-1-o-trabalho-da-fonte",
      stepType: "svg_interactive",
      title: "O medidor na saida da bateria",
      pedagogicalIntent: "Perceber visualmente que a corrente total que sai da bateria dobra quando um segundo caminho independente e ligado.",
      hook: "Uma lampada acesa consome uma quantidade constante de eletricidade da bateria.",
      instruction: "Feche a chave do segundo ramo para observar a mudanca no medidor principal posicionado logo na saida da bateria.",
      fillBlankTarget: "",
      initialState: {"switchState": "open"},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 280');
  svg.style.width = '100%';
  svg.style.maxWidth = '480px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.userSelect = 'none';
  svg.style.webkitUserSelect = 'none';

  function el(tag, attrs, parent) {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  const trunkWireTop = el('path', { d: 'M 56 76 L 56 54 L 132 54 M 208 54 L 290 54', fill: 'none', stroke: '#2563eb', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  const trunkWireBottom = el('path', { d: 'M 290 232 L 56 232 L 56 200', fill: 'none', stroke: '#2563eb', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);

  const branch1WireTop = el('line', { x1: '290', y1: '54', x2: '290', y2: '137', stroke: '#2563eb', 'stroke-width': '3.5', 'stroke-linecap': 'round' }, svg);
  const branch1WireBot = el('line', { x1: '290', y1: '186', x2: '290', y2: '232', stroke: '#2563eb', 'stroke-width': '3.5', 'stroke-linecap': 'round' }, svg);

  const branch2WireLead = el('path', { d: 'M 290 54 L 405 54 L 405 82', fill: 'none', stroke: '#2563eb', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  const branch2WireMid = el('line', { x1: '405', y1: '122', x2: '405', y2: '149', stroke: '#cbd5e1', 'stroke-width': '3.5', 'stroke-linecap': 'round' }, svg);
  const branch2WireBot = el('path', { d: 'M 405 198 L 405 232 L 290 232', fill: 'none', stroke: '#cbd5e1', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);

  el('circle', { cx: '290', cy: '54', r: '4.5', fill: '#1e293b' }, svg);
  el('circle', { cx: '290', cy: '232', r: '4.5', fill: '#1e293b' }, svg);

  const batteryG = el('g', {}, svg);
  el('rect', { x: '44', y: '76', width: '24', height: '12', rx: '3', fill: '#94a3b8' }, batteryG);
  el('rect', { x: '26', y: '92', width: '60', height: '112', rx: '10', fill: '#cbd5e1' }, batteryG);
  el('rect', { x: '26', y: '86', width: '60', height: '114', rx: '10', fill: '#1e293b' }, batteryG);
  el('rect', { x: '26', y: '86', width: '60', height: '26', rx: '8', fill: '#334155' }, batteryG);
  el('rect', { x: '26', y: '102', width: '60', height: '10', fill: '#334155' }, batteryG);
  const plusTxt = el('text', { x: '56', y: '99', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#f87171', 'font-size': '18', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, batteryG);
  plusTxt.textContent = '+';
  const voltTxt = el('text', { x: '56', y: '146', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '20', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, batteryG);
  voltTxt.textContent = '9 V';
  const minusTxt = el('text', { x: '56', y: '184', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#94a3b8', 'font-size': '20', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, batteryG);
  minusTxt.textContent = '−';

  const meterG = el('g', {}, svg);
  el('circle', { cx: '170', cy: '58', r: '38', fill: '#cbd5e1' }, meterG);
  el('circle', { cx: '170', cy: '54', r: '38', fill: '#ffffff', stroke: '#1e293b', 'stroke-width': '3' }, meterG);
  el('path', { d: 'M 145 50 A 26 26 0 0 1 195 50', fill: 'none', stroke: '#cbd5e1', 'stroke-width': '4', 'stroke-linecap': 'round' }, meterG);
  el('line', { x1: '149', y1: '40', x2: '154', y2: '43', stroke: '#64748b', 'stroke-width': '2' }, meterG);
  el('line', { x1: '170', y1: '24', x2: '170', y2: '30', stroke: '#64748b', 'stroke-width': '2' }, meterG);
  el('line', { x1: '191', y1: '40', x2: '186', y2: '43', stroke: '#64748b', 'stroke-width': '2' }, meterG);
  const needle = el('line', { x1: '170', y1: '54', x2: '170', y2: '30', stroke: '#ef4444', 'stroke-width': '3', 'stroke-linecap': 'round' }, meterG);
  needle.style.transition = 'transform 0.25s ease';
  el('circle', { cx: '170', cy: '54', r: '4.5', fill: '#1e293b' }, meterG);
  el('rect', { x: '144', y: '62', width: '52', height: '22', rx: '5', fill: '#eff6ff', stroke: '#cbd5e1', 'stroke-width': '1.5' }, meterG);
  const meterValueTxt = el('text', { x: '170', y: '73', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#0f172a', 'font-size': '15', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, meterG);
  const meterLabel = el('text', { x: '170', y: '108', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#475569', 'font-size': '14', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, meterG);
  meterLabel.textContent = 'Medidor';

  const lamp1G = el('g', {}, svg);
  el('circle', { cx: '290', cy: '158', r: '31', fill: '#fef08a', opacity: '0.6' }, lamp1G);
  el('circle', { cx: '290', cy: '158', r: '21', fill: '#facc15', stroke: '#b45309', 'stroke-width': '2.5' }, lamp1G);
  el('path', { d: 'M 282 165 L 286 151 L 290 158 L 294 151 L 298 165', fill: 'none', stroke: '#92400e', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, lamp1G);
  el('rect', { x: '282', y: '178', width: '16', height: '9', rx: '2', fill: '#64748b' }, lamp1G);
  const lamp1Curr = el('text', { x: '250', y: '158', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#1e40af', 'font-size': '16', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, lamp1G);
  lamp1Curr.textContent = '1 A';

  const lamp2G = el('g', {}, svg);
  const lamp2Halo = el('circle', { cx: '405', cy: '170', r: '31', fill: '#fef08a', opacity: '0' }, lamp2G);
  const lamp2Bulb = el('circle', { cx: '405', cy: '170', r: '21', fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': '2.5' }, lamp2G);
  const lamp2Fil = el('path', { d: 'M 397 177 L 401 163 L 405 170 L 409 163 L 413 177', fill: 'none', stroke: '#94a3b8', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, lamp2G);
  el('rect', { x: '397', y: '190', width: '16', height: '9', rx: '2', fill: '#64748b' }, lamp2G);
  const lamp2Curr = el('text', { x: '448', y: '170', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#94a3b8', 'font-size': '16', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, lamp2G);

  const switchG = el('g', { style: 'cursor: pointer;' }, svg);
  el('circle', { cx: '416', cy: '102', r: '34', fill: 'transparent' }, switchG);
  const switchHalo = el('circle', { cx: '432', cy: '108', r: '16', fill: '#2563eb', opacity: '0.18' }, switchG);
  const switchArm = el('line', { x1: '405', y1: '82', x2: '432', y2: '108', stroke: '#2563eb', 'stroke-width': '5', 'stroke-linecap': 'round' }, switchG);
  const switchKnob = el('circle', { cx: '432', cy: '108', r: '9', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2.5' }, switchG);
  el('circle', { cx: '405', cy: '82', r: '5.5', fill: '#1e293b' }, switchG);
  el('circle', { cx: '405', cy: '122', r: '5.5', fill: '#1e293b' }, switchG);
  const switchLbl = el('text', { x: '358', y: '102', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#2563eb', 'font-size': '14', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, switchG);
  switchLbl.textContent = 'Chave';

  function updateVisuals(isClosed) {
    if (isClosed) {
      switchArm.setAttribute('x2', '405');
      switchArm.setAttribute('y2', '122');
      switchKnob.setAttribute('cx', '405');
      switchKnob.setAttribute('cy', '104');
      switchHalo.setAttribute('cx', '405');
      switchHalo.setAttribute('cy', '104');
      branch2WireMid.setAttribute('stroke', '#2563eb');
      branch2WireBot.setAttribute('stroke', '#2563eb');
      trunkWireTop.setAttribute('stroke-width', '5');
      trunkWireBottom.setAttribute('stroke-width', '5');
      lamp2Halo.setAttribute('opacity', '0.6');
      lamp2Bulb.setAttribute('fill', '#facc15');
      lamp2Bulb.setAttribute('stroke', '#b45309');
      lamp2Fil.setAttribute('stroke', '#92400e');
      lamp2Curr.textContent = '1 A';
      lamp2Curr.setAttribute('fill', '#1e40af');
      meterValueTxt.textContent = '2 A';
      needle.setAttribute('transform', 'rotate(24 170 54)');
    } else {
      switchArm.setAttribute('x2', '432');
      switchArm.setAttribute('y2', '108');
      switchKnob.setAttribute('cx', '432');
      switchKnob.setAttribute('cy', '108');
      switchHalo.setAttribute('cx', '432');
      switchHalo.setAttribute('cy', '108');
      branch2WireMid.setAttribute('stroke', '#cbd5e1');
      branch2WireBot.setAttribute('stroke', '#cbd5e1');
      trunkWireTop.setAttribute('stroke-width', '3.5');
      trunkWireBottom.setAttribute('stroke-width', '3.5');
      lamp2Halo.setAttribute('opacity', '0');
      lamp2Bulb.setAttribute('fill', '#f1f5f9');
      lamp2Bulb.setAttribute('stroke', '#94a3b8');
      lamp2Fil.setAttribute('stroke', '#94a3b8');
      lamp2Curr.textContent = '0 A';
      lamp2Curr.setAttribute('fill', '#94a3b8');
      meterValueTxt.textContent = '1 A';
      needle.setAttribute('transform', 'rotate(-24 170 54)');
    }
  }

  updateVisuals(state.switchState === 'closed');

  switchG.addEventListener('click', function() {
    const nextClosed = state.switchState !== 'closed';
    state.switchState = nextClosed ? 'closed' : 'open';
    helpers.playSound(nextClosed ? 'snap' : 'click');
    updateVisuals(nextClosed);
    onInteract(Object.assign({}, state));
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.switchState === 'closed') {
    return {
      isCorrect: true,
      title: 'Corrente dobrada na saída',
      message: 'Com os dois caminhos ligados ao mesmo tempo, a bateria precisa fornecer 1 A para cada lâmpada, elevando a corrente principal para 2 A.'
    };
  }
  return {
    isCorrect: false,
    title: 'Circuito incompleto',
    message: 'Toque na chave do segundo ramo para permitir que a corrente encontre o novo caminho antes de verificar.'
  };
}
    },
    {
      stepId: "step-2-o-terceiro-caminho",
      stepType: "svg_interactive",
      title: "Adicionando novos caminhos",
      pedagogicalIntent: "Deduzir indutivamente a aditividade da corrente total na bateria conforme mais ramos paralelos são acrescentados.",
      hook: "Se cada caminho mantem seu brilho próprio, de onde vem toda essa energia adicional?",
      instruction: "Ajuste o seletor para conectar 3 lampadas em paralelo e observe a corrente total exigida na saida da bateria.",
      fillBlankTarget: "",
      initialState: {"sliderBranches": 2},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 480 280');
  svg.style.width = '100%';
  svg.style.maxWidth = '480px';
  svg.style.display = 'block';
  svg.style.margin = '0 auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';
  svg.style.webkitUserSelect = 'none';

  function el(tag, attrs, parent) {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  const trunkTop = el('path', { d: 'M 52 46 L 52 34 L 96 34 M 176 34 L 218 34', fill: 'none', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  const trunkBottom = el('path', { d: 'M 440 162 L 440 186 L 52 186 L 52 156', fill: 'none', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);

  const busLeftBg = el('line', { x1: '218', y1: '34', x2: '218', y2: '162', stroke: '#cbd5e1', 'stroke-width': '3.5', 'stroke-linecap': 'round' }, svg);
  const busRightBg = el('line', { x1: '440', y1: '34', x2: '440', y2: '162', stroke: '#cbd5e1', 'stroke-width': '3.5', 'stroke-linecap': 'round' }, svg);
  const busLeftActive = el('line', { x1: '218', y1: '34', x2: '218', y2: '82', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round' }, svg);
  const busRightActive = el('line', { x1: '440', y1: '42', x2: '440', y2: '162', stroke: '#2563eb', 'stroke-width': '4', 'stroke-linecap': 'round' }, svg);

  const batteryG = el('g', {}, svg);
  el('rect', { x: '42', y: '46', width: '20', height: '10', rx: '3', fill: '#94a3b8' }, batteryG);
  el('rect', { x: '26', y: '60', width: '52', height: '98', rx: '9', fill: '#cbd5e1' }, batteryG);
  el('rect', { x: '26', y: '54', width: '52', height: '102', rx: '9', fill: '#1e293b' }, batteryG);
  el('rect', { x: '26', y: '54', width: '52', height: '24', rx: '8', fill: '#334155' }, batteryG);
  el('rect', { x: '26', y: '68', width: '52', height: '10', fill: '#334155' }, batteryG);
  const pSign = el('text', { x: '52', y: '66', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#f87171', 'font-size': '16', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, batteryG);
  pSign.textContent = '+';
  const bVolt = el('text', { x: '52', y: '108', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '18', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, batteryG);
  bVolt.textContent = '9 V';
  const mSign = el('text', { x: '52', y: '142', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#94a3b8', 'font-size': '18', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, batteryG);
  mSign.textContent = '−';

  const meterG = el('g', {}, svg);
  el('rect', { x: '96', y: '18', width: '80', height: '40', rx: '10', fill: '#cbd5e1' }, meterG);
  el('rect', { x: '96', y: '14', width: '80', height: '40', rx: '10', fill: '#1e293b' }, meterG);
  el('rect', { x: '102', y: '20', width: '68', height: '28', rx: '6', fill: '#eff6ff' }, meterG);
  const meterTxt = el('text', { x: '136', y: '34', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#0f172a', 'font-size': '20', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, meterG);
  const meterSub = el('text', { x: '136', y: '68', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#475569', 'font-size': '14', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, meterG);
  meterSub.textContent = 'Total';

  const rowYs = [42, 82, 122, 162];
  const branchNodes = [];

  rowYs.forEach(function(ry) {
    const g = el('g', {}, svg);
    const wireL = el('line', { x1: '218', y1: String(ry), x2: '248', y2: String(ry), stroke: '#cbd5e1', 'stroke-width': '3' }, g);
    const wireM = el('line', { x1: '274', y1: String(ry), x2: '314', y2: String(ry), stroke: '#cbd5e1', 'stroke-width': '3' }, g);
    const wireR = el('line', { x1: '346', y1: String(ry), x2: '440', y2: String(ry), stroke: '#cbd5e1', 'stroke-width': '3' }, g);
    const swArm = el('line', { x1: '248', y1: String(ry), x2: '270', y2: String(ry - 12), stroke: '#94a3b8', 'stroke-width': '3', 'stroke-linecap': 'round' }, g);
    el('circle', { cx: '248', cy: String(ry), r: '3.5', fill: '#1e293b' }, g);
    el('circle', { cx: '274', cy: String(ry), r: '3.5', fill: '#1e293b' }, g);
    const halo = el('circle', { cx: '330', cy: String(ry), r: '21', fill: '#fef08a', opacity: '0' }, g);
    const bulb = el('circle', { cx: '330', cy: String(ry), r: '14', fill: '#f1f5f9', stroke: '#94a3b8', 'stroke-width': '2' }, g);
    const fil = el('path', { d: 'M 324 ' + (ry + 4) + ' L 327 ' + (ry - 4) + ' L 330 ' + (ry + 1) + ' L 333 ' + (ry - 4) + ' L 336 ' + (ry + 4), fill: 'none', stroke: '#94a3b8', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    const curr = el('text', { x: '394', y: String(ry), 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#94a3b8', 'font-size': '15', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, g);
    branchNodes.push({ wireL: wireL, wireM: wireM, wireR: wireR, swArm: swArm, halo: halo, bulb: bulb, fil: fil, curr: curr, ry: ry });
  });

  const sliderLbl = el('text', { x: '48', y: '232', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#334155', 'font-size': '14', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, svg);
  sliderLbl.textContent = 'Ramos';

  const minPos = 100;
  const maxPos = 380;
  el('line', { x1: String(minPos), y1: '232', x2: String(maxPos), y2: '232', stroke: '#cbd5e1', 'stroke-width': '8', 'stroke-linecap': 'round' }, svg);
  const activeTrack = el('line', { x1: String(minPos), y1: '232', x2: '193.33', y2: '232', stroke: '#2563eb', 'stroke-width': '8', 'stroke-linecap': 'round' }, svg);

  [1, 2, 3, 4].forEach(function(stepVal, idx) {
    const tx = minPos + (idx / 3) * (maxPos - minPos);
    el('circle', { cx: String(tx), cy: '232', r: '4.5', fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': '2' }, svg);
    const tLabel = el('text', { x: String(tx), y: '264', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#334155', 'font-size': '16', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, svg);
    tLabel.textContent = String(stepVal);
  });

  const trackClickArea = el('rect', { x: '84', y: '206', width: '312', height: '52', fill: 'transparent', style: 'cursor: pointer;' }, svg);

  const handleRowG = el('g', { transform: 'translate(0, 232)' }, svg);
  const handleG = el('g', { style: 'cursor: grab;' }, handleRowG);
  el('circle', { cx: '0', cy: '0', r: '28', fill: 'transparent' }, handleG);
  el('circle', { cx: '0', cy: '0', r: '21', fill: '#2563eb', opacity: '0.18' }, handleG);
  el('circle', { cx: '0', cy: '0', r: '15', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '3' }, handleG);
  const handleNum = el('text', { x: '0', y: '0', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-size': '15', 'font-weight': '700', 'font-family': 'system-ui, -apple-system, sans-serif' }, handleG);

  let lastVal = Number(state.sliderBranches) || 2;

  function updateVisuals(branches) {
    const count = Math.max(1, Math.min(4, Math.round(branches)));
    const pos = minPos + ((count - 1) / 3) * (maxPos - minPos);
    activeTrack.setAttribute('x2', String(pos));
    handleNum.textContent = String(count);
    meterTxt.textContent = count + ' A';

    const trunkWidth = String(2.5 + count * 1.1);
    trunkTop.setAttribute('stroke-width', trunkWidth);
    trunkBottom.setAttribute('stroke-width', trunkWidth);

    const lastActiveY = rowYs[count - 1];
    busLeftActive.setAttribute('y2', String(lastActiveY));
    busRightActive.setAttribute('y1', '42');
    busRightActive.setAttribute('y2', '162');

    branchNodes.forEach(function(b, idx) {
      const on = idx < count;
      const wColor = on ? '#2563eb' : '#cbd5e1';
      b.wireL.setAttribute('stroke', wColor);
      b.wireM.setAttribute('stroke', wColor);
      b.wireR.setAttribute('stroke', wColor);
      b.swArm.setAttribute('x2', on ? '274' : '270');
      b.swArm.setAttribute('y2', on ? String(b.ry) : String(b.ry - 12));
      b.swArm.setAttribute('stroke', on ? '#2563eb' : '#94a3b8');
      b.halo.setAttribute('opacity', on ? '0.6' : '0');
      b.bulb.setAttribute('fill', on ? '#facc15' : '#f1f5f9');
      b.bulb.setAttribute('stroke', on ? '#b45309' : '#94a3b8');
      b.fil.setAttribute('stroke', on ? '#92400e' : '#94a3b8');
      b.curr.textContent = on ? '1 A' : '0 A';
      b.curr.setAttribute('fill', on ? '#1e40af' : '#94a3b8');
    });
  }

  const initBranches = Number(state.sliderBranches) || 2;
  updateVisuals(initBranches);

  helpers.makeSVGSlider(handleG, {
    axis: 'x',
    minPos: minPos,
    maxPos: maxPos,
    minValue: 1,
    maxValue: 4,
    step: 1,
    initialValue: initBranches,
    trackElement: trackClickArea,
    onChange: function(val) {
      const rounded = Math.round(val);
      if (rounded !== lastVal) {
        helpers.playSound('tick');
        lastVal = rounded;
      }
      state.sliderBranches = rounded;
      updateVisuals(rounded);
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const n = state ? Number(state.sliderBranches) : 2;
  if (n === 3) {
    return {
      isCorrect: true,
      title: 'Três caminhos conectados',
      message: 'Com três lâmpadas em paralelo, o medidor principal sobe para 3 A, somando rigorosamente a demanda de cada ramo independente.'
    };
  }
  if (n === 4) {
    return {
      isCorrect: false,
      title: 'Mais caminhos que o solicitado',
      message: 'O medidor subiu ainda mais, mas o desafio pede especificamente para testar o circuito com exatamente 3 caminhos.'
    };
  }
  return {
    isCorrect: false,
    title: 'Aumente a demanda',
    message: 'Mova o seletor para a direita até conectar três ramos para ver a corrente total somada.'
  };
}
    },
    {
      stepId: "step-3-comparacao-desgaste",
      stepType: "before_after_slider",
      title: "O ritmo de descarga",
      pedagogicalIntent: "Associar visualmente a intensidade da corrente total fornecida ao ritmo de esvaziamento da reserva química da bateria.",
      hook: "Uma bateria guarda uma quantidade fixa de energia química em seu interior.",
      instruction: "Arraste a divisoria central para comparar o nivel da bateria após 1 hora de uso com apenas 1 lampada versus 3 lampadas em paralelo.",
      fillBlankTarget: "",
      declarativeConfig: {"beforeLabel": "1 Lâmpada (1 h)", "afterLabel": "3 Lâmpadas (1 h)", "beforeContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><rect x=\"76\" y=\"56\" width=\"36\" height=\"12\" rx=\"4\" fill=\"#64748b\"/><rect x=\"46\" y=\"74\" width=\"96\" height=\"148\" rx=\"14\" fill=\"#cbd5e1\"/><rect x=\"46\" y=\"68\" width=\"96\" height=\"148\" rx=\"14\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><rect x=\"56\" y=\"102\" width=\"76\" height=\"104\" rx=\"8\" fill=\"#10b981\"/><text x=\"94\" y=\"156\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"26\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">80%</text><text x=\"94\" y=\"244\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#065f46\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Carga restante</text><path d=\"M 142 104 L 222 104 L 222 142 L 388 142 L 388 182 L 142 182\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"305\" cy=\"142\" r=\"30\" fill=\"#fef08a\" opacity=\"0.55\"/><circle cx=\"305\" cy=\"142\" r=\"20\" fill=\"#facc15\" stroke=\"#b45309\" stroke-width=\"2.5\"/><path d=\"M 297 148 L 301 136 L 305 142 L 309 136 L 313 148\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"305\" y=\"244\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#1e40af\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">1 caminho (1 A)</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><rect x=\"76\" y=\"56\" width=\"36\" height=\"12\" rx=\"4\" fill=\"#64748b\"/><rect x=\"46\" y=\"74\" width=\"96\" height=\"148\" rx=\"14\" fill=\"#cbd5e1\"/><rect x=\"46\" y=\"68\" width=\"96\" height=\"148\" rx=\"14\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><rect x=\"56\" y=\"178\" width=\"76\" height=\"28\" rx=\"6\" fill=\"#f97316\"/><text x=\"94\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#c2410c\" font-size=\"26\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">20%</text><text x=\"94\" y=\"244\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#c2410c\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Quase esgotada</text><path d=\"M 142 104 L 222 104 M 222 86 L 222 198 M 388 86 L 388 198 M 142 182 L 222 182\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"222\" y1=\"86\" x2=\"388\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><line x1=\"222\" y1=\"142\" x2=\"388\" y2=\"142\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><line x1=\"222\" y1=\"198\" x2=\"388\" y2=\"198\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><circle cx=\"305\" cy=\"86\" r=\"25\" fill=\"#fef08a\" opacity=\"0.65\"/><circle cx=\"305\" cy=\"86\" r=\"17\" fill=\"#facc15\" stroke=\"#b45309\" stroke-width=\"2.5\"/><circle cx=\"305\" cy=\"142\" r=\"25\" fill=\"#fef08a\" opacity=\"0.65\"/><circle cx=\"305\" cy=\"142\" r=\"17\" fill=\"#facc15\" stroke=\"#b45309\" stroke-width=\"2.5\"/><circle cx=\"305\" cy=\"198\" r=\"25\" fill=\"#fef08a\" opacity=\"0.65\"/><circle cx=\"305\" cy=\"198\" r=\"17\" fill=\"#facc15\" stroke=\"#b45309\" stroke-width=\"2.5\"/><text x=\"305\" y=\"244\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#1e40af\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">3 caminhos (3 A)</text></svg>"},
      initialState: {"sliderPosition": 50, "minSeen": 50, "maxSeen": 50},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("before_after_slider", {"beforeLabel": "1 Lâmpada (1 h)", "afterLabel": "3 Lâmpadas (1 h)", "beforeContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><rect x=\"76\" y=\"56\" width=\"36\" height=\"12\" rx=\"4\" fill=\"#64748b\"/><rect x=\"46\" y=\"74\" width=\"96\" height=\"148\" rx=\"14\" fill=\"#cbd5e1\"/><rect x=\"46\" y=\"68\" width=\"96\" height=\"148\" rx=\"14\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><rect x=\"56\" y=\"102\" width=\"76\" height=\"104\" rx=\"8\" fill=\"#10b981\"/><text x=\"94\" y=\"156\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"26\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">80%</text><text x=\"94\" y=\"244\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#065f46\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Carga restante</text><path d=\"M 142 104 L 222 104 L 222 142 L 388 142 L 388 182 L 142 182\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"305\" cy=\"142\" r=\"30\" fill=\"#fef08a\" opacity=\"0.55\"/><circle cx=\"305\" cy=\"142\" r=\"20\" fill=\"#facc15\" stroke=\"#b45309\" stroke-width=\"2.5\"/><path d=\"M 297 148 L 301 136 L 305 142 L 309 136 L 313 148\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"305\" y=\"244\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#1e40af\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">1 caminho (1 A)</text></svg>", "afterContent": "<svg viewBox=\"0 0 480 280\" width=\"100%\" height=\"100%\"><rect width=\"480\" height=\"280\" fill=\"#f8fafc\"/><rect x=\"76\" y=\"56\" width=\"36\" height=\"12\" rx=\"4\" fill=\"#64748b\"/><rect x=\"46\" y=\"74\" width=\"96\" height=\"148\" rx=\"14\" fill=\"#cbd5e1\"/><rect x=\"46\" y=\"68\" width=\"96\" height=\"148\" rx=\"14\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><rect x=\"56\" y=\"178\" width=\"76\" height=\"28\" rx=\"6\" fill=\"#f97316\"/><text x=\"94\" y=\"136\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#c2410c\" font-size=\"26\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">20%</text><text x=\"94\" y=\"244\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#c2410c\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Quase esgotada</text><path d=\"M 142 104 L 222 104 M 222 86 L 222 198 M 388 86 L 388 198 M 142 182 L 222 182\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"222\" y1=\"86\" x2=\"388\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><line x1=\"222\" y1=\"142\" x2=\"388\" y2=\"142\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><line x1=\"222\" y1=\"198\" x2=\"388\" y2=\"198\" stroke=\"#2563eb\" stroke-width=\"3.5\"/><circle cx=\"305\" cy=\"86\" r=\"25\" fill=\"#fef08a\" opacity=\"0.65\"/><circle cx=\"305\" cy=\"86\" r=\"17\" fill=\"#facc15\" stroke=\"#b45309\" stroke-width=\"2.5\"/><circle cx=\"305\" cy=\"142\" r=\"25\" fill=\"#fef08a\" opacity=\"0.65\"/><circle cx=\"305\" cy=\"142\" r=\"17\" fill=\"#facc15\" stroke=\"#b45309\" stroke-width=\"2.5\"/><circle cx=\"305\" cy=\"198\" r=\"25\" fill=\"#fef08a\" opacity=\"0.65\"/><circle cx=\"305\" cy=\"198\" r=\"17\" fill=\"#facc15\" stroke=\"#b45309\" stroke-width=\"2.5\"/><text x=\"305\" y=\"244\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#1e40af\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">3 caminhos (3 A)</text></svg>"}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state) {
    return {
      isCorrect: false,
      title: 'Explore os dois lados',
      message: 'Deslize a alça até os extremos para inspecionar com clareza o nível de energia restante em cada situação.'
    };
  }
  const pos = typeof state.sliderPosition === 'number' ? state.sliderPosition : 50;
  const minS = typeof state.minSeen === 'number' ? state.minSeen : pos;
  const maxS = typeof state.maxSeen === 'number' ? state.maxSeen : pos;
  const isUnitScale = maxS <= 1 && minS >= 0 && pos <= 1;
  const explored = isUnitScale
    ? (pos >= 0.8 || pos <= 0.2 || maxS >= 0.8 || minS <= 0.2)
    : (pos >= 80 || pos <= 20 || maxS >= 80 || minS <= 20);
  if (explored) {
    return {
      isCorrect: true,
      title: 'Ritmo de descarga comparado',
      message: 'Alimentar três lâmpadas em paralelo exige o triplo de corrente da fonte, fazendo a reserva de energia cair muito mais depressa.'
    };
  }
  return {
    isCorrect: false,
    title: 'Explore os dois lados',
    message: 'Deslize a alça até os extremos para inspecionar com clareza o nível de energia restante em cada situação.'
  };
}
    },
    {
      stepId: "step-4-sintese-o-preco-da-independencia",
      stepType: "conceptual_screen",
      title: "O preco da independencia",
      pedagogicalIntent: "Formalizar conceitualmente que a independencia dos ramos tem como contrapartida a sobrecarga na fonte comum de energia.",
      hook: "Ligar aparelhos em paralelo traz conforto e autonomia, mas exige mais de quem fornece o fluxo.",
      instruction: "Compreenda como a soma das correntes individuais define o esforco total suportado pela bateria.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\"><rect x=\"24\" y=\"46\" width=\"106\" height=\"152\" rx=\"14\" fill=\"#cbd5e1\"/><rect x=\"24\" y=\"40\" width=\"106\" height=\"152\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M 28 90 Q 54 82 77 90 T 126 90 L 126 178 Q 126 188 116 188 L 38 188 Q 28 188 28 178 Z\" fill=\"#2563eb\"/><text x=\"77\" y=\"66\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Bateria</text><text x=\"77\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fonte</text><rect x=\"130\" y=\"100\" width=\"140\" height=\"36\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M 162 118 L 210 118 M 202 111 L 212 118 L 202 125\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"198\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#1e40af\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fluxo total</text><rect x=\"270\" y=\"46\" width=\"26\" height=\"144\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"3\"/><rect x=\"296\" y=\"56\" width=\"84\" height=\"14\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"296\" y=\"111\" width=\"84\" height=\"14\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"296\" y=\"166\" width=\"84\" height=\"14\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"332\" y=\"46\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#1e293b\"/><rect x=\"332\" y=\"101\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#1e293b\"/><rect x=\"332\" y=\"156\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#1e293b\"/><path d=\"M 380 63 L 404 63 M 398 58 L 405 63 L 398 68\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 380 118 L 404 118 M 398 113 L 405 118 L 398 123\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 380 173 L 404 173 M 398 168 L 405 173 L 398 178\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"436\" y=\"63\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">1 A</text><text x=\"436\" y=\"118\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">1 A</text><text x=\"436\" y=\"173\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">1 A</text><text x=\"198\" y=\"156\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">3 A</text></svg>", "quote": "A independência dos caminhos paralelos tem um custo direto: o tronco principal precisa entregar a soma exata das correntes de todos os ramos ativos, fazendo a bateria trabalhar mais rápido."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\"><rect x=\"24\" y=\"46\" width=\"106\" height=\"152\" rx=\"14\" fill=\"#cbd5e1\"/><rect x=\"24\" y=\"40\" width=\"106\" height=\"152\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M 28 90 Q 54 82 77 90 T 126 90 L 126 178 Q 126 188 116 188 L 38 188 Q 28 188 28 178 Z\" fill=\"#2563eb\"/><text x=\"77\" y=\"66\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Bateria</text><text x=\"77\" y=\"140\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fonte</text><rect x=\"130\" y=\"100\" width=\"140\" height=\"36\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"3\"/><path d=\"M 162 118 L 210 118 M 202 111 L 212 118 L 202 125\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"198\" y=\"84\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#1e40af\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">Fluxo total</text><rect x=\"270\" y=\"46\" width=\"26\" height=\"144\" rx=\"8\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"3\"/><rect x=\"296\" y=\"56\" width=\"84\" height=\"14\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"296\" y=\"111\" width=\"84\" height=\"14\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"296\" y=\"166\" width=\"84\" height=\"14\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><rect x=\"332\" y=\"46\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#1e293b\"/><rect x=\"332\" y=\"101\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#1e293b\"/><rect x=\"332\" y=\"156\" width=\"18\" height=\"8\" rx=\"2\" fill=\"#1e293b\"/><path d=\"M 380 63 L 404 63 M 398 58 L 405 63 L 398 68\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 380 118 L 404 118 M 398 113 L 405 118 L 398 123\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 380 173 L 404 173 M 398 168 L 405 173 L 398 178\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"436\" y=\"63\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">1 A</text><text x=\"436\" y=\"118\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">1 A</text><text x=\"436\" y=\"173\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"16\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">1 A</text><text x=\"198\" y=\"156\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0f172a\" font-size=\"18\" font-weight=\"700\" font-family=\"system-ui, -apple-system, sans-serif\">3 A</text></svg>", "quote": "A independência dos caminhos paralelos tem um custo direto: o tronco principal precisa entregar a soma exata das correntes de todos os ramos ativos, fazendo a bateria trabalhar mais rápido."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'Conceito assimilado',
    message: 'Continue explorando os próximos passos.'
  };
}
    },
    {
      stepId: "step-5-desafio-o-misterio-do-brilho",
      stepType: "multiple_choice",
      title: "O paradoxo do brilho constante",
      pedagogicalIntent: "Desconstruir o erro conceitual comum de achar que, se o brilho das lampadas não muda, o esforco exigido da bateria também permanece inalterado.",
      hook: "Se nenhuma lampada enfraquece ao ligarmos novas lampadas em paralelo, o que podemos afirmar sobre o consumo da bateria?",
      instruction: "Selecione a explicacao correta para o comportamento da bateria ao ligarmos mais aparelhos em paralelo.",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "A bateria trabalha menos, pois os novos caminhos facilitam a volta da corrente."}, {"id": "opt-2", "text": "A bateria descarrega mais rápido, pois precisa fornecer corrente para cada novo caminho sem que os outros diminuam o consumo."}, {"id": "opt-3", "text": "A bateria gasta a mesma energia, pois as lâmpadas dividem o mesmo brilho entre si."}, {"id": "opt-4", "text": "A bateria dura mais tempo, porque a tensão diminui a cada aparelho adicional."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "A bateria trabalha menos, pois os novos caminhos facilitam a volta da corrente."}, {"id": "opt-2", "text": "A bateria descarrega mais rápido, pois precisa fornecer corrente para cada novo caminho sem que os outros diminuam o consumo."}, {"id": "opt-3", "text": "A bateria gasta a mesma energia, pois as lâmpadas dividem o mesmo brilho entre si."}, {"id": "opt-4", "text": "A bateria dura mais tempo, porque a tensão diminui a cada aparelho adicional."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: true, title: 'Raciocínio Perfeito!', message: 'Exato! Como cada ramo mantém a mesma tensão e brilho, a bateria precisa entregar corrente extra para cada novo caminho, esgotando-se mais depressa.' };
  }
  if (state.selectedOption === 'opt-3') {
    return { isCorrect: false, title: 'Lembre-se do brilho sem perdas', message: 'Nas lições anteriores vimos que o brilho de uma lâmpada em paralelo não diminui quando ligamos outra. Se o brilho não se divide, o que acontece com a quantidade de energia saindo da fonte?' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: false, title: 'Pense no esforço da fonte', message: 'Criar mais caminhos de fato dá mais espaço para as cargas passarem, mas isso faz o volume total de corrente que sai da bateria aumentar ou diminuir?' };
  }
  if (state.selectedOption === 'opt-4') {
    return { isCorrect: false, title: 'Atenção à tensão nos ramos', message: 'Em paralelo, cada caminho está ligado diretamente aos dois polos da bateria recebendo a mesma força motriz. A tensão não cai a cada aparelho adicionado.' };
  }
  return { isCorrect: false, title: 'Reflita sobre o circuito', message: 'Pense na relação entre manter o mesmo brilho e a demanda total de energia exigida da bateria.' };
}
    },
    {
      stepId: "step-6-correlacao-de-caminhos",
      stepType: "drag_match",
      title: "Equilibrando caminhos e autonomia",
      pedagogicalIntent: "Consolidar a relação de causa e efeito entre a quantidade de ramos em paralelo, a corrente total exigida e a autonomia da bateria.",
      hook: "Cada configuracao de circuito impoe uma exigencia diferente a mesma bateria.",
      instruction: "Arraste cada configuracao de circuito até o seu respectivo efeito sobre a corrente total e a duracao da bateria.",
      fillBlankTarget: "",
      declarativeConfig: {"pairs": [{"id": "circuito-1-lampada", "label": "1 lâmpada ligada"}, {"id": "circuito-2-lampadas", "label": "2 lâmpadas em paralelo"}, {"id": "circuito-4-lampadas", "label": "4 lâmpadas em paralelo"}], "cards": [{"id": "efeito-menor-corrente-maior-duracao", "text": "Menor corrente total e maior autonomia da bateria"}, {"id": "efeito-corrente-dobrada-duracao-pela-metade", "text": "Corrente total duplicada e autonomia reduzida pela metade"}, {"id": "efeito-corrente-quadruplicada-esgotamento-muito-rapido", "text": "Corrente total quadruplicada e esgotamento muito rápido"}]},
      initialState: {"matches": {}},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("drag_match", {"pairs": [{"id": "circuito-1-lampada", "label": "1 lâmpada ligada"}, {"id": "circuito-2-lampadas", "label": "2 lâmpadas em paralelo"}, {"id": "circuito-4-lampadas", "label": "4 lâmpadas em paralelo"}], "cards": [{"id": "efeito-menor-corrente-maior-duracao", "text": "Menor corrente total e maior autonomia da bateria"}, {"id": "efeito-corrente-dobrada-duracao-pela-metade", "text": "Corrente total duplicada e autonomia reduzida pela metade"}, {"id": "efeito-corrente-quadruplicada-esgotamento-muito-rapido", "text": "Corrente total quadruplicada e esgotamento muito rápido"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  const m = (state && state.matches) ? state.matches : {};
  const c1 = m['circuito-1-lampada'];
  const c2 = m['circuito-2-lampadas'];
  const c4 = m['circuito-4-lampadas'];
  if (!c1 || !c2 || !c4) {
    return { isCorrect: false, title: 'Conexões incompletas', message: 'Associe cada configuração de circuito ao seu respectivo impacto antes de verificar.' };
  }
  if (c1 === 'efeito-menor-corrente-maior-duracao' && c2 === 'efeito-corrente-dobrada-duracao-pela-metade' && c4 === 'efeito-corrente-quadruplicada-esgotamento-muito-rapido') {
    return { isCorrect: true, title: 'Associações Exatas!', message: 'Perfeito! Cada lâmpada adicional em paralelo cria um novo caminho com consumo independente, multiplicando a corrente total e drenando a bateria proporcionalmente mais rápido.' };
  }
  if (c1 === 'efeito-corrente-quadruplicada-esgotamento-muito-rapido' || c4 === 'efeito-menor-corrente-maior-duracao') {
    return { isCorrect: false, title: 'Pense no consumo', message: 'Qual das situações exige menos corrente da bateria: alimentar apenas um único caminho ou alimentar quatro caminhos juntos?' };
  }
  if (c2 === 'efeito-corrente-quadruplicada-esgotamento-muito-rapido') {
    return { isCorrect: false, title: 'Compare as proporções', message: 'Duas lâmpadas exigem o dobro da corrente, mas o que acontece quando ligamos quatro lâmpadas em paralelo?' };
  }
  return { isCorrect: false, title: 'Analise a corrente total', message: 'Lembre-se de que cada caminho em paralelo solicita sua própria corrente da fonte. Quanto mais caminhos abertos, maior a corrente total demandada.' };
}
    }
  ]
};
