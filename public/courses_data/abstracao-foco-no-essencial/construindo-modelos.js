/**
 * Módulo de Lição Interativa: Modelos Conceituais: Representando a Realidade
 * Curso: abstracao-foco-no-essencial
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "abstracao-foco-no-essencial",
  lessonId: "construindo-modelos",
  title: "Modelos Conceituais: Representando a Realidade",
  description: "Aprenda a construir representações simplificadas de elementos do mundo real, isolando suas propriedades fundamentais para resolver problemas específicos.",
  steps: [
    {
      stepId: "step-1-simplificacao-intuitiva",
      stepType: "multiple_choice",
      title: "O que realmente define o objeto?",
      hook: "Um carro real possui milhares de peças, texturas e reflexos. Mas o que precisamos saber sobre ele depende do problema que queremos resolver.",
      instruction: "Se o seu objetivo for calcular quantas vagas um veículo ocupa em um estacionamento, qual representação reúne apenas o essencial sem carregar detalhes inúteis?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';

const sel = state.selectedOption;
const c1Stroke = sel === 'opt-1' ? '#2563eb' : '#94a3b8';
const c1Fill = sel === 'opt-1' ? '#eff6ff' : '#f8fafc';
const c2Stroke = sel === 'opt-2' ? '#2563eb' : '#94a3b8';
const c2Fill = sel === 'opt-2' ? '#eff6ff' : '#f8fafc';
const c3Stroke = sel === 'opt-3' ? '#2563eb' : '#94a3b8';
const c3Fill = sel === 'opt-3' ? '#eff6ff' : '#f8fafc';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Card 1: 3D Car -->
  <g class="interactive-piece" data-opt="opt-1" style="cursor:pointer">
    <rect x="8" y="15" width="112" height="190" rx="10" fill="${c1Fill}" stroke="${c1Stroke}" stroke-width="2.5"/>
    <text x="64" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">1</text>
    <!-- Detailed Car -->
    <path d="M 22 125 L 34 100 L 76 100 L 92 125 Z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
    <rect x="18" y="122" width="92" height="24" rx="6" fill="#64748b" stroke="#334155" stroke-width="2"/>
    <line x1="40" y1="105" x2="50" y2="120" stroke="#ffffff" stroke-width="2" opacity="0.8"/>
    <line x1="62" y1="105" x2="72" y2="120" stroke="#ffffff" stroke-width="2" opacity="0.8"/>
    <circle cx="36" cy="146" r="11" fill="#1e293b" stroke="#94a3b8" stroke-width="3"/>
    <circle cx="92" cy="146" r="11" fill="#1e293b" stroke="#94a3b8" stroke-width="3"/>
    <text x="64" y="182" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#334155" text-anchor="middle">3D Realista</text>
  </g>
  <!-- Card 2: Specs -->
  <g class="interactive-piece" data-opt="opt-2" style="cursor:pointer">
    <rect x="134" y="15" width="112" height="190" rx="10" fill="${c2Fill}" stroke="${c2Stroke}" stroke-width="2.5"/>
    <text x="190" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">2</text>
    <!-- Clipboard & Sound/Seat icons -->
    <rect x="158" y="75" width="64" height="76" rx="6" fill="#ffffff" stroke="#64748b" stroke-width="2"/>
    <line x1="168" y1="95" x2="212" y2="95" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
    <line x1="168" y1="112" x2="202" y2="112" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="176" cy="132" r="6" fill="#8b5cf6"/>
    <path d="M 192 126 L 206 132 L 192 138 Z" fill="#2563eb"/>
    <text x="190" y="182" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#334155" text-anchor="middle">Acessórios</text>
  </g>
  <!-- Card 3: Footprint -->
  <g class="interactive-piece" data-opt="opt-3" style="cursor:pointer">
    <rect x="260" y="15" width="112" height="190" rx="10" fill="${c3Fill}" stroke="${c3Stroke}" stroke-width="2.5"/>
    <text x="316" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">3</text>
    <!-- Geometric box with dimensions -->
    <rect x="288" y="75" width="56" height="76" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2" stroke-dasharray="4,4"/>
    <line x1="288" y1="64" x2="344" y2="64" stroke="#2563eb" stroke-width="2" marker-start="url(#arrow-s1)" marker-end="url(#arrow-s1)"/>
    <line x1="276" y1="75" x2="276" y2="151" stroke="#2563eb" stroke-width="2" marker-start="url(#arrow-s1)" marker-end="url(#arrow-s1)"/>
    <text x="316" y="115" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#2563eb" text-anchor="middle">L x C</text>
    <text x="316" y="182" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#334155" text-anchor="middle">Medidas</text>
  </g>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O desenho tridimensional detalhado com sombras e acabamento da pintura' },
  { id: 'opt-2', text: 'A ficha técnica que descreve os acessórios internos e a potência do som' },
  { id: 'opt-3', text: 'Um retângulo com as medidas de largura e comprimento que o veículo ocupa no solo' }
];

const grid = document.createElement('div');
grid.className = 'options-grid';

function selectOpt(optId) {
  helpers.playSound('click');
  state.selectedOption = optId;
  onInteract(Object.assign({}, state, { selectedOption: optId }));
  grid.querySelectorAll('.option-card').forEach(b => {
    if (b.getAttribute('data-opt-id') === optId) {
      b.classList.add('selected');
    } else {
      b.classList.remove('selected');
    }
  });
}

options.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.setAttribute('data-opt-id', opt.id);
  btn.className = 'option-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.innerHTML = '<span class="option-indicator"></span><span class="option-text">' + opt.text + '</span>';
  btn.addEventListener('click', () => {
    selectOpt(opt.id);
  });
  grid.appendChild(btn);
});

svg.querySelectorAll('[data-opt]').forEach(el => {
  el.addEventListener('click', () => {
    const id = el.getAttribute('data-opt');
    selectOpt(id);
  });
});

containerEl.appendChild(grid);
},
      validate: function(state) {
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Reflita sobre o objetivo',
    message: 'Identifique qual propriedade física impede ou permite que o objeto caiba dentro dos limites demarcados no chão.'
  };
}
if (state.selectedOption === 'opt-3') {
  return {
    isCorrect: true,
    title: 'Foco na finalidade',
    message: 'Para alocar vagas, a única restrição física relevante é a área de projeção no chão. Cor, acabamento e componentes internos não alteram o espaço ocupado.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Forma versus função',
    message: 'Uma imagem realista pode ser agradável aos olhos, mas será que saber o brilho da pintura ou a curvatura dos retrovisores ajuda a calcular se o carro cabe na vaga?'
  };
}
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: false,
    title: 'Dados que não influenciam o espaço',
    message: 'Os equipamentos internos afetam o conforto dos passageiros, mas influenciam a área que o veículo ocupa na vaga física?'
  };
}
return {
  isCorrect: false,
  title: 'Reflita sobre o objetivo',
  message: 'Identifique qual propriedade física impede ou permite que o objeto caiba dentro dos limites demarcados no chão.'
};
}
    },
    {
      stepId: "step-2-selecionando-propriedades",
      stepType: "svg_interactive",
      title: "Montando uma ficha de cadastro",
      hook: "Construir um modelo significa escolher ativamente quais propriedades incluir em uma estrutura simples.",
      instruction: "Você está desenvolvendo o sistema de empréstimos de uma biblioteca. Toque nas três propriedades fundamentais para registrar e rastrear o livro físico.",
      initialState: {"selected_items": []},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';

const items = [
  { id: 'titulo', l1: 'Título', l2: 'da Obra', x: 10, y: 12 },
  { id: 'cor_capa', l1: 'Cor da', l2: 'Capa', x: 133, y: 12 },
  { id: 'isbn', l1: 'Código', l2: 'ISBN', x: 256, y: 12 },
  { id: 'cheiro', l1: 'Cheiro do', l2: 'Papel', x: 10, y: 122 },
  { id: 'paginas', l1: 'Número de', l2: 'Páginas', x: 133, y: 122 },
  { id: 'fonte', l1: 'Espessura', l2: 'da Fonte', x: 256, y: 122 }
];

const selected = Array.isArray(state.selected_items) ? state.selected_items : [];

let cardsSvg = '';
items.forEach(item => {
  const isSel = selected.includes(item.id);
  const fill = isSel ? '#2563eb' : '#f8fafc';
  const stroke = isSel ? '#1d4ed8' : '#94a3b8';
  const textFill = isSel ? '#ffffff' : '#1e293b';
  const badgeFill = isSel ? '#ffffff' : '#e2e8f0';
  const badgeStroke = isSel ? '#ffffff' : '#cbd5e1';

  cardsSvg += `
    <g class="interactive-piece" data-id="${item.id}" style="cursor:pointer; transition: filter 0.2s ease;">
      <rect x="${item.x}" y="${item.y}" width="114" height="96" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <circle cx="${item.x + 94}" cy="${item.y + 20}" r="8" fill="${badgeFill}" stroke="${badgeStroke}" stroke-width="2"/>
      <text x="${item.x + 57}" y="${item.y + 46}" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" fill="${textFill}" text-anchor="middle" dominant-baseline="central">${item.l1}</text>
      <text x="${item.x + 57}" y="${item.y + 70}" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="700" fill="${textFill}" text-anchor="middle" dominant-baseline="central">${item.l2}</text>
    </g>
  `;
});

svg.innerHTML = cardsSvg + `
  <text id="selectionCounter" x="190" y="236" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#475569" text-anchor="middle">Selecionados: ${selected.length} / 3</text>
`;

function updateCardsVisual(currentList) {
  items.forEach(item => {
    const cardEl = svg.querySelector(`[data-id="${item.id}"]`);
    if (!cardEl) return;
    const isSel = currentList.includes(item.id);
    const rect = cardEl.querySelector('rect');
    const circle = cardEl.querySelector('circle');
    const texts = cardEl.querySelectorAll('text');
    if (rect) {
      rect.setAttribute('fill', isSel ? '#2563eb' : '#f8fafc');
      rect.setAttribute('stroke', isSel ? '#1d4ed8' : '#94a3b8');
    }
    if (circle) {
      circle.setAttribute('fill', isSel ? '#ffffff' : '#e2e8f0');
      circle.setAttribute('stroke', isSel ? '#2563eb' : '#cbd5e1');
    }
    texts.forEach(t => {
      t.setAttribute('fill', isSel ? '#ffffff' : '#1e293b');
    });
  });
  const counterText = svg.querySelector('#selectionCounter');
  if (counterText) {
    counterText.textContent = `Selecionados: ${currentList.length} / 3`;
    counterText.setAttribute('fill', currentList.length === 3 ? '#16a34a' : '#475569');
  }
}

svg.querySelectorAll('[data-id]').forEach(el => {
  el.addEventListener('click', () => {
    helpers.playSound('click');
    const id = el.getAttribute('data-id');
    let next = (state.selected_items || []).slice();
    if (next.includes(id)) {
      next = next.filter(i => i !== id);
    } else {
      next.push(id);
    }
    state.selected_items = next;
    updateCardsVisual(next);
    onInteract(Object.assign({}, state, { selected_items: next }));
  });
});

containerEl.appendChild(svg);
},
      validate: function(state) {
const sel = Array.isArray(state.selected_items) ? state.selected_items : [];
if (sel.length < 3) {
  return {
    isCorrect: false,
    title: 'Modelo incompleto',
    message: 'Com poucas informações, como o sistema garantirá que um exemplar específico não seja confundido com outro de mesmo nome?'
  };
}
if (sel.includes('cor_capa') || sel.includes('cheiro')) {
  return {
    isCorrect: false,
    title: 'Propriedades acidentais',
    message: 'Duas cópias do mesmo livro podem ter capas de cores diferentes ou níveis de desgaste distintos. Isso muda o conteúdo ou o registro da obra no acervo?'
  };
}
const target = ['titulo', 'isbn', 'paginas'];
const isExact = sel.length === 3 && target.every(t => sel.includes(t));
if (isExact) {
  return {
    isCorrect: true,
    title: 'Propriedades essenciais isoladas',
    message: 'Título e identificador único permitem localizar a obra com precisão, enquanto o volume de páginas ajuda a prever dimensões e tempo de leitura. Propriedades sensoriais como cheiro ou cor da capa variam entre edições sem mudar a obra em si.'
  };
}
return {
  isCorrect: false,
  title: 'Critério de inclusão',
  message: 'Pergunte-se: se essa propriedade for alterada ou removida, o sistema ainda consegue identificar e gerenciar a circulação do livro?'
};
}
    },
    {
      stepId: "step-3-o-que-e-um-modelo",
      stepType: "conceptual_screen",
      title: "O modelo como ferramenta mental",
      hook: "Um modelo nunca é a realidade inteira. Ele é uma representação propositalmente incompleta.",
      instruction: "Analise como o mesmo elemento do mundo real pode gerar modelos conceituais completamente diferentes e clique em Continuar para avançar.",
      initialState: {"viewed": true},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.setAttribute('viewBox', '0 0 380 250');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Central Tree -->
  <rect x="182" y="52" width="16" height="32" rx="3" fill="#854d0e"/>
  <circle cx="190" cy="36" r="22" fill="#16a34a"/>
  <circle cx="174" cy="46" r="16" fill="#15803d"/>
  <circle cx="206" cy="46" r="16" fill="#15803d"/>

  <!-- Arrows -->
  <path d="M 155 55 Q 100 65 88 95" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-s3)"/>
  <path d="M 225 55 Q 280 65 292 95" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-s3)"/>

  <!-- Left Box: Silvicultura -->
  <rect x="10" y="104" width="168" height="134" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
  <text x="94" y="128" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#2563eb" text-anchor="middle">Silvicultura</text>
  <line x1="24" y1="142" x2="164" y2="142" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>
  <text x="94" y="166" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">• Altura</text>
  <text x="94" y="192" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">• Madeira (m³)</text>
  <text x="94" y="218" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">• Crescimento</text>

  <!-- Right Box: Ecologia -->
  <rect x="202" y="104" width="168" height="134" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
  <text x="286" y="128" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#8b5cf6" text-anchor="middle">Ecologia</text>
  <line x1="216" y1="142" x2="356" y2="142" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>
  <text x="286" y="166" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">• Carbono</text>
  <text x="286" y="192" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">• Floração</text>
  <text x="286" y="218" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#334155" text-anchor="middle">• Fauna local</text>
`;
containerEl.appendChild(svg);

const quote = document.createElement('div');
quote.className = 'statement-quote';
quote.textContent = 'A utilidade de um modelo é determinada pela pergunta que ele pretende responder, não pelo número total de detalhes que ele acumula.';
containerEl.appendChild(quote);
},
      validate: function(state) {
return {
  isCorrect: true,
  title: 'Compreensão consolidada',
  message: 'A utilidade de um modelo é determinada pela pergunta que ele pretende responder, não pelo número total de detalhes que ele acumula.'
};
}
    },
    {
      stepId: "step-4-mesmo-objeto-modelos-distintos",
      stepType: "multiple_choice",
      title: "Perspectivas orientadas ao objetivo",
      hook: "Dois profissionais olham para a mesma pessoa, mas constroem modelos conceituais totalmente distintos.",
      instruction: "Um médico em um pronto-socorro e um desenvolvedor de folha de pagamento precisam modelar o mesmo paciente/funcionário. Qual par de propriedades atende melhor exclusivamente à necessidade do médico?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <defs>
    <marker id="arrow-s4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Left Box: Médico (Highlighted target) -->
  <rect x="12" y="20" width="126" height="166" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
  <rect x="69" y="38" width="12" height="36" rx="2" fill="#ef4444"/>
  <rect x="57" y="50" width="36" height="12" rx="2" fill="#ef4444"/>
  <text x="75" y="108" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">Médico</text>
  <text x="75" y="136" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#2563eb" text-anchor="middle">Sinais Vitais?</text>

  <!-- Center Person Silhouette -->
  <circle cx="190" cy="82" r="16" fill="#64748b"/>
  <path d="M 166 132 C 166 106 214 106 214 132 Z" fill="#64748b"/>
  <line x1="162" y1="104" x2="142" y2="104" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-s4)"/>
  <line x1="218" y1="104" x2="238" y2="104" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4"/>

  <!-- Right Box: Folha / RH -->
  <rect x="242" y="20" width="126" height="166" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
  <rect x="281" y="42" width="48" height="32" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
  <text x="305" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle">R$</text>
  <text x="305" y="108" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#475569" text-anchor="middle">RH / Folha</text>
  <text x="305" y="136" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#64748b" text-anchor="middle">Salário / Cargo</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'Tipo sanguíneo e histórico de alergias a medicamentos' },
  { id: 'opt-2', text: 'Número da conta bancária e cargo na empresa' },
  { id: 'opt-3', text: 'Grau de escolaridade e preferência musical' },
  { id: 'opt-4', text: 'Horário de entrada no trabalho e valor do salário bruto' }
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
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'Qual informação guia a ação?',
    message: 'Pense no perigo imediato: qual informação, se estiver ausente, pode causar um erro fatal no tratamento de emergência?'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: true,
    title: 'Propriedades críticas para a decisão',
    message: 'Para o médico, intervir com segurança exige saber como o corpo reage a substâncias. O salário e o cargo são irrelevantes para salvar uma vida em emergência.'
  };
}
if (state.selectedOption === 'opt-2' || state.selectedOption === 'opt-4') {
  return {
    isCorrect: false,
    title: 'Mistura de contextos',
    message: 'Esses dados são essenciais para o departamento financeiro, mas ter acesso a eles altera a decisão clínica sobre qual remédio administrar?'
  };
}
return {
  isCorrect: false,
  title: 'Qual informação guia a ação?',
  message: 'Pense no perigo imediato: qual informação, se estiver ausente, pode causar um erro fatal no tratamento de emergência?'
};
}
    },
    {
      stepId: "step-5-o-custo-do-excesso",
      stepType: "true_false",
      title: "Mais detalhes geram um modelo melhor?",
      hook: "Existe uma tentação comum de acreditar que quanto mais dados colocamos em um modelo, mais perfeito ele se torna.",
      instruction: "Avalie a afirmação a seguir com base no princípio da simplificação conceitual.",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.style.width = '100%';
svg.style.height = 'auto';

svg.innerHTML = `
  <!-- Base / Fulcrum -->
  <polygon points="190,145 162,200 218,200" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
  <line x1="90" y1="200" x2="290" y2="200" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>

  <!-- Tilted Beam -->
  <g transform="rotate(14, 190, 145)">
    <line x1="55" y1="145" x2="325" y2="145" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
    <circle cx="190" cy="145" r="7" fill="#2563eb" stroke="#ffffff" stroke-width="2"/>

    <!-- Left Pan: Clareza -->
    <line x1="70" y1="135" x2="125" y2="135" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
    <line x1="97" y1="135" x2="97" y2="145" stroke="#64748b" stroke-width="3"/>
    <rect x="58" y="93" width="78" height="42" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
    <text x="97" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#2563eb" text-anchor="middle" dominant-baseline="central">Clareza</text>

    <!-- Right Pan: Excesso -->
    <line x1="250" y1="135" x2="320" y2="135" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
    <line x1="285" y1="135" x2="285" y2="145" stroke="#64748b" stroke-width="3"/>
    <!-- Heavy Pile of Boxes -->
    <rect x="246" y="95" width="82" height="40" rx="5" fill="#fee2e2" stroke="#ef4444" stroke-width="2.5"/>
    <text x="287" y="115" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#b91c1c" text-anchor="middle" dominant-baseline="central">Excesso</text>
    <rect x="252" y="63" width="42" height="30" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>
    <rect x="298" y="67" width="34" height="26" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
    <rect x="268" y="35" width="46" height="26" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
  </g>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Adicionar o maior número possível de propriedades a um modelo sempre melhora sua capacidade de resolver qualquer problema prático.';
containerEl.appendChild(quoteEl);

const rowEl = document.createElement('div');
rowEl.className = 'tf-options-row';

const tfOptions = [
  { id: 'opt-true', label: 'Verdadeiro' },
  { id: 'opt-false', label: 'Falso' }
];

tfOptions.forEach(opt => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tf-card' + (state.selectedOption === opt.id ? ' selected' : '');
  btn.textContent = opt.label;
  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state.selectedOption = opt.id;
    onInteract(Object.assign({}, state, { selectedOption: opt.id }));
    rowEl.querySelectorAll('.tf-card').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
  rowEl.appendChild(btn);
});

containerEl.appendChild(rowEl);
},
      validate: function(state) {
if (!state || !state.selectedOption) {
  return {
    isCorrect: false,
    title: 'A essência da abstração',
    message: 'O objetivo de um modelo não é clonar a realidade, mas permitir decisões ágeis isolando o que é crucial.'
  };
}
if (state.selectedOption === 'opt-false') {
  return {
    isCorrect: true,
    title: 'O ruído atrapalha o raciocínio',
    message: 'Modelos sobrecarregados de detalhes irrelevantes tornam o processamento lento, aumentam o custo de armazenamento e obscurecem as relações que realmente importam.'
  };
}
return {
  isCorrect: false,
  title: 'Lembre-se do mapa do metrô',
  message: 'Se o mapa de transporte incluísse cada curva de rua, árvore e bueiro da cidade, seria mais fácil ou mais difícil traçar rapidamente a sua baldeação?'
};
}
    },
    {
      stepId: "step-6-desafio-modelo-minimo",
      stepType: "svg_interactive",
      title: "O modelo mínimo do semáforo",
      hook: "Um cruzamento movimentado precisa de um algoritmo que controle o fluxo de veículos.",
      instruction: "Arraste para a área do modelo apenas os dois atributos estritamente necessários para o algoritmo decidir quando alternar a passagem dos carros.",
      initialState: {"placed_items": []},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
svg.setAttribute('viewBox', '0 0 380 260');
svg.style.width = '100%';
svg.style.height = 'auto';
svg.style.touchAction = 'none';

const cardsMeta = [
  { id: 'cor_poste', label: 'Cor do poste', homeX: 10, homeY: 16 },
  { id: 'tempo_decorrido', label: 'Tempo no sinal', homeX: 10, homeY: 76 },
  { id: 'presenca_veiculos', label: 'Veículos na via', homeX: 10, homeY: 136 },
  { id: 'fabricante_lampada', label: 'Marca da lâmpada', homeX: 10, homeY: 196 }
];

const slots = [
  { idx: 0, x: 204, y: 76 },
  { idx: 1, x: 204, y: 152 }
];

svg.innerHTML = `
  <!-- Right Target Container: Modelo do Controlador -->
  <rect x="192" y="14" width="178" height="232" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,5"/>
  <text x="281" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#1e293b" text-anchor="middle">Controlador</text>

  <!-- Slot 1 -->
  <rect x="204" y="76" width="154" height="52" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4"/>
  <text x="281" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#94a3b8" text-anchor="middle" dominant-baseline="central">Atributo 1</text>

  <!-- Slot 2 -->
  <rect x="204" y="152" width="154" height="52" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4"/>
  <text x="281" y="178" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#94a3b8" text-anchor="middle" dominant-baseline="central">Atributo 2</text>

  <!-- Home Outlines on Left -->
  <rect x="10" y="16" width="154" height="52" rx="8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="10" y="76" width="154" height="52" rx="8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="10" y="136" width="154" height="52" rx="8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
  <rect x="10" y="196" width="154" height="52" rx="8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
`;

const cardsLayer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
svg.appendChild(cardsLayer);

const cardEls = {};
cardsMeta.forEach(c => {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', 'interactive-piece');
  g.style.cursor = 'grab';
  g.style.transition = 'transform 0.2s ease';
  g.innerHTML = `
    <rect x="0" y="0" width="154" height="52" rx="8" class="card-bg" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>
    <circle cx="18" cy="26" r="8" class="card-dot" fill="#cbd5e1"/>
    <text x="84" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" class="card-txt" fill="#1e293b" text-anchor="middle" dominant-baseline="central">${c.label}</text>
  `;
  cardsLayer.appendChild(g);
  cardEls[c.id] = { g, meta: c };
});

function syncPositions() {
  const placed = Array.isArray(state.placed_items) ? state.placed_items : [];
  cardsMeta.forEach(c => {
    const slotIdx = placed.indexOf(c.id);
    const elObj = cardEls[c.id];
    const rect = elObj.g.querySelector('.card-bg');
    const dot = elObj.g.querySelector('.card-dot');
    const txt = elObj.g.querySelector('.card-txt');
    if (slotIdx !== -1 && slots[slotIdx]) {
      const s = slots[slotIdx];
      elObj.g.style.transform = `translate(${s.x}px, ${s.y}px)`;
      rect.setAttribute('fill', '#eff6ff');
      rect.setAttribute('stroke', '#2563eb');
      dot.setAttribute('fill', '#2563eb');
      txt.setAttribute('fill', '#1e40af');
    } else {
      elObj.g.style.transform = `translate(${c.homeX}px, ${c.homeY}px)`;
      rect.setAttribute('fill', '#f8fafc');
      rect.setAttribute('stroke', '#94a3b8');
      dot.setAttribute('fill', '#cbd5e1');
      txt.setAttribute('fill', '#1e293b');
    }
  });
}

syncPositions();

function getSvgPoint(evt) {
  const rect = svg.getBoundingClientRect();
  const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
  const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
  return {
    x: ((clientX - rect.left) / rect.width) * 380,
    y: ((clientY - rect.top) / rect.height) * 260
  };
}

cardsMeta.forEach(c => {
  const { g } = cardEls[c.id];
  let dragging = false;
  let startPt = null;
  let origPos = null;
  let movedDist = 0;
  let lastTickDist = 0;

  g.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    g.setPointerCapture(e.pointerId);
    dragging = true;
    movedDist = 0;
    lastTickDist = 0;
    helpers.playSound('grab');

    const placed = Array.isArray(state.placed_items) ? state.placed_items : [];
    const sIdx = placed.indexOf(c.id);
    if (sIdx !== -1 && slots[sIdx]) {
      origPos = { x: slots[sIdx].x, y: slots[sIdx].y };
    } else {
      origPos = { x: c.homeX, y: c.homeY };
    }
    startPt = getSvgPoint(e);
    g.style.transition = 'none';
    cardsLayer.appendChild(g);
  });

  g.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const pt = getSvgPoint(e);
    const dx = pt.x - startPt.x;
    const dy = pt.y - startPt.y;
    movedDist = Math.hypot(dx, dy);
    if (movedDist - lastTickDist >= 18) {
      helpers.playSound('tick');
      lastTickDist = movedDist;
    }
    const nx = origPos.x + dx;
    const ny = origPos.y + dy;
    g.style.transform = `translate(${nx}px, ${ny}px)`;
  });

  g.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    g.style.transition = 'transform 0.2s ease';
    const pt = getSvgPoint(e);
    const dx = pt.x - startPt.x;
    const dy = pt.y - startPt.y;
    const finalX = origPos.x + dx;
    const finalY = origPos.y + dy;

    let placed = Array.isArray(state.placed_items) ? state.placed_items.slice() : [];

    if (movedDist < 10) {
      if (placed.includes(c.id)) {
        placed = placed.filter(item => item !== c.id);
        helpers.playSound('release');
      } else {
        if (placed.length < 2) {
          placed.push(c.id);
        } else {
          placed[1] = c.id;
        }
        helpers.playSound('snap');
      }
    } else {
      const centerX = finalX + 77;
      const centerY = finalY + 26;
      const inTargetZone = centerX >= 175 && centerY >= 10 && centerY <= 250;

      if (inTargetZone) {
        if (!placed.includes(c.id)) {
          if (placed.length < 2) {
            placed.push(c.id);
          } else {
            const dist0 = Math.abs(centerY - (slots[0].y + 26));
            const dist1 = Math.abs(centerY - (slots[1].y + 26));
            if (dist0 < dist1) {
              placed[0] = c.id;
            } else {
              placed[1] = c.id;
            }
          }
        }
        helpers.playSound('snap');
      } else {
        placed = placed.filter(item => item !== c.id);
        helpers.playSound('release');
      }
    }

    state.placed_items = placed;
    syncPositions();
    onInteract(Object.assign({}, state, { placed_items: placed }));
  });
});

containerEl.appendChild(svg);
},
      validate: function(state) {
const placed = Array.isArray(state.placed_items) ? state.placed_items : [];
if (placed.length < 2) {
  return {
    isCorrect: false,
    title: 'Faltam dados para a decisão',
    message: 'Apenas saber se há carros, sem controlar o tempo máximo de espera, poderia manter o sinal fechado indefinidamente para a outra via.'
  };
}
if (placed.includes('cor_poste') || placed.includes('fabricante_lampada')) {
  return {
    isCorrect: false,
    title: 'Propriedade física sem impacto lógico',
    message: 'Se repintarmos o poste de outra cor ou trocarmos o fornecedor da lâmpada por um equivalente, o algoritmo de tráfego precisaria mudar suas regras de alternância?'
  };
}
const target = ['tempo_decorrido', 'presenca_veiculos'];
const isExact = placed.length === 2 && target.every(t => placed.includes(t));
if (isExact) {
  return {
    isCorrect: true,
    title: 'Modelo eficiente construído',
    message: 'Com o tempo decorrido e a detecção de espera, o sistema tem tudo para evitar filas e prevenir colisões. A estética física do poste e a marca da lâmpada não alteram a lógica de controle.'
  };
}
return {
  isCorrect: false,
  title: 'Isole causa e efeito',
  message: 'Selecione as propriedades que alimentam diretamente a tomada de decisão do controlador automático de tráfego.'
};
}
    }
  ]
};
