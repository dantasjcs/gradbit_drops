/**
 * Módulo de Lição Interativa: Por que Subtrair na Chave
 * Curso: o-metodo-da-chave
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-metodo-da-chave",
  lessonId: "por-que-subtrair-na-chave",
  title: "Por que Subtrair na Chave",
  description: "Descubra de onde surge a conta de menos que escrevemos embaixo da chave e entenda por que ela registra com precisão o que já saiu da sua mao.",
  steps: [
    {
      stepId: "step-1-entregando-notas",
      stepType: "svg_interactive",
      title: "Entregando a primeira rodada",
      pedagogicalIntent: "Vivenciar que ao distribuir quantidades iguais de notas para cada participante, um lote inteiro de cedulas sai da reserva inicial, deixando uma sobra palpavel na mesa.",
      hook: "Você tem 7 notas de 10 reais sobre a mesa para repartir igualmente entre 3 amigos.",
      instruction: "Arraste as notas da mesa central para os 3 envelopes até que cada colega receba a maior quantidade igual possível de notas inteiras.",
      fillBlankTarget: "",
      initialState: {"noteLocations": ["mesa", "mesa", "mesa", "mesa", "mesa", "mesa", "mesa"], "selectedNote": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';
containerEl.appendChild(svg);

if (!Array.isArray(state.noteLocations)) {
  state.noteLocations = ['mesa', 'mesa', 'mesa', 'mesa', 'mesa', 'mesa', 'mesa'];
}

const tableSlots = [
  { x: 42, y: 26 }, { x: 86, y: 26 }, { x: 130, y: 26 }, { x: 174, y: 26 },
  { x: 218, y: 26 }, { x: 262, y: 26 }, { x: 306, y: 26 }
];

const envelopes = [
  { id: 'envA', label: 'Colega A', x: 14, y: 122, w: 108, h: 126 },
  { id: 'envB', label: 'Colega B', x: 136, y: 122, w: 108, h: 126 },
  { id: 'envC', label: 'Colega C', x: 258, y: 122, w: 108, h: 126 }
];

const bgGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(bgGroup);

const notesGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(notesGroup);

function getNoteTargetPos(index, loc, allLocs) {
  if (loc === 'mesa') {
    return { x: tableSlots[index].x, y: tableSlots[index].y };
  }
  const env = envelopes.find(e => e.id === loc);
  if (!env) return { x: tableSlots[index].x, y: tableSlots[index].y };
  const notesInEnv = [];
  allLocs.forEach((l, i) => { if (l === loc) notesInEnv.push(i); });
  const posInEnv = notesInEnv.indexOf(index);
  const col = posInEnv % 2;
  const row = Math.floor(posInEnv / 2);
  return {
    x: env.x + 14 + col * 44,
    y: env.y + 42 + row * 28
  };
}

let draggingIdx = null;
let dragOffset = { x: 0, y: 0 };
let activeNoteEl = null;
let hasMoved = false;

function getSVGPoint(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

function rebuildUI() {
  bgGroup.innerHTML = '';
  notesGroup.innerHTML = '';
  const locs = state.noteLocations;
  const mesaCount = locs.filter(l => l === 'mesa').length;

  const tableShadow = document.createElementNS(svgNS, 'rect');
  tableShadow.setAttribute('x', '14');
  tableShadow.setAttribute('y', '12');
  tableShadow.setAttribute('width', '352');
  tableShadow.setAttribute('height', '86');
  tableShadow.setAttribute('rx', '14');
  tableShadow.setAttribute('fill', '#cbd5e1');
  bgGroup.appendChild(tableShadow);

  const tableZone = document.createElementNS(svgNS, 'rect');
  tableZone.setAttribute('x', '14');
  tableZone.setAttribute('y', '8');
  tableZone.setAttribute('width', '352');
  tableZone.setAttribute('height', '86');
  tableZone.setAttribute('rx', '14');
  tableZone.setAttribute('fill', '#f8fafc');
  tableZone.setAttribute('stroke', state.selectedNote !== null ? '#2563eb' : '#94a3b8');
  tableZone.setAttribute('stroke-width', '2');
  tableZone.style.cursor = 'pointer';
  tableZone.onpointerdown = (e) => {
    if (state.selectedNote !== null) {
      e.stopPropagation();
      state.noteLocations[state.selectedNote] = 'mesa';
      state.selectedNote = null;
      helpers.playSound('release');
      onInteract(Object.assign({}, state));
      rebuildUI();
    }
  };
  bgGroup.appendChild(tableZone);

  const tableLabel = document.createElementNS(svgNS, 'text');
  tableLabel.setAttribute('x', '190');
  tableLabel.setAttribute('y', '82');
  tableLabel.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  tableLabel.setAttribute('font-size', '13');
  tableLabel.setAttribute('font-weight', '700');
  tableLabel.setAttribute('fill', '#475569');
  tableLabel.setAttribute('text-anchor', 'middle');
  tableLabel.style.pointerEvents = 'none';
  tableLabel.textContent = 'Mesa: ' + mesaCount + (mesaCount === 1 ? ' nota restante' : ' notas restantes');
  bgGroup.appendChild(tableLabel);

  envelopes.forEach(env => {
    const count = locs.filter(l => l === env.id).length;
    const envG = document.createElementNS(svgNS, 'g');
    envG.style.cursor = 'pointer';

    const shadow = document.createElementNS(svgNS, 'rect');
    shadow.setAttribute('x', env.x);
    shadow.setAttribute('y', env.y + 5);
    shadow.setAttribute('width', env.w);
    shadow.setAttribute('height', env.h);
    shadow.setAttribute('rx', '12');
    shadow.setAttribute('fill', '#cbd5e1');
    envG.appendChild(shadow);

    const box = document.createElementNS(svgNS, 'rect');
    box.setAttribute('x', env.x);
    box.setAttribute('y', env.y);
    box.setAttribute('width', env.w);
    box.setAttribute('height', env.h);
    box.setAttribute('rx', '12');
    box.setAttribute('fill', '#f1f5f9');
    box.setAttribute('stroke', state.selectedNote !== null ? '#2563eb' : '#64748b');
    box.setAttribute('stroke-width', state.selectedNote !== null ? '2.5' : '2');
    envG.appendChild(box);

    const flap = document.createElementNS(svgNS, 'path');
    flap.setAttribute('d', 'M ' + env.x + ' ' + (env.y + 8) + ' L ' + (env.x + env.w / 2) + ' ' + (env.y + 30) + ' L ' + (env.x + env.w) + ' ' + (env.y + 8));
    flap.setAttribute('fill', 'none');
    flap.setAttribute('stroke', '#cbd5e1');
    flap.setAttribute('stroke-width', '2');
    envG.appendChild(flap);

    const title = document.createElementNS(svgNS, 'text');
    title.setAttribute('x', env.x + env.w / 2);
    title.setAttribute('y', env.y + 20);
    title.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    title.setAttribute('font-size', '13');
    title.setAttribute('font-weight', '700');
    title.setAttribute('fill', '#1e293b');
    title.setAttribute('text-anchor', 'middle');
    title.style.pointerEvents = 'none';
    title.textContent = env.label;
    envG.appendChild(title);

    const badge = document.createElementNS(svgNS, 'rect');
    badge.setAttribute('x', env.x + 24);
    badge.setAttribute('y', env.y + env.h - 28);
    badge.setAttribute('width', '60');
    badge.setAttribute('height', '20');
    badge.setAttribute('rx', '6');
    badge.setAttribute('fill', count > 0 ? '#eff6ff' : '#e2e8f0');
    envG.appendChild(badge);

    const counter = document.createElementNS(svgNS, 'text');
    counter.setAttribute('x', env.x + env.w / 2);
    counter.setAttribute('y', env.y + env.h - 18);
    counter.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    counter.setAttribute('font-size', '12');
    counter.setAttribute('font-weight', '700');
    counter.setAttribute('fill', count > 0 ? '#2563eb' : '#475569');
    counter.setAttribute('text-anchor', 'middle');
    counter.setAttribute('dominant-baseline', 'central');
    counter.style.pointerEvents = 'none';
    counter.textContent = count + (count === 1 ? ' nota' : ' notas');
    envG.appendChild(counter);

    envG.onpointerdown = (e) => {
      if (state.selectedNote !== null) {
        e.stopPropagation();
        state.noteLocations[state.selectedNote] = env.id;
        state.selectedNote = null;
        helpers.playSound('snap');
        onInteract(Object.assign({}, state));
        rebuildUI();
      }
    };

    bgGroup.appendChild(envG);
  });

  locs.forEach((loc, idx) => {
    const pos = getNoteTargetPos(idx, loc, locs);
    const isSelected = state.selectedNote === idx;
    const g = document.createElementNS(svgNS, 'g');
    g.setAttribute('transform', 'translate(' + pos.x + ',' + pos.y + ')');
    g.style.cursor = 'grab';
    g.style.touchAction = 'none';

    const hit = document.createElementNS(svgNS, 'rect');
    hit.setAttribute('x', '-6');
    hit.setAttribute('y', '-8');
    hit.setAttribute('width', '48');
    hit.setAttribute('height', '48');
    hit.setAttribute('fill', 'transparent');
    g.appendChild(hit);

    const shadow = document.createElementNS(svgNS, 'rect');
    shadow.setAttribute('x', '0');
    shadow.setAttribute('y', '3');
    shadow.setAttribute('width', '36');
    shadow.setAttribute('height', '24');
    shadow.setAttribute('rx', '5');
    shadow.setAttribute('fill', '#0f172a');
    shadow.setAttribute('opacity', '0.2');
    g.appendChild(shadow);

    const bill = document.createElementNS(svgNS, 'rect');
    bill.setAttribute('x', '0');
    bill.setAttribute('y', '0');
    bill.setAttribute('width', '36');
    bill.setAttribute('height', '24');
    bill.setAttribute('rx', '5');
    bill.setAttribute('fill', isSelected ? '#2563eb' : '#10b981');
    bill.setAttribute('stroke', isSelected ? '#ffffff' : '#047857');
    bill.setAttribute('stroke-width', '2');
    g.appendChild(bill);

    const inner = document.createElementNS(svgNS, 'rect');
    inner.setAttribute('x', '3');
    inner.setAttribute('y', '3');
    inner.setAttribute('width', '30');
    inner.setAttribute('height', '18');
    inner.setAttribute('rx', '3');
    inner.setAttribute('fill', 'none');
    inner.setAttribute('stroke', '#d1fae5');
    inner.setAttribute('stroke-width', '1');
    inner.setAttribute('opacity', '0.6');
    g.appendChild(inner);

    const txt = document.createElementNS(svgNS, 'text');
    txt.setAttribute('x', '18');
    txt.setAttribute('y', '12');
    txt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
    txt.setAttribute('font-size', '12');
    txt.setAttribute('font-weight', '700');
    txt.setAttribute('fill', '#ffffff');
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('dominant-baseline', 'central');
    txt.style.pointerEvents = 'none';
    txt.textContent = '10';
    g.appendChild(txt);

    g.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      g.setPointerCapture(e.pointerId);
      draggingIdx = idx;
      activeNoteEl = g;
      hasMoved = false;
      const pt = getSVGPoint(e);
      dragOffset.x = pt.x - pos.x;
      dragOffset.y = pt.y - pos.y;
      notesGroup.appendChild(g);
      helpers.playSound('grab');
    };

    g.onpointermove = (e) => {
      if (draggingIdx !== idx || !activeNoteEl) return;
      const pt = getSVGPoint(e);
      const nx = pt.x - dragOffset.x;
      const ny = pt.y - dragOffset.y;
      if (Math.hypot(nx - pos.x, ny - pos.y) > 5) {
        hasMoved = true;
      }
      activeNoteEl.setAttribute('transform', 'translate(' + nx + ',' + ny + ')');
    };

    g.onpointerup = (e) => {
      if (draggingIdx !== idx) return;
      g.releasePointerCapture(e.pointerId);
      const pt = getSVGPoint(e);
      const cx = pt.x - dragOffset.x + 18;
      const cy = pt.y - dragOffset.y + 12;
      draggingIdx = null;
      activeNoteEl = null;

      if (!hasMoved) {
        if (state.selectedNote === idx) {
          state.selectedNote = null;
          helpers.playSound('release');
        } else {
          state.selectedNote = idx;
          helpers.playSound('click');
        }
        onInteract(Object.assign({}, state));
        rebuildUI();
        return;
      }

      let targetLoc = 'mesa';
      for (const env of envelopes) {
        if (cx >= env.x && cx <= env.x + env.w && cy >= env.y && cy <= env.y + env.h) {
          targetLoc = env.id;
          break;
        }
      }
      state.noteLocations[idx] = targetLoc;
      state.selectedNote = null;
      helpers.playSound(targetLoc === 'mesa' ? 'release' : 'snap');
      onInteract(Object.assign({}, state));
      rebuildUI();
    };

    g.onpointercancel = g.onpointerup;

    notesGroup.appendChild(g);
  });
}

rebuildUI();
},
      validate: function(state) {
const locs = (state && state.noteLocations) ? state.noteLocations : [];
const envA = locs.filter(l => l === 'envA').length;
const envB = locs.filter(l => l === 'envB').length;
const envC = locs.filter(l => l === 'envC').length;
const mesa = locs.filter(l => l === 'mesa').length;

if (envA === 2 && envB === 2 && envC === 2 && mesa === 1) {
  return {
    isCorrect: true,
    title: 'Partilha justa realizada',
    message: 'Cada um dos 3 amigos recebeu 2 notas. Com isso, 6 notas inteiras saíram da sua mesa e exatamente 1 nota continuou esperando a próxima decisão.'
  };
}

if (envA !== envB || envB !== envC) {
  return {
    isCorrect: false,
    title: 'Divisão em partes desiguais',
    message: 'Lembre-se de que a divisão precisa ser justa. Todos os 3 colegas precisam ficar com rigorosamente a mesma quantidade de notas.'
  };
}

if (envA === 1 && envB === 1 && envC === 1) {
  return {
    isCorrect: false,
    title: 'Ainda sobram notas suficientes',
    message: 'Observe a mesa: com 4 notas ainda disponíveis, é possível entregar mais uma rodada completa de notas para os 3 amigos sem faltar para ninguém.'
  };
}

return {
  isCorrect: false,
  title: 'Observe a distribuição',
  message: 'Distribua o maior número possível de notas de modo que os 3 amigos tenham exatamente o mesmo total e a sobra na mesa seja menor que 3.'
};
}
    },
    {
      stepId: "step-2-de-onde-veio-o-seis",
      stepType: "multiple_choice",
      title: "De onde veio o número que sumiu",
      pedagogicalIntent: "Compreender que o número subtraido na chave não e arbitrario, mas sim o produto exato entre a cota individual entregue e o número de pessoas que a receberam.",
      hook: "Você partiu de 7 notas e entregou 2 notas para cada um dos 3 amigos.",
      instruction: "O que representa o número 6 que agora deixou de estar na sua mesa?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 200');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-step2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <!-- 3 Envelopes com 2 notas cada -->
  <g transform="translate(14, 18)">
    <rect x="0" y="4" width="172" height="44" rx="10" fill="#cbd5e1" />
    <rect x="0" y="0" width="172" height="44" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <text x="46" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">Colega A</text>
    <rect x="94" y="10" width="32" height="24" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.5" />
    <text x="110" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">10</text>
    <rect x="132" y="10" width="32" height="24" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.5" />
    <text x="148" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">10</text>
  </g>
  <g transform="translate(14, 76)">
    <rect x="0" y="4" width="172" height="44" rx="10" fill="#cbd5e1" />
    <rect x="0" y="0" width="172" height="44" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <text x="46" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">Colega B</text>
    <rect x="94" y="10" width="32" height="24" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.5" />
    <text x="110" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">10</text>
    <rect x="132" y="10" width="32" height="24" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.5" />
    <text x="148" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">10</text>
  </g>
  <g transform="translate(14, 134)">
    <rect x="0" y="4" width="172" height="44" rx="10" fill="#cbd5e1" />
    <rect x="0" y="0" width="172" height="44" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <text x="46" y="22" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e293b" text-anchor="middle" dominant-baseline="central">Colega C</text>
    <rect x="94" y="10" width="32" height="24" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.5" />
    <text x="110" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">10</text>
    <rect x="132" y="10" width="32" height="24" rx="4" fill="#10b981" stroke="#047857" stroke-width="1.5" />
    <text x="148" y="22" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">10</text>
  </g>
  <!-- Chave conectora -->
  <path d="M 194 36 C 206 36, 206 98, 218 98 C 206 98, 206 160, 194 160" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />
  <line x1="218" y1="98" x2="238" y2="98" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-step2)" />
  <!-- Painel direito -->
  <g transform="translate(248, 38)">
    <rect x="0" y="6" width="118" height="120" rx="16" fill="#0f172a" />
    <rect x="0" y="0" width="118" height="120" rx="16" fill="#1e293b" />
    <rect x="12" y="14" width="94" height="42" rx="8" fill="#334155" />
    <text x="59" y="35" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#93c5fd" text-anchor="middle" dominant-baseline="central">3 × 2 notas</text>
    <text x="59" y="86" font-family="system-ui, sans-serif" font-size="32" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="central">6</text>
  </g>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'É a quantidade de notas que você ainda precisará pedir emprestado ao banco.' },
  { id: 'opt-2', text: 'É o número de amigos que participaram da rodada multiplicado pela nota que sobrou.' },
  { id: 'opt-3', text: 'É o total exato de notas que saíram da mesa porque já foram entregues aos 3 colegas.' },
  { id: 'opt-4', text: 'É a soma total de notas que ficarão guardadas sem serem divididas.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('data-opt-id', opt.id);
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-text">' + opt.text + '</span>';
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
    title: 'Conexão impecável',
    message: 'Exatamente. 3 pessoas recebendo 2 notas cada consomem 3 vezes 2, que dá 6 notas entregues. Esse 6 é o montante que sai da mesa.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense no que já aconteceu',
    message: 'Você já tinha 7 notas na mesa. O número 6 são notas reais que acabaram de sair da sua mão para as mãos dos seus colegas.'
  };
}

if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Verifique a multiplicação',
    message: 'Cada um dos 3 amigos ganhou 2 notas. Como chegamos a 6 a partir de 3 amigos e 2 notas para cada um?'
  };
}

return {
  isCorrect: false,
  title: 'Analise a ação',
  message: 'Considere o total de notas entregues nos envelopes. Quanto você gastou da sua pilha inicial para abastecer os amigos?'
};
}
    },
    {
      stepId: "step-3-o-registro-na-chave",
      stepType: "svg_interactive",
      title: "O registro vivo na chave",
      pedagogicalIntent: "Associar o algoritmo formal da divisão com a acao real, compreendendo que a linha da subtração sob o dividendo documenta o que acabou de ser retirado.",
      hook: "O papel não adivinha o que sobra; ele precisa de um extrato detalhado do que acabou de ser entregue.",
      instruction: "Arraste o bloco de notas entregues para a linha de calculo correta na chave armada para registrar a retirada.",
      fillBlankTarget: "",
      initialState: {"slot_subtracao": null, "selectedCard": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';
svg.style.userSelect = 'none';
containerEl.appendChild(svg);

const cardsData = [
  { val: 6, label: 'Saíram da mesa', sub: '6 notas', homeX: 236, homeY: 44 },
  { val: 1, label: 'Ficou na mesa', sub: '1 nota', homeX: 236, homeY: 138 }
];

const slotRect = { x: 64, y: 84, w: 66, h: 52 };

const staticGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(staticGroup);
const dynamicGroup = document.createElementNS(svgNS, 'g');
svg.appendChild(dynamicGroup);

let draggingVal = null;
let dragOffset = { x: 0, y: 0 };
let activeEl = null;
let hasMoved = false;

function getSVGPoint(e) {
  const pt = svg.createSVGPoint();
  pt.x = e.clientX;
  pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}

function rebuildUI() {
  staticGroup.innerHTML = '';
  dynamicGroup.innerHTML = '';

  const boardShadow = document.createElementNS(svgNS, 'rect');
  boardShadow.setAttribute('x', '16');
  boardShadow.setAttribute('y', '20');
  boardShadow.setAttribute('width', '196');
  boardShadow.setAttribute('height', '214');
  boardShadow.setAttribute('rx', '16');
  boardShadow.setAttribute('fill', '#cbd5e1');
  staticGroup.appendChild(boardShadow);

  const board = document.createElementNS(svgNS, 'rect');
  board.setAttribute('x', '16');
  board.setAttribute('y', '14');
  board.setAttribute('width', '196');
  board.setAttribute('height', '214');
  board.setAttribute('rx', '16');
  board.setAttribute('fill', '#f8fafc');
  board.setAttribute('stroke', '#94a3b8');
  board.setAttribute('stroke-width', '2');
  staticGroup.appendChild(board);

  const dividend = document.createElementNS(svgNS, 'text');
  dividend.setAttribute('x', '97');
  dividend.setAttribute('y', '54');
  dividend.setAttribute('font-family', 'system-ui, sans-serif');
  dividend.setAttribute('font-size', '32');
  dividend.setAttribute('font-weight', '700');
  dividend.setAttribute('fill', '#0f172a');
  dividend.setAttribute('text-anchor', 'middle');
  dividend.setAttribute('dominant-baseline', 'central');
  dividend.textContent = '7';
  staticGroup.appendChild(dividend);

  const chavePath = document.createElementNS(svgNS, 'path');
  chavePath.setAttribute('d', 'M 140 30 L 140 76 L 194 76');
  chavePath.setAttribute('fill', 'none');
  chavePath.setAttribute('stroke', '#2563eb');
  chavePath.setAttribute('stroke-width', '3.5');
  chavePath.setAttribute('stroke-linecap', 'round');
  staticGroup.appendChild(chavePath);

  const divisor = document.createElementNS(svgNS, 'text');
  divisor.setAttribute('x', '167');
  divisor.setAttribute('y', '54');
  divisor.setAttribute('font-family', 'system-ui, sans-serif');
  divisor.setAttribute('font-size', '30');
  divisor.setAttribute('font-weight', '700');
  divisor.setAttribute('fill', '#0f172a');
  divisor.setAttribute('text-anchor', 'middle');
  divisor.setAttribute('dominant-baseline', 'central');
  divisor.textContent = '3';
  staticGroup.appendChild(divisor);

  const quotient = document.createElementNS(svgNS, 'text');
  quotient.setAttribute('x', '167');
  quotient.setAttribute('y', '106');
  quotient.setAttribute('font-family', 'system-ui, sans-serif');
  quotient.setAttribute('font-size', '30');
  quotient.setAttribute('font-weight', '700');
  quotient.setAttribute('fill', '#2563eb');
  quotient.setAttribute('text-anchor', 'middle');
  quotient.setAttribute('dominant-baseline', 'central');
  quotient.textContent = '2';
  staticGroup.appendChild(quotient);

  const minusSign = document.createElementNS(svgNS, 'text');
  minusSign.setAttribute('x', '42');
  minusSign.setAttribute('y', '110');
  minusSign.setAttribute('font-family', 'system-ui, sans-serif');
  minusSign.setAttribute('font-size', '32');
  minusSign.setAttribute('font-weight', '700');
  minusSign.setAttribute('fill', '#e11d48');
  minusSign.setAttribute('text-anchor', 'middle');
  minusSign.setAttribute('dominant-baseline', 'central');
  minusSign.textContent = '−';
  staticGroup.appendChild(minusSign);

  const slotEl = document.createElementNS(svgNS, 'rect');
  slotEl.setAttribute('x', slotRect.x);
  slotEl.setAttribute('y', slotRect.y);
  slotEl.setAttribute('width', slotRect.w);
  slotEl.setAttribute('height', slotRect.h);
  slotEl.setAttribute('rx', '10');
  slotEl.setAttribute('fill', state.slot_subtracao ? '#eff6ff' : '#ffffff');
  slotEl.setAttribute('stroke', state.selectedCard !== null ? '#2563eb' : '#94a3b8');
  slotEl.setAttribute('stroke-width', '2.5');
  if (!state.slot_subtracao) {
    slotEl.setAttribute('stroke-dasharray', '5,5');
  }
  slotEl.style.cursor = 'pointer';
  slotEl.onpointerdown = (e) => {
    if (state.selectedCard !== null) {
      e.stopPropagation();
      state.slot_subtracao = state.selectedCard;
      state.selectedCard = null;
      helpers.playSound('snap');
      onInteract(Object.assign({}, state));
      rebuildUI();
    } else if (state.slot_subtracao !== null) {
      e.stopPropagation();
      state.slot_subtracao = null;
      helpers.playSound('release');
      onInteract(Object.assign({}, state));
      rebuildUI();
    }
  };
  staticGroup.appendChild(slotEl);

  const subLine = document.createElementNS(svgNS, 'line');
  subLine.setAttribute('x1', '34');
  subLine.setAttribute('y1', '150');
  subLine.setAttribute('x2', '134');
  subLine.setAttribute('y2', '150');
  subLine.setAttribute('stroke', '#334155');
  subLine.setAttribute('stroke-width', '3');
  subLine.setAttribute('stroke-linecap', 'round');
  staticGroup.appendChild(subLine);

  if (state.slot_subtracao !== null) {
    const resVal = 7 - state.slot_subtracao;
    const resText = document.createElementNS(svgNS, 'text');
    resText.setAttribute('x', '97');
    resText.setAttribute('y', '184');
    resText.setAttribute('font-family', 'system-ui, sans-serif');
    resText.setAttribute('font-size', '28');
    resText.setAttribute('font-weight', '700');
    resText.setAttribute('fill', '#475569');
    resText.setAttribute('text-anchor', 'middle');
    resText.setAttribute('dominant-baseline', 'central');
    resText.textContent = String(resVal);
    staticGroup.appendChild(resText);
  } else {
    const qText = document.createElementNS(svgNS, 'text');
    qText.setAttribute('x', '97');
    qText.setAttribute('y', '184');
    qText.setAttribute('font-family', 'system-ui, sans-serif');
    qText.setAttribute('font-size', '24');
    qText.setAttribute('font-weight', '700');
    qText.setAttribute('fill', '#cbd5e1');
    qText.setAttribute('text-anchor', 'middle');
    qText.setAttribute('dominant-baseline', 'central');
    qText.textContent = '?';
    staticGroup.appendChild(qText);
  }

  cardsData.forEach(card => {
    const inSlot = state.slot_subtracao === card.val;
    const isSelected = state.selectedCard === card.val;
    const cx = inSlot ? slotRect.x : card.homeX;
    const cy = inSlot ? slotRect.y : card.homeY;
    const cw = inSlot ? slotRect.w : 128;
    const ch = inSlot ? slotRect.h : 72;

    const g = document.createElementNS(svgNS, 'g');
    g.setAttribute('transform', 'translate(' + cx + ',' + cy + ')');
    g.style.cursor = 'grab';
    g.style.touchAction = 'none';

    const shadow = document.createElementNS(svgNS, 'rect');
    shadow.setAttribute('x', '0');
    shadow.setAttribute('y', '4');
    shadow.setAttribute('width', cw);
    shadow.setAttribute('height', ch);
    shadow.setAttribute('rx', '10');
    shadow.setAttribute('fill', '#0f172a');
    shadow.setAttribute('opacity', '0.18');
    g.appendChild(shadow);

    const box = document.createElementNS(svgNS, 'rect');
    box.setAttribute('x', '0');
    box.setAttribute('y', '0');
    box.setAttribute('width', cw);
    box.setAttribute('height', ch);
    box.setAttribute('rx', '10');
    box.setAttribute('fill', isSelected || inSlot ? '#2563eb' : '#1e293b');
    box.setAttribute('stroke', isSelected ? '#ffffff' : '#334155');
    box.setAttribute('stroke-width', '2');
    g.appendChild(box);

    const num = document.createElementNS(svgNS, 'text');
    num.setAttribute('x', inSlot ? cw / 2 : 30);
    num.setAttribute('y', ch / 2);
    num.setAttribute('font-family', 'system-ui, sans-serif');
    num.setAttribute('font-size', '28');
    num.setAttribute('font-weight', '700');
    num.setAttribute('fill', '#ffffff');
    num.setAttribute('text-anchor', 'middle');
    num.setAttribute('dominant-baseline', 'central');
    num.style.pointerEvents = 'none';
    num.textContent = String(card.val);
    g.appendChild(num);

    if (!inSlot) {
      const lbl = document.createElementNS(svgNS, 'text');
      lbl.setAttribute('x', '54');
      lbl.setAttribute('y', '26');
      lbl.setAttribute('font-family', 'system-ui, sans-serif');
      lbl.setAttribute('font-size', '12');
      lbl.setAttribute('font-weight', '700');
      lbl.setAttribute('fill', '#93c5fd');
      lbl.style.pointerEvents = 'none';
      lbl.textContent = card.sub;
      g.appendChild(lbl);

      const miniGroup = document.createElementNS(svgNS, 'g');
      miniGroup.setAttribute('transform', 'translate(54, 34)');
      for (let i = 0; i < card.val; i++) {
        const r = document.createElementNS(svgNS, 'rect');
        r.setAttribute('x', (i % 3) * 20);
        r.setAttribute('y', Math.floor(i / 3) * 14);
        r.setAttribute('width', '16');
        r.setAttribute('height', '10');
        r.setAttribute('rx', '2');
        r.setAttribute('fill', '#10b981');
        miniGroup.appendChild(r);
      }
      g.appendChild(miniGroup);
    }

    g.onpointerdown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      g.setPointerCapture(e.pointerId);
      draggingVal = card.val;
      activeEl = g;
      hasMoved = false;
      const pt = getSVGPoint(e);
      dragOffset.x = pt.x - cx;
      dragOffset.y = pt.y - cy;
      dynamicGroup.appendChild(g);
      helpers.playSound('grab');
    };

    g.onpointermove = (e) => {
      if (draggingVal !== card.val || !activeEl) return;
      const pt = getSVGPoint(e);
      const nx = pt.x - dragOffset.x;
      const ny = pt.y - dragOffset.y;
      if (Math.hypot(nx - cx, ny - cy) > 5) {
        hasMoved = true;
      }
      activeEl.setAttribute('transform', 'translate(' + nx + ',' + ny + ')');
    };

    g.onpointerup = (e) => {
      if (draggingVal !== card.val) return;
      g.releasePointerCapture(e.pointerId);
      const pt = getSVGPoint(e);
      const dropX = pt.x - dragOffset.x + cw / 2;
      const dropY = pt.y - dragOffset.y + ch / 2;
      draggingVal = null;
      activeEl = null;

      if (!hasMoved) {
        if (inSlot) {
          state.slot_subtracao = null;
          state.selectedCard = null;
          helpers.playSound('release');
        } else if (state.selectedCard === card.val) {
          state.selectedCard = null;
          helpers.playSound('release');
        } else {
          state.selectedCard = card.val;
          helpers.playSound('click');
        }
        onInteract(Object.assign({}, state));
        rebuildUI();
        return;
      }

      const dist = Math.hypot(dropX - (slotRect.x + slotRect.w / 2), dropY - (slotRect.y + slotRect.h / 2));
      if (dist <= 65) {
        state.slot_subtracao = card.val;
        state.selectedCard = null;
        helpers.playSound('snap');
      } else {
        if (state.slot_subtracao === card.val) {
          state.slot_subtracao = null;
        }
        state.selectedCard = null;
        helpers.playSound('release');
      }
      onInteract(Object.assign({}, state));
      rebuildUI();
    };

    g.onpointercancel = g.onpointerup;

    dynamicGroup.appendChild(g);
  });
}

rebuildUI();
},
      validate: function(state) {
if (!state || state.slot_subtracao === null || state.slot_subtracao === undefined) {
  return {
    isCorrect: false,
    title: 'Acompanhe o fluxo',
    message: 'Qual foi a quantidade total de notas entregues aos 3 amigos que deve ser abatida das 7 notas iniciais?'
  };
}

if (state.slot_subtracao === 6) {
  return {
    isCorrect: true,
    title: 'Posicionamento correto',
    message: 'Colocar o 6 embaixo do 7 com o sinal de menos registra por escrito: tínhamos 7 notas, distribuímos 6, e agora podemos calcular o que restou.'
  };
}

if (state.slot_subtracao === 1) {
  return {
    isCorrect: false,
    title: 'Diferença entre saída e sobra',
    message: 'O 1 é o que vai restar depois que a conta for feita. O número que subtraímos de 7 é o total que de fato saiu da mesa nesta rodada.'
  };
}

return {
  isCorrect: false,
  title: 'Acompanhe o fluxo',
  message: 'Qual foi a quantidade total de notas entregues aos 3 amigos que deve ser abatida das 7 notas iniciais?'
};
}
    },
    {
      stepId: "step-4-pareamento-mesa-chave",
      stepType: "drag_match",
      title: "A mesa e o papel dizem a mesma coisa",
      pedagogicalIntent: "Consolidar a equivalência biunivoca entre os eventos do mundo físico e cada elemento textual e numérico do metodo da chave.",
      hook: "Cada linha escrita no algoritmo da chave traduz exatamente um momento que aconteceu sobre a mesa.",
      instruction: "Arraste cada situação real ocorrida na partilha para o seu respectivo registro correspondente na conta armada.",
      fillBlankTarget: "",
      initialState: {"matches": {}, "poolItems": ["total-entregue", "sobra-atual", "pilha-inicial"], "selectedItem": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 140');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.innerHTML = `
  <g transform="translate(105, 8)">
    <rect x="0" y="4" width="170" height="124" rx="14" fill="#cbd5e1" />
    <rect x="0" y="0" width="170" height="124" rx="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <text x="62" y="30" font-family="system-ui, sans-serif" font-size="24" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">7</text>
    <path d="M 92 14 L 92 46 L 142 46" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
    <text x="117" y="30" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">3</text>
    <text x="117" y="68" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">2</text>
    <text x="36" y="66" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#e11d48" text-anchor="middle" dominant-baseline="central">−</text>
    <text x="62" y="66" font-family="system-ui, sans-serif" font-size="24" font-weight="700" fill="#e11d48" text-anchor="middle" dominant-baseline="central">6</text>
    <line x1="28" y1="84" x2="82" y2="84" stroke="#334155" stroke-width="2.5" stroke-linecap="round" />
    <text x="62" y="104" font-family="system-ui, sans-serif" font-size="24" font-weight="700" fill="#10b981" text-anchor="middle" dominant-baseline="central">1</text>
  </g>
`;
containerEl.appendChild(svg);

const cardsMeta = {
  'pilha-inicial': '7 notas que estavam na mesa no início',
  'total-entregue': '6 notas que saíram para os 3 amigos',
  'sobra-atual': '1 nota que sobrou esperando na mesa'
};

const targetsMeta = [
  { id: 'dividendo-7', label: 'Dividendo (7 no topo)' },
  { id: 'subtracao-menos-6', label: 'Subtração (− 6 embaixo)' },
  { id: 'resto-1', label: 'Resto (1 após o traço)' }
];

if (!state.matches) state.matches = {};
if (!Array.isArray(state.poolItems)) {
  state.poolItems = ['total-entregue', 'sobra-atual', 'pilha-inicial'];
}

const board = document.createElement('div');
board.className = 'match-board';
containerEl.appendChild(board);

function rebuildMatchUI() {
  board.innerHTML = '';
  const usedIds = Object.values(state.matches);
  const availableIds = state.poolItems.filter(id => !usedIds.includes(id));

  const pool = document.createElement('div');
  pool.className = 'match-pool';
  availableIds.forEach(itemId => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'match-card' + (state.selectedItem === itemId ? ' selected' : '');
    card.textContent = cardsMeta[itemId];
    card.onclick = () => {
      if (state.selectedItem === itemId) {
        state.selectedItem = null;
        helpers.playSound('release');
      } else {
        state.selectedItem = itemId;
        helpers.playSound('grab');
      }
      onInteract(Object.assign({}, state));
      rebuildMatchUI();
    };
    pool.appendChild(card);
  });
  board.appendChild(pool);

  const slotsGrid = document.createElement('div');
  slotsGrid.className = 'match-slots-grid';
  targetsMeta.forEach(t => {
    const row = document.createElement('div');
    row.className = 'match-pair-row';

    const label = document.createElement('div');
    label.className = 'match-target-label';
    label.textContent = t.label;
    row.appendChild(label);

    const slot = document.createElement('div');
    const matchedCardId = state.matches[t.id];
    slot.className = 'match-slot' + (matchedCardId ? ' filled' : '');

    if (matchedCardId) {
      const placedBtn = document.createElement('button');
      placedBtn.type = 'button';
      placedBtn.className = 'match-card';
      placedBtn.textContent = cardsMeta[matchedCardId];
      placedBtn.onclick = (e) => {
        e.stopPropagation();
        if (state.selectedItem) {
          state.matches[t.id] = state.selectedItem;
          state.selectedItem = null;
          helpers.playSound('snap');
        } else {
          delete state.matches[t.id];
          helpers.playSound('release');
        }
        onInteract(Object.assign({}, state));
        rebuildMatchUI();
      };
      slot.appendChild(placedBtn);
    } else {
      slot.textContent = state.selectedItem ? 'Toque para encaixar aqui' : 'Espaço vazio';
      slot.onclick = () => {
        if (state.selectedItem) {
          state.matches[t.id] = state.selectedItem;
          state.selectedItem = null;
          helpers.playSound('snap');
          onInteract(Object.assign({}, state));
          rebuildMatchUI();
        }
      };
    }

    row.appendChild(slot);
    slotsGrid.appendChild(row);
  });
  board.appendChild(slotsGrid);
}

rebuildMatchUI();
},
      validate: function(state) {
const m = (state && state.matches) ? state.matches : {};
const c1 = m['dividendo-7'] === 'pilha-inicial';
const c2 = m['subtracao-menos-6'] === 'total-entregue';
const c3 = m['resto-1'] === 'sobra-atual';

if (Object.keys(m).length < 3) {
  return {
    isCorrect: false,
    title: 'Complete todos os pares',
    message: 'Associe cada uma das três situações da mesa com seu registro correspondente na conta armada.'
  };
}

if (c1 && c2 && c3) {
  return {
    isCorrect: true,
    title: 'Tradução completa',
    message: 'A conta armada é simplesmente um diário de bordo: ela anota quanto dinheiro havia, quanto acabou de sair em pacotes iguais e quanto ficou na reserva para a etapa seguinte.'
  };
}

if (m['subtracao-menos-6'] === 'sobra-atual' || m['resto-1'] === 'total-entregue') {
  return {
    isCorrect: false,
    title: 'Acompanhe a sequência no tempo',
    message: 'Primeiro tiramos o que foi entregue aos amigos com o sinal de menos. O resultado que aparece após o traço inferior é a sobra que ficou na mesa.'
  };
}

return {
  isCorrect: false,
  title: 'Observe os papéis de cada valor',
  message: 'Conecte a ação de entregar com o sinal de menos e a reserva que permaneceu na mesa com o resultado final da subtração.'
};
}
    },
    {
      stepId: "step-5-por-que-nao-fazer-so-de-cabeca",
      stepType: "multiple_choice",
      title: "O perigo de pular a conta de menos",
      pedagogicalIntent: "Desconstruir a ilusão de que a subtração escrita e descartavel, compreendendo que em números grandes ela descarrega a memoria e viabiliza as próximas trocas de ordem decimal.",
      hook: "Em contas faceis como 7 dividido por 3, muita gente tenta fazer a subtração só de cabeca e acha o traco inutil.",
      instruction: "Qual e a razão principal para escrever a subtração na chave quando a divisão envolve números maiores e com varios algarismos?",
      fillBlankTarget: "",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 190');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <!-- Lado Esquerdo: Cálculo de Cabeça Sobrecarregado -->
  <g transform="translate(14, 14)">
    <rect x="0" y="6" width="166" height="156" rx="16" fill="#cbd5e1" />
    <rect x="0" y="0" width="166" height="156" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
    <circle cx="52" cy="54" r="20" fill="#e2e8f0" />
    <circle cx="84" cy="46" r="26" fill="#e2e8f0" />
    <circle cx="116" cy="56" r="20" fill="#e2e8f0" />
    <text x="54" y="48" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#64748b" text-anchor="middle">748?</text>
    <text x="96" y="42" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#e11d48" text-anchor="middle">sobra?</text>
    <text x="82" y="66" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#475569" text-anchor="middle">−600?</text>
    <circle cx="83" cy="114" r="18" fill="#334155" />
    <path d="M 58 148 C 58 132, 108 132, 108 148" fill="#334155" />
  </g>
  <!-- Lado Direito: Registro Limpo na Chave -->
  <g transform="translate(200, 14)">
    <rect x="0" y="6" width="166" height="156" rx="16" fill="#0f172a" />
    <rect x="0" y="0" width="166" height="156" rx="16" fill="#1e293b" />
    <text x="46" y="36" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#ffffff" text-anchor="middle">7</text>
    <text x="68" y="36" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#94a3b8" text-anchor="middle">5</text>
    <path d="M 92 18 L 92 46 L 144 46" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" />
    <text x="118" y="36" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">3</text>
    <text x="118" y="70" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#38bdf8" text-anchor="middle">2</text>
    <text x="26" y="68" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#fb7185" text-anchor="middle">−</text>
    <text x="46" y="68" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#fb7185" text-anchor="middle">6</text>
    <line x1="20" y1="82" x2="62" y2="82" stroke="#94a3b8" stroke-width="2" />
    <rect x="32" y="92" width="50" height="32" rx="6" fill="#1d4ed8" />
    <text x="46" y="114" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#ffffff" text-anchor="middle">1</text>
    <text x="68" y="114" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="#93c5fd" text-anchor="middle">5</text>
    <path d="M 68 44 L 68 86" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3,3" />
  </g>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'É apenas uma regra estética que os livros exigem para preencher as linhas do caderno.' },
  { id: 'opt-2', text: 'Garante que o resultado seja sempre um número par ao final de todas as operações.' },
  { id: 'opt-3', text: 'Serve unicamente para transformar qualquer divisão em uma conta de multiplicação inversa.' },
  { id: 'opt-4', text: 'Registra com segurança a sobra exata que precisará ser trocada e juntada com os próximos algarismos.' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';
options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('data-opt-id', opt.id);
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-text">' + opt.text + '</span>';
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
    title: 'Raciocínio estratégico',
    message: 'Precisamente. Como vimos na lição anterior, as sobras precisam ser trocadas na casa vizinha. Se você não registrar com exatidão quanto sobrou, não saberá o que precisa desmanchar para continuar dividindo.'
  };
}

if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Há um propósito prático vital',
    message: 'Na matemática, passos do algoritmo existem para economizar esforço mental e evitar esquecimentos quando os números ficam grandes e cheios de etapas.'
  };
}

if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: false,
    title: 'Atenção à finalidade',
    message: 'A multiplicação já foi usada para descobrir quanto saiu. A subtração tem como única meta revelar o que sobrou para as próximas rodadas.'
  };
}

return {
  isCorrect: false,
  title: 'Pense no próximo passo da divisão',
  message: 'O que fazemos com a sobra quando ainda temos mais números para dividir no dividendo? Como a conta de menos nos ajuda nesse momento?'
};
}
    },
    {
      stepId: "step-6-o-extrato-da-partilha",
      stepType: "conceptual_screen",
      title: "O extrato fiel da partilha",
      pedagogicalIntent: "Sintetizar a visao permanente de que o algoritmo da chave é um extrato dinâmico de fluxo, onde subtrair significa documentar a entrega realizada para saber exatamente com o que se pode continuar.",
      hook: "A conta de menos nunca foi um obstaculo: ela e o recibo de tudo o que já chegou aos seus destinos.",
      instruction: "Observe no esquema visual como o metodo da chave organiza a saida de recursos e prepara o terreno para as próximas trocas.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-step6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#10b981" />
    </marker>
  </defs>
  <!-- Sombra de base do Livro de Caixa Editorial Flat -->
  <rect x="18" y="18" width="344" height="230" rx="20" fill="#0f172a" />
  <!-- Corpo do Caderno Contábil -->
  <rect x="18" y="10" width="344" height="230" rx="20" fill="#1e293b" />
  <!-- Painel Interno Claro -->
  <rect x="32" y="24" width="316" height="202" rx="14" fill="#f8fafc" />
  <!-- Linhas de Pauta Suaves -->
  <line x1="46" y1="72" x2="334" y2="72" stroke="#e2e8f0" stroke-width="1.5" />
  <line x1="46" y1="128" x2="334" y2="128" stroke="#e2e8f0" stroke-width="1.5" />
  <line x1="46" y1="182" x2="334" y2="182" stroke="#e2e8f0" stroke-width="1.5" />

  <!-- Algoritmo da Chave à Esquerda -->
  <text x="92" y="52" font-family="system-ui, sans-serif" font-size="28" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">7</text>
  <path d="M 122 32 L 122 68 L 172 68" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" />
  <text x="147" y="50" font-family="system-ui, sans-serif" font-size="26" font-weight="700" fill="#0f172a" text-anchor="middle" dominant-baseline="central">3</text>
  <text x="147" y="96" font-family="system-ui, sans-serif" font-size="26" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">2</text>

  <!-- Linha da Subtração Destacada -->
  <rect x="52" y="84" width="58" height="36" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="2" />
  <text x="66" y="102" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="#e11d48" text-anchor="middle" dominant-baseline="central">−</text>
  <text x="90" y="102" font-family="system-ui, sans-serif" font-size="24" font-weight="700" fill="#e11d48" text-anchor="middle" dominant-baseline="central">6</text>

  <line x1="50" y1="130" x2="114" y2="130" stroke="#334155" stroke-width="3" stroke-linecap="round" />

  <!-- Sobra Destacada -->
  <rect x="68" y="142" width="42" height="36" rx="8" fill="#d1fae5" stroke="#10b981" stroke-width="2" />
  <text x="89" y="160" font-family="system-ui, sans-serif" font-size="24" font-weight="700" fill="#047857" text-anchor="middle" dominant-baseline="central">1</text>

  <!-- Etiquetas de Extrato à Direita -->
  <g transform="translate(196, 34)">
    <rect x="0" y="0" width="138" height="30" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5" />
    <text x="69" y="15" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1e40af" text-anchor="middle" dominant-baseline="central">7: Total em mãos</text>
  </g>
  <g transform="translate(196, 86)">
    <rect x="0" y="0" width="138" height="32" rx="8" fill="#ffe4e6" stroke="#fecdd3" stroke-width="1.5" />
    <text x="69" y="16" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#be123c" text-anchor="middle" dominant-baseline="central">−6: Já entregue (3×2)</text>
  </g>
  <g transform="translate(196, 144)">
    <rect x="0" y="0" width="138" height="32" rx="8" fill="#d1fae5" stroke="#a7f3d0" stroke-width="1.5" />
    <text x="69" y="16" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#047857" text-anchor="middle" dominant-baseline="central">1: Sobra para trocar</text>
  </g>

  <!-- Seta de Continuidade -->
  <path d="M 114 160 L 188 160" fill="none" stroke="#10b981" stroke-width="2.5" stroke-dasharray="4,4" marker-end="url(#arrow-step6)" />
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'Subtrair na chave é registrar no papel exatamente o que já saiu da sua mesa, revelando com clareza quanto sobrou para continuar a partilha.';
containerEl.appendChild(quote);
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
