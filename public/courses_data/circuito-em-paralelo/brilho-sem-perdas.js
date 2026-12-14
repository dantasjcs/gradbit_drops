/**
 * Módulo de Lição Interativa: Brilho sem Perdas
 * Curso: circuito-em-paralelo
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "circuito-em-paralelo",
  lessonId: "brilho-sem-perdas",
  title: "Brilho sem Perdas",
  description: "Descubra por que acender uma lâmpada em um novo caminho independente não enfraquece em nada o brilho da lâmpada que já estava acesa.",
  steps: [
    {
      stepId: "step-1-fechando-segundo-ramo",
      stepType: "svg_interactive",
      title: "Acendendo um novo caminho",
      pedagogicalIntent: "Vivenciar sensorialmente que conectar um novo caminho paralelo com outra lâmpada não diminui nem altera a intensidade luminosa da lâmpada original.",
      hook: "Quando alguém acende a lâmpada da sala, a lâmpada do seu quarto fica mais fraca? Vamos testar em um circuito real.",
      instruction: "Toque na chave interruptora do segundo ramo para fechar o novo caminho e veja o que acontece com a primeira lâmpada.",
      fillBlankTarget: "",
      initialState: {"switchBranch2State":"open","tappedLampA":false},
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

  function el(tag, attrs, parent) {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) {
      node.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  const wireAttrs = { fill: 'none', stroke: '#334155', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  el('path', Object.assign({ d: 'M 68 74 L 68 54 L 136 54 L 136 192 L 185 192' }, wireAttrs), svg);
  el('path', Object.assign({ d: 'M 136 92 L 298 92' }, wireAttrs), svg);
  el('path', Object.assign({ d: 'M 322 92 L 426 92 L 426 232 L 68 232 L 68 196' }, wireAttrs), svg);
  el('path', Object.assign({ d: 'M 245 192 L 298 192' }, wireAttrs), svg);
  el('path', Object.assign({ d: 'M 322 192 L 426 192' }, wireAttrs), svg);

  el('circle', { cx: '136', cy: '92', r: '5', fill: '#334155' }, svg);
  el('circle', { cx: '426', cy: '192', r: '5', fill: '#334155' }, svg);

  const batG = el('g', {}, svg);
  el('rect', { x: '36', y: '92', width: '64', height: '108', rx: '12', fill: '#0f172a', opacity: '0.18' }, batG);
  el('rect', { x: '54', y: '74', width: '28', height: '14', rx: '4', fill: '#94a3b8' }, batG);
  el('rect', { x: '36', y: '86', width: '64', height: '108', rx: '12', fill: '#1e293b' }, batG);
  el('path', { d: 'M 36 98 Q 36 86 48 86 L 88 86 Q 100 86 100 98 L 100 120 L 36 120 Z', fill: '#2563eb' }, batG);
  const txtPlus = el('text', { x: '68', y: '105', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '20', 'font-weight': '700' }, batG);
  txtPlus.textContent = '+';
  const txtVolt = el('text', { x: '68', y: '144', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#f8fafc', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '20', 'font-weight': '700' }, batG);
  txtVolt.textContent = '9V';
  const txtMinus = el('text', { x: '68', y: '176', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#cbd5e1', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '22', 'font-weight': '700' }, batG);
  txtMinus.textContent = '−';

  function createLamp(cx, wireY, labelText) {
    const g = el('g', {}, svg);
    const bulbCy = wireY - 30;
    const glowOuter = el('circle', { cx: cx, cy: bulbCy, r: '38', fill: '#facc15', opacity: '0.28' }, g);
    const glowInner = el('circle', { cx: cx, cy: bulbCy, r: '29', fill: '#fef08a', opacity: '0.55' }, g);
    const raysG = el('g', { stroke: '#eab308', 'stroke-width': '2.5', 'stroke-linecap': 'round' }, g);
    const angles = [-150, -120, -90, -60, -30, 0, -180];
    angles.forEach(function(deg) {
      const rad = deg * Math.PI / 180;
      el('line', {
        x1: (cx + Math.cos(rad) * 28).toFixed(1),
        y1: (bulbCy + Math.sin(rad) * 28).toFixed(1),
        x2: (cx + Math.cos(rad) * 37).toFixed(1),
        y2: (bulbCy + Math.sin(rad) * 37).toFixed(1)
      }, raysG);
    });
    el('rect', { x: cx - 12, y: wireY - 10, width: '24', height: '18', rx: '4', fill: '#475569' }, g);
    el('line', { x1: cx - 10, y1: wireY - 4, x2: cx + 10, y2: wireY - 4, stroke: '#94a3b8', 'stroke-width': '2' }, g);
    el('line', { x1: cx - 10, y1: wireY + 2, x2: cx + 10, y2: wireY + 2, stroke: '#94a3b8', 'stroke-width': '2' }, g);
    const bulb = el('circle', { cx: cx, cy: bulbCy, r: '21', fill: '#fef9c3', stroke: '#eab308', 'stroke-width': '2.5' }, g);
    const filament = el('path', {
      d: 'M ' + (cx - 6) + ' ' + (wireY - 10) + ' L ' + (cx - 6) + ' ' + (bulbCy + 2) + ' Q ' + cx + ' ' + (bulbCy - 10) + ' ' + (cx + 6) + ' ' + (bulbCy + 2) + ' L ' + (cx + 6) + ' ' + (wireY - 10),
      fill: 'none',
      stroke: '#f59e0b',
      'stroke-width': '2.5',
      'stroke-linecap': 'round'
    }, g);
    const lbl = el('text', { x: cx + 46, y: bulbCy + 4, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#334155', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700' }, g);
    lbl.textContent = labelText;

    function setLit(isLit) {
      glowOuter.setAttribute('opacity', isLit ? '0.30' : '0');
      glowInner.setAttribute('opacity', isLit ? '0.60' : '0');
      raysG.setAttribute('opacity', isLit ? '1' : '0');
      bulb.setAttribute('fill', isLit ? '#fef9c3' : '#e2e8f0');
      bulb.setAttribute('stroke', isLit ? '#eab308' : '#94a3b8');
      filament.setAttribute('stroke', isLit ? '#f59e0b' : '#64748b');
    }
    return { group: g, setLit: setLit };
  }

  const lampA = createLamp(310, 92, 'A');
  lampA.setLit(true);
  lampA.group.style.cursor = 'pointer';
  el('circle', { cx: '310', cy: '72', r: '34', fill: 'transparent' }, lampA.group);
  lampA.group.onclick = function() {
    helpers.playSound('click');
    state.tappedLampA = true;
    onInteract(Object.assign({}, state));
  };

  const lampB = createLamp(310, 192, 'B');

  const switchG = el('g', {}, svg);
  switchG.style.cursor = 'pointer';
  el('rect', { x: '165', y: '142', width: '100', height: '74', rx: '12', fill: 'transparent' }, switchG);
  const leverHalo = el('circle', { cx: '238', cy: '158', r: '18', fill: '#2563eb', opacity: '0.18' }, switchG);
  const leverLine = el('line', { x1: '185', y1: '192', x2: '238', y2: '158', stroke: '#2563eb', 'stroke-width': '5', 'stroke-linecap': 'round' }, switchG);
  el('circle', { cx: '185', cy: '192', r: '6', fill: '#ffffff', stroke: '#334155', 'stroke-width': '3' }, switchG);
  el('circle', { cx: '245', cy: '192', r: '6', fill: '#ffffff', stroke: '#334155', 'stroke-width': '3' }, switchG);
  const leverKnob = el('circle', { cx: '238', cy: '158', r: '9', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2.5' }, switchG);

  function syncVisuals() {
    const isClosed = state.switchBranch2State === 'closed';
    if (isClosed) {
      leverLine.setAttribute('x2', '245');
      leverLine.setAttribute('y2', '192');
      leverKnob.setAttribute('cx', '215');
      leverKnob.setAttribute('cy', '192');
      leverHalo.setAttribute('cx', '215');
      leverHalo.setAttribute('cy', '192');
    } else {
      leverLine.setAttribute('x2', '238');
      leverLine.setAttribute('y2', '158');
      leverKnob.setAttribute('cx', '238');
      leverKnob.setAttribute('cy', '158');
      leverHalo.setAttribute('cx', '238');
      leverHalo.setAttribute('cy', '158');
    }
    lampB.setLit(isClosed);
  }

  syncVisuals();

  switchG.onclick = function() {
    const nextClosed = state.switchBranch2State !== 'closed';
    state.switchBranch2State = nextClosed ? 'closed' : 'open';
    state.tappedLampA = false;
    helpers.playSound(nextClosed ? 'snap' : 'click');
    syncVisuals();
    onInteract(Object.assign({}, state));
  };

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.switchBranch2State === 'closed') {
    return {
      isCorrect: true,
      title: 'Dois caminhos, o mesmo brilho!',
      message: 'Excelente observação! Ao fechar o segundo ramo, a lâmpada B acendeu com a mesma intensidade e a lâmpada A manteve exatamente o seu brilho inicial.'
    };
  }
  if (state && state.tappedLampA) {
    return {
      isCorrect: false,
      title: 'Observe o interruptor aberto',
      message: 'A primeira lâmpada já tem seu caminho completo. Onde está a chave aberta que impede a corrente de alcançar a segunda lâmpada?'
    };
  }
  return {
    isCorrect: false,
    title: 'O segundo caminho ainda está aberto',
    message: 'Toque na chave azul do ramo inferior para fechar o circuito da lâmpada B e veja o que ocorre com as duas lâmpadas.'
  };
}
    },
    {
      stepId: "step-2-investigando-o-efeito",
      stepType: "multiple_choice",
      title: "O mistério do brilho constante",
      pedagogicalIntent: "Construir a dedução de que caminhos paralelos recebem a mesma força direta da fonte, desconstruindo o erro de que a voltagem se divide igualmente entre ramos.",
      hook: "Muitas pessoas acham que duas lâmpadas deveriam dividir a força da bateria e brilhar pela metade.",
      instruction: "Com base no que acabou de acontecer na tela anterior, o que ocorreu com a primeira lâmpada quando o segundo caminho foi acionado?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "Ela apagou momentaneamente até a segunda lâmpada esquentar."}, {"id": "opt-2", "text": "O brilho dela caiu pela metade, pois a corrente se dividiu igualmente."}, {"id": "opt-3", "text": "O brilho permaneceu exatamente o mesmo de quando estava sozinha."}, {"id": "opt-4", "text": "Ela passou a brilhar com o dobro da intensidade anterior."}]},
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "Ela apagou momentaneamente até a segunda lâmpada esquentar."}, {"id": "opt-2", "text": "O brilho dela caiu pela metade, pois a corrente se dividiu igualmente."}, {"id": "opt-3", "text": "O brilho permaneceu exatamente o mesmo de quando estava sozinha."}, {"id": "opt-4", "text": "Ela passou a brilhar com o dobro da intensidade anterior."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
  }
  if (state.selectedOption === 'opt-3') {
    return { isCorrect: true, title: 'Brilho inalterado!', message: 'Exatamente! Em ramos paralelos independentes, cada lâmpada recebe a tensão total da fonte, mantendo seu brilho inalterado.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: false, title: 'Lembre do que você viu', message: 'Em um circuito em série onde uma lâmpada fica atrás da outra, elas realmente dividem a força e ficam fracas. Mas aqui elas estão em ramos separados. Volte seu olhar para o teste anterior: a lâmpada de cima escureceu em algum momento?' };
  }
  if (state.selectedOption === 'opt-4') {
    return { isCorrect: false, title: 'Pense na fonte', message: 'A bateria continua com a mesma voltagem. Uma lâmpada receberia mais força do que antes só porque ligamos outra ao lado?' };
  }
  return { isCorrect: false, title: 'Reavalie a observação', message: 'Pense no comportamento das lâmpadas ligadas diretamente aos mesmos polos da bateria. Houve alguma interrupção no primeiro ramo?' };
}
    },
    {
      stepId: "step-3-terceiro-ramo-e-chaves",
      stepType: "svg_interactive",
      title: "O teste dos três caminhos",
      pedagogicalIntent: "Generalizar a regra de independência para N ramos e comprovar que abrir ou fechar qualquer interruptor afeta apenas o seu próprio ramo.",
      hook: "E se adicionarmos mais um caminho com uma terceira lâmpada? A fonte dará conta de manter todas firmes?",
      instruction: "Ligue o interruptor do terceiro ramo e observe se as duas primeiras lâmpadas sofrem alguma alteração.",
      fillBlankTarget: "",
      initialState: {"switchBranch1State":"closed","switchBranch2State":"closed","switchBranch3State":"open"},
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

  function el(tag, attrs, parent) {
    const node = document.createElementNS(svgNS, tag);
    for (const k in attrs) {
      node.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  const wireAttrs = { fill: 'none', stroke: '#334155', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  el('path', Object.assign({ d: 'M 62 92 L 62 40 L 126 40 L 126 228' }, wireAttrs), svg);
  el('path', Object.assign({ d: 'M 62 204 L 62 260 L 426 260 L 426 68' }, wireAttrs), svg);

  const branchYs = [68, 148, 228];
  branchYs.forEach(function(by) {
    el('line', Object.assign({ x1: '126', y1: by, x2: '175', y2: by }, wireAttrs), svg);
    el('line', Object.assign({ x1: '235', y1: by, x2: '315', y2: by }, wireAttrs), svg);
    el('line', Object.assign({ x1: '337', y1: by, x2: '426', y2: by }, wireAttrs), svg);
    el('circle', { cx: '126', cy: by, r: '4.5', fill: '#334155' }, svg);
    el('circle', { cx: '426', cy: by, r: '4.5', fill: '#334155' }, svg);
  });

  const batG = el('g', {}, svg);
  el('rect', { x: '34', y: '108', width: '56', height: '100', rx: '11', fill: '#0f172a', opacity: '0.18' }, batG);
  el('rect', { x: '49', y: '92', width: '26', height: '13', rx: '4', fill: '#94a3b8' }, batG);
  el('rect', { x: '34', y: '102', width: '56', height: '100', rx: '11', fill: '#1e293b' }, batG);
  el('path', { d: 'M 34 113 Q 34 102 45 102 L 79 102 Q 90 102 90 113 L 90 133 L 34 133 Z', fill: '#2563eb' }, batG);
  const tPlus = el('text', { x: '62', y: '119', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#ffffff', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700' }, batG);
  tPlus.textContent = '+';
  const tVolt = el('text', { x: '62', y: '156', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#f8fafc', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '18', 'font-weight': '700' }, batG);
  tVolt.textContent = '9V';
  const tMinus = el('text', { x: '62', y: '185', 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#cbd5e1', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '20', 'font-weight': '700' }, batG);
  tMinus.textContent = '−';

  const branches = [
    { key: 'switchBranch1State', y: 68, label: '1' },
    { key: 'switchBranch2State', y: 148, label: '2' },
    { key: 'switchBranch3State', y: 228, label: '3' }
  ];

  const controllers = [];

  branches.forEach(function(b) {
    const by = b.y;
    const lampCx = 326;
    const bulbCy = by - 25;

    const lampG = el('g', {}, svg);
    const glowOuter = el('circle', { cx: lampCx, cy: bulbCy, r: '30', fill: '#facc15', opacity: '0.30' }, lampG);
    const glowInner = el('circle', { cx: lampCx, cy: bulbCy, r: '23', fill: '#fef08a', opacity: '0.60' }, lampG);
    const raysG = el('g', { stroke: '#eab308', 'stroke-width': '2.2', 'stroke-linecap': 'round' }, lampG);
    [-150, -120, -90, -60, -30].forEach(function(deg) {
      const rad = deg * Math.PI / 180;
      el('line', {
        x1: (lampCx + Math.cos(rad) * 22).toFixed(1),
        y1: (bulbCy + Math.sin(rad) * 22).toFixed(1),
        x2: (lampCx + Math.cos(rad) * 29).toFixed(1),
        y2: (bulbCy + Math.sin(rad) * 29).toFixed(1)
      }, raysG);
    });
    el('rect', { x: lampCx - 11, y: by - 8, width: '22', height: '14', rx: '3', fill: '#475569' }, lampG);
    el('line', { x1: lampCx - 9, y1: by - 2, x2: lampCx + 9, y2: by - 2, stroke: '#94a3b8', 'stroke-width': '1.8' }, lampG);
    const bulb = el('circle', { cx: lampCx, cy: bulbCy, r: '17', fill: '#fef9c3', stroke: '#eab308', 'stroke-width': '2.2' }, lampG);
    const filament = el('path', {
      d: 'M ' + (lampCx - 5) + ' ' + (by - 8) + ' L ' + (lampCx - 5) + ' ' + (bulbCy + 2) + ' Q ' + lampCx + ' ' + (bulbCy - 8) + ' ' + (lampCx + 5) + ' ' + (bulbCy + 2) + ' L ' + (lampCx + 5) + ' ' + (by - 8),
      fill: 'none',
      stroke: '#f59e0b',
      'stroke-width': '2.2',
      'stroke-linecap': 'round'
    }, lampG);
    const lbl = el('text', { x: '374', y: bulbCy + 6, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill: '#475569', 'font-family': 'system-ui, -apple-system, sans-serif', 'font-size': '17', 'font-weight': '700' }, lampG);
    lbl.textContent = b.label;

    const swG = el('g', {}, svg);
    swG.style.cursor = 'pointer';
    el('rect', { x: '155', y: by - 36, width: '100', height: '58', rx: '10', fill: 'transparent' }, swG);
    const halo = el('circle', { cx: '205', cy: by, r: '16', fill: '#2563eb', opacity: '0.18' }, swG);
    const lever = el('line', { x1: '175', y1: by, x2: '235', y2: by, stroke: '#2563eb', 'stroke-width': '4.5', 'stroke-linecap': 'round' }, swG);
    el('circle', { cx: '175', cy: by, r: '5.5', fill: '#ffffff', stroke: '#334155', 'stroke-width': '2.5' }, swG);
    el('circle', { cx: '235', cy: by, r: '5.5', fill: '#ffffff', stroke: '#334155', 'stroke-width': '2.5' }, swG);
    const knob = el('circle', { cx: '205', cy: by, r: '8', fill: '#2563eb', stroke: '#ffffff', 'stroke-width': '2.2' }, swG);

    function updateBranch() {
      const isClosed = state[b.key] === 'closed';
      if (isClosed) {
        lever.setAttribute('x2', '235');
        lever.setAttribute('y2', String(by));
        knob.setAttribute('cx', '205');
        knob.setAttribute('cy', String(by));
        halo.setAttribute('cx', '205');
        halo.setAttribute('cy', String(by));
      } else {
        lever.setAttribute('x2', '228');
        lever.setAttribute('y2', String(by - 28));
        knob.setAttribute('cx', '228');
        knob.setAttribute('cy', String(by - 28));
        halo.setAttribute('cx', '228');
        halo.setAttribute('cy', String(by - 28));
      }
      glowOuter.setAttribute('opacity', isClosed ? '0.30' : '0');
      glowInner.setAttribute('opacity', isClosed ? '0.60' : '0');
      raysG.setAttribute('opacity', isClosed ? '1' : '0');
      bulb.setAttribute('fill', isClosed ? '#fef9c3' : '#e2e8f0');
      bulb.setAttribute('stroke', isClosed ? '#eab308' : '#94a3b8');
      filament.setAttribute('stroke', isClosed ? '#f59e0b' : '#64748b');
    }

    updateBranch();
    controllers.push(updateBranch);

    swG.onclick = function() {
      const nextClosed = state[b.key] !== 'closed';
      state[b.key] = nextClosed ? 'closed' : 'open';
      helpers.playSound(nextClosed ? 'snap' : 'click');
      updateBranch();
      onInteract(Object.assign({}, state));
    };
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const s1 = state ? state.switchBranch1State : 'closed';
  const s2 = state ? state.switchBranch2State : 'closed';
  const s3 = state ? state.switchBranch3State : 'open';
  if (s3 === 'closed' && s1 === 'closed' && s2 === 'closed') {
    return {
      isCorrect: true,
      title: 'Três caminhos, brilho inalterado!',
      message: 'Muito bem! Mesmo ao ligar a terceira lâmpada, as duas primeiras mantiveram exatamente o mesmo brilho e todas funcionam de forma independente.'
    };
  }
  if (s3 === 'closed' && (s1 !== 'closed' || s2 !== 'closed')) {
    return {
      isCorrect: false,
      title: 'Compare as três lâmpadas juntas',
      message: 'A terceira lâmpada já está acesa, mas um dos ramos anteriores foi aberto. Feche novamente todas as chaves para observar as três acesas ao mesmo tempo.'
    };
  }
  if (s1 !== 'closed' || s2 !== 'closed') {
    return {
      isCorrect: false,
      title: 'Queremos acender a terceira',
      message: 'Você abriu um dos ramos já ativos. Toque no interruptor do terceiro ramo para fechar o circuito dele.'
    };
  }
  return {
    isCorrect: false,
    title: 'O terceiro ramo ainda está aberto',
    message: 'Toque na chave azul do terceiro ramo, na parte inferior, para fechar esse caminho e observar o resultado.'
  };
}
    },
    {
      stepId: "step-4-sintese-dos-dois-terminais",
      stepType: "conceptual_screen",
      title: "Ligadas na mesma fonte",
      pedagogicalIntent: "Sintetizar visualmente e conceitualmente a razão física do fenômeno: cada ramo toca diretamente nos polos positivo e negativo da fonte.",
      hook: "Por que o brilho não muda? Porque cada lâmpada está 'olhando' diretamente para a bateria.",
      instruction: "Veja como os fios principais funcionam como duas pistas contínuas que entregam a força total da bateria para cada lâmpada.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\" style=\"display:block;max-width:520px;margin:0 auto;\"><path d=\"M 66 72 L 66 44 L 434 44\" fill=\"none\" stroke=\"#f97316\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 66 168 L 66 196 L 434 196\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"452\" y=\"44\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ea580c\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"22\" font-weight=\"700\">+</text><text x=\"452\" y=\"196\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0284c7\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"24\" font-weight=\"700\">−</text><rect x=\"36\" y=\"84\" width=\"60\" height=\"92\" rx=\"12\" fill=\"#0f172a\" opacity=\"0.16\"/><rect x=\"52\" y=\"68\" width=\"28\" height=\"12\" rx=\"4\" fill=\"#f97316\"/><rect x=\"36\" y=\"76\" width=\"60\" height=\"92\" rx=\"12\" fill=\"#1e293b\"/><path d=\"M 36 88 Q 36 76 48 76 L 84 76 Q 96 76 96 88 L 96 104 L 36 104 Z\" fill=\"#f97316\"/><path d=\"M 36 142 L 96 142 L 96 156 Q 96 168 84 168 L 48 168 Q 36 168 36 156 Z\" fill=\"#0284c7\"/><text x=\"66\" y=\"91\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"18\" font-weight=\"700\">+</text><text x=\"66\" y=\"123\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#f8fafc\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"19\" font-weight=\"700\">9V</text><text x=\"66\" y=\"155\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"20\" font-weight=\"700\">−</text><g><line x1=\"182\" y1=\"44\" x2=\"182\" y2=\"94\" stroke=\"#f97316\" stroke-width=\"4\"/><line x1=\"182\" y1=\"146\" x2=\"182\" y2=\"196\" stroke=\"#38bdf8\" stroke-width=\"4\"/><circle cx=\"182\" cy=\"44\" r=\"5.5\" fill=\"#f97316\"/><circle cx=\"182\" cy=\"196\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"182\" cy=\"120\" r=\"34\" fill=\"#facc15\" opacity=\"0.26\"/><circle cx=\"182\" cy=\"120\" r=\"24\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"2.5\"/><rect x=\"173\" y=\"90\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"173\" y=\"142\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><path d=\"M 182 98 L 182 108 L 175 114 L 189 120 L 175 126 L 182 132 L 182 142\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g><line x1=\"288\" y1=\"44\" x2=\"288\" y2=\"94\" stroke=\"#f97316\" stroke-width=\"4\"/><line x1=\"288\" y1=\"146\" x2=\"288\" y2=\"196\" stroke=\"#38bdf8\" stroke-width=\"4\"/><circle cx=\"288\" cy=\"44\" r=\"5.5\" fill=\"#f97316\"/><circle cx=\"288\" cy=\"196\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"288\" cy=\"120\" r=\"34\" fill=\"#facc15\" opacity=\"0.26\"/><circle cx=\"288\" cy=\"120\" r=\"24\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"2.5\"/><rect x=\"279\" y=\"90\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"279\" y=\"142\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><path d=\"M 288 98 L 288 108 L 281 114 L 295 120 L 281 126 L 288 132 L 288 142\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g><line x1=\"394\" y1=\"44\" x2=\"394\" y2=\"94\" stroke=\"#f97316\" stroke-width=\"4\"/><line x1=\"394\" y1=\"146\" x2=\"394\" y2=\"196\" stroke=\"#38bdf8\" stroke-width=\"4\"/><circle cx=\"394\" cy=\"44\" r=\"5.5\" fill=\"#f97316\"/><circle cx=\"394\" cy=\"196\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"394\" cy=\"120\" r=\"34\" fill=\"#facc15\" opacity=\"0.26\"/><circle cx=\"394\" cy=\"120\" r=\"24\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"2.5\"/><rect x=\"385\" y=\"90\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"385\" y=\"142\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><path d=\"M 394 98 L 394 108 L 387 114 L 401 120 L 387 126 L 394 132 L 394 142\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>", "quote": "Os dois fios principais funcionam como pistas contínuas ligadas diretamente aos polos da bateria. Como cada lâmpada se conecta entre essas mesmas duas pistas, todas recebem a mesma força completa da fonte, mantendo o brilho intacto."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 480 240\" width=\"100%\" style=\"display:block;max-width:520px;margin:0 auto;\"><path d=\"M 66 72 L 66 44 L 434 44\" fill=\"none\" stroke=\"#f97316\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 66 168 L 66 196 L 434 196\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"452\" y=\"44\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ea580c\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"22\" font-weight=\"700\">+</text><text x=\"452\" y=\"196\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#0284c7\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"24\" font-weight=\"700\">−</text><rect x=\"36\" y=\"84\" width=\"60\" height=\"92\" rx=\"12\" fill=\"#0f172a\" opacity=\"0.16\"/><rect x=\"52\" y=\"68\" width=\"28\" height=\"12\" rx=\"4\" fill=\"#f97316\"/><rect x=\"36\" y=\"76\" width=\"60\" height=\"92\" rx=\"12\" fill=\"#1e293b\"/><path d=\"M 36 88 Q 36 76 48 76 L 84 76 Q 96 76 96 88 L 96 104 L 36 104 Z\" fill=\"#f97316\"/><path d=\"M 36 142 L 96 142 L 96 156 Q 96 168 84 168 L 48 168 Q 36 168 36 156 Z\" fill=\"#0284c7\"/><text x=\"66\" y=\"91\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"18\" font-weight=\"700\">+</text><text x=\"66\" y=\"123\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#f8fafc\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"19\" font-weight=\"700\">9V</text><text x=\"66\" y=\"155\" text-anchor=\"middle\" dominant-baseline=\"central\" fill=\"#ffffff\" font-family=\"system-ui, -apple-system, sans-serif\" font-size=\"20\" font-weight=\"700\">−</text><g><line x1=\"182\" y1=\"44\" x2=\"182\" y2=\"94\" stroke=\"#f97316\" stroke-width=\"4\"/><line x1=\"182\" y1=\"146\" x2=\"182\" y2=\"196\" stroke=\"#38bdf8\" stroke-width=\"4\"/><circle cx=\"182\" cy=\"44\" r=\"5.5\" fill=\"#f97316\"/><circle cx=\"182\" cy=\"196\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"182\" cy=\"120\" r=\"34\" fill=\"#facc15\" opacity=\"0.26\"/><circle cx=\"182\" cy=\"120\" r=\"24\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"2.5\"/><rect x=\"173\" y=\"90\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"173\" y=\"142\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><path d=\"M 182 98 L 182 108 L 175 114 L 189 120 L 175 126 L 182 132 L 182 142\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g><line x1=\"288\" y1=\"44\" x2=\"288\" y2=\"94\" stroke=\"#f97316\" stroke-width=\"4\"/><line x1=\"288\" y1=\"146\" x2=\"288\" y2=\"196\" stroke=\"#38bdf8\" stroke-width=\"4\"/><circle cx=\"288\" cy=\"44\" r=\"5.5\" fill=\"#f97316\"/><circle cx=\"288\" cy=\"196\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"288\" cy=\"120\" r=\"34\" fill=\"#facc15\" opacity=\"0.26\"/><circle cx=\"288\" cy=\"120\" r=\"24\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"2.5\"/><rect x=\"279\" y=\"90\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"279\" y=\"142\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><path d=\"M 288 98 L 288 108 L 281 114 L 295 120 L 281 126 L 288 132 L 288 142\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g><line x1=\"394\" y1=\"44\" x2=\"394\" y2=\"94\" stroke=\"#f97316\" stroke-width=\"4\"/><line x1=\"394\" y1=\"146\" x2=\"394\" y2=\"196\" stroke=\"#38bdf8\" stroke-width=\"4\"/><circle cx=\"394\" cy=\"44\" r=\"5.5\" fill=\"#f97316\"/><circle cx=\"394\" cy=\"196\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"394\" cy=\"120\" r=\"34\" fill=\"#facc15\" opacity=\"0.26\"/><circle cx=\"394\" cy=\"120\" r=\"24\" fill=\"#fef9c3\" stroke=\"#eab308\" stroke-width=\"2.5\"/><rect x=\"385\" y=\"90\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><rect x=\"385\" y=\"142\" width=\"18\" height=\"8\" rx=\"2.5\" fill=\"#475569\"/><path d=\"M 394 98 L 394 108 L 387 114 L 401 120 L 387 126 L 394 132 L 394 142\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>", "quote": "Os dois fios principais funcionam como pistas contínuas ligadas diretamente aos polos da bateria. Como cada lâmpada se conecta entre essas mesmas duas pistas, todas recebem a mesma força completa da fonte, mantendo o brilho intacto."}, containerEl, state, onInteract, helpers);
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
      stepId: "step-5-desafio-pratico-residencia",
      stepType: "multiple_choice",
      title: "Eletricidade na sua casa",
      pedagogicalIntent: "Aplicar o princípio de independência de ramos a uma situação concreta do cotidiano (instalação elétrica residencial).",
      hook: "Todas as tomadas e lâmpadas da sua casa são ligadas exatamente dessa forma: em caminhos paralelos.",
      instruction: "O que aconteceria na sua casa se você ligasse o ventilador enquanto a televisão e as lâmpadas da sala já estivessem funcionando?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "A televisão e as lâmpadas continuariam funcionando normalmente, com o mesmo desempenho."}, {"id": "opt-2", "text": "A televisão desligaria na hora, pois a rede só aguenta alimentar um aparelho por vez."}, {"id": "opt-3", "text": "As lâmpadas ficariam bem mais fracas porque o ventilador roubaria a força delas."}, {"id": "opt-4", "text": "O ventilador giraria com o dobro da velocidade programada."}]},
      initialState: {"selectedOption":null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "A televisão e as lâmpadas continuariam funcionando normalmente, com o mesmo desempenho."}, {"id": "opt-2", "text": "A televisão desligaria na hora, pois a rede só aguenta alimentar um aparelho por vez."}, {"id": "opt-3", "text": "As lâmpadas ficariam bem mais fracas porque o ventilador roubaria a força delas."}, {"id": "opt-4", "text": "O ventilador giraria com o dobro da velocidade programada."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha uma das alternativas acima para verificar seu raciocínio.' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: true, title: 'Independência total!', message: 'Perfeito! A fiação residencial é conectada em paralelo, garantindo que cada aparelho opere sob a mesma voltagem de forma independente.' };
  }
  if (state.selectedOption === 'opt-3') {
    return { isCorrect: false, title: 'Pense no que você vivenciou', message: 'Quando você liga o carregador do celular na tomada, a lâmpada do teto perde o brilho? Lembre-se do que aconteceu no laboratório com os ramos paralelos.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: false, title: 'Caminhos separados', message: 'Cada aparelho fica em um caminho exclusivo que toca nos fios da rede. Um aparelho precisa ser desligado para outro funcionar?' };
  }
  return { isCorrect: false, title: 'Analise a alimentação', message: 'A tomada fornece uma tensão padrão fixa para cada caminho. Por que o ventilador receberia mais do que o normal?' };
}
    }
  ]
};
