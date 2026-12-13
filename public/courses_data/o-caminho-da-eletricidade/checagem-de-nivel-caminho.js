/**
 * Módulo de Lição Interativa: Desafio Final: O Mestre dos Circuitos
 * Curso: o-caminho-da-eletricidade
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-caminho-da-eletricidade",
  lessonId: "checagem-de-nivel-caminho",
  title: "Desafio Final: O Mestre dos Circuitos",
  description: "Resolva desafios práticos de montagem e encontre falhas em circuitos virtuais para provar seu domínio sobre o caminho da eletricidade.",
  steps: [
    {
      stepId: "step-1-montagem-fundamental",
      stepType: "svg_interactive",
      title: "A Primeira Conexão",
      pedagogicalIntent: "Consolidar a percepção de que a corrente exige um laço contínuo conectando os dois polos da pilha aos dois pontos de contato da lâmpada (rosca e base metálica).",
      hook: "Uma lâmpada apagada é uma pilha cheia de energia: você consegue criar o caminho exato para acender a luz?",
      instruction: "Arraste as pontas soltas dos fios até os pontos corretos da lâmpada e da pilha para fechar o circuito.",
      fillBlankTarget: "",
      initialState: {"redEnd": {"x": 230, "y": 65, "snappedTo": null}, "blueEnd": {"x": 230, "y": 235, "snappedTo": null}},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 420 280');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  if (!state.redEnd) state.redEnd = { x: 230, y: 65, snappedTo: null };
  if (!state.blueEnd) state.blueEnd = { x: 230, y: 235, snappedTo: null };

  const targets = [
    { id: 'rosca', x: 300, y: 175 },
    { id: 'base', x: 330, y: 215 },
    { id: 'vidro', x: 330, y: 105 },
    { id: 'pos', x: 90, y: 74 },
    { id: 'neg', x: 90, y: 218 }
  ];

  // --- PILHA (Esquerda) ---
  const batteryG = document.createElementNS(svgNS, 'g');
  // Sombra da pilha
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '56'); batShadow.setAttribute('y', '91');
  batShadow.setAttribute('width', '68'); batShadow.setAttribute('height', '128');
  batShadow.setAttribute('rx', '8'); batShadow.setAttribute('fill', '#0f172a');
  batteryG.appendChild(batShadow);

  // Pino positivo superior
  const posCap = document.createElementNS(svgNS, 'rect');
  posCap.setAttribute('x', '76'); posCap.setAttribute('y', '72');
  posCap.setAttribute('width', '28'); posCap.setAttribute('height', '16');
  posCap.setAttribute('rx', '4'); posCap.setAttribute('fill', '#cbd5e1');
  posCap.setAttribute('stroke', '#475569'); posCap.setAttribute('stroke-width', '2');
  batteryG.appendChild(posCap);

  // Corpo da pilha (metade superior dourada/âmbar, inferior escura)
  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '56'); batBody.setAttribute('y', '85');
  batBody.setAttribute('width', '68'); batBody.setAttribute('height', '128');
  batBody.setAttribute('rx', '8'); batBody.setAttribute('fill', '#1e293b');
  batBody.setAttribute('stroke', '#334155'); batBody.setAttribute('stroke-width', '2');
  batteryG.appendChild(batBody);

  const batTop = document.createElementNS(svgNS, 'path');
  batTop.setAttribute('d', 'M 56 93 Q 56 85 64 85 L 116 85 Q 124 85 124 93 L 124 130 L 56 130 Z');
  batTop.setAttribute('fill', '#f59e0b');
  batteryG.appendChild(batTop);

  // Base negativa metálica
  const negBase = document.createElementNS(svgNS, 'rect');
  negBase.setAttribute('x', '62'); negBase.setAttribute('y', '211');
  negBase.setAttribute('width', '56'); negBase.setAttribute('height', '8');
  negBase.setAttribute('rx', '3'); negBase.setAttribute('fill', '#cbd5e1');
  negBase.setAttribute('stroke', '#475569'); negBase.setAttribute('stroke-width', '1.5');
  batteryG.appendChild(negBase);

  // Símbolos + e -
  const plusTxt = document.createElementNS(svgNS, 'text');
  plusTxt.setAttribute('x', '90'); plusTxt.setAttribute('y', '108');
  plusTxt.setAttribute('fill', '#0f172a'); plusTxt.setAttribute('font-size', '24');
  plusTxt.setAttribute('font-weight', '700'); plusTxt.setAttribute('text-anchor', 'middle');
  plusTxt.setAttribute('dominant-baseline', 'central');
  plusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  plusTxt.textContent = '+';
  batteryG.appendChild(plusTxt);

  const minusTxt = document.createElementNS(svgNS, 'text');
  minusTxt.setAttribute('x', '90'); minusTxt.setAttribute('y', '188');
  minusTxt.setAttribute('fill', '#f8fafc'); minusTxt.setAttribute('font-size', '26');
  minusTxt.setAttribute('font-weight', '700'); minusTxt.setAttribute('text-anchor', 'middle');
  minusTxt.setAttribute('dominant-baseline', 'central');
  minusTxt.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
  minusTxt.textContent = '−';
  batteryG.appendChild(minusTxt);

  svg.appendChild(batteryG);

  // --- LÂMPADA (Direita) ---
  const bulbG = document.createElementNS(svgNS, 'g');

  // Halo de luz (visível mas sem spoiler verde, apenas acende a lâmpada fisicamente quando o circuito fecha)
  const glowHalo = document.createElementNS(svgNS, 'circle');
  glowHalo.setAttribute('cx', '330'); glowHalo.setAttribute('cy', '105');
  glowHalo.setAttribute('r', '58'); glowHalo.setAttribute('fill', '#fde047');
  glowHalo.setAttribute('opacity', '0');
  bulbG.appendChild(glowHalo);

  // Base de chumbo inferior (Terminal 2)
  const leadBase = document.createElementNS(svgNS, 'path');
  leadBase.setAttribute('d', 'M 314 198 L 346 198 L 338 216 L 322 216 Z');
  leadBase.setAttribute('fill', '#334155');
  leadBase.setAttribute('stroke', '#0f172a'); leadBase.setAttribute('stroke-width', '2');
  bulbG.appendChild(leadBase);

  const leadTip = document.createElementNS(svgNS, 'circle');
  leadTip.setAttribute('cx', '330'); leadTip.setAttribute('cy', '215');
  leadTip.setAttribute('r', '7'); leadTip.setAttribute('fill', '#94a3b8');
  leadTip.setAttribute('stroke', '#1e293b'); leadTip.setAttribute('stroke-width', '2');
  bulbG.appendChild(leadTip);

  // Rosca metálica cinza (Terminal 1)
  const threadRect = document.createElementNS(svgNS, 'rect');
  threadRect.setAttribute('x', '306'); threadRect.setAttribute('y', '154');
  threadRect.setAttribute('width', '48'); threadRect.setAttribute('height', '44');
  threadRect.setAttribute('rx', '6'); threadRect.setAttribute('fill', '#cbd5e1');
  threadRect.setAttribute('stroke', '#475569'); threadRect.setAttribute('stroke-width', '2');
  bulbG.appendChild(threadRect);

  // Sulcos da rosca
  [165, 176, 187].forEach(yPos => {
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', '306'); line.setAttribute('y1', yPos);
    line.setAttribute('x2', '354'); line.setAttribute('y2', yPos);
    line.setAttribute('stroke', '#64748b'); line.setAttribute('stroke-width', '2');
    bulbG.appendChild(line);
  });

  // Ponto de contato lateral da rosca
  const threadContact = document.createElementNS(svgNS, 'circle');
  threadContact.setAttribute('cx', '304'); threadContact.setAttribute('cy', '175');
  threadContact.setAttribute('r', '6'); threadContact.setAttribute('fill', '#94a3b8');
  threadContact.setAttribute('stroke', '#334155'); threadContact.setAttribute('stroke-width', '2');
  bulbG.appendChild(threadContact);

  // Bulbo de vidro
  const glassBulb = document.createElementNS(svgNS, 'path');
  glassBulb.setAttribute('d', 'M 308 154 C 292 138, 282 115, 290 88 C 298 62, 362 62, 370 88 C 378 115, 368 138, 352 154 Z');
  glassBulb.setAttribute('fill', '#eff6ff');
  glassBulb.setAttribute('fill-opacity', '0.65');
  glassBulb.setAttribute('stroke', '#94a3b8'); glassBulb.setAttribute('stroke-width', '2.5');
  bulbG.appendChild(glassBulb);

  // Hastes internas e filamento
  const stemLeft = document.createElementNS(svgNS, 'line');
  stemLeft.setAttribute('x1', '320'); stemLeft.setAttribute('y1', '154');
  stemLeft.setAttribute('x2', '316'); stemLeft.setAttribute('y2', '110');
  stemLeft.setAttribute('stroke', '#64748b'); stemLeft.setAttribute('stroke-width', '2');
  bulbG.appendChild(stemLeft);

  const stemRight = document.createElementNS(svgNS, 'line');
  stemRight.setAttribute('x1', '340'); stemRight.setAttribute('y1', '154');
  stemRight.setAttribute('x2', '344'); stemRight.setAttribute('y2', '110');
  stemRight.setAttribute('stroke', '#64748b'); stemRight.setAttribute('stroke-width', '2');
  bulbG.appendChild(stemRight);

  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 316 110 C 318 90, 325 90, 330 102 C 335 90, 342 90, 344 110');
  filament.setAttribute('fill', 'none');
  filament.setAttribute('stroke', '#475569'); filament.setAttribute('stroke-width', '2.5');
  bulbG.appendChild(filament);

  svg.appendChild(bulbG);

  // --- FIOS FLEXÍVEIS ---
  const redWire = document.createElementNS(svgNS, 'path');
  redWire.setAttribute('fill', 'none');
  redWire.setAttribute('stroke', '#ef4444');
  redWire.setAttribute('stroke-width', '5');
  redWire.setAttribute('stroke-linecap', 'round');
  svg.appendChild(redWire);

  const blueWire = document.createElementNS(svgNS, 'path');
  blueWire.setAttribute('fill', 'none');
  blueWire.setAttribute('stroke', '#2563eb');
  blueWire.setAttribute('stroke-width', '5');
  blueWire.setAttribute('stroke-linecap', 'round');
  svg.appendChild(blueWire);

  // Pontos de origem dos fios na pilha
  const redOrigin = document.createElementNS(svgNS, 'circle');
  redOrigin.setAttribute('cx', '90'); redOrigin.setAttribute('cy', '74');
  redOrigin.setAttribute('r', '6'); redOrigin.setAttribute('fill', '#ef4444');
  redOrigin.setAttribute('stroke', '#ffffff'); redOrigin.setAttribute('stroke-width', '2');
  svg.appendChild(redOrigin);

  const blueOrigin = document.createElementNS(svgNS, 'circle');
  blueOrigin.setAttribute('cx', '90'); blueOrigin.setAttribute('cy', '218');
  blueOrigin.setAttribute('r', '6'); blueOrigin.setAttribute('fill', '#2563eb');
  blueOrigin.setAttribute('stroke', '#ffffff'); blueOrigin.setAttribute('stroke-width', '2');
  svg.appendChild(blueOrigin);

  // Alças arrastáveis
  function createHandle(color) {
    const g = document.createElementNS(svgNS, 'g');
    g.style.cursor = 'grab';
    const touch = document.createElementNS(svgNS, 'circle');
    touch.setAttribute('r', '28'); touch.setAttribute('fill', 'transparent');
    g.appendChild(touch);

    const halo = document.createElementNS(svgNS, 'circle');
    halo.setAttribute('r', '20'); halo.setAttribute('fill', color); halo.setAttribute('opacity', '0.18');
    g.appendChild(halo);

    const vis = document.createElementNS(svgNS, 'circle');
    vis.setAttribute('r', '14'); vis.setAttribute('fill', color);
    vis.setAttribute('stroke', '#ffffff'); vis.setAttribute('stroke-width', '2.5');
    g.appendChild(vis);

    const tip = document.createElementNS(svgNS, 'circle');
    tip.setAttribute('r', '4'); tip.setAttribute('fill', '#f8fafc');
    g.appendChild(tip);

    svg.appendChild(g);
    return g;
  }

  const redHandle = createHandle('#ef4444');
  const blueHandle = createHandle('#2563eb');

  function updateWires() {
    const rx = state.redEnd.x;
    const ry = state.redEnd.y;
    const rMidX = (90 + rx) / 2;
    const rMidY = Math.min(74, ry) - 35;
    redWire.setAttribute('d', 'M 90 74 Q ' + rMidX + ' ' + rMidY + ' ' + rx + ' ' + ry);
    redHandle.setAttribute('transform', 'translate(' + rx + ',' + ry + ')');

    const bx = state.blueEnd.x;
    const by = state.blueEnd.y;
    const bMidX = (90 + bx) / 2;
    const bMidY = Math.max(218, by) + 35;
    blueWire.setAttribute('d', 'M 90 218 Q ' + bMidX + ' ' + bMidY + ' ' + bx + ' ' + by);
    blueHandle.setAttribute('transform', 'translate(' + bx + ',' + by + ')');

    const s1 = state.redEnd.snappedTo;
    const s2 = state.blueEnd.snappedTo;
    const isClosed = (s1 === 'rosca' && s2 === 'base') || (s1 === 'base' && s2 === 'rosca');

    if (isClosed) {
      glowHalo.setAttribute('opacity', '0.35');
      glassBulb.setAttribute('fill', '#fef08a');
      glassBulb.setAttribute('fill-opacity', '0.85');
      filament.setAttribute('stroke', '#f59e0b');
      filament.setAttribute('stroke-width', '3.5');
    } else {
      glowHalo.setAttribute('opacity', '0');
      glassBulb.setAttribute('fill', '#eff6ff');
      glassBulb.setAttribute('fill-opacity', '0.65');
      filament.setAttribute('stroke', '#475569');
      filament.setAttribute('stroke-width', '2.5');
    }
  }

  function findNearestTarget(x, y) {
    let best = null;
    let minDist = 34;
    targets.forEach(t => {
      const d = Math.hypot(x - t.x, y - t.y);
      if (d < minDist) {
        minDist = d;
        best = t;
      }
    });
    return best;
  }

  helpers.makeDraggable(redHandle, {
    svg: svg,
    bounds: { minX: 40, maxX: 390, minY: 30, maxY: 250 },
    getPos: () => ({ x: state.redEnd.x, y: state.redEnd.y }),
    setPos: (x, y) => {
      state.redEnd.x = x;
      state.redEnd.y = y;
      updateWires();
    },
    onMove: (pos) => {
      state.redEnd.x = pos.x;
      state.redEnd.y = pos.y;
      state.redEnd.snappedTo = null;
      updateWires();
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const snap = findNearestTarget(pos.x, pos.y);
      if (snap) {
        state.redEnd.x = snap.x;
        state.redEnd.y = snap.y;
        state.redEnd.snappedTo = snap.id;
        helpers.playSound('snap');
      } else {
        state.redEnd.x = pos.x;
        state.redEnd.y = pos.y;
        state.redEnd.snappedTo = null;
        helpers.playSound('release');
      }
      updateWires();
      onInteract(Object.assign({}, state));
    }
  });

  helpers.makeDraggable(blueHandle, {
    svg: svg,
    bounds: { minX: 40, maxX: 390, minY: 30, maxY: 250 },
    getPos: () => ({ x: state.blueEnd.x, y: state.blueEnd.y }),
    setPos: (x, y) => {
      state.blueEnd.x = x;
      state.blueEnd.y = y;
      updateWires();
    },
    onMove: (pos) => {
      state.blueEnd.x = pos.x;
      state.blueEnd.y = pos.y;
      state.blueEnd.snappedTo = null;
      updateWires();
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const snap = findNearestTarget(pos.x, pos.y);
      if (snap) {
        state.blueEnd.x = snap.x;
        state.blueEnd.y = snap.y;
        state.blueEnd.snappedTo = snap.id;
        helpers.playSound('snap');
      } else {
        state.blueEnd.x = pos.x;
        state.blueEnd.y = pos.y;
        state.blueEnd.snappedTo = null;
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
  if (!state || !state.redEnd || !state.blueEnd) {
    return { isCorrect: false, title: 'Fios Soltos', message: 'Arraste as pontas dos dois fios até os contatos metálicos da lâmpada.' };
  }
  const s1 = state.redEnd.snappedTo;
  const s2 = state.blueEnd.snappedTo;

  if ((s1 === 'rosca' && s2 === 'base') || (s1 === 'base' && s2 === 'rosca')) {
    return {
      isCorrect: true,
      title: 'Circuito Fechado',
      message: 'Excelente! Ao conectar um polo na rosca metálica e o outro na base inferior, a corrente elétrica atravessa o filamento e retorna à pilha em um caminho contínuo.'
    };
  }

  if (s1 === 'pos' || s1 === 'neg' || s2 === 'pos' || s2 === 'neg') {
    return {
      isCorrect: false,
      title: 'Origem e Destino',
      message: 'A eletricidade precisa fluir de um polo até a lâmpada e retornar ao outro polo. Ligar os fios de volta na própria pilha cria um caminho sem passar pela lâmpada.'
    };
  }

  if (s1 === 'vidro' || s2 === 'vidro' || (s1 && s1 === s2)) {
    return {
      isCorrect: false,
      title: 'Onde a Corrente Deve Entrar e Sair?',
      message: 'Observe com atenção a estrutura da lâmpada: o vidro não deixa a corrente passar, e o filamento precisa receber a eletricidade por uma ponta metálica e deixá-la sair pela outra.'
    };
  }

  return {
    isCorrect: false,
    title: 'Conexão Incompleta',
    message: 'Encoste as duas pontas móveis dos fios nos dois terminais metálicos diferentes da lâmpada (a rosca lateral e a ponta inferior).'
  };
}
    },
    {
      stepId: "step-2-encontre-a-falha",
      stepType: "hotspot_click",
      title: "Onde Está o Erro?",
      pedagogicalIntent: "Desenvolver a capacidade de diagnóstico visual ao localizar interrupções sutis em circuitos elétricos montados incorretamente.",
      hook: "Às vezes, tudo parece conectado, mas um detalhe invisível a uma olhada rápida quebra todo o fluxo.",
      instruction: "Examine a montagem na bancada e clique exatamente no ponto que está impedindo a lâmpada de acender.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\"><rect x=\"10\" y=\"260\" width=\"480\" height=\"45\" rx=\"6\" fill=\"#e2e8f0\"/><rect x=\"70\" y=\"110\" width=\"65\" height=\"130\" rx=\"8\" fill=\"#334155\"/><rect x=\"88\" y=\"96\" width=\"28\" height=\"15\" rx=\"3\" fill=\"#94a3b8\"/><text x=\"102\" y=\"135\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"18\" font-weight=\"800\">+</text><text x=\"102\" y=\"225\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"20\" font-weight=\"800\">-</text><path d=\"M 102 240 L 102 280 L 370 280 L 370 225\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M 102 96 L 102 50 L 370 50 L 370 120\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"370\" cy=\"130\" r=\"38\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"3\" opacity=\"0.85\"/><path d=\"M 355 150 L 365 125 L 375 125 L 385 150\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"354\" y=\"168\" width=\"32\" height=\"36\" rx=\"4\" fill=\"#94a3b8\"/><line x1=\"354\" y1=\"178\" x2=\"386\" y2=\"178\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"354\" y1=\"188\" x2=\"386\" y2=\"188\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"354\" y1=\"198\" x2=\"386\" y2=\"198\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 360 204 C 360 216 380 216 380 204 Z\" fill=\"#475569\"/><text x=\"250\" y=\"308\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"13\" font-weight=\"600\">Bancada de Testes</text></svg>", "hotspots": [{"id": "hotspot_polo_pilha", "cx": 102, "cy": 88, "label": "1"}, {"id": "hotspot_fio_no_vidro", "cx": 370, "cy": 115, "label": "2"}, {"id": "hotspot_rosca_lampada", "cx": 370, "cy": 188, "label": "3"}]},
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("hotspot_click", {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\"><rect x=\"10\" y=\"260\" width=\"480\" height=\"45\" rx=\"6\" fill=\"#e2e8f0\"/><rect x=\"70\" y=\"110\" width=\"65\" height=\"130\" rx=\"8\" fill=\"#334155\"/><rect x=\"88\" y=\"96\" width=\"28\" height=\"15\" rx=\"3\" fill=\"#94a3b8\"/><text x=\"102\" y=\"135\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"18\" font-weight=\"800\">+</text><text x=\"102\" y=\"225\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"20\" font-weight=\"800\">-</text><path d=\"M 102 240 L 102 280 L 370 280 L 370 225\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M 102 96 L 102 50 L 370 50 L 370 120\" fill=\"none\" stroke=\"#e11d48\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"370\" cy=\"130\" r=\"38\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"3\" opacity=\"0.85\"/><path d=\"M 355 150 L 365 125 L 375 125 L 385 150\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"354\" y=\"168\" width=\"32\" height=\"36\" rx=\"4\" fill=\"#94a3b8\"/><line x1=\"354\" y1=\"178\" x2=\"386\" y2=\"178\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"354\" y1=\"188\" x2=\"386\" y2=\"188\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"354\" y1=\"198\" x2=\"386\" y2=\"198\" stroke=\"#475569\" stroke-width=\"2\"/><path d=\"M 360 204 C 360 216 380 216 380 204 Z\" fill=\"#475569\"/><text x=\"250\" y=\"308\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"13\" font-weight=\"600\">Bancada de Testes</text></svg>", "hotspots": [{"id": "hotspot_polo_pilha", "cx": 102, "cy": 88, "label": "1"}, {"id": "hotspot_fio_no_vidro", "cx": 370, "cy": 115, "label": "2"}, {"id": "hotspot_rosca_lampada", "cx": 370, "cy": 188, "label": "3"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedHotspot) {
    return { isCorrect: false, title: 'Selecione um Ponto', message: 'Toque no ponto do circuito onde você desconfia que está o problema.' };
  }
  if (state.selectedHotspot === 'hotspot_fio_no_vidro') {
    return { isCorrect: true, title: 'Falha Encontrada!', message: 'Exato! O vidro do bulbo é um isolante elétrico. Para fechar o circuito e acender a lâmpada, o fio precisa tocar na base metálica de chumbo ou na rosca, nunca no vidro.' };
  }
  if (state.selectedHotspot === 'hotspot_polo_pilha') {
    return { isCorrect: false, title: 'Essa Conexão Funciona', message: 'Ali o fio metálico está em contato direto com o polo condutor da pilha. A interrupção está em outro lugar onde o material bloqueia a passagem.' };
  }
  if (state.selectedHotspot === 'hotspot_rosca_lampada') {
    return { isCorrect: false, title: 'Contato Firme', message: 'A rosca metálica é feita de metal condutor e está recebendo o fio perfeitamente. O problema está na ponta do outro fio.' };
  }
  return { isCorrect: false, title: 'Tente Outro Ponto', message: 'Examine com cuidado os pontos de contato entre os fios e as partes condutoras dos componentes.' };
}
    },
    {
      stepId: "step-3-condutores-e-isolantes",
      stepType: "categorize_buckets",
      title: "Quem Deixa Passar?",
      pedagogicalIntent: "Classificar materiais do dia a dia de acordo com sua capacidade de permitir ou impedir a circulação da corrente elétrica em um circuito.",
      hook: "Nem tudo que conduz eletricidade parece um fio tradicional, e nem todo objeto sólido deixa a corrente passar.",
      instruction: "Separe os objetos nas caixas corretas de acordo com o que acontece quando eles são colocados no meio do circuito.",
      fillBlankTarget: "",
      declarativeConfig: {"buckets": [{"id": "passa", "title": "Deixa a Corrente Passar (Condutores)"}, {"id": "bloqueia", "title": "Bloqueia a Corrente (Isolantes)"}], "items": [{"id": "clipe_aco", "label": "Clipe de Aço"}, {"id": "grafite_lapis", "label": "Grafite de Lápis"}, {"id": "borracha_escolar", "label": "Borracha Escolar"}, {"id": "fita_plastica", "label": "Fita Plástica"}]},
      initialState: {"buckets": {"passa": [], "bloqueia": []}},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("categorize_buckets", {"buckets": [{"id": "passa", "title": "Deixa a Corrente Passar (Condutores)"}, {"id": "bloqueia", "title": "Bloqueia a Corrente (Isolantes)"}], "items": [{"id": "clipe_aco", "label": "Clipe de Aço"}, {"id": "grafite_lapis", "label": "Grafite de Lápis"}, {"id": "borracha_escolar", "label": "Borracha Escolar"}, {"id": "fita_plastica", "label": "Fita Plástica"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  var b = (state && state.buckets) ? state.buckets : {};
  var passa = new Set(b.passa || []);
  var bloqueia = new Set(b.bloqueia || []);
  if (passa.size + bloqueia.size < 4) {
    return { isCorrect: false, title: 'Classifique Todos os Itens', message: 'Arraste os quatro materiais para as caixas correspondentes antes de verificar.' };
  }
  if (bloqueia.has('grafite_lapis')) {
    return { isCorrect: false, title: 'Uma Surpresa no Estojo', message: 'Embora o grafite pareça com carvão, ele possui partículas livres que permitem o transporte de eletricidade, fechando circuitos perfeitamente.' };
  }
  if (passa.has('borracha_escolar')) {
    return { isCorrect: false, title: 'Segurança em Primeiro Lugar', message: 'Lembre-se dos motivos de usarmos luvas ou cabos emborrachados: esse material segura a corrente e impede qualquer fluxo elétrico.' };
  }
  if (passa.has('fita_plastica')) {
    return { isCorrect: false, title: 'Pense no Plástico', message: 'Fitas plásticas são usadas para encapar fios justamente porque impedem a passagem de corrente elétrica.' };
  }
  if (bloqueia.has('clipe_aco')) {
    return { isCorrect: false, title: 'Metais em Ação', message: 'O aço é um metal condutor e deixa a corrente passar com grande facilidade.' };
  }
  if (passa.has('clipe_aco') && passa.has('grafite_lapis') && bloqueia.has('borracha_escolar') && bloqueia.has('fita_plastica')) {
    return { isCorrect: true, title: 'Separação Precisa!', message: 'Perfeito! Metais e grafite oferecem livre passagem para os elétrons, enquanto plásticos e borrachas bloqueiam totalmente a corrente.' };
  }
  return { isCorrect: false, title: 'Revise as Escolhas', message: 'Pense em quais materiais costumam ser usados para conduzir ou proteger contra choques.' };
}
    },
    {
      stepId: "step-4-o-perigo-do-atalho",
      stepType: "multiple_choice",
      title: "O Mistério da Lâmpada que Apagou",
      pedagogicalIntent: "Identificar a causa física de um curto-circuito, compreendendo que a corrente escolhe o caminho de menor esforço quando existe uma conexão direta entre polos.",
      hook: "Um aluno ligou uma lâmpada certinho na pilha. Depois, pegou um fio extra e encostou direto do polo positivo ao negativo. A lâmpada apagou na hora!",
      instruction: "Por que a lâmpada parou de brilhar assim que o novo fio direto foi adicionado?",
      fillBlankTarget: "",
      declarativeConfig: {"options": [{"id": "opt-1", "text": "A pilha inverteu seus polos e passou a sugar a luz da lâmpada."}, {"id": "opt-2", "text": "A eletricidade pegou o atalho livre do fio extra, desviando quase toda a corrente da lâmpada."}, {"id": "opt-3", "text": "A lâmpada queimou na mesma hora porque recebeu corrente em excesso."}, {"id": "opt-4", "text": "O circuito abriu porque o fio extra cortou a circulação interna da pilha."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"options": [{"id": "opt-1", "text": "A pilha inverteu seus polos e passou a sugar a luz da lâmpada."}, {"id": "opt-2", "text": "A eletricidade pegou o atalho livre do fio extra, desviando quase toda a corrente da lâmpada."}, {"id": "opt-3", "text": "A lâmpada queimou na mesma hora porque recebeu corrente em excesso."}, {"id": "opt-4", "text": "O circuito abriu porque o fio extra cortou a circulação interna da pilha."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma Alternativa', message: 'Escolha a opção que explica o que realmente aconteceu no circuito.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: true, title: 'Compreensão Certeira!', message: 'Exato! A corrente segue o caminho com menor resistência. Esse atalho direto entre os polos desvia toda a energia e é o que chamamos de curto-circuito.' };
  }
  if (state.selectedOption === 'opt-3') {
    return { isCorrect: false, title: 'A Lâmpada Continua Intacta', message: 'Se retirarmos o fio de atalho, a lâmpada volta a acender imediatamente. A corrente não entrou nela; ela simplesmente escapou pelo caminho mais fácil.' };
  }
  if (state.selectedOption === 'opt-4') {
    return { isCorrect: false, title: 'Fechado Até Demais', message: 'O circuito não abriu; pelo contrário, foi criado um laço direto tão desimpedido entre os polos que uma quantidade enorme de corrente começou a circular sem passar pelo aparelho.' };
  }
  return { isCorrect: false, title: 'Observe o Desvio', message: 'A eletricidade sempre prefere o caminho com menor oposição para circular.' };
}
    },
    {
      stepId: "step-5-consertando-o-circuito",
      stepType: "svg_interactive",
      title: "Oficina de Reparos",
      pedagogicalIntent: "Restaurar a integridade de um circuito interrompido reposicionando componentes móveis para criar um laço funcional comandado por interruptor.",
      hook: "Este painel de iluminação tem um interruptor basculante é uma fiação confusa. A lâmpada precisa acender sob o seu comando.",
      instruction: "Arraste a lâmina do interruptor para fechar a abertura e reconecte o terminal solto na base metálica da lâmpada.",
      fillBlankTarget: "",
      initialState: {"switchAngle": 35, "chave_fechada": false, "wireEnd": {"x": 245, "y": 225}, "fio_solto_conectado": null},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 420 280');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  if (typeof state.switchAngle !== 'number') state.switchAngle = 35;
  if (!state.wireEnd) state.wireEnd = { x: 245, y: 225 };

  // --- PILHA (Esquerda) ---
  const batteryG = document.createElementNS(svgNS, 'g');
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '48'); batShadow.setAttribute('y', '96');
  batShadow.setAttribute('width', '56'); batShadow.setAttribute('height', '114');
  batShadow.setAttribute('rx', '8'); batShadow.setAttribute('fill', '#0f172a');
  batteryG.appendChild(batShadow);

  const posCap = document.createElementNS(svgNS, 'rect');
  posCap.setAttribute('x', '64'); posCap.setAttribute('y', '78');
  posCap.setAttribute('width', '24'); posCap.setAttribute('height', '14');
  posCap.setAttribute('rx', '3'); posCap.setAttribute('fill', '#cbd5e1');
  posCap.setAttribute('stroke', '#475569'); posCap.setAttribute('stroke-width', '2');
  batteryG.appendChild(posCap);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '48'); batBody.setAttribute('y', '90');
  batBody.setAttribute('width', '56'); batBody.setAttribute('height', '114');
  batBody.setAttribute('rx', '8'); batBody.setAttribute('fill', '#1e293b');
  batBody.setAttribute('stroke', '#334155'); batBody.setAttribute('stroke-width', '2');
  batteryG.appendChild(batBody);

  const batTop = document.createElementNS(svgNS, 'path');
  batTop.setAttribute('d', 'M 48 98 Q 48 90 56 90 L 96 90 Q 104 90 104 98 L 104 130 L 48 130 Z');
  batTop.setAttribute('fill', '#f59e0b');
  batteryG.appendChild(batTop);

  const negBase = document.createElementNS(svgNS, 'rect');
  negBase.setAttribute('x', '54'); negBase.setAttribute('y', '202');
  negBase.setAttribute('width', '44'); negBase.setAttribute('height', '8');
  negBase.setAttribute('rx', '3'); negBase.setAttribute('fill', '#cbd5e1');
  negBase.setAttribute('stroke', '#475569'); negBase.setAttribute('stroke-width', '1.5');
  batteryG.appendChild(negBase);

  const plusTxt = document.createElementNS(svgNS, 'text');
  plusTxt.setAttribute('x', '76'); plusTxt.setAttribute('y', '110');
  plusTxt.setAttribute('fill', '#0f172a'); plusTxt.setAttribute('font-size', '22');
  plusTxt.setAttribute('font-weight', '700'); plusTxt.setAttribute('text-anchor', 'middle');
  plusTxt.setAttribute('dominant-baseline', 'central');
  plusTxt.textContent = '+';
  batteryG.appendChild(plusTxt);

  const minusTxt = document.createElementNS(svgNS, 'text');
  minusTxt.setAttribute('x', '76'); minusTxt.setAttribute('y', '180');
  minusTxt.setAttribute('fill', '#f8fafc'); minusTxt.setAttribute('font-size', '24');
  minusTxt.setAttribute('font-weight', '700'); minusTxt.setAttribute('text-anchor', 'middle');
  minusTxt.setAttribute('dominant-baseline', 'central');
  minusTxt.textContent = '−';
  batteryG.appendChild(minusTxt);

  svg.appendChild(batteryG);

  // --- LÂMPADA (Direita) ---
  const bulbG = document.createElementNS(svgNS, 'g');

  const glowHalo = document.createElementNS(svgNS, 'circle');
  glowHalo.setAttribute('cx', '340'); glowHalo.setAttribute('cy', '110');
  glowHalo.setAttribute('r', '54'); glowHalo.setAttribute('fill', '#fde047');
  glowHalo.setAttribute('opacity', '0');
  bulbG.appendChild(glowHalo);

  const leadBase = document.createElementNS(svgNS, 'path');
  leadBase.setAttribute('d', 'M 325 196 L 355 196 L 347 212 L 333 212 Z');
  leadBase.setAttribute('fill', '#334155');
  leadBase.setAttribute('stroke', '#0f172a'); leadBase.setAttribute('stroke-width', '2');
  bulbG.appendChild(leadBase);

  const leadTip = document.createElementNS(svgNS, 'circle');
  leadTip.setAttribute('cx', '340'); leadTip.setAttribute('cy', '213');
  leadTip.setAttribute('r', '7'); leadTip.setAttribute('fill', '#94a3b8');
  leadTip.setAttribute('stroke', '#1e293b'); leadTip.setAttribute('stroke-width', '2');
  bulbG.appendChild(leadTip);

  const threadRect = document.createElementNS(svgNS, 'rect');
  threadRect.setAttribute('x', '318'); threadRect.setAttribute('y', '154');
  threadRect.setAttribute('width', '44'); threadRect.setAttribute('height', '42');
  threadRect.setAttribute('rx', '5'); threadRect.setAttribute('fill', '#cbd5e1');
  threadRect.setAttribute('stroke', '#475569'); threadRect.setAttribute('stroke-width', '2');
  bulbG.appendChild(threadRect);

  [164, 175, 186].forEach(yPos => {
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', '318'); line.setAttribute('y1', yPos);
    line.setAttribute('x2', '362'); line.setAttribute('y2', yPos);
    line.setAttribute('stroke', '#64748b'); line.setAttribute('stroke-width', '2');
    bulbG.appendChild(line);
  });

  const threadContact = document.createElementNS(svgNS, 'circle');
  threadContact.setAttribute('cx', '316'); threadContact.setAttribute('cy', '175');
  threadContact.setAttribute('r', '6'); threadContact.setAttribute('fill', '#94a3b8');
  threadContact.setAttribute('stroke', '#334155'); threadContact.setAttribute('stroke-width', '2');
  bulbG.appendChild(threadContact);

  const glassBulb = document.createElementNS(svgNS, 'path');
  glassBulb.setAttribute('d', 'M 320 154 C 305 139, 296 118, 303 93 C 310 69, 370 69, 377 93 C 384 118, 375 139, 360 154 Z');
  glassBulb.setAttribute('fill', '#eff6ff');
  glassBulb.setAttribute('fill-opacity', '0.65');
  glassBulb.setAttribute('stroke', '#94a3b8'); glassBulb.setAttribute('stroke-width', '2.5');
  bulbG.appendChild(glassBulb);

  const stemLeft = document.createElementNS(svgNS, 'line');
  stemLeft.setAttribute('x1', '330'); stemLeft.setAttribute('y1', '154');
  stemLeft.setAttribute('x2', '326'); stemLeft.setAttribute('y2', '114');
  stemLeft.setAttribute('stroke', '#64748b'); stemLeft.setAttribute('stroke-width', '2');
  bulbG.appendChild(stemLeft);

  const stemRight = document.createElementNS(svgNS, 'line');
  stemRight.setAttribute('x1', '350'); stemRight.setAttribute('y1', '154');
  stemRight.setAttribute('x2', '354'); stemRight.setAttribute('y2', '114');
  stemRight.setAttribute('stroke', '#64748b'); stemRight.setAttribute('stroke-width', '2');
  bulbG.appendChild(stemRight);

  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 326 114 C 328 96, 335 96, 340 106 C 345 96, 352 96, 354 114');
  filament.setAttribute('fill', 'none');
  filament.setAttribute('stroke', '#475569'); filament.setAttribute('stroke-width', '2.5');
  bulbG.appendChild(filament);

  svg.appendChild(bulbG);

  // --- INTERRUPTOR (Centro Superior) ---
  const switchBase = document.createElementNS(svgNS, 'rect');
  switchBase.setAttribute('x', '150'); switchBase.setAttribute('y', '66');
  switchBase.setAttribute('width', '112'); switchBase.setAttribute('height', '20');
  switchBase.setAttribute('rx', '5'); switchBase.setAttribute('fill', '#334155');
  svg.appendChild(switchBase);

  // Fio fixo: polo positivo (76, 78) -> terminal esquerdo do interruptor (168, 66)
  const fixedWire1 = document.createElementNS(svgNS, 'path');
  fixedWire1.setAttribute('d', 'M 76 78 Q 115 45 168 66');
  fixedWire1.setAttribute('fill', 'none');
  fixedWire1.setAttribute('stroke', '#ef4444');
  fixedWire1.setAttribute('stroke-width', '5');
  fixedWire1.setAttribute('stroke-linecap', 'round');
  svg.appendChild(fixedWire1);

  // Fio fixo: terminal direito do interruptor (244, 66) -> rosca da lâmpada (316, 175)
  const fixedWire2 = document.createElementNS(svgNS, 'path');
  fixedWire2.setAttribute('d', 'M 244 66 Q 285 66 316 175');
  fixedWire2.setAttribute('fill', 'none');
  fixedWire2.setAttribute('stroke', '#ef4444');
  fixedWire2.setAttribute('stroke-width', '5');
  fixedWire2.setAttribute('stroke-linecap', 'round');
  svg.appendChild(fixedWire2);

  // Contatos do interruptor
  const pivotX = 168;
  const pivotY = 66;
  const contactX = 244;
  const contactY = 66;
  const bladeLen = 76;

  const clipRight = document.createElementNS(svgNS, 'path');
  clipRight.setAttribute('d', 'M 238 66 L 238 56 L 250 56 L 250 66 Z');
  clipRight.setAttribute('fill', '#94a3b8');
  clipRight.setAttribute('stroke', '#1e293b'); clipRight.setAttribute('stroke-width', '2');
  svg.appendChild(clipRight);

  // Lâmina metálica do interruptor
  const bladeLine = document.createElementNS(svgNS, 'line');
  bladeLine.setAttribute('x1', pivotX); bladeLine.setAttribute('y1', pivotY);
  bladeLine.setAttribute('stroke', '#cbd5e1');
  bladeLine.setAttribute('stroke-width', '7');
  bladeLine.setAttribute('stroke-linecap', 'round');
  svg.appendChild(bladeLine);

  const pivotPost = document.createElementNS(svgNS, 'circle');
  pivotPost.setAttribute('cx', pivotX); pivotPost.setAttribute('cy', pivotY);
  pivotPost.setAttribute('r', '7'); pivotPost.setAttribute('fill', '#94a3b8');
  pivotPost.setAttribute('stroke', '#1e293b'); pivotPost.setAttribute('stroke-width', '2');
  svg.appendChild(pivotPost);

  // Alça interativa da lâmina do interruptor
  const switchHandleG = document.createElementNS(svgNS, 'g');
  switchHandleG.style.cursor = 'grab';
  const swTouch = document.createElementNS(svgNS, 'circle');
  swTouch.setAttribute('r', '28'); swTouch.setAttribute('fill', 'transparent');
  switchHandleG.appendChild(swTouch);
  const swHalo = document.createElementNS(svgNS, 'circle');
  swHalo.setAttribute('r', '20'); swHalo.setAttribute('fill', '#2563eb'); swHalo.setAttribute('opacity', '0.18');
  switchHandleG.appendChild(swHalo);
  const swVis = document.createElementNS(svgNS, 'circle');
  swVis.setAttribute('r', '13'); swVis.setAttribute('fill', '#2563eb');
  swVis.setAttribute('stroke', '#ffffff'); swVis.setAttribute('stroke-width', '2.5');
  switchHandleG.appendChild(swVis);
  svg.appendChild(switchHandleG);

  // --- FIO INFERIOR SOLTO ---
  const bottomWire = document.createElementNS(svgNS, 'path');
  bottomWire.setAttribute('fill', 'none');
  bottomWire.setAttribute('stroke', '#2563eb');
  bottomWire.setAttribute('stroke-width', '5');
  bottomWire.setAttribute('stroke-linecap', 'round');
  svg.appendChild(bottomWire);

  const negOrigin = document.createElementNS(svgNS, 'circle');
  negOrigin.setAttribute('cx', '76'); negOrigin.setAttribute('cy', '208');
  negOrigin.setAttribute('r', '6'); negOrigin.setAttribute('fill', '#2563eb');
  negOrigin.setAttribute('stroke', '#ffffff'); negOrigin.setAttribute('stroke-width', '2');
  svg.appendChild(negOrigin);

  // Alça do fio solto
  const wireHandleG = document.createElementNS(svgNS, 'g');
  wireHandleG.style.cursor = 'grab';
  const wTouch = document.createElementNS(svgNS, 'circle');
  wTouch.setAttribute('r', '28'); wTouch.setAttribute('fill', 'transparent');
  wireHandleG.appendChild(wTouch);
  const wHalo = document.createElementNS(svgNS, 'circle');
  wHalo.setAttribute('r', '20'); wHalo.setAttribute('fill', '#2563eb'); wHalo.setAttribute('opacity', '0.18');
  wireHandleG.appendChild(wHalo);
  const wVis = document.createElementNS(svgNS, 'circle');
  wVis.setAttribute('r', '14'); wVis.setAttribute('fill', '#2563eb');
  wVis.setAttribute('stroke', '#ffffff'); wVis.setAttribute('stroke-width', '2.5');
  wireHandleG.appendChild(wVis);
  const wTip = document.createElementNS(svgNS, 'circle');
  wTip.setAttribute('r', '4'); wTip.setAttribute('fill', '#f8fafc');
  wireHandleG.appendChild(wTip);
  svg.appendChild(wireHandleG);

  function updateVisuals() {
    const rad = (state.switchAngle * Math.PI) / 180;
    const tipX = pivotX + bladeLen * Math.cos(rad);
    const tipY = pivotY - bladeLen * Math.sin(rad);

    bladeLine.setAttribute('x2', tipX);
    bladeLine.setAttribute('y2', tipY);
    switchHandleG.setAttribute('transform', 'translate(' + tipX + ',' + tipY + ')');

    const wx = state.wireEnd.x;
    const wy = state.wireEnd.y;
    const midX = (76 + wx) / 2;
    const midY = Math.max(208, wy) + 32;
    bottomWire.setAttribute('d', 'M 76 208 Q ' + midX + ' ' + midY + ' ' + wx + ' ' + wy);
    wireHandleG.setAttribute('transform', 'translate(' + wx + ',' + wy + ')');

    const isLit = state.chave_fechada === true && state.fio_solto_conectado === 'base_lampada';
    if (isLit) {
      glowHalo.setAttribute('opacity', '0.38');
      glassBulb.setAttribute('fill', '#fef08a');
      glassBulb.setAttribute('fill-opacity', '0.88');
      filament.setAttribute('stroke', '#f59e0b');
      filament.setAttribute('stroke-width', '3.5');
    } else {
      glowHalo.setAttribute('opacity', '0');
      glassBulb.setAttribute('fill', '#eff6ff');
      glassBulb.setAttribute('fill-opacity', '0.65');
      filament.setAttribute('stroke', '#475569');
      filament.setAttribute('stroke-width', '2.5');
    }
  }

  // Interação angular na alavanca do interruptor
  let draggingSwitch = false;
  switchHandleG.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    draggingSwitch = true;
    switchHandleG.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
  });

  switchHandleG.addEventListener('pointermove', (e) => {
    if (!draggingSwitch) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
    const dx = Math.max(10, svgP.x - pivotX);
    const dy = pivotY - svgP.y;
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    angle = Math.max(0, Math.min(45, angle));
    state.switchAngle = angle;
    state.chave_fechada = angle <= 6;
    updateVisuals();
    onInteract(Object.assign({}, state));
  });

  const endSwitchDrag = () => {
    if (!draggingSwitch) return;
    draggingSwitch = false;
    if (state.switchAngle <= 12) {
      state.switchAngle = 0;
      state.chave_fechada = true;
      helpers.playSound('snap');
    } else {
      state.chave_fechada = false;
      helpers.playSound('release');
    }
    updateVisuals();
    onInteract(Object.assign({}, state));
  };

  switchHandleG.addEventListener('pointerup', endSwitchDrag);
  switchHandleG.addEventListener('pointercancel', endSwitchDrag);

  // Interação de arrasto no fio inferior solto
  helpers.makeDraggable(wireHandleG, {
    svg: svg,
    bounds: { minX: 110, maxX: 390, minY: 80, maxY: 255 },
    getPos: () => ({ x: state.wireEnd.x, y: state.wireEnd.y }),
    setPos: (x, y) => {
      state.wireEnd.x = x;
      state.wireEnd.y = y;
      updateVisuals();
    },
    onMove: (pos) => {
      state.wireEnd.x = pos.x;
      state.wireEnd.y = pos.y;
      state.fio_solto_conectado = null;
      updateVisuals();
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      const distBase = Math.hypot(pos.x - 340, pos.y - 213);
      const distRosca = Math.hypot(pos.x - 316, pos.y - 175);
      if (distBase <= 34) {
        state.wireEnd.x = 340;
        state.wireEnd.y = 213;
        state.fio_solto_conectado = 'base_lampada';
        helpers.playSound('snap');
      } else if (distRosca <= 30) {
        state.wireEnd.x = 316;
        state.wireEnd.y = 175;
        state.fio_solto_conectado = 'rosca_lampada';
        helpers.playSound('snap');
      } else {
        state.wireEnd.x = pos.x;
        state.wireEnd.y = pos.y;
        state.fio_solto_conectado = null;
        helpers.playSound('release');
      }
      updateVisuals();
      onInteract(Object.assign({}, state));
    }
  });

  updateVisuals();
  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (!state) {
    return { isCorrect: false, title: 'Inicie o Reparo', message: 'Feche a lâmina do interruptor e conecte o fio solto na base da lâmpada.' };
  }

  const chaveOk = state.chave_fechada === true;
  const fioOk = state.fio_solto_conectado === 'base_lampada';

  if (chaveOk && fioOk) {
    return {
      isCorrect: true,
      title: 'Circuito Restaurado',
      message: 'Muito bem! Com a lâmina do interruptor abaixada e o fio inferior firme na base metálica da lâmpada, o caminho condutor fica completo e a lâmpada acende.'
    };
  }

  if (chaveOk && !fioOk) {
    return {
      isCorrect: false,
      title: 'Ainda Existe um Vazio',
      message: 'A chave metálica está fechada, mas acompanhe o fio inferior: ele ainda não encostou na base da lâmpada para fechar o retorno até a pilha.'
    };
  }

  if (!chaveOk && fioOk) {
    return {
      isCorrect: false,
      title: 'Ponte Levadiça Aberta',
      message: 'Todos os fios estão nos lugares certos, mas a alavanca do interruptor continua erguida, interrompendo a continuidade metálica.'
    };
  }

  return {
    isCorrect: false,
    title: 'Duas Interrupções no Caminho',
    message: 'Observe os dois pontos abertos no circuito: abaixe a lâmina do interruptor no topo e arraste a ponta do fio azul inferior até a base metálica da lâmpada.'
  };
}
    },
    {
      stepId: "step-6-o-mito-do-fio-unico",
      stepType: "true_false",
      title: "Apenas um Fio Chega?",
      pedagogicalIntent: "Desconstruir a ideia intuitiva errada de que basta um único fio para 'alimentar' um aparelho como se a pilha fosse apenas um reservatório que despeja líquido.",
      hook: "Um colega afirma: 'Se a pilha estiver cheia de carga, basta ligar o polo positivo na ponta da lâmpada para ela acender, pois a energia sai de lá.'",
      instruction: "Avalie se a afirmação do seu colega está correta ou incorreta de acordo com as leis do circuito.",
      fillBlankTarget: "",
      declarativeConfig: {"statement": "Um único fio saindo do polo positivo da pilha até a lâmpada já é suficiente para acendê-la, pois é de lá que a energia sai.", "options": [{"id": "opt-true", "text": "Verdadeiro: como a energia sai do polo positivo, um único fio já fornece eletricidade para o aparelho."}, {"id": "opt-false", "text": "Falso: a eletricidade só flui se existir um caminho de volta para o polo negativo, completando o laço."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("true_false", {"statement": "Um único fio saindo do polo positivo da pilha até a lâmpada já é suficiente para acendê-la, pois é de lá que a energia sai.", "options": [{"id": "opt-true", "text": "Verdadeiro: como a energia sai do polo positivo, um único fio já fornece eletricidade para o aparelho."}, {"id": "opt-false", "text": "Falso: a eletricidade só flui se existir um caminho de volta para o polo negativo, completando o laço."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Escolha uma Resposta', message: 'Indique se a afirmação é verdadeira ou falsa.' };
  }
  if (state.selectedOption === 'opt-false') {
    return { isCorrect: true, title: 'Raciocínio Perfeito!', message: 'Correto! A própria palavra circuito vem de círculo. Para as cargas se moverem, é obrigatório existir um caminho fechado de ida e volta entre os dois polos.' };
  }
  return { isCorrect: false, title: 'Pense no Conceito de Circuito', message: 'A própria palavra circuito vem de círculo. Se não houver retorno para o outro lado da pilha, a corrente para instantaneamente.' };
}
    },
    {
      stepId: "step-7-sintese-do-engenheiro",
      stepType: "conceptual_screen",
      title: "As Três Regras de Ouro da Eletricidade",
      pedagogicalIntent: "Sintetizar as três regras universais do circuito elétrico básico estabelecidas ao longo de todo o curso.",
      hook: "Você provou que domina os segredos da circulação elétrica e já pensa como um verdadeiro engenheiro.",
      instruction: "Guarde estas três condições universais para qualquer circuito que você venha a explorar ou construir no futuro.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 240\" width=\"100%\"><rect x=\"10\" y=\"20\" width=\"150\" height=\"190\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#0284c7\" stroke-width=\"2\"/><circle cx=\"85\" cy=\"75\" r=\"32\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"85\" y=\"82\" text-anchor=\"middle\" fill=\"#0369a1\" font-size=\"18\" font-weight=\"800\">1</text><text x=\"85\" y=\"135\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\">Laço Fechado</text><text x=\"85\" y=\"162\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">Caminho contínuo</text><text x=\"85\" y=\"178\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">sem quebras</text><rect x=\"175\" y=\"20\" width=\"150\" height=\"190\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#059669\" stroke-width=\"2\"/><circle cx=\"250\" cy=\"75\" r=\"32\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"250\" y=\"82\" text-anchor=\"middle\" fill=\"#047857\" font-size=\"18\" font-weight=\"800\">2</text><text x=\"250\" y=\"135\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\">Dois Contatos</text><text x=\"250\" y=\"162\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">Entrada e saída em</text><text x=\"250\" y=\"178\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">pontos isolados</text><rect x=\"340\" y=\"20\" width=\"150\" height=\"190\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"415\" cy=\"75\" r=\"32\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"415\" y=\"82\" text-anchor=\"middle\" fill=\"#b45309\" font-size=\"18\" font-weight=\"800\">3</text><text x=\"415\" y=\"135\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\">Sem Atalhos</text><text x=\"415\" y=\"162\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">Evitar conexões diretas</text><text x=\"415\" y=\"178\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">entre os polos</text></svg>", "quote": "Para qualquer circuito funcionar, você só precisa de três coisas: um laço sem quebras, dois contatos condutores distintos no aparelho e nenhum atalho perigoso entre os polos."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 240\" width=\"100%\"><rect x=\"10\" y=\"20\" width=\"150\" height=\"190\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#0284c7\" stroke-width=\"2\"/><circle cx=\"85\" cy=\"75\" r=\"32\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"85\" y=\"82\" text-anchor=\"middle\" fill=\"#0369a1\" font-size=\"18\" font-weight=\"800\">1</text><text x=\"85\" y=\"135\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\">Laço Fechado</text><text x=\"85\" y=\"162\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">Caminho contínuo</text><text x=\"85\" y=\"178\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">sem quebras</text><rect x=\"175\" y=\"20\" width=\"150\" height=\"190\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#059669\" stroke-width=\"2\"/><circle cx=\"250\" cy=\"75\" r=\"32\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"250\" y=\"82\" text-anchor=\"middle\" fill=\"#047857\" font-size=\"18\" font-weight=\"800\">2</text><text x=\"250\" y=\"135\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\">Dois Contatos</text><text x=\"250\" y=\"162\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">Entrada e saída em</text><text x=\"250\" y=\"178\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">pontos isolados</text><rect x=\"340\" y=\"20\" width=\"150\" height=\"190\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"415\" cy=\"75\" r=\"32\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/><text x=\"415\" y=\"82\" text-anchor=\"middle\" fill=\"#b45309\" font-size=\"18\" font-weight=\"800\">3</text><text x=\"415\" y=\"135\" text-anchor=\"middle\" fill=\"#0f172a\" font-size=\"14\" font-weight=\"700\">Sem Atalhos</text><text x=\"415\" y=\"162\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">Evitar conexões diretas</text><text x=\"415\" y=\"178\" text-anchor=\"middle\" fill=\"#64748b\" font-size=\"11\">entre os polos</text></svg>", "quote": "Para qualquer circuito funcionar, você só precisa de três coisas: um laço sem quebras, dois contatos condutores distintos no aparelho e nenhum atalho perigoso entre os polos."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return { isCorrect: true, title: 'Domínio Consolidado!', message: 'Você completou o curso com sucesso e agora domina as regras universais que governam todos os circuitos elétricos.' };
}
    }
  ]
};
