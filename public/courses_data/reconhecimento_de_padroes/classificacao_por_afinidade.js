/**
 * Módulo de Lição Interativa: Classificação por Características Comuns
 * Curso: reconhecimento-de-padroes
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "reconhecimento-de-padroes",
  lessonId: "classificacao-por-afinidade",
  title: "Classificação por Características Comuns",
  description: "Descubra como agrupar elementos com aparências distintas sob um mesmo critério funcional para aplicar uma solução única a problemas variados.",
  steps: [
    {
      stepId: "step-1-organizacao-intuitiva",
      stepType: "svg_interactive",
      title: "O desafio da gaveta",
      hook: "Quando guardamos ferramentas ou utensílios, raramente olhamos para a cor de cada peça. O que realmente define onde cada objeto deve ficar?",
      instruction: "Arraste os três objetos da bancada para os dois compartimentos da caixa organizadora de acordo com o que eles fazem no papel: criar traços ou remover marcas.",
      initialState: {"items": {"pen": {"x": 75, "y": 55, "box": null}, "pencil": {"x": 190, "y": 55, "box": null}, "eraser": {"x": 305, "y": 55, "box": null}}},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';

const benchLine = document.createElementNS(svgNS, 'line');
benchLine.setAttribute('x1', '20');
benchLine.setAttribute('y1', '100');
benchLine.setAttribute('x2', '360');
benchLine.setAttribute('y2', '100');
benchLine.setAttribute('stroke', '#cbd5e1');
benchLine.setAttribute('stroke-width', '2');
benchLine.setAttribute('stroke-dasharray', '5,5');
svg.appendChild(benchLine);

const boxes = [
  { id: 'mark', label: 'Criar Marcas', x: 15, y: 125, w: 165, h: 120 },
  { id: 'remove', label: 'Remover Marcas', x: 200, y: 125, w: 165, h: 120 }
];

boxes.forEach(b => {
  const g = document.createElementNS(svgNS, 'g');
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', b.x);
  rect.setAttribute('y', b.y);
  rect.setAttribute('width', b.w);
  rect.setAttribute('height', b.h);
  rect.setAttribute('rx', '10');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', '#94a3b8');
  rect.setAttribute('stroke-width', '2');
  g.appendChild(rect);

  const header = document.createElementNS(svgNS, 'rect');
  header.setAttribute('x', b.x);
  header.setAttribute('y', b.y);
  header.setAttribute('width', b.w);
  header.setAttribute('height', '32');
  header.setAttribute('rx', '8');
  header.setAttribute('fill', '#e2e8f0');
  g.appendChild(header);

  const txt = document.createElementNS(svgNS, 'text');
  txt.setAttribute('x', b.x + b.w / 2);
  txt.setAttribute('y', b.y + 16);
  txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  txt.setAttribute('font-size', '15');
  txt.setAttribute('font-weight', '700');
  txt.setAttribute('fill', '#334155');
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('dominant-baseline', 'central');
  txt.textContent = b.label;
  g.appendChild(txt);

  svg.appendChild(g);
});

function drawItemContent(id, group) {
  if (id === 'pen') {
    const body = document.createElementNS(svgNS, 'rect');
    body.setAttribute('x', '-28');
    body.setAttribute('y', '-7');
    body.setAttribute('width', '46');
    body.setAttribute('height', '14');
    body.setAttribute('rx', '4');
    body.setAttribute('fill', '#2563eb');
    body.setAttribute('stroke', '#1e3a8a');
    body.setAttribute('stroke-width', '2');
    group.appendChild(body);

    const tip = document.createElementNS(svgNS, 'polygon');
    tip.setAttribute('points', '18,-6 30,0 18,6');
    tip.setAttribute('fill', '#cbd5e1');
    tip.setAttribute('stroke', '#1e3a8a');
    tip.setAttribute('stroke-width', '2');
    group.appendChild(tip);

    const clip = document.createElementNS(svgNS, 'path');
    clip.setAttribute('d', 'M -20,-7 L -20,-12 L -4,-12');
    clip.setAttribute('fill', 'none');
    clip.setAttribute('stroke', '#1e3a8a');
    clip.setAttribute('stroke-width', '2.5');
    clip.setAttribute('stroke-linecap', 'round');
    group.appendChild(clip);
  } else if (id === 'pencil') {
    const body = document.createElementNS(svgNS, 'rect');
    body.setAttribute('x', '-24');
    body.setAttribute('y', '-6');
    body.setAttribute('width', '42');
    body.setAttribute('height', '12');
    body.setAttribute('fill', '#64748b');
    body.setAttribute('stroke', '#334155');
    body.setAttribute('stroke-width', '2');
    group.appendChild(body);

    const wood = document.createElementNS(svgNS, 'polygon');
    wood.setAttribute('points', '18,-6 30,0 18,6');
    wood.setAttribute('fill', '#e2e8f0');
    wood.setAttribute('stroke', '#334155');
    wood.setAttribute('stroke-width', '2');
    group.appendChild(wood);

    const lead = document.createElementNS(svgNS, 'polygon');
    lead.setAttribute('points', '25,-2.5 30,0 25,2.5');
    lead.setAttribute('fill', '#1e293b');
    group.appendChild(lead);

    const back = document.createElementNS(svgNS, 'rect');
    back.setAttribute('x', '-30');
    back.setAttribute('y', '-6');
    back.setAttribute('width', '6');
    back.setAttribute('height', '12');
    back.setAttribute('rx', '2');
    back.setAttribute('fill', '#cbd5e1');
    back.setAttribute('stroke', '#334155');
    back.setAttribute('stroke-width', '2');
    group.appendChild(back);
  } else if (id === 'eraser') {
    const er = document.createElementNS(svgNS, 'rect');
    er.setAttribute('x', '-24');
    er.setAttribute('y', '-13');
    er.setAttribute('width', '48');
    er.setAttribute('height', '26');
    er.setAttribute('rx', '5');
    er.setAttribute('fill', '#f8fafc');
    er.setAttribute('stroke', '#475569');
    er.setAttribute('stroke-width', '2');
    group.appendChild(er);

    const sleeve = document.createElementNS(svgNS, 'rect');
    sleeve.setAttribute('x', '-10');
    sleeve.setAttribute('y', '-13');
    sleeve.setAttribute('width', '22');
    sleeve.setAttribute('height', '26');
    sleeve.setAttribute('fill', '#2563eb');
    sleeve.setAttribute('stroke', '#1e3a8a');
    sleeve.setAttribute('stroke-width', '2');
    group.appendChild(sleeve);
  }
}

const itemDefs = [
  { id: 'pen', homeX: 75, homeY: 55 },
  { id: 'pencil', homeX: 190, homeY: 55 },
  { id: 'eraser', homeX: 305, homeY: 55 }
];

const itemGroups = {};
let activeId = null;
let offset = { x: 0, y: 0 };

itemDefs.forEach(def => {
  const st = state.items[def.id];
  const g = document.createElementNS(svgNS, 'g');
  g.style.cursor = 'grab';
  g.style.transition = 'transform 0.18s ease';
  g.setAttribute('transform', 'translate(' + st.x + ',' + st.y + ')');

  const touchTarget = document.createElementNS(svgNS, 'circle');
  touchTarget.setAttribute('r', '32');
  touchTarget.setAttribute('fill', 'transparent');
  g.appendChild(touchTarget);

  const bgBadge = document.createElementNS(svgNS, 'rect');
  bgBadge.setAttribute('x', '-38');
  bgBadge.setAttribute('y', '-22');
  bgBadge.setAttribute('width', '76');
  bgBadge.setAttribute('height', '44');
  bgBadge.setAttribute('rx', '10');
  bgBadge.setAttribute('fill', '#ffffff');
  bgBadge.setAttribute('stroke', st.box ? '#2563eb' : '#cbd5e1');
  bgBadge.setAttribute('stroke-width', st.box ? '2.5' : '1.5');
  g.appendChild(bgBadge);

  drawItemContent(def.id, g);

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    activeId = def.id;
    g.style.transition = 'none';
    g.style.cursor = 'grabbing';
    svg.appendChild(g);
    helpers.playSound('grab');
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    offset.x = svgP.x - state.items[def.id].x;
    offset.y = svgP.y - state.items[def.id].y;
    g.setPointerCapture(e.pointerId);
  });

  g.addEventListener('pointermove', (e) => {
    if (activeId !== def.id) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const nx = Math.max(40, Math.min(340, svgP.x - offset.x));
    const ny = Math.max(30, Math.min(230, svgP.y - offset.y));
    state.items[def.id].x = nx;
    state.items[def.id].y = ny;
    g.setAttribute('transform', 'translate(' + nx + ',' + ny + ')');
  });

  const endDrag = (e) => {
    if (activeId !== def.id) return;
    activeId = null;
    g.style.cursor = 'grab';
    g.style.transition = 'transform 0.2s ease';
    const cur = state.items[def.id];
    let targetBox = null;
    if (cur.y >= 115) {
      if (cur.x < 190) targetBox = 'mark';
      else targetBox = 'remove';
    }
    cur.box = targetBox;
    if (!targetBox) {
      cur.x = def.homeX;
      cur.y = def.homeY;
      helpers.playSound('release');
    } else {
      const slots = {
        mark: [{ x: 65, y: 185 }, { x: 135, y: 185 }, { x: 100, y: 218 }],
        remove: [{ x: 250, y: 185 }, { x: 320, y: 185 }, { x: 285, y: 218 }]
      };
      const sameBoxIds = Object.keys(state.items).filter(k => state.items[k].box === targetBox);
      sameBoxIds.forEach((k, idx) => {
        const pos = slots[targetBox][idx] || slots[targetBox][0];
        state.items[k].x = pos.x;
        state.items[k].y = pos.y;
        if (itemGroups[k]) {
          itemGroups[k].g.setAttribute('transform', 'translate(' + pos.x + ',' + pos.y + ')');
          itemGroups[k].bgBadge.setAttribute('stroke', '#2563eb');
          itemGroups[k].bgBadge.setAttribute('stroke-width', '2.5');
        }
      });
      helpers.playSound('snap');
    }
    if (!targetBox) {
      g.setAttribute('transform', 'translate(' + cur.x + ',' + cur.y + ')');
      bgBadge.setAttribute('stroke', '#cbd5e1');
      bgBadge.setAttribute('stroke-width', '1.5');
    }
    onInteract(JSON.parse(JSON.stringify(state)));
  };

  g.addEventListener('pointerup', endDrag);
  g.addEventListener('pointercancel', endDrag);

  itemGroups[def.id] = { g, bgBadge };
  svg.appendChild(g);
});

containerEl.appendChild(svg);
},
      validate: function(state) {
const items = state.items || {};
const penBox = items.pen && items.pen.box;
const pencilBox = items.pencil && items.pencil.box;
const eraserBox = items.eraser && items.eraser.box;

if (!penBox || !pencilBox || !eraserBox) {
  return {
    isCorrect: false,
    title: 'Avalie o propósito',
    message: 'Arraste todos os três instrumentos da bancada para dentro dos compartimentos antes de verificar.'
  };
}

if (penBox === 'mark' && pencilBox === 'mark' && eraserBox === 'remove') {
  return {
    isCorrect: true,
    title: 'Critério funcional identificado',
    message: 'Embora a caneta use tinta líquida e o lápis use grafite sólido, ambos compartilham a mesma função: registrar traços. Agrupar pela utilidade permite tratar itens diferentes sob uma mesma categoria prática.'
  };
}

if (penBox !== pencilBox) {
  return {
    isCorrect: false,
    title: 'Aparência versus função',
    message: 'Observe a finalidade de cada ferramenta quando entra em contato com o papel. O lápis e a caneta realizam tarefas opostas ou produzem o mesmo resultado prático?'
  };
}

return {
  isCorrect: false,
  title: 'Avalie o propósito',
  message: 'Analise o efeito que cada um desses instrumentos provoca sobre a superfície de uma folha de caderno.'
};
}
    },
    {
      stepId: "step-2-multiplos-criterios",
      stepType: "multiple_choice",
      title: "A escolha da régua",
      hook: "Um mesmo grupo de objetos pode ser organizado de maneiras completamente diferentes. O segredo está na pergunta que fazemos.",
      instruction: "Considere estes quatro veículos: bicicleta de carga, caminhão elétrico, motocicleta de entrega e trem de carga. Qual critério agrupa a bicicleta e a motocicleta na mesma categoria, excluindo o trem e o caminhão?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';

const cards = [
  { x: 18, y: 12, w: 162, h: 92, type: 'bike', highlight: true },
  { x: 200, y: 12, w: 162, h: 92, type: 'moto', highlight: true },
  { x: 18, y: 116, w: 162, h: 92, type: 'truck', highlight: false },
  { x: 200, y: 116, w: 162, h: 92, type: 'train', highlight: false }
];

cards.forEach(c => {
  const g = document.createElementNS(svgNS, 'g');
  const rect = document.createElementNS(svgNS, 'rect');
  rect.setAttribute('x', c.x);
  rect.setAttribute('y', c.y);
  rect.setAttribute('width', c.w);
  rect.setAttribute('height', c.h);
  rect.setAttribute('rx', '8');
  rect.setAttribute('fill', '#f8fafc');
  rect.setAttribute('stroke', c.highlight ? '#2563eb' : '#94a3b8');
  rect.setAttribute('stroke-width', c.highlight ? '2.5' : '2');
  g.appendChild(rect);

  const cx = c.x + c.w / 2;
  const cy = c.y + c.h / 2 + 6;

  if (c.type === 'bike') {
    const w1 = document.createElementNS(svgNS, 'circle');
    w1.setAttribute('cx', cx - 28); w1.setAttribute('cy', cy + 12); w1.setAttribute('r', '13');
    w1.setAttribute('fill', 'none'); w1.setAttribute('stroke', '#334155'); w1.setAttribute('stroke-width', '3');
    const w2 = document.createElementNS(svgNS, 'circle');
    w2.setAttribute('cx', cx + 28); w2.setAttribute('cy', cy + 12); w2.setAttribute('r', '13');
    w2.setAttribute('fill', 'none'); w2.setAttribute('stroke', '#334155'); w2.setAttribute('stroke-width', '3');
    const frame = document.createElementNS(svgNS, 'path');
    frame.setAttribute('d', `M ${cx-28},${cy+12} L ${cx-6},${cy-8} L ${cx+20},${cy-8} L ${cx},${cy+12} Z M ${cx+28},${cy+12} L ${cx+16},${cy-18} L ${cx+8},${cy-18}`);
    frame.setAttribute('fill', 'none'); frame.setAttribute('stroke', '#2563eb'); frame.setAttribute('stroke-width', '2.5');
    g.appendChild(w1); g.appendChild(w2); g.appendChild(frame);
  } else if (c.type === 'moto') {
    const w1 = document.createElementNS(svgNS, 'circle');
    w1.setAttribute('cx', cx - 28); w1.setAttribute('cy', cy + 12); w1.setAttribute('r', '13');
    w1.setAttribute('fill', 'none'); w1.setAttribute('stroke', '#334155'); w1.setAttribute('stroke-width', '4');
    const w2 = document.createElementNS(svgNS, 'circle');
    w2.setAttribute('cx', cx + 28); w2.setAttribute('cy', cy + 12); w2.setAttribute('r', '13');
    w2.setAttribute('fill', 'none'); w2.setAttribute('stroke', '#334155'); w2.setAttribute('stroke-width', '4');
    const body = document.createElementNS(svgNS, 'path');
    body.setAttribute('d', `M ${cx-28},${cy+12} L ${cx-14},${cy-6} L ${cx+12},${cy-6} L ${cx+24},${cy-16} L ${cx+28},${cy+12} Z`);
    body.setAttribute('fill', '#2563eb'); body.setAttribute('stroke', '#1e3a8a'); body.setAttribute('stroke-width', '2');
    const box = document.createElementNS(svgNS, 'rect');
    box.setAttribute('x', cx - 30); box.setAttribute('y', cy - 22); box.setAttribute('width', '18'); box.setAttribute('height', '16'); box.setAttribute('rx', '2');
    box.setAttribute('fill', '#64748b');
    g.appendChild(box); g.appendChild(body); g.appendChild(w1); g.appendChild(w2);
  } else if (c.type === 'truck') {
    const cargo = document.createElementNS(svgNS, 'rect');
    cargo.setAttribute('x', cx - 46); cargo.setAttribute('y', cy - 22); cargo.setAttribute('width', '60'); cargo.setAttribute('height', '30'); cargo.setAttribute('rx', '3');
    cargo.setAttribute('fill', '#cbd5e1'); cargo.setAttribute('stroke', '#475569'); cargo.setAttribute('stroke-width', '2');
    const cab = document.createElementNS(svgNS, 'path');
    cab.setAttribute('d', `M ${cx+14},${cy-12} L ${cx+36},${cy-12} L ${cx+44},${cy-2} L ${cx+44},${cy+8} L ${cx+14},${cy+8} Z`);
    cab.setAttribute('fill', '#64748b'); cab.setAttribute('stroke', '#334155'); cab.setAttribute('stroke-width', '2');
    g.appendChild(cargo); g.appendChild(cab);
    [-32, -8, 30].forEach(dx => {
      const w = document.createElementNS(svgNS, 'circle');
      w.setAttribute('cx', cx + dx); w.setAttribute('cy', cy + 12); w.setAttribute('r', '9');
      w.setAttribute('fill', '#334155');
      g.appendChild(w);
    });
  } else if (c.type === 'train') {
    const body = document.createElementNS(svgNS, 'rect');
    body.setAttribute('x', cx - 48); body.setAttribute('y', cy - 20); body.setAttribute('width', '96'); body.setAttribute('height', '26'); body.setAttribute('rx', '4');
    body.setAttribute('fill', '#94a3b8'); body.setAttribute('stroke', '#334155'); body.setAttribute('stroke-width', '2');
    g.appendChild(body);
    [-36, -12, 12, 36].forEach(dx => {
      const w = document.createElementNS(svgNS, 'circle');
      w.setAttribute('cx', cx + dx); w.setAttribute('cy', cy + 12); w.setAttribute('r', '7');
      w.setAttribute('fill', '#1e293b');
      g.appendChild(w);
    });
  }

  svg.appendChild(g);
});

containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Tipo de carga transportada' },
  { id: 'opt-2', text: 'Número de rodas do veículo' },
  { id: 'opt-3', text: 'Fonte de energia do motor' },
  { id: 'opt-4', text: 'Velocidade máxima de deslocamento' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedOption = opt.id;
    onInteract(Object.assign({}, state, { selectedOption: opt.id }));
    grid.querySelectorAll('.option-card').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
  grid.appendChild(btn);
});
containerEl.appendChild(grid);
},
      validate: function(state) {
if (!state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Selecione uma alternativa',
    message: 'Escolha uma das opções acima para definir o critério de agrupamento.'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Propriedade comum isolada',
    message: 'Tanto a bicicleta quanto a motocicleta possuem exatamente duas rodas, enquanto o caminhão e o trem contam com múltiplos eixos. A quantidade de rodas foi o atributo estrutural que uniu os dois itens sob uma regra precisa.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Verifique a generalização',
    message: 'Uma bicicleta convencional de carga utiliza a força muscular humana, enquanto uma motocicleta usa combustão ou bateria. Esse critério mantém os dois no mesmo grupo?'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Observe a escala',
    message: 'Tanto a bicicleta quanto o trem podem carregar pacotes comerciais. O que diferencia fisicamente a estrutura dos dois veículos de menor porte?'
  };
}
return {
  isCorrect: false,
  title: 'Busque a característica comum',
  message: 'Identifique qual propriedade visível pertence rigorosamente à bicicleta e à motocicleta ao mesmo tempo, mas não está presente nos outros dois meios de transporte.'
};
}
    },
    {
      stepId: "step-3-sintese-abstracao",
      stepType: "conceptual_screen",
      title: "Da semelhança à regra geral",
      hook: "Quando agrupamos elementos por suas afinidades essenciais, deixamos de lado os detalhes irrelevantes.",
      instruction: "Observe o diagrama e compreenda como a identificação de um atributo compartilhado permite criar uma única instrução para múltiplos casos antes de prosseguir.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.style.width = '100%';
svg.style.height = 'auto';

const defs = document.createElementNS(svgNS, 'defs');
const marker = document.createElementNS(svgNS, 'marker');
marker.setAttribute('id', 'arrowBlue');
marker.setAttribute('viewBox', '0 0 10 10');
marker.setAttribute('refX', '8');
marker.setAttribute('refY', '5');
marker.setAttribute('markerWidth', '6');
marker.setAttribute('markerHeight', '6');
marker.setAttribute('orient', 'auto-start-reverse');
const path = document.createElementNS(svgNS, 'path');
path.setAttribute('d', 'M 0 1 L 10 5 L 0 9 z');
path.setAttribute('fill', '#2563eb');
marker.appendChild(path);
defs.appendChild(marker);
svg.appendChild(defs);

const inputs = [
  { y: 24, type: 'letter' },
  { y: 94, type: 'email' },
  { y: 164, type: 'voice' }
];

inputs.forEach((inp, idx) => {
  const g = document.createElementNS(svgNS, 'g');
  const box = document.createElementNS(svgNS, 'rect');
  box.setAttribute('x', '20');
  box.setAttribute('y', inp.y);
  box.setAttribute('width', '84');
  box.setAttribute('height', '52');
  box.setAttribute('rx', '8');
  box.setAttribute('fill', '#f8fafc');
  box.setAttribute('stroke', '#94a3b8');
  box.setAttribute('stroke-width', '2');
  g.appendChild(box);

  const cx = 62;
  const cy = inp.y + 26;

  if (inp.type === 'letter') {
    const env = document.createElementNS(svgNS, 'rect');
    env.setAttribute('x', cx - 18); env.setAttribute('y', cy - 12); env.setAttribute('width', '36'); env.setAttribute('height', '24'); env.setAttribute('rx', '2');
    env.setAttribute('fill', '#ffffff'); env.setAttribute('stroke', '#334155'); env.setAttribute('stroke-width', '2');
    const flap = document.createElementNS(svgNS, 'polyline');
    flap.setAttribute('points', `${cx-18},${cy-12} ${cx},${cy+2} ${cx+18},${cy-12}`);
    flap.setAttribute('fill', 'none'); flap.setAttribute('stroke', '#334155'); flap.setAttribute('stroke-width', '2');
    g.appendChild(env); g.appendChild(flap);
  } else if (inp.type === 'email') {
    const txt = document.createElementNS(svgNS, 'text');
    txt.setAttribute('x', cx); txt.setAttribute('y', cy);
    txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    txt.setAttribute('font-size', '24'); txt.setAttribute('font-weight', '700');
    txt.setAttribute('fill', '#2563eb'); txt.setAttribute('text-anchor', 'middle'); txt.setAttribute('dominant-baseline', 'central');
    txt.textContent = '@';
    g.appendChild(txt);
  } else if (inp.type === 'voice') {
    [-12, -4, 4, 12].forEach((dx, i) => {
      const h = i % 2 === 0 ? 14 : 24;
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', cx + dx); line.setAttribute('y1', cy - h/2);
      line.setAttribute('x2', cx + dx); line.setAttribute('y2', cy + h/2);
      line.setAttribute('stroke', '#334155'); line.setAttribute('stroke-width', '3'); line.setAttribute('stroke-linecap', 'round');
      g.appendChild(line);
    });
  }

  const arrow = document.createElementNS(svgNS, 'line');
  arrow.setAttribute('x1', '110');
  arrow.setAttribute('y1', cy);
  arrow.setAttribute('x2', '192');
  arrow.setAttribute('y2', 120 + (idx - 1) * 22);
  arrow.setAttribute('stroke', '#2563eb');
  arrow.setAttribute('stroke-width', '3');
  arrow.setAttribute('marker-end', 'url(#arrowBlue)');
  g.appendChild(arrow);

  svg.appendChild(g);
});

const hub = document.createElementNS(svgNS, 'rect');
hub.setAttribute('x', '202');
hub.setAttribute('y', '65');
hub.setAttribute('width', '158');
hub.setAttribute('height', '110');
hub.setAttribute('rx', '10');
hub.setAttribute('fill', '#f8fafc');
hub.setAttribute('stroke', '#2563eb');
hub.setAttribute('stroke-width', '2.5');
svg.appendChild(hub);

const t1 = document.createElementNS(svgNS, 'text');
t1.setAttribute('x', '281'); t1.setAttribute('y', '105');
t1.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t1.setAttribute('font-size', '18'); t1.setAttribute('font-weight', '700');
t1.setAttribute('fill', '#1e293b'); t1.setAttribute('text-anchor', 'middle'); t1.setAttribute('dominant-baseline', 'central');
t1.textContent = 'Canal de';
svg.appendChild(t1);

const t2 = document.createElementNS(svgNS, 'text');
t2.setAttribute('x', '281'); t2.setAttribute('y', '132');
t2.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
t2.setAttribute('font-size', '18'); t2.setAttribute('font-weight', '700');
t2.setAttribute('fill', '#2563eb'); t2.setAttribute('text-anchor', 'middle'); t2.setAttribute('dominant-baseline', 'central');
t2.textContent = 'Mensagem';
svg.appendChild(t2);

containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Ao focar na característica comum de transmitir uma informação, um sistema aplica uma única regra geral (Notificar Destinatário) sem precisar reescrever todo o processo para cada formato.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Generalização consolidada',
  message: 'Ao focar na característica comum de enviar uma informação, um sistema não precisa criar uma rotina diferente para cada formato; basta aplicar a regra geral do canal de comunicação.'
};
}
    },
    {
      stepId: "step-4-regra-unica-em-acao",
      stepType: "svg_interactive",
      title: "Aplicando uma regra única",
      hook: "Em vez de criar uma regra para cada item, podemos testar uma propriedade comum a todos.",
      instruction: "Ajuste o filtro da esteira para selecionar apenas os recipientes que conseguem reter líquidos sem vazamento por baixo.",
      initialState: {"filterMode": 0},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';

const belt = document.createElementNS(svgNS, 'rect');
belt.setAttribute('x', '15'); belt.setAttribute('y', '165');
belt.setAttribute('width', '350'); belt.setAttribute('height', '16');
belt.setAttribute('rx', '8'); belt.setAttribute('fill', '#334155');
svg.appendChild(belt);

[45, 115, 185, 255, 325].forEach(cx => {
  const r = document.createElementNS(svgNS, 'circle');
  r.setAttribute('cx', cx); r.setAttribute('cy', '173'); r.setAttribute('r', '4');
  r.setAttribute('fill', '#cbd5e1');
  svg.appendChild(r);
});

const items = [
  { id: 'mug', x: 75, type: 'solid' },
  { id: 'basket', x: 190, type: 'porous' },
  { id: 'bottle', x: 305, type: 'solid' }
];

items.forEach(item => {
  const isSelected = (state.filterMode === 1 && item.type === 'porous') || (state.filterMode === 2 && item.type === 'solid');
  const g = document.createElementNS(svgNS, 'g');

  const frame = document.createElementNS(svgNS, 'rect');
  frame.setAttribute('class', 'item-frame');
  frame.setAttribute('data-item-type', item.type);
  frame.setAttribute('x', item.x - 42);
  frame.setAttribute('y', '45');
  frame.setAttribute('width', '84');
  frame.setAttribute('height', '112');
  frame.setAttribute('rx', '8');
  frame.setAttribute('fill', isSelected ? 'rgba(37, 99, 235, 0.08)' : 'transparent');
  frame.setAttribute('stroke', isSelected ? '#2563eb' : '#cbd5e1');
  frame.setAttribute('stroke-width', isSelected ? '2.5' : '1.5');
  frame.setAttribute('stroke-dasharray', isSelected ? 'none' : '4,4');
  g.appendChild(frame);

  if (item.id === 'mug') {
    const handle = document.createElementNS(svgNS, 'path');
    handle.setAttribute('d', `M ${item.x+16},95 C ${item.x+32},95 ${item.x+32},125 ${item.x+16},125`);
    handle.setAttribute('fill', 'none'); handle.setAttribute('stroke', '#475569'); handle.setAttribute('stroke-width', '4');
    g.appendChild(handle);
    const body = document.createElementNS(svgNS, 'rect');
    body.setAttribute('x', item.x - 20); body.setAttribute('y', '85');
    body.setAttribute('width', '36'); body.setAttribute('height', '55'); body.setAttribute('rx', '4');
    body.setAttribute('fill', '#f8fafc'); body.setAttribute('stroke', '#475569'); body.setAttribute('stroke-width', '2.5');
    g.appendChild(body);
    const base = document.createElementNS(svgNS, 'line');
    base.setAttribute('x1', item.x - 18); base.setAttribute('y1', '140');
    base.setAttribute('x2', item.x + 14); base.setAttribute('y2', '140');
    base.setAttribute('stroke', '#1e293b'); base.setAttribute('stroke-width', '4');
    g.appendChild(base);
  } else if (item.id === 'basket') {
    const body = document.createElementNS(svgNS, 'polygon');
    body.setAttribute('points', `${item.x-26},85 ${item.x+26},85 ${item.x+18},140 ${item.x-18},140`);
    body.setAttribute('fill', '#f8fafc'); body.setAttribute('stroke', '#475569'); body.setAttribute('stroke-width', '2');
    g.appendChild(body);
    [-10, 0, 10].forEach(dx => {
      const l = document.createElementNS(svgNS, 'line');
      l.setAttribute('x1', item.x + dx); l.setAttribute('y1', '85');
      l.setAttribute('x2', item.x + dx * 0.7); l.setAttribute('y2', '140');
      l.setAttribute('stroke', '#94a3b8'); l.setAttribute('stroke-width', '1.5'); l.setAttribute('stroke-dasharray', '3,3');
      g.appendChild(l);
    });
    const base = document.createElementNS(svgNS, 'line');
    base.setAttribute('x1', item.x - 18); base.setAttribute('y1', '140');
    base.setAttribute('x2', item.x + 18); base.setAttribute('y2', '140');
    base.setAttribute('stroke', '#475569'); base.setAttribute('stroke-width', '3'); base.setAttribute('stroke-dasharray', '4,4');
    g.appendChild(base);
  } else if (item.id === 'bottle') {
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', `M ${item.x-8},65 L ${item.x+8},65 L ${item.x+8},85 L ${item.x+18},98 L ${item.x+18},140 L ${item.x-18},140 L ${item.x-18},98 L ${item.x-8},85 Z`);
    path.setAttribute('fill', '#f8fafc'); path.setAttribute('stroke', '#475569'); path.setAttribute('stroke-width', '2.5');
    g.appendChild(path);
    const base = document.createElementNS(svgNS, 'line');
    base.setAttribute('x1', item.x - 18); base.setAttribute('y1', '140');
    base.setAttribute('x2', item.x + 18); base.setAttribute('y2', '140');
    base.setAttribute('stroke', '#1e293b'); base.setAttribute('stroke-width', '4');
    g.appendChild(base);
  }

  svg.appendChild(g);
});

const trackX1 = 65, trackX2 = 315, trackY = 218;
const track = document.createElementNS(svgNS, 'line');
track.setAttribute('x1', trackX1); track.setAttribute('y1', trackY);
track.setAttribute('x2', trackX2); track.setAttribute('y2', trackY);
track.setAttribute('stroke', '#cbd5e1'); track.setAttribute('stroke-width', '6'); track.setAttribute('stroke-linecap', 'round');
svg.appendChild(track);

const stops = [65, 190, 315];
stops.forEach((sx, idx) => {
  const dot = document.createElementNS(svgNS, 'circle');
  dot.setAttribute('cx', sx); dot.setAttribute('cy', trackY); dot.setAttribute('r', '6');
  dot.setAttribute('fill', '#94a3b8');
  svg.appendChild(dot);
});

const curX = stops[state.filterMode || 0];
const handleG = document.createElementNS(svgNS, 'g');
handleG.style.cursor = 'pointer';

const halo = document.createElementNS(svgNS, 'circle');
halo.setAttribute('cx', curX); halo.setAttribute('cy', trackY); halo.setAttribute('r', '24');
halo.setAttribute('fill', '#2563eb'); halo.setAttribute('opacity', '0.18');
handleG.appendChild(halo);

const knob = document.createElementNS(svgNS, 'circle');
knob.setAttribute('cx', curX); knob.setAttribute('cy', trackY); knob.setAttribute('r', '16');
knob.setAttribute('fill', '#2563eb'); knob.setAttribute('stroke', '#ffffff'); knob.setAttribute('stroke-width', '2.5');
handleG.appendChild(knob);
svg.appendChild(handleG);

containerEl.appendChild(svg);

function applyFilterMode(mode) {
  state.filterMode = mode;
  const targetX = stops[mode] || stops[0];
  halo.setAttribute('cx', targetX);
  knob.setAttribute('cx', targetX);

  svg.querySelectorAll('.item-frame').forEach(f => {
    const itType = f.getAttribute('data-item-type');
    const isSel = (mode === 1 && itType === 'porous') || (mode === 2 && itType === 'solid');
    f.setAttribute('fill', isSel ? 'rgba(37, 99, 235, 0.12)' : 'transparent');
    f.setAttribute('stroke', isSel ? '#2563eb' : '#cbd5e1');
    f.setAttribute('stroke-width', isSel ? '2.5' : '1.5');
    f.setAttribute('stroke-dasharray', isSel ? 'none' : '4,4');
  });

  grid.querySelectorAll('.option-card').forEach(b => {
    const m = parseInt(b.getAttribute('data-mode'), 10);
    if (m === mode) {
      b.classList.add('selected');
    } else {
      b.classList.remove('selected');
    }
  });
}

const options = [
  { mode: 1, text: 'Filtro 1: Material Poroso / Aberto' },
  { mode: 2, text: 'Filtro 2: Fundo Impermeável Contínuo' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('data-mode', String(opt.mode));
  btn.className = 'option-card' + (state.filterMode === opt.mode ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
  btn.addEventListener('click', () => {
    helpers.playSound('snap');
    applyFilterMode(opt.mode);
    onInteract(Object.assign({}, state, { filterMode: opt.mode }));
  });
  grid.appendChild(btn);
});
containerEl.appendChild(grid);
},
      validate: function(state) {
if (!state.filterMode || state.filterMode === 0) {
  return {
    isCorrect: false,
    title: 'Examine a propriedade física',
    message: 'Selecione uma das posições do filtro para testar qual critério retém líquidos sem vazamento.'
  };
}
if (state.filterMode === 2) {
  return {
    isCorrect: true,
    title: 'Classificação funcional precisa',
    message: 'Tanto a caneca de cerâmica quanto a garrafa de vidro possuem base vedada e contínua, permitindo armazenar líquidos, mesmo que suas alturas e formatos de bocal sejam totalmente diferentes.'
  };
}
return {
  isCorrect: false,
  title: 'Pense no comportamento do líquido',
  message: 'Se despejarmos água em um cesto trançado com pequenas aberturas, o líquido permanecerá armazenado ou escorrerá pelas frestas?'
};
}
    },
    {
      stepId: "step-5-desafio-identificacao",
      stepType: "fill_in_the_blank",
      title: "O nome da categoria",
      hook: "Nomear a afinidade é o passo final para transformar itens isolados em uma classe poderosa.",
      instruction: "Observe os elementos: violão, piano, harpa e violino. Digite a palavra que define a característica estrutural que todos compartilham para emitir som.",
      initialState: {"answer": ""},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 180');
svg.style.width = '100%';
svg.style.height = 'auto';

const instruments = [
  { x: 14, name: 'guitar' },
  { x: 104, name: 'piano' },
  { x: 194, name: 'harp' },
  { x: 284, name: 'violin' }
];

instruments.forEach(inst => {
  const g = document.createElementNS(svgNS, 'g');
  const card = document.createElementNS(svgNS, 'rect');
  card.setAttribute('x', inst.x);
  card.setAttribute('y', '15');
  card.setAttribute('width', '82');
  card.setAttribute('height', '150');
  card.setAttribute('rx', '8');
  card.setAttribute('fill', '#f8fafc');
  card.setAttribute('stroke', '#94a3b8');
  card.setAttribute('stroke-width', '2');
  g.appendChild(card);

  const cx = inst.x + 41;

  if (inst.name === 'guitar') {
    const body = document.createElementNS(svgNS, 'circle');
    body.setAttribute('cx', cx); body.setAttribute('cy', '125'); body.setAttribute('r', '24');
    body.setAttribute('fill', '#e2e8f0'); body.setAttribute('stroke', '#475569'); body.setAttribute('stroke-width', '2');
    const neck = document.createElementNS(svgNS, 'rect');
    neck.setAttribute('x', cx - 6); neck.setAttribute('y', '32'); neck.setAttribute('width', '12'); neck.setAttribute('height', '75');
    neck.setAttribute('fill', '#cbd5e1'); neck.setAttribute('stroke', '#475569'); neck.setAttribute('stroke-width', '2');
    const hole = document.createElementNS(svgNS, 'circle');
    hole.setAttribute('cx', cx); hole.setAttribute('cy', '120'); hole.setAttribute('r', '8');
    hole.setAttribute('fill', '#475569');
    g.appendChild(body); g.appendChild(neck); g.appendChild(hole);
    [-3, 0, 3].forEach(dx => {
      const s = document.createElementNS(svgNS, 'line');
      s.setAttribute('x1', cx + dx); s.setAttribute('y1', '36');
      s.setAttribute('x2', cx + dx); s.setAttribute('y2', '138');
      s.setAttribute('stroke', '#2563eb'); s.setAttribute('stroke-width', '1.5');
      g.appendChild(s);
    });
  } else if (inst.name === 'piano') {
    const frame = document.createElementNS(svgNS, 'path');
    frame.setAttribute('d', `M ${cx-24},40 L ${cx+10},40 C ${cx+26},40 ${cx+26},85 ${cx+10},95 L ${cx+24},140 L ${cx-24},140 Z`);
    frame.setAttribute('fill', '#e2e8f0'); frame.setAttribute('stroke', '#475569'); frame.setAttribute('stroke-width', '2');
    g.appendChild(frame);
    [-14, -6, 2, 10].forEach((dx, i) => {
      const s = document.createElementNS(svgNS, 'line');
      s.setAttribute('x1', cx + dx); s.setAttribute('y1', '48');
      s.setAttribute('x2', cx + dx); s.setAttribute('y2', 130 - i * 10);
      s.setAttribute('stroke', '#2563eb'); s.setAttribute('stroke-width', '1.8');
      g.appendChild(s);
    });
  } else if (inst.name === 'harp') {
    const frame = document.createElementNS(svgNS, 'path');
    frame.setAttribute('d', `M ${cx-20},35 L ${cx-20},145 L ${cx+22},55 Q ${cx},35 ${cx-20},35 Z`);
    frame.setAttribute('fill', 'none'); frame.setAttribute('stroke', '#475569'); frame.setAttribute('stroke-width', '3.5');
    g.appendChild(frame);
    [-12, -4, 4, 12].forEach((dx, i) => {
      const s = document.createElementNS(svgNS, 'line');
      s.setAttribute('x1', cx + dx); s.setAttribute('y1', 42 + i * 3);
      s.setAttribute('x2', cx + dx); s.setAttribute('y2', 132 - i * 16);
      s.setAttribute('stroke', '#2563eb'); s.setAttribute('stroke-width', '1.8');
      g.appendChild(s);
    });
  } else if (inst.name === 'violin') {
    const body1 = document.createElementNS(svgNS, 'circle');
    body1.setAttribute('cx', cx); body1.setAttribute('cy', '102'); body1.setAttribute('r', '16');
    body1.setAttribute('fill', '#e2e8f0'); body1.setAttribute('stroke', '#475569'); body1.setAttribute('stroke-width', '2');
    const body2 = document.createElementNS(svgNS, 'circle');
    body2.setAttribute('cx', cx); body2.setAttribute('cy', '128'); body2.setAttribute('r', '20');
    body2.setAttribute('fill', '#e2e8f0'); body2.setAttribute('stroke', '#475569'); body2.setAttribute('stroke-width', '2');
    const neck = document.createElementNS(svgNS, 'rect');
    neck.setAttribute('x', cx - 5); neck.setAttribute('y', '35'); neck.setAttribute('width', '10'); neck.setAttribute('height', '60');
    neck.setAttribute('fill', '#cbd5e1'); neck.setAttribute('stroke', '#475569'); neck.setAttribute('stroke-width', '2');
    g.appendChild(body2); g.appendChild(body1); g.appendChild(neck);
    [-2.5, 2.5].forEach(dx => {
      const s = document.createElementNS(svgNS, 'line');
      s.setAttribute('x1', cx + dx); s.setAttribute('y1', '40');
      s.setAttribute('x2', cx + dx); s.setAttribute('y2', '140');
      s.setAttribute('stroke', '#2563eb'); s.setAttribute('stroke-width', '1.5');
      g.appendChild(s);
    });
  }

  svg.appendChild(g);
});

containerEl.appendChild(svg);

const wrap = document.createElement('div');
wrap.className = 'statement-quote';
wrap.style.display = 'flex';
wrap.style.flexDirection = 'column';
wrap.style.gap = '10px';
wrap.style.alignItems = 'center';

const label = document.createElement('div');
label.style.fontWeight = '600';
label.textContent = 'Todos produzem som através de ________ esticadas.';
wrap.appendChild(label);

const input = document.createElement('input');
input.type = 'text';
input.placeholder = 'Digite a palavra...';
input.value = state.answer || '';
input.style.width = '100%';
input.style.maxWidth = '260px';
input.style.minHeight = '48px';
input.style.padding = '8px 14px';
input.style.fontSize = '18px';
input.style.fontWeight = '700';
input.style.textAlign = 'center';
input.style.borderRadius = '8px';
input.style.border = '2px solid #2563eb';
input.style.outline = 'none';

input.addEventListener('input', (e) => {
  state.answer = e.target.value;
  onInteract(Object.assign({}, state, { answer: e.target.value }));
});

wrap.appendChild(input);
containerEl.appendChild(wrap);
},
      validate: function(state) {
const raw = (state.answer || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
if (!raw) {
  return {
    isCorrect: false,
    title: 'Elemento gerador comum',
    message: 'Digite no campo de texto o nome do componente tensionado que vibra em todos esses instrumentos.'
  };
}
if (raw === 'cordas' || raw === 'corda') {
  return {
    isCorrect: true,
    title: 'Abstração concluída com sucesso',
    message: 'Mesmo que o piano use teclas e martelos, a harpa seja dedilhada diretamente e o violino use um arco, a vibração primordial vem das cordas. Essa afinidade define a família dos instrumentos de cordas.'
  };
}
if (raw.includes('madeira') || raw.includes('tecla')) {
  return {
    isCorrect: false,
    title: 'Verifique a generalidade',
    message: 'O violino e a harpa possuem teclas? O que realmente vibra em alta frequência para produzir as notas musicais em todos esses quatro instrumentos?'
  };
}
return {
  isCorrect: false,
  title: 'Elemento gerador comum',
  message: 'Pense no componente físico tensionado que existe dentro de um piano e no braço de um violão que entra em vibração para produzir música.'
};
}
    }
  ]
};
