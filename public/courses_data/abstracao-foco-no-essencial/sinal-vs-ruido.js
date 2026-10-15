/**
 * Módulo de Lição Interativa: Filtrando Detalhes: O Que Importa Agora?
 * Curso: abstracao-foco-no-essencial
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "abstracao-foco-no-essencial",
  lessonId: "sinal-vs-ruido",
  title: "Filtrando Detalhes: O Que Importa Agora?",
  description: "Aprenda a distinguir quais atributos são indispensáveis e quais são mero ruído para alcançar um objetivo específico.",
  steps: [
    {
      stepId: "step-1-identificando-o-transporte",
      stepType: "svg_interactive",
      title: "Em busca do veículo certo",
      hook: "Você está na estação e precisa embarcar rapidamente no ônibus que vai para o Centro.",
      instruction: "Clique exclusivamente nos dois cartões de atributos que definem se este é o veículo correto para o seu embarque.",
      initialState: {"linha": false, "destino": false, "estofamento": false, "pneus": false},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 210');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '12px';

svg.innerHTML = `
  <line x1="30" y1="190" x2="350" y2="190" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />
  <path d="M 85 85 L 105 90 L 105 118 L 85 113 Z" fill="#475569" />
  <path d="M 295 85 L 275 90 L 275 118 L 295 113 Z" fill="#475569" />
  <rect x="105" y="25" width="170" height="150" rx="16" fill="#f8fafc" stroke="#334155" stroke-width="3" />
  <rect x="122" y="36" width="136" height="26" rx="6" fill="#0f172a" />
  <text x="190" y="49" fill="#38bdf8" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">402 - CENTRO</text>
  <rect x="118" y="70" width="144" height="58" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2" />
  <line x1="190" y1="70" x2="190" y2="128" stroke="#94a3b8" stroke-width="2" />
  <path d="M 155 128 Q 170 112 185 125" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
  <path d="M 225 128 Q 210 112 195 125" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
  <circle cx="136" cy="150" r="10" fill="#fef08a" stroke="#64748b" stroke-width="2" />
  <circle cx="244" cy="150" r="10" fill="#fef08a" stroke="#64748b" stroke-width="2" />
  <line x1="162" y1="145" x2="218" y2="145" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
  <line x1="162" y1="154" x2="218" y2="154" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" />
  <rect x="120" y="175" width="26" height="15" rx="4" fill="#1e293b" />
  <rect x="234" y="175" width="26" height="15" rx="4" fill="#1e293b" />
`;
containerEl.appendChild(svg);

const cardsData = [
  { key: 'linha', label: 'Número da Linha' },
  { key: 'destino', label: 'Destino no Letreiro' },
  { key: 'estofamento', label: 'Cor do Estofamento' },
  { key: 'pneus', label: 'Marca dos Pneus' }
];

const grid = document.createElement('div');
grid.style.display = 'grid';
grid.style.gridTemplateColumns = '1fr 1fr';
grid.style.gap = '10px';
grid.style.marginTop = '8px';

cardsData.forEach(item => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'interactive-piece';
  const isSelected = Boolean(state[item.key]);
  
  btn.style.minHeight = '64px';
  btn.style.padding = '12px 10px';
  btn.style.borderRadius = '10px';
  btn.style.border = isSelected ? '2.5px solid #2563eb' : '2px solid #94a3b8';
  btn.style.backgroundColor = isSelected ? '#eff6ff' : '#f8fafc';
  btn.style.color = isSelected ? '#1e3a8a' : '#334155';
  btn.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  btn.style.fontSize = '15px';
  btn.style.fontWeight = '700';
  btn.style.cursor = 'pointer';
  btn.style.display = 'flex';
  btn.style.alignItems = 'center';
  btn.style.justifyContent = 'center';
  btn.style.textAlign = 'center';
  btn.style.transition = 'transform 0.15s ease, background-color 0.15s ease, border-color 0.15s ease';
  btn.textContent = item.label;

  btn.addEventListener('click', () => {
    helpers.playSound('click');
    state[item.key] = !state[item.key];
    const active = state[item.key];
    btn.style.border = active ? '2.5px solid #2563eb' : '2px solid #94a3b8';
    btn.style.backgroundColor = active ? '#eff6ff' : '#f8fafc';
    btn.style.color = active ? '#1e3a8a' : '#334155';
    onInteract(Object.assign({}, state));
  });

  grid.appendChild(btn);
});

containerEl.appendChild(grid);
},
      validate: function(state) {
const { linha, destino, estofamento, pneus } = state;
if (linha && destino && !estofamento && !pneus) {
  return {
    isCorrect: true,
    title: 'Foco certeiro',
    message: 'Para a meta de chegar ao seu destino, o trajeto e a identificação da linha são as únicas informações operacionais críticas. Os outros fatores existem no mundo real, mas não afetam sua decisão de embarcar.'
  };
}
if (estofamento || pneus) {
  return {
    isCorrect: false,
    title: 'Considere a finalidade imediata',
    message: 'Saber a marca dos pneus ou a cor do banco muda o trajeto que o veículo percorrerá pelas ruas da cidade?'
  };
}
return {
  isCorrect: false,
  title: 'Reavalie a necessidade',
  message: 'Pergunte-se: se essa informação for completamente apagada do letreiro, ainda é possível saber se o ônibus vai para onde você quer?'
};
}
    },
    {
      stepId: "step-2-o-proposito-define-o-foco",
      stepType: "multiple_choice",
      title: "A mudança de objetivo",
      hook: "O mesmo objeto contém centenas de propriedades, mas o valor de cada uma depende inteiramente da tarefa atual.",
      instruction: "Imagine que agora você é o mecânico responsável pela manutenção preventiva dos freios desse mesmo ônibus. Qual informação passa a ser crucial?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '12px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-blue-s2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <line x1="20" y1="110" x2="210" y2="110" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4" />
  <line x1="115" y1="15" x2="115" y2="205" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4" />
  <circle cx="115" cy="110" r="78" fill="none" stroke="#475569" stroke-width="14" stroke-dasharray="18,6" />
  <circle cx="115" cy="110" r="56" fill="#f8fafc" stroke="#64748b" stroke-width="3" />
  <circle cx="115" cy="110" r="20" fill="#e2e8f0" stroke="#475569" stroke-width="3" />
  <circle cx="115" cy="82" r="4" fill="#64748b" />
  <circle cx="143" cy="110" r="4" fill="#64748b" />
  <circle cx="115" cy="138" r="4" fill="#64748b" />
  <circle cx="87" cy="110" r="4" fill="#64748b" />
  <path d="M 152 68 A 56 56 0 0 1 152 152 L 172 140 A 72 72 0 0 0 172 80 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2" />
  <line x1="225" y1="85" x2="174" y2="98" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrow-blue-s2)" />
  <rect x="230" y="35" width="135" height="64" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="297" y="56" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">HODÔMETRO</text>
  <text x="297" y="80" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">85.400 km</text>
  <rect x="230" y="115" width="135" height="64" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="297" y="136" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">PASTILHA</text>
  <text x="297" y="160" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" text-anchor="middle" dominant-baseline="central">4 mm</text>
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O nome do bairro desenhado no letreiro digital' },
  { id: 'opt-2', text: 'A quilometragem rodada e a espessura das pastilhas de freio' },
  { id: 'opt-3', text: 'O preço da passagem cobrada dos passageiros' },
  { id: 'opt-4', text: 'A playlist de músicas favorita do motorista' }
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
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'A relatividade da relevância',
    message: 'Um dado não é importante em si mesmo; ele só se torna relevante em relação à pergunta que você precisa responder. O que era dispensável para o passageiro torna-se vital para o mecânico.'
  };
}
if (state.selectedOption === 'opt-1') {
  return {
    isCorrect: false,
    title: 'Pense na segurança mecânica',
    message: 'O destino exibido no letreiro afeta a capacidade física do veículo de desacelerar com segurança?'
  };
}
return {
  isCorrect: false,
  title: 'Analise a relação de causa',
  message: 'Identifique qual dessas informações mantém relação direta de causa e efeito com o reparo mecânico.'
};
}
    },
    {
      stepId: "step-3-sinal-e-ruido",
      stepType: "conceptual_screen",
      title: "Sinal versus Ruído",
      hook: "No pensamento computacional, chamamos a informação útil de Sinal, e tudo o que distrai ou sobra de Ruído.",
      instruction: "Observe o diagrama do filtro conceitual e compreenda como o objetivo atua como uma peneira seletiva antes de prosseguir.",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 240');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '12px';

svg.innerHTML = `
  <defs>
    <marker id="arrow-blue-s3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
  </defs>
  <text x="75" y="24" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">DADOS BRUTOS</text>
  <text x="190" y="24" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">FILTRO</text>
  <text x="305" y="24" fill="#1e293b" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" text-anchor="middle" dominant-baseline="central">SINAL ÚTIL</text>

  <line x1="30" y1="80" x2="340" y2="80" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />
  <line x1="30" y1="130" x2="340" y2="130" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />
  <line x1="30" y1="180" x2="340" y2="180" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5,5" />

  <rect x="180" y="42" width="20" height="24" rx="4" fill="#2563eb" />
  <rect x="180" y="94" width="20" height="22" rx="4" fill="#2563eb" />
  <rect x="180" y="144" width="20" height="22" rx="4" fill="#2563eb" />
  <rect x="180" y="194" width="20" height="24" rx="4" fill="#2563eb" />

  <circle cx="55" cy="80" r="11" fill="#2563eb" />
  <circle cx="95" cy="130" r="11" fill="#2563eb" />
  <circle cx="65" cy="180" r="11" fill="#2563eb" />

  <polygon points="145,45 157,65 133,65" fill="#94a3b8" />
  <rect x="132" y="96" width="20" height="20" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="2" />
  <g stroke="#94a3b8" stroke-width="4" stroke-linecap="round">
    <line x1="135" y1="147" x2="153" y2="165" />
    <line x1="153" y1="147" x2="135" y2="165" />
  </g>
  <polygon points="145,196 157,216 133,216" fill="#94a3b8" />

  <line x1="208" y1="80" x2="260" y2="80" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-blue-s3)" />
  <line x1="208" y1="130" x2="260" y2="130" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-blue-s3)" />
  <line x1="208" y1="180" x2="260" y2="180" stroke="#2563eb" stroke-width="3" marker-end="url(#arrow-blue-s3)" />

  <circle cx="305" cy="80" r="13" fill="#1e293b" stroke="#2563eb" stroke-width="2.5" />
  <circle cx="305" cy="130" r="13" fill="#1e293b" stroke="#2563eb" stroke-width="2.5" />
  <circle cx="305" cy="180" r="13" fill="#1e293b" stroke="#2563eb" stroke-width="2.5" />

  <text x="125" y="232" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">RUÍDO RETIDO</text>
`;
containerEl.appendChild(svg);

const quoteEl = document.createElement('div');
quoteEl.className = 'statement-quote';
quoteEl.textContent = 'Ao programar ou modelar problemas, processar ruído consome memória, tempo e gera confusões. O segredo da abstração é calibrar o filtro para deixar passar apenas o sinal.';
containerEl.appendChild(quoteEl);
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
      stepId: "step-4-calibrando-o-filtro-de-encomendas",
      stepType: "svg_interactive",
      title: "Separando entregas urgentes",
      hook: "Um centro de distribuição precisa separar rapidamente apenas as encomendas que devem ser despachadas hoje.",
      instruction: "Ative as duas únicas chaves de filtragem que contêm sinal indispensável para cumprir o prazo de saída das caixas.",
      initialState: {"frete": false, "prazo": false, "cor": false, "formato": false},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 155');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '10px';

svg.innerHTML = `
  <rect x="25" y="108" width="330" height="18" rx="9" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5" />
  <circle cx="50" cy="117" r="5" fill="#475569" />
  <circle cx="120" cy="117" r="5" fill="#475569" />
  <circle cx="190" cy="117" r="5" fill="#475569" />
  <circle cx="260" cy="117" r="5" fill="#475569" />
  <circle cx="330" cy="117" r="5" fill="#475569" />

  <rect x="50" y="52" width="56" height="56" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" />
  <line x1="78" y1="52" x2="78" y2="72" stroke="#94a3b8" stroke-width="3" />
  <rect x="60" y="78" width="36" height="16" rx="3" fill="#2563eb" />
  <text x="78" y="86" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" text-anchor="middle" dominant-baseline="central">HOJE</text>

  <rect x="142" y="66" width="82" height="42" rx="6" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5" />
  <line x1="183" y1="66" x2="183" y2="82" stroke="#94a3b8" stroke-width="3" />

  <rect x="260" y="40" width="62" height="68" rx="6" fill="#f8fafc" stroke="#2563eb" stroke-width="2.5" />
  <rect x="271" y="56" width="40" height="18" rx="3" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5" />
  <text x="291" y="65" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central">EXP</text>
`;
containerEl.appendChild(svg);

const togglesData = [
  { key: 'frete', label: 'Modalidade de Frete (Normal ou Expresso)' },
  { key: 'prazo', label: 'Data Limite de Envio' },
  { key: 'cor', label: 'Cor do Papel de Embrulho' },
  { key: 'formato', label: 'Formato da Caixa (Cúbica ou Retangular)' }
];

const listEl = document.createElement('div');
listEl.style.display = 'flex';
listEl.style.flexDirection = 'column';
listEl.style.gap = '8px';

togglesData.forEach(item => {
  const row = document.createElement('button');
  row.type = 'button';
  row.className = 'interactive-piece';
  const isOn = Boolean(state[item.key]);

  row.style.width = '100%';
  row.style.minHeight = '54px';
  row.style.padding = '10px 14px';
  row.style.borderRadius = '10px';
  row.style.border = isOn ? '2px solid #2563eb' : '2px solid #cbd5e1';
  row.style.backgroundColor = isOn ? '#eff6ff' : '#f8fafc';
  row.style.display = 'flex';
  row.style.alignItems = 'center';
  row.style.justifyContent = 'space-between';
  row.style.gap = '12px';
  row.style.cursor = 'pointer';
  row.style.textAlign = 'left';
  row.style.transition = 'background-color 0.2s ease, border-color 0.2s ease';

  const labelSpan = document.createElement('span');
  labelSpan.textContent = item.label;
  labelSpan.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  labelSpan.style.fontSize = '14px';
  labelSpan.style.fontWeight = '700';
  labelSpan.style.color = isOn ? '#1e3a8a' : '#334155';

  const switchTrack = document.createElement('div');
  switchTrack.style.width = '50px';
  switchTrack.style.height = '28px';
  switchTrack.style.borderRadius = '14px';
  switchTrack.style.backgroundColor = isOn ? '#2563eb' : '#cbd5e1';
  switchTrack.style.position = 'relative';
  switchTrack.style.flexShrink = '0';
  switchTrack.style.transition = 'background-color 0.2s ease';

  const switchThumb = document.createElement('div');
  switchThumb.style.width = '22px';
  switchThumb.style.height = '22px';
  switchThumb.style.borderRadius = '50%';
  switchThumb.style.backgroundColor = '#ffffff';
  switchThumb.style.position = 'absolute';
  switchThumb.style.top = '3px';
  switchThumb.style.left = '3px';
  switchThumb.style.transform = isOn ? 'translateX(22px)' : 'translateX(0px)';
  switchThumb.style.transition = 'transform 0.2s ease';
  switchThumb.style.boxShadow = '0 1px 3px rgba(0,0,0,0.2)';

  switchTrack.appendChild(switchThumb);
  row.appendChild(labelSpan);
  row.appendChild(switchTrack);

  row.addEventListener('click', () => {
    helpers.playSound('click');
    state[item.key] = !state[item.key];
    const active = state[item.key];
    row.style.border = active ? '2px solid #2563eb' : '2px solid #cbd5e1';
    row.style.backgroundColor = active ? '#eff6ff' : '#f8fafc';
    labelSpan.style.color = active ? '#1e3a8a' : '#334155';
    switchTrack.style.backgroundColor = active ? '#2563eb' : '#cbd5e1';
    switchThumb.style.transform = active ? 'translateX(22px)' : 'translateX(0px)';
    onInteract(Object.assign({}, state));
  });

  listEl.appendChild(row);
});

containerEl.appendChild(listEl);
},
      validate: function(state) {
const { frete, prazo, cor, formato } = state;
if (frete && prazo && !cor && !formato) {
  return {
    isCorrect: true,
    title: 'Critério calibrado com precisão',
    message: 'O horário de partida do caminhão não depende da cor do pacote nem da sua geometria exterior, mas do prazo acordado e da urgência contratada.'
  };
}
if (cor || formato) {
  return {
    isCorrect: false,
    title: 'Detalhes estéticos versus regras temporais',
    message: 'Uma caixa cúbica tem necessariamente um prazo de entrega diferente de uma caixa retangular?'
  };
}
return {
  isCorrect: false,
  title: 'Isole a variável crítica',
  message: 'Reflita sobre quais parâmetros determinam o tempo de entrega no contrato logístico.'
};
}
    },
    {
      stepId: "step-5-desarmando-conclusoes-falsas",
      stepType: "multiple_choice",
      title: "O perigo do ruído nos algoritmos",
      hook: "Quando deixamos ruído passar pelo filtro, o sistema começa a enxergar conexões que não existem na realidade.",
      instruction: "Um analista percebeu que seu sistema de previsão do tempo previu chuva intensa todas as vezes que o termômetro da praça marcou números pares. O que ocorreu aqui?",
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
containerEl.innerHTML = '';
const svgNS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(svgNS, 'svg');
svg.setAttribute('viewBox', '0 0 380 220');
svg.setAttribute('width', '100%');
svg.style.display = 'block';
svg.style.marginBottom = '12px';

svg.innerHTML = `
  <rect x="45" y="25" width="24" height="120" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="3" />
  <circle cx="57" cy="155" r="22" fill="#f8fafc" stroke="#64748b" stroke-width="3" />
  <rect x="51" y="65" width="12" height="85" fill="#2563eb" />
  <circle cx="57" cy="155" r="15" fill="#2563eb" />

  <line x1="69" y1="45" x2="78" y2="45" stroke="#94a3b8" stroke-width="2" />
  <line x1="69" y1="65" x2="82" y2="65" stroke="#2563eb" stroke-width="2.5" />
  <line x1="69" y1="85" x2="78" y2="85" stroke="#94a3b8" stroke-width="2" />
  <line x1="69" y1="105" x2="78" y2="105" stroke="#94a3b8" stroke-width="2" />

  <text x="115" y="65" fill="#0f172a" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="700" text-anchor="middle" dominant-baseline="central">24°C</text>
  <rect x="88" y="84" width="54" height="24" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5" />
  <text x="115" y="96" fill="#2563eb" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">PAR</text>

  <line x1="150" y1="96" x2="215" y2="96" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="5,5" />
  <circle cx="182" cy="96" r="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" />
  <text x="182" y="96" fill="#64748b" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" text-anchor="middle" dominant-baseline="central">?</text>

  <path d="M 245 118 L 325 118 A 22 22 0 0 0 325 74 A 30 30 0 0 0 270 64 A 24 24 0 0 0 245 118 Z" fill="#f8fafc" stroke="#64748b" stroke-width="3" stroke-linejoin="round" />
  <line x1="262" y1="132" x2="254" y2="156" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
  <line x1="286" y1="132" x2="278" y2="156" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
  <line x1="310" y1="132" x2="302" y2="156" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
`;
containerEl.appendChild(svg);

const options = [
  { id: 'opt-1', text: 'O sistema descobriu uma nova lei da física atmosférica desconhecida' },
  { id: 'opt-2', text: 'O sistema tratou uma coincidência numérica aleatória (ruído) como se fosse um fator determinante (sinal)' },
  { id: 'opt-3', text: 'O termômetro precisava ser trocado por um modelo digital colorido' },
  { id: 'opt-4', text: 'A paridade dos números altera a pressão atmosférica e a evaporação dos oceanos' }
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
if (state.selectedOption === 'opt-2') {
  return {
    isCorrect: true,
    title: 'Domínio da abstração',
    message: 'Confundir ruído com sinal é uma das maiores causas de falhas em modelos computacionais e análises científicas. Saber filtrar os dados é o que transforma informação bruta em inteligência útil.'
  };
}
if (state.selectedOption === 'opt-1' || state.selectedOption === 'opt-4') {
  return {
    isCorrect: false,
    title: 'Avalie a plausibilidade física',
    message: 'A convenção humana de que um número é par ou ímpar tem poder físico de condensar moléculas de vapor de água no ar?'
  };
}
return {
  isCorrect: false,
  title: 'Distinguindo causalidade de acaso',
  message: 'Pergunte-se se existe uma relação real de funcionamento entre ser um número par e a formação de chuva.'
};
}
    }
  ]
};
