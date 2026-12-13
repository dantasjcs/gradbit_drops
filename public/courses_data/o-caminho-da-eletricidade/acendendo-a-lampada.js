/**
 * Módulo de Lição Interativa: Acendendo a Primeira Lampada
 * Curso: o-caminho-da-eletricidade
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-caminho-da-eletricidade",
  lessonId: "acendendo-a-lampada",
  title: "Acendendo a Primeira Lampada",
  description: "Descubra como combinar uma pilha, fios é uma pequena lampada para criar luz pela primeira vez, investigando o segredo por tras do caminho da eletricidade.",
  steps: [
    {
      stepId: "step-1-o-primeiro-toque",
      stepType: "svg_interactive",
      title: "Tentando a Primeira Ligacao",
      pedagogicalIntent: "Perceber visual e tatilmente que encostar um unico fio entre a pilha e a lampada não produz luz, quebrando a ideia intuitiva de que a eletricidade viaja como um jato aberto de mangueira.",
      hook: "Uma pilha novinha é uma lampada comum estão sobre a bancada. Será que basta encostar uma ponta para a magia acontecer?",
      instruction: "Arraste a ponta solta do fio vermelho conectado ao topo positivo da pilha até o contato da lampada e teste o que acontece.",
      fillBlankTarget: "",
      initialState: {"wireX": 200, "wireY": 135, "fio_tocando_lampada": false, "circuito_fechado": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 250');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.style.touchAction = 'none';
  svg.style.overflow = 'visible';

  const startX = 75;
  const startY = 66;
  const targetX = 310;
  const targetY = 162;

  svg.innerHTML = `
    <!-- Sombra e corpo da Pilha AA (Editorial Flat) -->
    <g id="battery">
      <rect x="48" y="84" width="54" height="114" rx="8" fill="#0f172a" opacity="0.12" />
      <!-- Terminal Positivo Saliente -->
      <rect x="63" y="66" width="24" height="14" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2" />
      <!-- Corpo Principal -->
      <rect x="45" y="78" width="60" height="114" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="2.5" />
      <!-- Faixa Superior Dourada/Amarela -->
      <path d="M 47 86 Q 47 80 53 80 L 97 80 Q 103 80 103 86 L 103 116 L 47 116 Z" fill="#f59e0b" />
      <!-- Sinal Positivo (+) -->
      <text x="75" y="99" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#0f172a" text-anchor="middle" dominant-baseline="central">+</text>
      <!-- Sinal Negativo (-) -->
      <text x="75" y="174" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="800" fill="#cbd5e1" text-anchor="middle" dominant-baseline="central">−</text>
    </g>

    <!-- Lâmpada Incandescente à Direita -->
    <g id="bulb">
      <!-- Sombra de base -->
      <ellipse cx="310" cy="202" rx="26" ry="6" fill="#0f172a" opacity="0.1" />
      <!-- Bulbo de vidro transparente -->
      <circle cx="310" cy="112" r="38" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
      <!-- Reflexo do vidro -->
      <path d="M 284 96 A 28 28 0 0 1 304 80" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
      <!-- Hastes internas e filamento (apagado) -->
      <path d="M 300 148 L 300 116 L 305 106 L 310 118 L 315 106 L 320 116 L 320 148" fill="none" stroke="#64748b" stroke-width="2" stroke-linejoin="round" />
      <!-- Base metálica / Rosca -->
      <rect x="294" y="146" width="32" height="26" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2" />
      <line x1="294" y1="155" x2="326" y2="155" stroke="#64748b" stroke-width="2" />
      <line x1="294" y1="163" x2="326" y2="163" stroke="#64748b" stroke-width="2" />
      <!-- Ponta inferior metálica (isolante + contato) -->
      <path d="M 299 172 L 321 172 L 316 182 L 304 182 Z" fill="#1e293b" />
      <circle cx="310" cy="184" r="5" fill="#94a3b8" stroke="#334155" stroke-width="1.5" />
      <!-- Alvo visual sutil indicando área metálica da lâmpada -->
      <circle id="target-ring" cx="310" cy="162" r="24" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,4" />
    </g>

    <!-- Fio Vermelho Flexível -->
    <path id="red-wire" d="" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round" />
    <!-- Ponto de solda no topo da pilha -->
    <circle cx="75" cy="66" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="2" />
  `;

  const wirePath = svg.querySelector('#red-wire');

  const handleG = document.createElementNS(svgNS, 'g');
  handleG.style.cursor = 'grab';
  handleG.innerHTML = `
    <circle cx="0" cy="0" r="28" fill="transparent" />
    <circle cx="0" cy="0" r="21" fill="#ef4444" opacity="0.18" />
    <circle cx="0" cy="0" r="14" fill="#ef4444" stroke="#ffffff" stroke-width="2.5" />
    <circle cx="0" cy="0" r="4" fill="#ffffff" />
  `;
  svg.appendChild(handleG);

  function updateWire(x, y) {
    const ctrlX = (startX + x) * 0.5;
    const ctrlY = Math.min(startY, y) - 35;
    wirePath.setAttribute('d', `M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${x} ${y}`);
    handleG.setAttribute('transform', `translate(${x}, ${y})`);
  }

  const initX = typeof state.wireX === 'number' ? state.wireX : 200;
  const initY = typeof state.wireY === 'number' ? state.wireY : 135;
  updateWire(initX, initY);

  helpers.makeDraggable(handleG, {
    svg: svg,
    bounds: { minX: 40, maxX: 350, minY: 35, maxY: 220 },
    getPos: () => ({
      x: typeof state.wireX === 'number' ? state.wireX : 200,
      y: typeof state.wireY === 'number' ? state.wireY : 135
    }),
    setPos: (x, y) => updateWire(x, y),
    onMove: (pos) => {
      state.wireX = Math.round(pos.x);
      state.wireY = Math.round(pos.y);
      const dist = Math.hypot(pos.x - targetX, pos.y - targetY);
      state.fio_tocando_lampada = dist <= 34;
      state.circuito_fechado = false;
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const dist = Math.hypot(pos.x - targetX, pos.y - targetY);
      if (dist <= 34) {
        helpers.playSound('snap');
        state.wireX = targetX;
        state.wireY = targetY;
        state.fio_tocando_lampada = true;
        updateWire(targetX, targetY);
      } else {
        helpers.playSound('release');
        state.wireX = Math.round(pos.x);
        state.wireY = Math.round(pos.y);
        state.fio_tocando_lampada = false;
      }
      state.circuito_fechado = false;
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.fio_tocando_lampada === true && state.circuito_fechado === false) {
    return {
      isCorrect: true,
      title: 'Contato estabelecido!',
      message: 'Você encostou o fio positivo no contato metálico da lâmpada, mas notou que o filamento permaneceu apagado? Vamos descobrir por que um único fio não basta.'
    };
  }
  return {
    isCorrect: false,
    title: 'Aproxime mais o fio',
    message: 'Leve a ponta do fio vermelho até encostar na parte metálica da lâmpada para checar se a energia consegue alcançá-la.'
  };
}
    },
    {
      stepId: "step-2-anatomia-da-lampada",
      stepType: "hotspot_click",
      title: "Os Dois Portais da Lampada",
      pedagogicalIntent: "Identificar que a lampada possui exatamente dois pontos de contato externos independentes conectados aos dois lados do filamento interno.",
      hook: "Uma lampada esconde dois caminhos secretos para a eletricidade entrar, passar pelo filamento e sair.",
      instruction: "Clique nos dois pontos metalicos da lampada por onde a corrente eletrica precisa passar.",
      fillBlankTarget: "",
      declarativeConfig: {"multiSelect": true, "svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\"><defs><linearGradient id=\"glassGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#e2e8f0\" stop-opacity=\"0.3\"/><stop offset=\"50%\" stop-color=\"#ffffff\" stop-opacity=\"0.7\"/><stop offset=\"100%\" stop-color=\"#cbd5e1\" stop-opacity=\"0.3\"/></linearGradient><linearGradient id=\"metalGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#94a3b8\"/><stop offset=\"50%\" stop-color=\"#f1f5f9\"/><stop offset=\"100%\" stop-color=\"#64748b\"/></linearGradient></defs><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"16\"/><path d=\"M190 120 C190 50, 310 50, 310 120 C310 145, 290 160, 285 180 L215 180 C210 160, 190 145, 190 120 Z\" fill=\"url(#glassGrad)\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M235 180 L235 110 L245 95 L255 110 L255 180\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/><path d=\"M245 95 L255 90 L245 85\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/><path d=\"M215 180 Q210 190 215 198 Q290 198 285 190 L285 180 Z\" fill=\"url(#metalGrad)\" stroke=\"#475569\" stroke-width=\"1.5\"/><path d=\"M215 198 Q210 208 215 216 Q290 216 285 208 L285 198 Z\" fill=\"url(#metalGrad)\" stroke=\"#475569\" stroke-width=\"1.5\"/><path d=\"M215 216 Q210 226 215 234 Q290 234 285 226 L285 216 Z\" fill=\"url(#metalGrad)\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"234\" width=\"60\" height=\"16\" rx=\"3\" fill=\"#020617\" stroke=\"#334155\" stroke-width=\"1\"/><path d=\"M235 250 C235 264, 265 264, 265 250 Z\" fill=\"url(#metalGrad)\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"235\" y1=\"180\" x2=\"220\" y2=\"210\" stroke=\"#38bdf8\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\"/><line x1=\"255\" y1=\"180\" x2=\"250\" y2=\"250\" stroke=\"#38bdf8\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\"/></svg>", "hotspots": [{"id": "vidro_bulbo", "cx": 250, "cy": 110, "label": "Bulbo"}, {"id": "rosca_lateral", "cx": 250, "cy": 205, "label": "Rosca Lateral"}, {"id": "anel_isolante", "cx": 250, "cy": 242, "label": "Faixa Preta"}, {"id": "ponta_inferior", "cx": 250, "cy": 256, "label": "Ponta Inferior"}]},
      initialState: {"selectedHotspots": []},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("hotspot_click", {"multiSelect": true, "svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\"><defs><linearGradient id=\"glassGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#e2e8f0\" stop-opacity=\"0.3\"/><stop offset=\"50%\" stop-color=\"#ffffff\" stop-opacity=\"0.7\"/><stop offset=\"100%\" stop-color=\"#cbd5e1\" stop-opacity=\"0.3\"/></linearGradient><linearGradient id=\"metalGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#94a3b8\"/><stop offset=\"50%\" stop-color=\"#f1f5f9\"/><stop offset=\"100%\" stop-color=\"#64748b\"/></linearGradient></defs><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"16\"/><path d=\"M190 120 C190 50, 310 50, 310 120 C310 145, 290 160, 285 180 L215 180 C210 160, 190 145, 190 120 Z\" fill=\"url(#glassGrad)\" stroke=\"#94a3b8\" stroke-width=\"2\"/><path d=\"M235 180 L235 110 L245 95 L255 110 L255 180\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"1.5\" stroke-dasharray=\"3,3\"/><path d=\"M245 95 L255 90 L245 85\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/><path d=\"M215 180 Q210 190 215 198 Q290 198 285 190 L285 180 Z\" fill=\"url(#metalGrad)\" stroke=\"#475569\" stroke-width=\"1.5\"/><path d=\"M215 198 Q210 208 215 216 Q290 216 285 208 L285 198 Z\" fill=\"url(#metalGrad)\" stroke=\"#475569\" stroke-width=\"1.5\"/><path d=\"M215 216 Q210 226 215 234 Q290 234 285 226 L285 216 Z\" fill=\"url(#metalGrad)\" stroke=\"#475569\" stroke-width=\"1.5\"/><rect x=\"220\" y=\"234\" width=\"60\" height=\"16\" rx=\"3\" fill=\"#020617\" stroke=\"#334155\" stroke-width=\"1\"/><path d=\"M235 250 C235 264, 265 264, 265 250 Z\" fill=\"url(#metalGrad)\" stroke=\"#475569\" stroke-width=\"1.5\"/><line x1=\"235\" y1=\"180\" x2=\"220\" y2=\"210\" stroke=\"#38bdf8\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\"/><line x1=\"255\" y1=\"180\" x2=\"250\" y2=\"250\" stroke=\"#38bdf8\" stroke-width=\"1.5\" stroke-dasharray=\"2,2\"/></svg>", "hotspots": [{"id": "vidro_bulbo", "cx": 250, "cy": 110, "label": "Bulbo"}, {"id": "rosca_lateral", "cx": 250, "cy": 205, "label": "Rosca Lateral"}, {"id": "anel_isolante", "cx": 250, "cy": 242, "label": "Faixa Preta"}, {"id": "ponta_inferior", "cx": 250, "cy": 256, "label": "Ponta Inferior"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  var selected = [];
  if (state && Array.isArray(state.selectedHotspots)) {
    selected = state.selectedHotspots;
  } else if (state && state.selectedHotspot) {
    selected = [state.selectedHotspot];
  }
  if (selected.length === 0) {
    return { isCorrect: false, title: 'Identifique os terminais', message: 'Toque nos pontos da lampada por onde a corrente eletrica entra e sai.' };
  }
  if (selected.indexOf('vidro_bulbo') !== -1) {
    return { isCorrect: false, title: 'Vidro nao conduz', message: 'O vidro serve para proteger o filamento e nao deixa a eletricidade passar. Procure as partes feitas de metal condutor.' };
  }
  if (selected.indexOf('anel_isolante') !== -1) {
    return { isCorrect: false, title: 'Essa faixa escura e uma barreira', message: 'Esse anel escuro e feito de material isolante justamente para impedir que as duas partes metalicas se toquem.' };
  }
  var hasRosca = selected.indexOf('rosca_lateral') !== -1;
  var hasPonta = selected.indexOf('ponta_inferior') !== -1;
  if (hasRosca && hasPonta && selected.length === 2) {
    return { isCorrect: true, title: 'Terminais Encontrados!', message: 'Exato! A rosca metalica na lateral e a ponta metalica no fundo sao os dois portais condutores que levam a corrente ate o filamento.' };
  }
  return { isCorrect: false, title: 'Faltou um ponto metalico', message: 'Lembre-se de que a lampada precisa de dois pontos de contato metalicos separados para fechar o caminho.' };
}
    },
    {
      stepId: "step-3-o-circuito-completo",
      stepType: "svg_interactive",
      title: "Fechando o Caminho",
      pedagogicalIntent: "Deduzir que a corrente eletrica só se movimenta quando existe uma pista continua sem interrupcao ligando os dois polos da pilha aos dois pontos de contato da lampada.",
      hook: "Se a lampada tem dois pontos de contato e a pilha tem dois polos, como juntar tudo para criar luz?",
      instruction: "Conecte os dois fios para ligar os dois polos da pilha aos dois contatos corretos da lampada.",
      fillBlankTarget: "",
      initialState: {"redX": 195, "redY": 85, "blueX": 195, "blueY": 195, "fio_positivo": "solto", "fio_negativo": "solto"},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.style.touchAction = 'none';
  svg.style.overflow = 'visible';

  const posStart = { x: 65, y: 64 };
  const negStart = { x: 65, y: 196 };

  const targets = {
    rosca: { x: 286, y: 148 },
    ponta: { x: 310, y: 188 },
    polo_pos: { x: 65, y: 64 },
    polo_neg: { x: 65, y: 196 }
  };

  svg.innerHTML = `
    <!-- Pilha AA à Esquerda -->
    <g id="battery">
      <rect x="38" y="82" width="54" height="114" rx="8" fill="#0f172a" opacity="0.12" />
      <rect x="53" y="64" width="24" height="14" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2" />
      <rect x="35" y="76" width="60" height="114" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="2.5" />
      <path d="M 37 84 Q 37 78 43 78 L 87 78 Q 93 78 93 84 L 93 114 L 37 114 Z" fill="#f59e0b" />
      <text x="65" y="97" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#0f172a" text-anchor="middle" dominant-baseline="central">+</text>
      <text x="65" y="172" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="800" fill="#cbd5e1" text-anchor="middle" dominant-baseline="central">−</text>
      <rect x="50" y="190" width="30" height="6" rx="2" fill="#94a3b8" stroke="#475569" stroke-width="1.5" />
    </g>

    <!-- Lâmpada Ampliada à Direita -->
    <g id="bulb">
      <!-- Halo sutil de filamento quando circuito fecha (sem cor verde de spoiler) -->
      <circle id="bulb-glow" cx="310" cy="104" r="48" fill="#fef08a" opacity="0" style="transition: opacity 0.25s ease;" />
      <!-- Bulbo -->
      <circle id="bulb-glass" cx="310" cy="104" r="38" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" style="transition: fill 0.25s ease;" />
      <path d="M 284 88 A 28 28 0 0 1 304 72" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
      <!-- Filamento -->
      <path id="bulb-filament" d="M 300 138 L 300 108 L 305 96 L 310 110 L 315 96 L 320 108 L 320 138" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linejoin="round" />
      <!-- Rosca Metálica Lateral -->
      <rect x="292" y="136" width="36" height="28" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2" />
      <line x1="292" y1="145" x2="328" y2="145" stroke="#64748b" stroke-width="2" />
      <line x1="292" y1="154" x2="328" y2="154" stroke="#64748b" stroke-width="2" />
      <!-- Isolante escuro e Ponta Inferior -->
      <path d="M 297 164 L 323 164 L 317 176 L 303 176 Z" fill="#1e293b" />
      <circle cx="310" cy="181" r="7" fill="#94a3b8" stroke="#334155" stroke-width="2" />

      <!-- Zonas de Encaixe Destacadas (Rosca e Ponta) -->
      <circle cx="286" cy="148" r="13" fill="#eff6ff" opacity="0.55" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,3" />
      <circle cx="310" cy="188" r="13" fill="#eff6ff" opacity="0.55" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,3" />
    </g>

    <!-- Fios Flexíveis -->
    <path id="red-wire" d="" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round" />
    <path id="blue-wire" d="" fill="none" stroke="#2563eb" stroke-width="5" stroke-linecap="round" />

    <!-- Terminais fixos na pilha -->
    <circle cx="65" cy="64" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="2" />
    <circle cx="65" cy="196" r="6" fill="#1d4ed8" stroke="#ffffff" stroke-width="2" />
  `;

  const redWire = svg.querySelector('#red-wire');
  const blueWire = svg.querySelector('#blue-wire');
  const bulbGlow = svg.querySelector('#bulb-glow');
  const bulbGlass = svg.querySelector('#bulb-glass');
  const bulbFilament = svg.querySelector('#bulb-filament');

  const redHandle = document.createElementNS(svgNS, 'g');
  redHandle.style.cursor = 'grab';
  redHandle.innerHTML = `
    <circle cx="0" cy="0" r="26" fill="transparent" />
    <circle cx="0" cy="0" r="19" fill="#ef4444" opacity="0.18" />
    <circle cx="0" cy="0" r="13" fill="#ef4444" stroke="#ffffff" stroke-width="2.5" />
    <circle cx="0" cy="0" r="3.5" fill="#ffffff" />
  `;
  svg.appendChild(redHandle);

  const blueHandle = document.createElementNS(svgNS, 'g');
  blueHandle.style.cursor = 'grab';
  blueHandle.innerHTML = `
    <circle cx="0" cy="0" r="26" fill="transparent" />
    <circle cx="0" cy="0" r="19" fill="#2563eb" opacity="0.18" />
    <circle cx="0" cy="0" r="13" fill="#2563eb" stroke="#ffffff" stroke-width="2.5" />
    <circle cx="0" cy="0" r="3.5" fill="#ffffff" />
  `;
  svg.appendChild(blueHandle);

  function detectTarget(x, y, ownPole) {
    if (Math.hypot(x - targets.rosca.x, y - targets.rosca.y) <= 26) return 'rosca';
    if (Math.hypot(x - targets.ponta.x, y - targets.ponta.y) <= 26) return 'ponta';
    if (ownPole !== 'polo_pos' && Math.hypot(x - targets.polo_pos.x, y - targets.polo_pos.y) <= 26) return 'pilha';
    if (ownPole !== 'polo_neg' && Math.hypot(x - targets.polo_neg.x, y - targets.polo_neg.y) <= 26) return 'pilha';
    return 'solto';
  }

  function getSnapCoords(targetName, otherX, otherY) {
    if (targetName === 'rosca') {
      const base = targets.rosca;
      if (Math.hypot(otherX - base.x, otherY - base.y) < 10) {
        return { x: base.x - 10, y: base.y - 8 };
      }
      return { x: base.x, y: base.y };
    }
    if (targetName === 'ponta') {
      const base = targets.ponta;
      if (Math.hypot(otherX - base.x, otherY - base.y) < 10) {
        return { x: base.x - 10, y: base.y + 6 };
      }
      return { x: base.x, y: base.y };
    }
    return null;
  }

  function updateVisuals() {
    const rx = typeof state.redX === 'number' ? state.redX : 195;
    const ry = typeof state.redY === 'number' ? state.redY : 85;
    const bx = typeof state.blueX === 'number' ? state.blueX : 195;
    const by = typeof state.blueY === 'number' ? state.blueY : 195;

    const rCtrlX = (posStart.x + rx) * 0.5;
    const rCtrlY = Math.min(posStart.y, ry) - 28;
    redWire.setAttribute('d', `M ${posStart.x} ${posStart.y} Q ${rCtrlX} ${rCtrlY} ${rx} ${ry}`);
    redHandle.setAttribute('transform', `translate(${rx}, ${ry})`);

    const bCtrlX = (negStart.x + bx) * 0.5;
    const bCtrlY = Math.max(negStart.y, by) + 28;
    blueWire.setAttribute('d', `M ${negStart.x} ${negStart.y} Q ${bCtrlX} ${bCtrlY} ${bx} ${by}`);
    blueHandle.setAttribute('transform', `translate(${bx}, ${by})`);

    const isLit = (state.fio_positivo === 'rosca' && state.fio_negativo === 'ponta') ||
                  (state.fio_positivo === 'ponta' && state.fio_negativo === 'rosca');

    if (isLit) {
      bulbGlow.setAttribute('opacity', '0.55');
      bulbGlass.setAttribute('fill', '#fef9c3');
      bulbFilament.setAttribute('stroke', '#f59e0b');
      bulbFilament.setAttribute('stroke-width', '3');
    } else {
      bulbGlow.setAttribute('opacity', '0');
      bulbGlass.setAttribute('fill', '#f8fafc');
      bulbFilament.setAttribute('stroke', '#64748b');
      bulbFilament.setAttribute('stroke-width', '2.2');
    }
  }

  updateVisuals();

  helpers.makeDraggable(redHandle, {
    svg: svg,
    bounds: { minX: 30, maxX: 350, minY: 25, maxY: 235 },
    getPos: () => ({
      x: typeof state.redX === 'number' ? state.redX : 195,
      y: typeof state.redY === 'number' ? state.redY : 85
    }),
    setPos: (x, y) => {
      state.redX = Math.round(x);
      state.redY = Math.round(y);
      updateVisuals();
    },
    onMove: (pos) => {
      state.redX = Math.round(pos.x);
      state.redY = Math.round(pos.y);
      state.fio_positivo = detectTarget(pos.x, pos.y, 'polo_pos');
      updateVisuals();
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const t = detectTarget(pos.x, pos.y, 'polo_pos');
      state.fio_positivo = t;
      const snap = getSnapCoords(t, state.blueX, state.blueY);
      if (snap) {
        helpers.playSound('snap');
        state.redX = snap.x;
        state.redY = snap.y;
      } else if (t === 'pilha') {
        helpers.playSound('snap');
        state.redX = targets.polo_neg.x;
        state.redY = targets.polo_neg.y;
      } else {
        helpers.playSound('release');
        state.redX = Math.round(pos.x);
        state.redY = Math.round(pos.y);
      }
      updateVisuals();
      onInteract(Object.assign({}, state));
    }
  });

  helpers.makeDraggable(blueHandle, {
    svg: svg,
    bounds: { minX: 30, maxX: 350, minY: 25, maxY: 235 },
    getPos: () => ({
      x: typeof state.blueX === 'number' ? state.blueX : 195,
      y: typeof state.blueY === 'number' ? state.blueY : 195
    }),
    setPos: (x, y) => {
      state.blueX = Math.round(x);
      state.blueY = Math.round(y);
      updateVisuals();
    },
    onMove: (pos) => {
      state.blueX = Math.round(pos.x);
      state.blueY = Math.round(pos.y);
      state.fio_negativo = detectTarget(pos.x, pos.y, 'polo_neg');
      updateVisuals();
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const t = detectTarget(pos.x, pos.y, 'polo_neg');
      state.fio_negativo = t;
      const snap = getSnapCoords(t, state.redX, state.redY);
      if (snap) {
        helpers.playSound('snap');
        state.blueX = snap.x;
        state.blueY = snap.y;
      } else if (t === 'pilha') {
        helpers.playSound('snap');
        state.blueX = targets.polo_pos.x;
        state.blueY = targets.polo_pos.y;
      } else {
        helpers.playSound('release');
        state.blueX = Math.round(pos.x);
        state.blueY = Math.round(pos.y);
      }
      updateVisuals();
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  const fp = state ? state.fio_positivo : 'solto';
  const fn = state ? state.fio_negativo : 'solto';

  if ((fp === 'rosca' && fn === 'ponta') || (fp === 'ponta' && fn === 'rosca')) {
    return {
      isCorrect: true,
      title: 'Circuito fechado!',
      message: 'Excelente! Ao conectar um polo na rosca lateral e o outro na ponta inferior, a corrente elétrica atravessa o filamento e retorna à pilha em um ciclo contínuo.'
    };
  }

  if ((fp === 'rosca' && fn === 'rosca') || (fp === 'ponta' && fn === 'ponta')) {
    return {
      isCorrect: false,
      title: 'Ponto de contato duplicado',
      message: 'Lembre-se de que a corrente precisa entrar por uma porta e sair pela outra. Se os dois fios forem ao mesmo lugar, ela não atravessará o filamento.'
    };
  }

  if (fp === 'pilha' || fn === 'pilha') {
    return {
      isCorrect: false,
      title: 'A lâmpada ficou de fora',
      message: 'O caminho fechou entre a própria pilha, mas a lâmpada precisa fazer parte desse trajeto para receber a corrente.'
    };
  }

  return {
    isCorrect: false,
    title: 'Caminho incompleto',
    message: 'Verifique se ambos os fios estão firme e simultaneamente conectados aos dois terminais metálicos da lâmpada (a rosca lateral e a ponta inferior).'
  };
}
    },
    {
      stepId: "step-4-o-corte-do-caminho",
      stepType: "multiple_choice",
      title: "A Pista Interrompida",
      pedagogicalIntent: "Consolidar que qualquer interrupcao em qualquer ponto do caminho interrompe imediatamente todo o fluxo de corrente no circuito.",
      hook: "Imagine que uma tesoura corte exatamente ao meio o fio azul que volta para o fundo da pilha enquanto a lampada esta acesa.",
      instruction: "O que acontece com o brilho da lampada no exato instante do corte?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "Continua brilhando um pouco mais fraca, pois o fio vermelho ainda envia energia."}, {"id": "opt-2", "text": "Pisca algumas vezes ate gastar a eletricidade que ja estava dentro do filamento."}, {"id": "opt-3", "text": "Ela apaga imediatamente, pois o caminho da corrente foi quebrado."}, {"id": "opt-4", "text": "A eletricidade vaza pela ponta cortada do fio azul como agua de mangueira."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "Continua brilhando um pouco mais fraca, pois o fio vermelho ainda envia energia."}, {"id": "opt-2", "text": "Pisca algumas vezes ate gastar a eletricidade que ja estava dentro do filamento."}, {"id": "opt-3", "text": "Ela apaga imediatamente, pois o caminho da corrente foi quebrado."}, {"id": "opt-4", "text": "A eletricidade vaza pela ponta cortada do fio azul como agua de mangueira."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Escolha uma alternativa', message: 'Selecione o que acontece com a lampada no instante em que o fio e interrompido.' };
  }
  if (state.selectedOption === 'opt-3') {
    return { isCorrect: true, title: 'Caminho Quebrado!', message: 'Perfeito! Sem uma rota fechada e continua de volta a pilha, o movimento das cargas cessa instantaneamente e a lampada se apaga.' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: false, title: 'A energia nao empurra em linha reta', message: 'Ao contrario de um jato de agua aberto, as cargas eletricas nao saem da pilha a menos que haja um retorno livre para o outro polo.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: false, title: 'Nada fica represado no filamento', message: 'A corrente nao se acumula dentro da lampada como agua em um balde; ela precisa estar em fluxo constante para produzir luz.' };
  }
  return { isCorrect: false, title: 'As cargas precisam de caminho', message: 'A corrente eletrica so se desloca quando existe um condutor fechando o circuito. Pense se ela pode simplesmente escorrer pelo ar.' };
}
    },
    {
      stepId: "step-5-o-conceito-de-circuito",
      stepType: "conceptual_screen",
      title: "A Grande Descoberta do Circuito",
      pedagogicalIntent: "Sintetizar o conceito fundamental de circuito eletrico fechado, preparando a base para interruptores, condutores e isolantes nas próximas licoes.",
      hook: "A palavra circuito vem de círculo: uma pista sem comeco solto e sem fim truncado.",
      instruction: "Veja como a corrente viaja em um laco fechado ininterrupto da pilha até a lampada e de volta a pilha.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 300\" width=\"100%\"><defs><filter id=\"glow\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feGaussianBlur stdDeviation=\"6\" result=\"blur\"/><feComposite in=\"SourceGraphic\" in2=\"blur\" operator=\"over\"/></filter><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L8 5 L0 9 z\" fill=\"#06b6d4\"/></marker></defs><rect width=\"500\" height=\"300\" fill=\"#0f172a\" rx=\"16\"/><rect x=\"70\" y=\"105\" width=\"75\" height=\"110\" rx=\"8\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"95\" y=\"93\" width=\"25\" height=\"12\" rx=\"3\" fill=\"#94a3b8\"/><text x=\"107\" y=\"145\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"18\" font-weight=\"bold\">+</text><text x=\"107\" y=\"195\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"22\" font-weight=\"bold\">-</text><path d=\"M107 93 L107 45 Q107 35 120 35 L350 35 Q365 35 365 60 L365 145\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M107 215 L107 265 Q107 275 120 275 L350 275 Q365 275 365 240 L365 210\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"365\" cy=\"145\" r=\"38\" fill=\"#fef08a\" fill-opacity=\"0.3\" filter=\"url(#glow)\"/><circle cx=\"365\" cy=\"145\" r=\"26\" fill=\"#fef9c3\" stroke=\"#f59e0b\" stroke-width=\"2\"/><path d=\"M357 150 L365 136 L373 150\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><rect x=\"353\" y=\"170\" width=\"24\" height=\"22\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"365\" cy=\"196\" r=\"4\" fill=\"#64748b\"/><path d=\"M230 35 L260 35\" fill=\"none\" stroke=\"#06b6d4\" stroke-width=\"2.5\" marker-end=\"url(#arrow)\"/><path d=\"M270 275 L240 275\" fill=\"none\" stroke=\"#06b6d4\" stroke-width=\"2.5\" marker-end=\"url(#arrow)\"/><text x=\"250\" y=\"160\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"15\" font-weight=\"600\">Circuito Fechado</text></svg>", "quote": "A palavra circuito vem de circulo: para a eletricidade trabalhar, o caminho deve formar uma pista completa sem nenhuma interrupcao."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 300\" width=\"100%\"><defs><filter id=\"glow\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feGaussianBlur stdDeviation=\"6\" result=\"blur\"/><feComposite in=\"SourceGraphic\" in2=\"blur\" operator=\"over\"/></filter><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"6\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M0 1 L8 5 L0 9 z\" fill=\"#06b6d4\"/></marker></defs><rect width=\"500\" height=\"300\" fill=\"#0f172a\" rx=\"16\"/><rect x=\"70\" y=\"105\" width=\"75\" height=\"110\" rx=\"8\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"95\" y=\"93\" width=\"25\" height=\"12\" rx=\"3\" fill=\"#94a3b8\"/><text x=\"107\" y=\"145\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"18\" font-weight=\"bold\">+</text><text x=\"107\" y=\"195\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"22\" font-weight=\"bold\">-</text><path d=\"M107 93 L107 45 Q107 35 120 35 L350 35 Q365 35 365 60 L365 145\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M107 215 L107 265 Q107 275 120 275 L350 275 Q365 275 365 240 L365 210\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"365\" cy=\"145\" r=\"38\" fill=\"#fef08a\" fill-opacity=\"0.3\" filter=\"url(#glow)\"/><circle cx=\"365\" cy=\"145\" r=\"26\" fill=\"#fef9c3\" stroke=\"#f59e0b\" stroke-width=\"2\"/><path d=\"M357 150 L365 136 L373 150\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/><rect x=\"353\" y=\"170\" width=\"24\" height=\"22\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.5\"/><circle cx=\"365\" cy=\"196\" r=\"4\" fill=\"#64748b\"/><path d=\"M230 35 L260 35\" fill=\"none\" stroke=\"#06b6d4\" stroke-width=\"2.5\" marker-end=\"url(#arrow)\"/><path d=\"M270 275 L240 275\" fill=\"none\" stroke=\"#06b6d4\" stroke-width=\"2.5\" marker-end=\"url(#arrow)\"/><text x=\"250\" y=\"160\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-size=\"15\" font-weight=\"600\">Circuito Fechado</text></svg>", "quote": "A palavra circuito vem de circulo: para a eletricidade trabalhar, o caminho deve formar uma pista completa sem nenhuma interrupcao."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return { isCorrect: true, title: 'Laco Fechado Compreendido!', message: 'Voce descobriu a regra de ouro de toda a eletricidade: a corrente so flui quando existe uma pista continua de ida e volta.' };
}
    }
  ]
};
