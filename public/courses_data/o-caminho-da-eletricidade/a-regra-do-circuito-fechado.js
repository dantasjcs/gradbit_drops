/**
 * Módulo de Lição Interativa: A Regra do Circuito Fechado
 * Curso: o-caminho-da-eletricidade
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-caminho-da-eletricidade",
  lessonId: "a-regra-do-circuito-fechado",
  title: "A Regra do Circuito Fechado",
  description: "Descubra como organizar as conexões essenciais e entenda a condição obrigatória para que qualquer aparelho elétrico ganhe vida.",
  steps: [
    {
      stepId: "step-1-o-misterio-dos-dois-polos",
      stepType: "conceptual_screen",
      title: "O enigma dos dois pinos",
      pedagogicalIntent: "Conectar o conhecimento prático anterior à constatação de que toda fonte de energia e todo aparelho exigem sempre dois pontos de contato para estabelecer uma volta completa.",
      hook: "Você já reparou que quase todo plugue tem no mínimo dois pinos e toda pilha tem duas extremidades?",
      instruction: "A eletricidade não se move por mágica em linha reta: ela precisa de uma estrada contínua que comece em um polo da fonte, passe pelo aparelho e encontre o outro polo.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#F8F9FA\" rx=\"16\"/><rect x=\"70\" y=\"90\" width=\"90\" height=\"150\" rx=\"10\" fill=\"#334155\" stroke=\"#1E293B\" stroke-width=\"3\"/><rect x=\"100\" y=\"72\" width=\"30\" height=\"18\" rx=\"4\" fill=\"#CBD5E1\"/><rect x=\"70\" y=\"90\" width=\"90\" height=\"40\" fill=\"#E2E8F0\"/><text x=\"115\" y=\"118\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"22\" font-weight=\"800\">+</text><text x=\"115\" y=\"225\" text-anchor=\"middle\" fill=\"#F8FAFC\" font-size=\"26\" font-weight=\"800\">-</text><text x=\"115\" y=\"265\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"14\" font-weight=\"600\">Pilha (2 Polos)</text><rect x=\"330\" y=\"110\" width=\"80\" height=\"110\" rx=\"14\" fill=\"#3B82F6\" stroke=\"#1D4ED8\" stroke-width=\"3\"/><rect x=\"350\" y=\"65\" width=\"12\" height=\"45\" rx=\"3\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"378\" y=\"65\" width=\"12\" height=\"45\" rx=\"3\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"370\" y=\"170\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-size=\"13\" font-weight=\"700\">PLUGUE</text><text x=\"370\" y=\"265\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"14\" font-weight=\"600\">Plugue (2 Pinos)</text><path d=\"M 130 80 C 220 30, 280 30, 356 65\" fill=\"none\" stroke=\"#F59E0B\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><polygon points=\"356,65 344,60 348,72\" fill=\"#F59E0B\"/><path d=\"M 384 220 C 350 290, 200 290, 115 240\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><polygon points=\"115,240 126,247 122,235\" fill=\"#0284C7\"/><text x=\"250\" y=\"165\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"15\" font-weight=\"700\">Caminho de Ida e Volta</text></svg>", "quote": "A eletricidade não viaja em mão única: ela precisa de uma estrada contínua que saia de um polo, passe pelo aparelho e termine no outro polo."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#F8F9FA\" rx=\"16\"/><rect x=\"70\" y=\"90\" width=\"90\" height=\"150\" rx=\"10\" fill=\"#334155\" stroke=\"#1E293B\" stroke-width=\"3\"/><rect x=\"100\" y=\"72\" width=\"30\" height=\"18\" rx=\"4\" fill=\"#CBD5E1\"/><rect x=\"70\" y=\"90\" width=\"90\" height=\"40\" fill=\"#E2E8F0\"/><text x=\"115\" y=\"118\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"22\" font-weight=\"800\">+</text><text x=\"115\" y=\"225\" text-anchor=\"middle\" fill=\"#F8FAFC\" font-size=\"26\" font-weight=\"800\">-</text><text x=\"115\" y=\"265\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"14\" font-weight=\"600\">Pilha (2 Polos)</text><rect x=\"330\" y=\"110\" width=\"80\" height=\"110\" rx=\"14\" fill=\"#3B82F6\" stroke=\"#1D4ED8\" stroke-width=\"3\"/><rect x=\"350\" y=\"65\" width=\"12\" height=\"45\" rx=\"3\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"378\" y=\"65\" width=\"12\" height=\"45\" rx=\"3\" fill=\"#94A3B8\" stroke=\"#475569\" stroke-width=\"2\"/><text x=\"370\" y=\"170\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-size=\"13\" font-weight=\"700\">PLUGUE</text><text x=\"370\" y=\"265\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"14\" font-weight=\"600\">Plugue (2 Pinos)</text><path d=\"M 130 80 C 220 30, 280 30, 356 65\" fill=\"none\" stroke=\"#F59E0B\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><polygon points=\"356,65 344,60 348,72\" fill=\"#F59E0B\"/><path d=\"M 384 220 C 350 290, 200 290, 115 240\" fill=\"none\" stroke=\"#0284C7\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><polygon points=\"115,240 126,247 122,235\" fill=\"#0284C7\"/><text x=\"250\" y=\"165\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"15\" font-weight=\"700\">Caminho de Ida e Volta</text></svg>", "quote": "A eletricidade não viaja em mão única: ela precisa de uma estrada contínua que saia de um polo, passe pelo aparelho e termine no outro polo."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'Dois Pontos de Conexão',
    message: 'Percebeu o padrão? Tanto pilhas quanto plugues exigem dois pontos de contato para permitir a circulação da corrente.'
  };
}
    },
    {
      stepId: "step-2-montando-o-percurso-do-motor",
      stepType: "svg_interactive",
      title: "Fazendo a hélice girar",
      pedagogicalIntent: "Possibilitar a descoberta tátil de que conectar apenas um lado do motor ou ligar os fios de forma inadequada impede o funcionamento, consolidando a noção de laço ininterrupto.",
      hook: "Temos uma pilha, um pequeno motor com hélice é dois cabos condutores prontos para serem encaixados.",
      instruction: "Arraste as pontas livres dos dois fios para os terminais corretos até formar um laço que faça a corrente passar pelo motor de ponta a ponta.",
      fillBlankTarget: "",
      initialState: {"wire1Start": "pos", "wire1End": null, "wire2Start": "neg", "wire2End": null, "tip1X": 195, "tip1Y": 75, "tip2X": 195, "tip2Y": 205},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const terminals = {
    pos: { x: 70, y: 62, label: '+' },
    neg: { x: 70, y: 218, label: '-' },
    borneA: { x: 265, y: 95, label: 'A' },
    borneB: { x: 265, y: 185, label: 'B' }
  };

  const battGroup = document.createElementNS(svgNS, 'g');
  battGroup.innerHTML = `
    <rect x="42" y="78" width="56" height="138" rx="8" fill="#0f172a"/>
    <rect x="58" y="62" width="24" height="12" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <rect x="42" y="72" width="56" height="136" rx="8" fill="#1e293b" stroke="#334155" stroke-width="2"/>
    <rect x="44" y="74" width="52" height="42" rx="6" fill="#f59e0b"/>
    <text x="70" y="96" font-family="system-ui, sans-serif" font-size="22" font-weight="800" fill="#0f172a" text-anchor="middle" dominant-baseline="central">+</text>
    <text x="70" y="145" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle" dominant-baseline="central">1,5 V</text>
    <text x="70" y="188" font-family="system-ui, sans-serif" font-size="24" font-weight="800" fill="#94a3b8" text-anchor="middle" dominant-baseline="central">−</text>
    <rect x="54" y="208" width="32" height="10" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
  `;
  svg.appendChild(battGroup);

  const motorGroup = document.createElementNS(svgNS, 'g');
  motorGroup.innerHTML = `
    <rect x="276" y="88" width="68" height="112" rx="12" fill="#0f172a"/>
    <rect x="276" y="82" width="68" height="112" rx="12" fill="#334155" stroke="#1e293b" stroke-width="2"/>
    <rect x="284" y="92" width="52" height="92" rx="8" fill="#475569"/>
    <line x1="310" y1="82" x2="310" y2="48" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
    <rect x="255" y="87" width="22" height="16" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <rect x="255" y="177" width="22" height="16" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <text x="310" y="138" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#f8fafc" text-anchor="middle" dominant-baseline="central">M</text>
  `;
  svg.appendChild(motorGroup);

  const propGroup = document.createElementNS(svgNS, 'g');
  propGroup.setAttribute('id', 'propeller');
  propGroup.innerHTML = `
    <ellipse cx="310" cy="48" rx="38" ry="9" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
    <ellipse cx="310" cy="48" rx="9" ry="38" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
    <circle cx="310" cy="48" r="7" fill="#1e293b"/>
  `;
  svg.appendChild(propGroup);

  ['borneA', 'borneB', 'pos', 'neg'].forEach(key => {
    const t = terminals[key];
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', t.x);
    c.setAttribute('cy', t.y);
    c.setAttribute('r', '10');
    c.setAttribute('fill', '#e2e8f0');
    c.setAttribute('stroke', '#475569');
    c.setAttribute('stroke-width', '2');
    svg.appendChild(c);
  });

  const wire1Path = document.createElementNS(svgNS, 'path');
  wire1Path.setAttribute('fill', 'none');
  wire1Path.setAttribute('stroke', '#2563eb');
  wire1Path.setAttribute('stroke-width', '5');
  wire1Path.setAttribute('stroke-linecap', 'round');
  svg.appendChild(wire1Path);

  const wire2Path = document.createElementNS(svgNS, 'path');
  wire2Path.setAttribute('fill', 'none');
  wire2Path.setAttribute('stroke', '#2563eb');
  wire2Path.setAttribute('stroke-width', '5');
  wire2Path.setAttribute('stroke-linecap', 'round');
  svg.appendChild(wire2Path);

  function createTipHandle() {
    const g = document.createElementNS(svgNS, 'g');
    g.style.cursor = 'grab';
    g.innerHTML = `
      <circle cx="0" cy="0" r="28" fill="transparent"/>
      <circle cx="0" cy="0" r="20" fill="#2563eb" opacity="0.18"/>
      <circle cx="0" cy="0" r="14" fill="#2563eb" stroke="#ffffff" stroke-width="2.5"/>
      <circle cx="0" cy="0" r="4" fill="#ffffff"/>
    `;
    svg.appendChild(g);
    return g;
  }

  const tip1G = createTipHandle();
  const tip2G = createTipHandle();

  let animFrame = null;
  let angle = 0;

  function isMotorRunning() {
    const e1 = state.wire1End;
    const e2 = state.wire2End;
    return (e1 === 'borneA' && e2 === 'borneB') || (e1 === 'borneB' && e2 === 'borneA');
  }

  function animatePropeller() {
    if (isMotorRunning()) {
      angle = (angle + 14) % 360;
      propGroup.setAttribute('transform', 'rotate(' + angle + ' 310 48)');
      animFrame = requestAnimationFrame(animatePropeller);
    } else {
      animFrame = null;
    }
  }

  function updateWires() {
    const x1 = state.tip1X !== undefined ? state.tip1X : 195;
    const y1 = state.tip1Y !== undefined ? state.tip1Y : 75;
    const x2 = state.tip2X !== undefined ? state.tip2X : 195;
    const y2 = state.tip2Y !== undefined ? state.tip2Y : 205;

    const mid1X = (terminals.pos.x + x1) / 2;
    const mid1Y = Math.min(terminals.pos.y, y1) - 22;
    wire1Path.setAttribute('d', `M ${terminals.pos.x} ${terminals.pos.y} Q ${mid1X} ${mid1Y} ${x1} ${y1}`);
    tip1G.setAttribute('transform', `translate(${x1}, ${y1})`);

    const mid2X = (terminals.neg.x + x2) / 2;
    const mid2Y = Math.max(terminals.neg.y, y2) + 22;
    wire2Path.setAttribute('d', `M ${terminals.neg.x} ${terminals.neg.y} Q ${mid2X} ${mid2Y} ${x2} ${y2}`);
    tip2G.setAttribute('transform', `translate(${x2}, ${y2})`);

    if (isMotorRunning() && !animFrame) {
      animFrame = requestAnimationFrame(animatePropeller);
    }
  }

  function findNearestTerminal(x, y, excludeKey) {
    let bestKey = null;
    let bestDist = 34;
    Object.keys(terminals).forEach(k => {
      if (k === excludeKey) return;
      const t = terminals[k];
      const d = Math.hypot(x - t.x, y - t.y);
      if (d <= bestDist) {
        bestDist = d;
        bestKey = k;
      }
    });
    return bestKey;
  }

  helpers.makeDraggable(tip1G, {
    svg: svg,
    bounds: { minX: 30, maxX: 350, minY: 25, maxY: 240 },
    getPos: () => ({ x: state.tip1X || 195, y: state.tip1Y || 75 }),
    setPos: (x, y) => {
      state.tip1X = x;
      state.tip1Y = y;
      updateWires();
    },
    onMove: (pos) => {
      state.tip1X = pos.x;
      state.tip1Y = pos.y;
      state.wire1End = findNearestTerminal(pos.x, pos.y, 'pos');
      updateWires();
    },
    onEnd: (pos) => {
      const snapKey = findNearestTerminal(pos.x, pos.y, 'pos');
      if (snapKey) {
        state.tip1X = terminals[snapKey].x;
        state.tip1Y = terminals[snapKey].y;
        state.wire1End = snapKey;
        helpers.playSound('snap');
      } else {
        state.tip1X = pos.x;
        state.tip1Y = pos.y;
        state.wire1End = null;
        helpers.playSound('release');
      }
      updateWires();
      onInteract(Object.assign({}, state));
    }
  });

  helpers.makeDraggable(tip2G, {
    svg: svg,
    bounds: { minX: 30, maxX: 350, minY: 25, maxY: 240 },
    getPos: () => ({ x: state.tip2X || 195, y: state.tip2Y || 205 }),
    setPos: (x, y) => {
      state.tip2X = x;
      state.tip2Y = y;
      updateWires();
    },
    onMove: (pos) => {
      state.tip2X = pos.x;
      state.tip2Y = pos.y;
      state.wire2End = findNearestTerminal(pos.x, pos.y, 'neg');
      updateWires();
    },
    onEnd: (pos) => {
      const snapKey = findNearestTerminal(pos.x, pos.y, 'neg');
      if (snapKey) {
        state.tip2X = terminals[snapKey].x;
        state.tip2Y = terminals[snapKey].y;
        state.wire2End = snapKey;
        helpers.playSound('snap');
      } else {
        state.tip2X = pos.x;
        state.tip2Y = pos.y;
        state.wire2End = null;
        helpers.playSound('release');
      }
      updateWires();
      onInteract(Object.assign({}, state));
    }
  });

  updateWires();
  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (!state) {
    return { isCorrect: false, title: 'Fios desconectados', message: 'Arraste as pontas azuis dos dois fios até os conectores metálicos do motor.' };
  }
  const e1 = state.wire1End;
  const e2 = state.wire2End;

  if (e1 === 'neg' || e2 === 'pos') {
    return {
      isCorrect: false,
      title: 'Atenção ao perigoso atalho',
      message: 'Você criou um caminho livre direto entre os dois polos da pilha sem passar pelo aparelho. Lembra do perigo do atalho visto na lição anterior?'
    };
  }

  if ((e1 === 'borneA' && e2 === 'borneA') || (e1 === 'borneB' && e2 === 'borneB')) {
    return {
      isCorrect: false,
      title: 'Falta de diferença de polos',
      message: 'Lembre-se de que a corrente precisa atravessar o motor entrando por um terminal e saindo pelo outro. Conectar os dois fios no mesmo ponto não faz a corrente passar pelo interior do motor.'
    };
  }

  if ((e1 === 'borneA' && e2 === 'borneB') || (e1 === 'borneB' && e2 === 'borneA')) {
    return {
      isCorrect: true,
      title: 'Circuito fechado com sucesso!',
      message: 'A corrente elétrica agora sai de um polo da pilha, atravessa o interior do motor fazendo a hélice girar e retorna ao polo oposto em um laço contínuo.'
    };
  }

  return {
    isCorrect: false,
    title: 'Percurso incompleto',
    message: 'Para a corrente circular, ambos os fios precisam estar firmemente conectados aos dois terminais do motor formando um caminho fechado.'
  };
}
    },
    {
      stepId: "step-3-localizando-a-falha-na-lanterna",
      stepType: "hotspot_click",
      title: "Onde o caminho foi quebrado?",
      pedagogicalIntent: "Treinar a capacidade diagnóstica do estudante para inspecionar um circuito real e identificar onde a continuidade do condutor foi perdida.",
      hook: "Esta lanterna foi montada com pilha nova e lâmpada funcionando perfeitamente, mas a lâmpada continua apagada.",
      instruction: "Examine a imagem interna da lanterna e toque no ponto exato onde a eletricidade está sendo impedida de completar a sua volta.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#F8FAFC\" rx=\"16\"/><rect x=\"50\" y=\"80\" width=\"400\" height=\"160\" rx=\"18\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"3\" opacity=\"0.7\"/><rect x=\"120\" y=\"110\" width=\"170\" height=\"100\" rx=\"8\" fill=\"#334155\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"290\" y=\"140\" width=\"16\" height=\"40\" rx=\"3\" fill=\"#CBD5E1\"/><text x=\"200\" y=\"165\" text-anchor=\"middle\" fill=\"#F8FAFC\" font-size=\"16\" font-weight=\"700\">PILHA</text><path d=\"M 70 140 L 90 140 L 100 150 L 110 140 L 120 150\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"4\"/><path d=\"M 306 160 L 340 160\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"5\"/><circle cx=\"370\" cy=\"160\" r=\"26\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"3\"/><path d=\"M 363 166 L 370 150 L 377 166\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2\"/><path d=\"M 70 140 L 70 240 L 210 240\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"5\"/><rect x=\"212\" y=\"233\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"2\"/><text x=\"230\" y=\"225\" text-anchor=\"middle\" fill=\"#DC2626\" font-size=\"11\" font-weight=\"700\">ISOLANTE</text><path d=\"M 250 240 L 370 240 L 370 186\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"5\"/></svg>", "hotspots": [{"id": "contato_lampada", "cx": 320, "cy": 160, "label": "A"}, {"id": "mola_base", "cx": 90, "cy": 145, "label": "B"}, {"id": "fita_plastica_interrupcao", "cx": 230, "cy": 240, "label": "C"}, {"id": "corpo_pilha", "cx": 200, "cy": 125, "label": "D"}]},
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("hotspot_click", {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#F8FAFC\" rx=\"16\"/><rect x=\"50\" y=\"80\" width=\"400\" height=\"160\" rx=\"18\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"3\" opacity=\"0.7\"/><rect x=\"120\" y=\"110\" width=\"170\" height=\"100\" rx=\"8\" fill=\"#334155\" stroke=\"#1E293B\" stroke-width=\"2\"/><rect x=\"290\" y=\"140\" width=\"16\" height=\"40\" rx=\"3\" fill=\"#CBD5E1\"/><text x=\"200\" y=\"165\" text-anchor=\"middle\" fill=\"#F8FAFC\" font-size=\"16\" font-weight=\"700\">PILHA</text><path d=\"M 70 140 L 90 140 L 100 150 L 110 140 L 120 150\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"4\"/><path d=\"M 306 160 L 340 160\" fill=\"none\" stroke=\"#D97706\" stroke-width=\"5\"/><circle cx=\"370\" cy=\"160\" r=\"26\" fill=\"#FEF3C7\" stroke=\"#D97706\" stroke-width=\"3\"/><path d=\"M 363 166 L 370 150 L 377 166\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"2\"/><path d=\"M 70 140 L 70 240 L 210 240\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"5\"/><rect x=\"212\" y=\"233\" width=\"36\" height=\"14\" rx=\"3\" fill=\"#EF4444\" stroke=\"#991B1B\" stroke-width=\"2\"/><text x=\"230\" y=\"225\" text-anchor=\"middle\" fill=\"#DC2626\" font-size=\"11\" font-weight=\"700\">ISOLANTE</text><path d=\"M 250 240 L 370 240 L 370 186\" fill=\"none\" stroke=\"#B45309\" stroke-width=\"5\"/></svg>", "hotspots": [{"id": "contato_lampada", "cx": 320, "cy": 160, "label": "A"}, {"id": "mola_base", "cx": 90, "cy": 145, "label": "B"}, {"id": "fita_plastica_interrupcao", "cx": 230, "cy": 240, "label": "C"}, {"id": "corpo_pilha", "cx": 200, "cy": 125, "label": "D"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedHotspot) {
    return {
      isCorrect: false,
      title: 'Selecione um Ponto',
      message: 'Toque no ponto do diagrama onde você suspeita que o caminho da eletricidade foi bloqueado.'
    };
  }
  if (state.selectedHotspot === 'fita_plastica_interrupcao') {
    return {
      isCorrect: true,
      title: 'Bloqueio Encontrado!',
      message: 'Perfeito! A fita isolante interrompe o contato entre as lâminas de metal, impedindo a corrente de retornar ao polo negativo.'
    };
  }
  if (state.selectedHotspot === 'contato_lampada') {
    return {
      isCorrect: false,
      title: 'A lâmpada está bem encaixada',
      message: 'Observe que a base metálica da lâmpada encosta perfeitamente no polo superior da pilha. A interrupção está em outro lugar do caminho de volta.'
    };
  }
  if (state.selectedHotspot === 'mola_base') {
    return {
      isCorrect: false,
      title: 'A mola conduz energia',
      message: 'A mola é de metal e encosta com firmeza no polo negativo. Olhe com atenção para o restante da trilha de metal ao longo do corpo.'
    };
  }
  return {
    isCorrect: false,
    title: 'Verifique a Trilha Metálica',
    message: 'A pilha tem carga, mas a eletricidade precisa percorrer uma pista ininterrupta. Procure algo que esteja separando as partes de metal.'
  };
}
    },
    {
      stepId: "step-4-o-mito-do-fio-solteiro",
      stepType: "multiple_choice",
      title: "A eletricidade é consumida como combustível?",
      pedagogicalIntent: "Desconstruir o erro conceitual clássico de que a eletricidade viaja como água por um cano único e é inteiramente consumida dentro do aparelho sem precisar retornar.",
      hook: "Algumas pessoas acreditam que a pilha empurra eletricidade para dentro da lâmpada e ela 'consome' tudo, sem precisar de fio de volta.",
      instruction: "Por que essa ideia não faz sentido de acordo com o que você acabou de investigar?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "Porque a lâmpada precisa de dois fios apenas para ficar mais firme no suporte de plástico."}, {"id": "opt-2", "text": "Porque um fio leva a luz e o outro fio traz o calor de volta para a pilha."}, {"id": "opt-3", "text": "Porque a eletricidade só consegue se movimentar se houver um caminho completo para ir de um polo até o outro polo da fonte."}, {"id": "opt-4", "text": "Porque a pilha só libera energia se ambos os polos estiverem encostados no mesmo lado da lâmpada."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "Porque a lâmpada precisa de dois fios apenas para ficar mais firme no suporte de plástico."}, {"id": "opt-2", "text": "Porque um fio leva a luz e o outro fio traz o calor de volta para a pilha."}, {"id": "opt-3", "text": "Porque a eletricidade só consegue se movimentar se houver um caminho completo para ir de um polo até o outro polo da fonte."}, {"id": "opt-4", "text": "Porque a pilha só libera energia se ambos os polos estiverem encostados no mesmo lado da lâmpada."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return {
      isCorrect: false,
      title: 'Escolha uma Opção',
      message: 'Selecione a explicação que justifica por que um único fio não consegue acender a lâmpada.'
    };
  }
  if (state.selectedOption === 'opt-3') {
    return {
      isCorrect: true,
      title: 'Raciocínio Exato!',
      message: 'Muito bem! A corrente elétrica não é consumida como gasolina: ela consiste no movimento contínuo de cargas que precisam completar a volta inteira.'
    };
  }
  if (state.selectedOption === 'opt-1') {
    return {
      isCorrect: false,
      title: 'Pense no papel elétrico',
      message: 'Mesmo segurando a lâmpada firme com as mãos, um único fio ainda não a faz acender. O que a eletricidade precisa para circular?'
    };
  }
  if (state.selectedOption === 'opt-2') {
    return {
      isCorrect: false,
      title: 'Eletricidade é um único fluxo',
      message: 'Os fios transportam corrente elétrica, não luz ou calor prontos. O brilho e o calor surgem dentro do próprio filamento ao ser atravessado.'
    };
  }
  return {
    isCorrect: false,
    title: 'Analise o Circuito',
    message: 'Lembre-se de que cada polo da fonte tem uma função no circuito e a corrente precisa entrar por um lado e sair pelo outro.'
  };
}
    },
    {
      stepId: "step-5-o-laboratorio-do-circuito-completo",
      stepType: "svg_interactive",
      title: "Testando a montagem definitiva",
      pedagogicalIntent: "Integrar todos os elementos aprendidos (fonte, interruptor condutor, aparelho e fiação) verificando a regra geral: condutores contínuos + dois polos + passagem pelo aparelho + caminho sem atalhos.",
      hook: "Vamos colocar à prova a regra fundamental montando um circuito com interruptor.",
      instruction: "Feche o interruptor móvel conectando a lâmina de metal e veja o que é necessário para que a lâmpada brilhe com segurança.",
      fillBlankTarget: "",
      initialState: {"chave_fechada": false, "bladeAngle": -42, "circuito_sem_atalho": true},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  const wiresGroup = document.createElementNS(svgNS, 'g');
  wiresGroup.innerHTML = `
    <path d="M 125 220 L 65 220 Q 50 220 50 205 L 50 140 Q 50 125 65 125 L 85 125" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
    <path d="M 155 125 L 252 125" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
    <path d="M 275 104 L 315 104 Q 330 104 330 120 L 330 205 Q 330 220 315 220 L 245 220" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
  `;
  svg.appendChild(wiresGroup);

  const batteryG = document.createElementNS(svgNS, 'g');
  batteryG.innerHTML = `
    <rect x="130" y="204" width="110" height="38" rx="7" fill="#0f172a"/>
    <rect x="122" y="210" width="10" height="20" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <rect x="130" y="200" width="110" height="38" rx="7" fill="#1e293b" stroke="#334155" stroke-width="2"/>
    <rect x="132" y="202" width="34" height="34" rx="5" fill="#f59e0b"/>
    <text x="149" y="219" font-family="system-ui, sans-serif" font-size="20" font-weight="800" fill="#0f172a" text-anchor="middle" dominant-baseline="central">+</text>
    <text x="222" y="219" font-family="system-ui, sans-serif" font-size="22" font-weight="800" fill="#94a3b8" text-anchor="middle" dominant-baseline="central">−</text>
    <rect x="240" y="208" width="6" height="22" rx="2" fill="#94a3b8"/>
  `;
  svg.appendChild(batteryG);

  const glowCircle = document.createElementNS(svgNS, 'circle');
  glowCircle.setAttribute('cx', '260');
  glowCircle.setAttribute('cy', '62');
  glowCircle.setAttribute('r', '42');
  glowCircle.setAttribute('fill', '#fde047');
  glowCircle.setAttribute('opacity', state.chave_fechada ? '0.45' : '0');
  svg.appendChild(glowCircle);

  const bulbG = document.createElementNS(svgNS, 'g');
  const glassBulb = document.createElementNS(svgNS, 'circle');
  glassBulb.setAttribute('cx', '260');
  glassBulb.setAttribute('cy', '62');
  glassBulb.setAttribute('r', '26');
  glassBulb.setAttribute('fill', state.chave_fechada ? '#fef08a' : '#f1f5f9');
  glassBulb.setAttribute('stroke', state.chave_fechada ? '#eab308' : '#94a3b8');
  glassBulb.setAttribute('stroke-width', '2.5');
  bulbG.appendChild(glassBulb);

  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 252 86 L 252 64 L 257 54 L 263 54 L 268 64 L 268 86');
  filament.setAttribute('fill', 'none');
  filament.setAttribute('stroke', state.chave_fechada ? '#ca8a04' : '#64748b');
  filament.setAttribute('stroke-width', '2.5');
  filament.setAttribute('stroke-linejoin', 'round');
  bulbG.appendChild(filament);

  const socketG = document.createElementNS(svgNS, 'g');
  socketG.innerHTML = `
    <rect x="245" y="86" width="30" height="28" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
    <line x1="245" y1="95" x2="275" y2="95" stroke="#475569" stroke-width="2"/>
    <line x1="245" y1="104" x2="275" y2="104" stroke="#475569" stroke-width="2"/>
    <path d="M 251 114 L 269 114 L 264 125 L 256 125 Z" fill="#1e293b"/>
    <circle cx="275" cy="104" r="5" fill="#475569"/>
    <circle cx="256" cy="125" r="5" fill="#475569"/>
  `;
  bulbG.appendChild(socketG);
  svg.appendChild(bulbG);

  const switchBase = document.createElementNS(svgNS, 'g');
  switchBase.innerHTML = `
    <rect x="72" y="128" width="96" height="14" rx="4" fill="#334155"/>
    <rect x="80" y="114" width="12" height="16" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
    <rect x="148" y="114" width="12" height="16" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
  `;
  svg.appendChild(switchBase);

  const pivotX = 86;
  const pivotY = 120;
  const bladeG = document.createElementNS(svgNS, 'g');
  bladeG.style.cursor = 'pointer';
  bladeG.innerHTML = `
    <line x1="${pivotX}" y1="${pivotY}" x2="${pivotX + 68}" y2="${pivotY}" stroke="#cbd5e1" stroke-width="7" stroke-linecap="round"/>
    <line x1="${pivotX}" y1="${pivotY}" x2="${pivotX + 68}" y2="${pivotY}" stroke="#475569" stroke-width="7" stroke-linecap="round" opacity="0.25"/>
    <circle cx="${pivotX}" cy="${pivotY}" r="6" fill="#475569"/>
    <circle cx="${pivotX + 68}" cy="${pivotY}" r="28" fill="transparent"/>
    <circle cx="${pivotX + 68}" cy="${pivotY}" r="18" fill="#2563eb" opacity="0.18"/>
    <circle cx="${pivotX + 68}" cy="${pivotY}" r="12" fill="#2563eb" stroke="#ffffff" stroke-width="2.5"/>
  `;
  svg.appendChild(bladeG);

  function updateSwitchVisuals() {
    const ang = state.chave_fechada ? 0 : (state.bladeAngle !== undefined ? state.bladeAngle : -42);
    bladeG.setAttribute('transform', `rotate(${ang} ${pivotX} ${pivotY})`);
    const isClosed = Math.abs(ang) <= 5;
    glowCircle.setAttribute('opacity', isClosed ? '0.45' : '0');
    glassBulb.setAttribute('fill', isClosed ? '#fef08a' : '#f1f5f9');
    glassBulb.setAttribute('stroke', isClosed ? '#eab308' : '#94a3b8');
    filament.setAttribute('stroke', isClosed ? '#ca8a04' : '#64748b');
  }

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let moved = false;

  bladeG.addEventListener('pointerdown', (e) => {
    isDragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    bladeG.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
  });

  bladeG.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 5) {
      moved = true;
    }
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const dx = Math.max(10, svgP.x - pivotX);
    const dy = svgP.y - pivotY;
    let deg = Math.atan2(dy, dx) * (180 / Math.PI);
    deg = Math.max(-55, Math.min(0, deg));
    state.bladeAngle = deg;
    state.chave_fechada = Math.abs(deg) <= 6;
    updateSwitchVisuals();
  });

  bladeG.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    bladeG.releasePointerCapture(e.pointerId);
    if (!moved) {
      state.chave_fechada = !state.chave_fechada;
      state.bladeAngle = state.chave_fechada ? 0 : -42;
      helpers.playSound(state.chave_fechada ? 'snap' : 'release');
    } else {
      if (state.bladeAngle > -15) {
        state.chave_fechada = true;
        state.bladeAngle = 0;
        helpers.playSound('snap');
      } else {
        state.chave_fechada = false;
        helpers.playSound('release');
      }
    }
    updateSwitchVisuals();
    onInteract(Object.assign({}, state));
  });

  updateSwitchVisuals();
  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.chave_fechada === true) {
    return {
      isCorrect: true,
      title: 'Circuito fechado e seguro!',
      message: 'Ao abaixar a lâmina metálica da chave, você eliminou o vão de ar isolante e completou o caminho condutor para a corrente atravessar o filamento da lâmpada.'
    };
  }
  return {
    isCorrect: false,
    title: 'O ar bloqueia a corrente',
    message: 'Enquanto a lâmina de metal estiver levantada, há um vão de ar entre os contatos. O ar comum é isolante e impede a corrente de passar.'
  };
}
    },
    {
      stepId: "step-6-a-regra-de-ouro-do-circuito",
      stepType: "conceptual_screen",
      title: "A regra que governa tudo",
      pedagogicalIntent: "Sintetizar formalmente a Regra do Circuito Fechado como o princípio universal que rege desde uma simples lanterna de brinquedo até computadores complexos.",
      hook: "Seja no videogame, no celular ou no poste da rua, a regra fundamental nunca muda.",
      instruction: "Para qualquer aparelho elétrico funcionar, é indispensável existir um caminho ininterrupto feito de materiais condutores que una os dois polos da fonte, passando por dentro do aparelho e sem atalhos diretos.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#F8FAFC\" rx=\"16\"/><rect x=\"20\" y=\"40\" width=\"140\" height=\"240\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#E2E8F0\" stroke-width=\"2\"/><text x=\"90\" y=\"70\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"14\" font-weight=\"700\">ABERTO</text><circle cx=\"90\" cy=\"130\" r=\"20\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"2\"/><line x1=\"50\" y1=\"220\" x2=\"75\" y2=\"220\" stroke=\"#64748B\" stroke-width=\"3\"/><line x1=\"75\" y1=\"220\" x2=\"100\" y2=\"195\" stroke=\"#EF4444\" stroke-width=\"3\"/><line x1=\"105\" y1=\"220\" x2=\"130\" y2=\"220\" stroke=\"#64748B\" stroke-width=\"3\"/><text x=\"90\" y=\"250\" text-anchor=\"middle\" fill=\"#EF4444\" font-size=\"13\" font-weight=\"700\">Caminho Quebrado</text><rect x=\"180\" y=\"40\" width=\"140\" height=\"240\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#E2E8F0\" stroke-width=\"2\"/><text x=\"250\" y=\"70\" text-anchor=\"middle\" fill=\"#DC2626\" font-size=\"14\" font-weight=\"700\">CURTO-CIRCUITO</text><circle cx=\"250\" cy=\"130\" r=\"20\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"2\"/><path d=\"M 205 210 C 205 180, 295 180, 295 210\" fill=\"none\" stroke=\"#DC2626\" stroke-width=\"3\"/><text x=\"250\" y=\"180\" text-anchor=\"middle\" fill=\"#DC2626\" font-size=\"16\" font-weight=\"800\">!</text><text x=\"250\" y=\"250\" text-anchor=\"middle\" fill=\"#DC2626\" font-size=\"13\" font-weight=\"700\">Atalho sem Carga</text><rect x=\"340\" y=\"40\" width=\"140\" height=\"240\" rx=\"12\" fill=\"#F0FDF4\" stroke=\"#86EFAC\" stroke-width=\"2\"/><text x=\"410\" y=\"70\" text-anchor=\"middle\" fill=\"#16A34A\" font-size=\"14\" font-weight=\"700\">FECHADO</text><circle cx=\"410\" cy=\"130\" r=\"22\" fill=\"#FEF08A\" stroke=\"#CA8A04\" stroke-width=\"3\"/><line x1=\"370\" y1=\"220\" x2=\"450\" y2=\"220\" stroke=\"#16A34A\" stroke-width=\"3\"/><path d=\"M 370 220 C 370 140, 390 130, 410 130 C 430 130, 450 140, 450 220\" fill=\"none\" stroke=\"#16A34A\" stroke-width=\"3\"/><text x=\"410\" y=\"250\" text-anchor=\"middle\" fill=\"#16A34A\" font-size=\"13\" font-weight=\"700\">Laço Perfeito</text></svg>", "quote": "Para qualquer aparelho elétrico funcionar, é indispensável existir um caminho contínuo de materiais condutores unindo os dois polos da fonte, passando por dentro do aparelho e sem atalhos diretos."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\" height=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#F8FAFC\" rx=\"16\"/><rect x=\"20\" y=\"40\" width=\"140\" height=\"240\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#E2E8F0\" stroke-width=\"2\"/><text x=\"90\" y=\"70\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"14\" font-weight=\"700\">ABERTO</text><circle cx=\"90\" cy=\"130\" r=\"20\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"2\"/><line x1=\"50\" y1=\"220\" x2=\"75\" y2=\"220\" stroke=\"#64748B\" stroke-width=\"3\"/><line x1=\"75\" y1=\"220\" x2=\"100\" y2=\"195\" stroke=\"#EF4444\" stroke-width=\"3\"/><line x1=\"105\" y1=\"220\" x2=\"130\" y2=\"220\" stroke=\"#64748B\" stroke-width=\"3\"/><text x=\"90\" y=\"250\" text-anchor=\"middle\" fill=\"#EF4444\" font-size=\"13\" font-weight=\"700\">Caminho Quebrado</text><rect x=\"180\" y=\"40\" width=\"140\" height=\"240\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#E2E8F0\" stroke-width=\"2\"/><text x=\"250\" y=\"70\" text-anchor=\"middle\" fill=\"#DC2626\" font-size=\"14\" font-weight=\"700\">CURTO-CIRCUITO</text><circle cx=\"250\" cy=\"130\" r=\"20\" fill=\"#E2E8F0\" stroke=\"#94A3B8\" stroke-width=\"2\"/><path d=\"M 205 210 C 205 180, 295 180, 295 210\" fill=\"none\" stroke=\"#DC2626\" stroke-width=\"3\"/><text x=\"250\" y=\"180\" text-anchor=\"middle\" fill=\"#DC2626\" font-size=\"16\" font-weight=\"800\">!</text><text x=\"250\" y=\"250\" text-anchor=\"middle\" fill=\"#DC2626\" font-size=\"13\" font-weight=\"700\">Atalho sem Carga</text><rect x=\"340\" y=\"40\" width=\"140\" height=\"240\" rx=\"12\" fill=\"#F0FDF4\" stroke=\"#86EFAC\" stroke-width=\"2\"/><text x=\"410\" y=\"70\" text-anchor=\"middle\" fill=\"#16A34A\" font-size=\"14\" font-weight=\"700\">FECHADO</text><circle cx=\"410\" cy=\"130\" r=\"22\" fill=\"#FEF08A\" stroke=\"#CA8A04\" stroke-width=\"3\"/><line x1=\"370\" y1=\"220\" x2=\"450\" y2=\"220\" stroke=\"#16A34A\" stroke-width=\"3\"/><path d=\"M 370 220 C 370 140, 390 130, 410 130 C 430 130, 450 140, 450 220\" fill=\"none\" stroke=\"#16A34A\" stroke-width=\"3\"/><text x=\"410\" y=\"250\" text-anchor=\"middle\" fill=\"#16A34A\" font-size=\"13\" font-weight=\"700\">Laço Perfeito</text></svg>", "quote": "Para qualquer aparelho elétrico funcionar, é indispensável existir um caminho contínuo de materiais condutores unindo os dois polos da fonte, passando por dentro do aparelho e sem atalhos diretos."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return {
    isCorrect: true,
    title: 'A Regra de Ouro Dominada',
    message: 'Agora você conhece a base de qualquer sistema elétrico: sem um laço fechado e contínuo passando pelo dispositivo, nada funciona.'
  };
}
    }
  ]
};
