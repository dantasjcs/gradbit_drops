/**
 * Módulo de Lição Interativa: Abrindo o Caminho
 * Curso: o-caminho-da-eletricidade
 * Gerado automaticamente pelos agentes PedagogicalAgent e CodingAgent.
 */

window.currentLessonModule = {
  courseId: "o-caminho-da-eletricidade",
  lessonId: "abrindo-o-caminho",
  title: "Abrindo o Caminho",
  description: "Descubra o que acontece com a corrente eletrica quando um fio e cortado ou quando abrimos um interruptor.",
  steps: [
    {
      stepId: "step-1-cortando-o-fio",
      stepType: "svg_interactive",
      title: "Um corte no percurso",
      pedagogicalIntent: "Constatar visual e tatilmente que qualquer quebra na continuidade do fio interrompe imediatamente a corrente e apaga a lampada.",
      hook: "Na licao anterior, vimos que a eletricidade precisa de uma volta completa. Mas o que acontece se esse caminho for rompido?",
      instruction: "Arraste a ferramenta de corte até o fio condutor para seccionar a ligacao e observe o comportamento da lampada.",
      fillBlankTarget: "",
      initialState: {"scissorsX": 250, "scissorsY": 32, "isCut": false, "cutX": 250},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  // Fios base (esquerdo, inferior, direito)
  const wireBase = document.createElementNS(svgNS, 'path');
  wireBase.setAttribute('d', 'M 65 95 L 65 80 M 65 185 L 65 215 L 315 215 L 315 180 M 315 95 L 315 80');
  wireBase.setAttribute('fill', 'none');
  wireBase.setAttribute('stroke', '#334155');
  wireBase.setAttribute('stroke-width', '5');
  wireBase.setAttribute('stroke-linecap', 'round');
  wireBase.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wireBase);

  // Fio superior inteiro ou seccionado
  const topWireWhole = document.createElementNS(svgNS, 'line');
  topWireWhole.setAttribute('x1', '65'); topWireWhole.setAttribute('y1', '80');
  topWireWhole.setAttribute('x2', '315'); topWireWhole.setAttribute('y2', '80');
  topWireWhole.setAttribute('stroke', '#334155');
  topWireWhole.setAttribute('stroke-width', '5');
  topWireWhole.setAttribute('stroke-linecap', 'round');
  svg.appendChild(topWireWhole);

  const topWireLeft = document.createElementNS(svgNS, 'line');
  topWireLeft.setAttribute('x1', '65'); topWireLeft.setAttribute('y1', '80');
  topWireLeft.setAttribute('x2', '175'); topWireLeft.setAttribute('y2', '76');
  topWireLeft.setAttribute('stroke', '#334155');
  topWireLeft.setAttribute('stroke-width', '5');
  topWireLeft.setAttribute('stroke-linecap', 'round');
  svg.appendChild(topWireLeft);

  const topWireRight = document.createElementNS(svgNS, 'line');
  topWireRight.setAttribute('x1', '205'); topWireRight.setAttribute('y1', '84');
  topWireRight.setAttribute('x2', '315'); topWireRight.setAttribute('y2', '80');
  topWireRight.setAttribute('stroke', '#334155');
  topWireRight.setAttribute('stroke-width', '5');
  topWireRight.setAttribute('stroke-linecap', 'round');
  svg.appendChild(topWireRight);

  // Pontas de cobre expostas no corte
  const copperTipsG = document.createElementNS(svgNS, 'g');
  const tipL = document.createElementNS(svgNS, 'circle');
  tipL.setAttribute('cx', '175'); tipL.setAttribute('cy', '76'); tipL.setAttribute('r', '3.5');
  tipL.setAttribute('fill', '#f59e0b');
  const tipR = document.createElementNS(svgNS, 'circle');
  tipR.setAttribute('cx', '205'); tipR.setAttribute('cy', '84'); tipR.setAttribute('r', '3.5');
  tipR.setAttribute('fill', '#f59e0b');
  copperTipsG.appendChild(tipL);
  copperTipsG.appendChild(tipR);
  svg.appendChild(copperTipsG);

  // Marcadores luminosos no fio (quando circuito fechado)
  const flowDotsG = document.createElementNS(svgNS, 'g');
  const dotCoords = [
    [110, 80], [165, 80], [220, 80], [275, 80],
    [315, 200], [260, 215], [190, 215], [120, 215], [65, 200]
  ];
  dotCoords.forEach(pt => {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', pt[0]); c.setAttribute('cy', pt[1]);
    c.setAttribute('r', '4');
    c.setAttribute('fill', '#fbbf24');
    flowDotsG.appendChild(c);
  });
  svg.appendChild(flowDotsG);

  // Pilha (x=65, y=140)
  const batG = document.createElementNS(svgNS, 'g');
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '43'); batShadow.setAttribute('y', '104');
  batShadow.setAttribute('width', '44'); batShadow.setAttribute('height', '84');
  batShadow.setAttribute('rx', '6'); batShadow.setAttribute('fill', '#0f172a');
  batG.appendChild(batShadow);

  const batCap = document.createElementNS(svgNS, 'rect');
  batCap.setAttribute('x', '55'); batCap.setAttribute('y', '92');
  batCap.setAttribute('width', '20'); batCap.setAttribute('height', '10');
  batCap.setAttribute('rx', '3'); batCap.setAttribute('fill', '#cbd5e1');
  batCap.setAttribute('stroke', '#475569'); batCap.setAttribute('stroke-width', '1.5');
  batG.appendChild(batCap);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '43'); batBody.setAttribute('y', '100');
  batBody.setAttribute('width', '44'); batBody.setAttribute('height', '82');
  batBody.setAttribute('rx', '6'); batBody.setAttribute('fill', '#1e293b');
  batBody.setAttribute('stroke', '#0f172a'); batBody.setAttribute('stroke-width', '2');
  batG.appendChild(batBody);

  const batTopBand = document.createElementNS(svgNS, 'path');
  batTopBand.setAttribute('d', 'M 43 106 Q 43 100 49 100 L 81 100 Q 87 100 87 106 L 87 128 L 43 128 Z');
  batTopBand.setAttribute('fill', '#f59e0b');
  batG.appendChild(batTopBand);

  const plusTxt = document.createElementNS(svgNS, 'text');
  plusTxt.setAttribute('x', '65'); plusTxt.setAttribute('y', '115');
  plusTxt.setAttribute('font-family', 'system-ui, sans-serif');
  plusTxt.setAttribute('font-size', '18'); plusTxt.setAttribute('font-weight', '800');
  plusTxt.setAttribute('fill', '#0f172a'); plusTxt.setAttribute('text-anchor', 'middle');
  plusTxt.setAttribute('dominant-baseline', 'central');
  plusTxt.textContent = '+';
  batG.appendChild(plusTxt);

  const minusTxt = document.createElementNS(svgNS, 'text');
  minusTxt.setAttribute('x', '65'); minusTxt.setAttribute('y', '165');
  minusTxt.setAttribute('font-family', 'system-ui, sans-serif');
  minusTxt.setAttribute('font-size', '20'); minusTxt.setAttribute('font-weight', '800');
  minusTxt.setAttribute('fill', '#94a3b8'); minusTxt.setAttribute('text-anchor', 'middle');
  minusTxt.setAttribute('dominant-baseline', 'central');
  minusTxt.textContent = '−';
  batG.appendChild(minusTxt);
  svg.appendChild(batG);

  // Lâmpada e Soquete (x=315, y=140)
  const lampG = document.createElementNS(svgNS, 'g');
  const glowOuter = document.createElementNS(svgNS, 'circle');
  glowOuter.setAttribute('cx', '315'); glowOuter.setAttribute('cy', '122');
  glowOuter.setAttribute('r', '44'); glowOuter.setAttribute('fill', '#fef08a');
  glowOuter.setAttribute('opacity', '0.45');
  lampG.appendChild(glowOuter);

  const glowInner = document.createElementNS(svgNS, 'circle');
  glowInner.setAttribute('cx', '315'); glowInner.setAttribute('cy', '122');
  glowInner.setAttribute('r', '30'); glowInner.setAttribute('fill', '#fde047');
  glowInner.setAttribute('opacity', '0.65');
  lampG.appendChild(glowInner);

  // Raios de luz
  const raysG = document.createElementNS(svgNS, 'g');
  const rayAngles = [-140, -105, -70, -35, 0, 180];
  rayAngles.forEach(ang => {
    const rad = ang * Math.PI / 180;
    const r1 = 32, r2 = 43;
    const rl = document.createElementNS(svgNS, 'line');
    rl.setAttribute('x1', String(315 + Math.cos(rad) * r1));
    rl.setAttribute('y1', String(122 + Math.sin(rad) * r1));
    rl.setAttribute('x2', String(315 + Math.cos(rad) * r2));
    rl.setAttribute('y2', String(122 + Math.sin(rad) * r2));
    rl.setAttribute('stroke', '#f59e0b'); rl.setAttribute('stroke-width', '3');
    rl.setAttribute('stroke-linecap', 'round');
    raysG.appendChild(rl);
  });
  lampG.appendChild(raysG);

  // Bulbo
  const bulbGlass = document.createElementNS(svgNS, 'circle');
  bulbGlass.setAttribute('cx', '315'); bulbGlass.setAttribute('cy', '122');
  bulbGlass.setAttribute('r', '23');
  bulbGlass.setAttribute('fill', '#fef08a');
  bulbGlass.setAttribute('stroke', '#eab308');
  bulbGlass.setAttribute('stroke-width', '2.5');
  lampG.appendChild(bulbGlass);

  // Filamento
  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 308 142 L 308 124 L 312 117 L 318 117 L 322 124 L 322 142');
  filament.setAttribute('fill', 'none');
  filament.setAttribute('stroke', '#d97706');
  filament.setAttribute('stroke-width', '2.5');
  filament.setAttribute('stroke-linejoin', 'round');
  lampG.appendChild(filament);

  // Base / Soquete
  const socketBase = document.createElementNS(svgNS, 'rect');
  socketBase.setAttribute('x', '299'); socketBase.setAttribute('y', '142');
  socketBase.setAttribute('width', '32'); socketBase.setAttribute('height', '24');
  socketBase.setAttribute('rx', '4'); socketBase.setAttribute('fill', '#64748b');
  socketBase.setAttribute('stroke', '#334155'); socketBase.setAttribute('stroke-width', '2');
  lampG.appendChild(socketBase);

  const socketHolder = document.createElementNS(svgNS, 'rect');
  socketHolder.setAttribute('x', '292'); socketHolder.setAttribute('y', '164');
  socketHolder.setAttribute('width', '46'); socketHolder.setAttribute('height', '16');
  socketHolder.setAttribute('rx', '4'); socketHolder.setAttribute('fill', '#1e293b');
  lampG.appendChild(socketHolder);

  // Conexão lateral do fio superior ao soquete
  const topSocketWire = document.createElementNS(svgNS, 'path');
  topSocketWire.setAttribute('d', 'M 315 95 L 333 95 L 333 152 L 331 152');
  topSocketWire.setAttribute('fill', 'none');
  topSocketWire.setAttribute('stroke', '#334155');
  topSocketWire.setAttribute('stroke-width', '4');
  topSocketWire.setAttribute('stroke-linejoin', 'round');
  lampG.appendChild(topSocketWire);

  svg.appendChild(lampG);

  // Zona de indicação sutil no fio superior
  const targetHint = document.createElementNS(svgNS, 'rect');
  targetHint.setAttribute('x', '145'); targetHint.setAttribute('y', '66');
  targetHint.setAttribute('width', '90'); targetHint.setAttribute('height', '28');
  targetHint.setAttribute('rx', '8');
  targetHint.setAttribute('fill', 'none');
  targetHint.setAttribute('stroke', '#94a3b8');
  targetHint.setAttribute('stroke-width', '1.5');
  targetHint.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(targetHint);

  // Tesoura / Ferramenta de Corte Interativa
  const scissorsG = document.createElementNS(svgNS, 'g');
  scissorsG.style.cursor = 'grab';

  const touchCircle = document.createElementNS(svgNS, 'circle');
  touchCircle.setAttribute('cx', '0'); touchCircle.setAttribute('cy', '10');
  touchCircle.setAttribute('r', '32');
  touchCircle.setAttribute('fill', 'transparent');
  scissorsG.appendChild(touchCircle);

  const halo = document.createElementNS(svgNS, 'circle');
  halo.setAttribute('cx', '0'); halo.setAttribute('cy', '0');
  halo.setAttribute('r', '24');
  halo.setAttribute('fill', '#2563eb');
  halo.setAttribute('opacity', '0.16');
  scissorsG.appendChild(halo);

  // Lâminas da tesoura apontando para baixo (ponta em y = +28)
  const bladeLeft = document.createElementNS(svgNS, 'path');
  bladeLeft.setAttribute('d', 'M -8 -4 L 4 28 L 8 24 L -3 -6 Z');
  bladeLeft.setAttribute('fill', '#cbd5e1');
  bladeLeft.setAttribute('stroke', '#475569');
  bladeLeft.setAttribute('stroke-width', '1.5');
  scissorsG.appendChild(bladeLeft);

  const bladeRight = document.createElementNS(svgNS, 'path');
  bladeRight.setAttribute('d', 'M 8 -4 L -4 28 L -8 24 L 3 -6 Z');
  bladeRight.setAttribute('fill', '#94a3b8');
  bladeRight.setAttribute('stroke', '#475569');
  bladeRight.setAttribute('stroke-width', '1.5');
  scissorsG.appendChild(bladeRight);

  const pivotPin = document.createElementNS(svgNS, 'circle');
  pivotPin.setAttribute('cx', '0'); pivotPin.setAttribute('cy', '8');
  pivotPin.setAttribute('r', '2.5');
  pivotPin.setAttribute('fill', '#1e293b');
  scissorsG.appendChild(pivotPin);

  // Argolas da alça azul padrão Design System
  const handleRingL = document.createElementNS(svgNS, 'circle');
  handleRingL.setAttribute('cx', '-10'); handleRingL.setAttribute('cy', '-10');
  handleRingL.setAttribute('r', '9');
  handleRingL.setAttribute('fill', '#2563eb');
  handleRingL.setAttribute('stroke', '#ffffff');
  handleRingL.setAttribute('stroke-width', '2.5');
  scissorsG.appendChild(handleRingL);

  const handleRingR = document.createElementNS(svgNS, 'circle');
  handleRingR.setAttribute('cx', '10'); handleRingR.setAttribute('cy', '-10');
  handleRingR.setAttribute('r', '9');
  handleRingR.setAttribute('fill', '#2563eb');
  handleRingR.setAttribute('stroke', '#ffffff');
  handleRingR.setAttribute('stroke-width', '2.5');
  scissorsG.appendChild(handleRingR);

  svg.appendChild(scissorsG);

  function updateCircuitVisuals() {
    const sx = state.scissorsX !== undefined ? state.scissorsX : 190;
    const sy = state.scissorsY !== undefined ? state.scissorsY : 32;
    scissorsG.setAttribute('transform', 'translate(' + sx + ',' + sy + ')');

    const isCut = !!state.isCut;
    const cutCenter = state.cutX || 190;

    if (isCut) {
      topWireWhole.setAttribute('display', 'none');
      topWireLeft.setAttribute('display', 'inline');
      topWireRight.setAttribute('display', 'inline');
      topWireLeft.setAttribute('x2', String(cutCenter - 14));
      topWireRight.setAttribute('x1', String(cutCenter + 14));

      copperTipsG.setAttribute('display', 'inline');
      tipL.setAttribute('cx', String(cutCenter - 14));
      tipR.setAttribute('cx', String(cutCenter + 14));

      flowDotsG.setAttribute('display', 'none');
      glowOuter.setAttribute('display', 'none');
      glowInner.setAttribute('display', 'none');
      raysG.setAttribute('display', 'none');
      bulbGlass.setAttribute('fill', '#f1f5f9');
      bulbGlass.setAttribute('stroke', '#94a3b8');
      filament.setAttribute('stroke', '#64748b');
      targetHint.setAttribute('display', 'none');
    } else {
      topWireWhole.setAttribute('display', 'inline');
      topWireLeft.setAttribute('display', 'none');
      topWireRight.setAttribute('display', 'none');
      copperTipsG.setAttribute('display', 'none');

      flowDotsG.setAttribute('display', 'inline');
      glowOuter.setAttribute('display', 'inline');
      glowInner.setAttribute('display', 'inline');
      raysG.setAttribute('display', 'inline');
      bulbGlass.setAttribute('fill', '#fef08a');
      bulbGlass.setAttribute('stroke', '#eab308');
      filament.setAttribute('stroke', '#d97706');
      targetHint.setAttribute('display', 'inline');
    }
  }

  if (state.scissorsX === undefined) state.scissorsX = 190;
  if (state.scissorsY === undefined) state.scissorsY = 32;
  updateCircuitVisuals();

  helpers.makeDraggable(scissorsG, {
    svg: svg,
    bounds: { minX: 110, maxX: 270, minY: 25, maxY: 120 },
    getPos: () => ({ x: state.scissorsX, y: state.scissorsY }),
    setPos: (x, y) => {
      scissorsG.setAttribute('transform', 'translate(' + x + ',' + y + ')');
    },
    onMove: (pos) => {
      state.scissorsX = Math.round(pos.x);
      state.scissorsY = Math.round(pos.y);
      // A ponta da lâmina fica em y + 20; o fio está em y = 80
      const bladeTipY = pos.y + 18;
      if (!state.isCut && bladeTipY >= 68 && bladeTipY <= 96 && pos.x >= 115 && pos.x <= 265) {
        state.isCut = true;
        state.cutX = Math.max(125, Math.min(255, Math.round(pos.x)));
        helpers.playSound('snap');
      }
      updateCircuitVisuals();
      onInteract(Object.assign({}, state));
    },
    onEnd: (pos) => {
      state.scissorsX = Math.round(pos.x);
      state.scissorsY = Math.round(pos.y);
      const bladeTipY = pos.y + 18;
      if (!state.isCut && bladeTipY >= 68 && bladeTipY <= 96 && pos.x >= 115 && pos.x <= 265) {
        state.isCut = true;
        state.cutX = Math.max(125, Math.min(255, Math.round(pos.x)));
        helpers.playSound('snap');
      } else {
        helpers.playSound('release');
      }
      updateCircuitVisuals();
      onInteract(Object.assign({}, state));
    }
  });

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && state.isCut) {
    return {
      isCorrect: true,
      title: 'Caminho Interrompido!',
      message: 'Ao seccionar o fio condutor, abrimos uma lacuna no percurso e a corrente elétrica deixa de circular imediatamente, apagando a lâmpada.'
    };
  }
  return {
    isCorrect: false,
    title: 'Aproxime a lâmina',
    message: 'Para verificar o que ocorre quando o trajeto é quebrado, encoste a lâmina diretamente sobre a linha do fio superior.'
  };
}
    },
    {
      stepId: "step-2-para-onde-vai-a-energia",
      stepType: "multiple_choice",
      title: "Para onde foi a corrente?",
      pedagogicalIntent: "Desconstruir a ideia comum de que a eletricidade escorre para fora do fio como agua ou fica presa na ponta após a abertura.",
      hook: "O fio foi partido e a luz se apagou na mesma hora.",
      instruction: "Pense no que aconteceu dentro do circuito logo após o corte do fio e selecione a explicacao correta.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 180\" width=\"100%\"><rect width=\"500\" height=\"180\" fill=\"#0f172a\" rx=\"12\"/><path d=\"M 50 90 L 190 90\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"190\" cy=\"90\" r=\"5\" fill=\"#fbbf24\"/><path d=\"M 260 90 L 450 90\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"260\" cy=\"90\" r=\"5\" fill=\"#fbbf24\"/><rect x=\"195\" y=\"65\" width=\"60\" height=\"50\" rx=\"8\" fill=\"#1e293b\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"225\" y=\"95\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"13\" font-weight=\"700\">VÃO DE AR</text><circle cx=\"450\" cy=\"90\" r=\"22\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M 440 90 Q 450 75 460 90\" stroke=\"#94a3b8\" stroke-width=\"2\" fill=\"none\"/><text x=\"450\" y=\"135\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Lâmpada apagada</text></svg>", "options": [{"id": "opt-1", "text": "A lâmpada apagou apenas porque a pilha descarregou totalmente no momento do corte."}, {"id": "opt-2", "text": "O fluxo de eletricidade parou completamente em todo o percurso porque não há mais passagem contínua."}, {"id": "opt-3", "text": "A eletricidade acumulou-se na ponta do fio e voltou para trás."}, {"id": "opt-4", "text": "A eletricidade continuou saindo da pilha e vazou pelo ar na ponta solta."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"svg": "<svg viewBox=\"0 0 500 180\" width=\"100%\"><rect width=\"500\" height=\"180\" fill=\"#0f172a\" rx=\"12\"/><path d=\"M 50 90 L 190 90\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"190\" cy=\"90\" r=\"5\" fill=\"#fbbf24\"/><path d=\"M 260 90 L 450 90\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"260\" cy=\"90\" r=\"5\" fill=\"#fbbf24\"/><rect x=\"195\" y=\"65\" width=\"60\" height=\"50\" rx=\"8\" fill=\"#1e293b\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"225\" y=\"95\" text-anchor=\"middle\" fill=\"#f87171\" font-size=\"13\" font-weight=\"700\">VÃO DE AR</text><circle cx=\"450\" cy=\"90\" r=\"22\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M 440 90 Q 450 75 460 90\" stroke=\"#94a3b8\" stroke-width=\"2\" fill=\"none\"/><text x=\"450\" y=\"135\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Lâmpada apagada</text></svg>", "options": [{"id": "opt-1", "text": "A lâmpada apagou apenas porque a pilha descarregou totalmente no momento do corte."}, {"id": "opt-2", "text": "O fluxo de eletricidade parou completamente em todo o percurso porque não há mais passagem contínua."}, {"id": "opt-3", "text": "A eletricidade acumulou-se na ponta do fio e voltou para trás."}, {"id": "opt-4", "text": "A eletricidade continuou saindo da pilha e vazou pelo ar na ponta solta."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma opção', message: 'Escolha a explicação que melhor descreve o que acontece no circuito após o corte.' };
  }
  if (state.selectedOption === 'opt-2') {
    return { isCorrect: true, title: 'Caminho Interrompido', message: 'Exato! Sem uma estrada contínua de metal ligando os dois polos, a corrente simplesmente para de circular no circuito inteiro.' };
  }
  if (state.selectedOption === 'opt-4') {
    return { isCorrect: false, title: 'Pense no ar ao redor', message: 'O ar comum é um ótimo bloqueador de eletricidade. Será que a corrente consegue atravessar o ar livre facilmente sem um contato físico?' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: false, title: 'Observe a fonte de energia', message: 'Se reconectarmos as duas pontas, a lâmpada voltará a acender. Isso indica que a pilha ainda contém toda a sua energia guardada.' };
  }
  return { isCorrect: false, title: 'Para onde vai a carga?', message: 'A corrente elétrica não é como água que bate em uma parede e volta. Ela só se move se houver um circuito fechado contínuo.' };
}
    },
    {
      stepId: "step-3-o-interruptor-articulado",
      stepType: "svg_interactive",
      title: "Criando uma ponte que se move",
      pedagogicalIntent: "Construir a compreensão de que um interruptor é uma ponte articulada que conecta ou desconecta intencionalmente o caminho condutor.",
      hook: "Cortar fios toda vez que quisermos apagar a luz seria um grande desperdicio. Precisamos de uma peca que abra e feche essa passagem sempre que quisermos.",
      instruction: "Mova a alavanca de metal para encostar os dois terminais e acender a lampada.",
      fillBlankTarget: "",
      initialState: {"bladeAngle": 45, "isClosed": false},
      render: function(containerEl, state, onInteract, helpers) {
  containerEl.innerHTML = '';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 380 260');
  svg.style.width = '100%';
  svg.style.touchAction = 'none';
  svg.style.userSelect = 'none';

  // Fios do circuito conectando pilha, interruptor (x=145 a x=235, y=90) e lâmpada
  const wirePath = document.createElementNS(svgNS, 'path');
  wirePath.setAttribute('d', 'M 65 95 L 65 90 L 145 90 M 235 90 L 315 90 L 315 95 M 65 185 L 65 215 L 315 215 L 315 180');
  wirePath.setAttribute('fill', 'none');
  wirePath.setAttribute('stroke', '#334155');
  wirePath.setAttribute('stroke-width', '5');
  wirePath.setAttribute('stroke-linecap', 'round');
  wirePath.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(wirePath);

  // Base isolante do interruptor de faca
  const switchBaseShadow = document.createElementNS(svgNS, 'rect');
  switchBaseShadow.setAttribute('x', '128'); switchBaseShadow.setAttribute('y', '98');
  switchBaseShadow.setAttribute('width', '124'); switchBaseShadow.setAttribute('height', '16');
  switchBaseShadow.setAttribute('rx', '5'); switchBaseShadow.setAttribute('fill', '#94a3b8');
  svg.appendChild(switchBaseShadow);

  const switchBase = document.createElementNS(svgNS, 'rect');
  switchBase.setAttribute('x', '128'); switchBase.setAttribute('y', '94');
  switchBase.setAttribute('width', '124'); switchBase.setAttribute('height', '16');
  switchBase.setAttribute('rx', '5'); switchBase.setAttribute('fill', '#e2e8f0');
  switchBase.setAttribute('stroke', '#64748b'); switchBase.setAttribute('stroke-width', '2');
  svg.appendChild(switchBase);

  // Arco guia tracejado indicando o movimento da chave
  const guideArc = document.createElementNS(svgNS, 'path');
  guideArc.setAttribute('d', 'M 208 26 A 90 90 0 0 1 235 90');
  guideArc.setAttribute('fill', 'none');
  guideArc.setAttribute('stroke', '#cbd5e1');
  guideArc.setAttribute('stroke-width', '2');
  guideArc.setAttribute('stroke-dasharray', '4,4');
  svg.appendChild(guideArc);

  // Terminal receptor direito em (235, 90)
  const rightClip = document.createElementNS(svgNS, 'path');
  rightClip.setAttribute('d', 'M 229 94 L 229 82 L 241 82 L 241 94 Z');
  rightClip.setAttribute('fill', '#d97706');
  rightClip.setAttribute('stroke', '#78350f');
  rightClip.setAttribute('stroke-width', '1.5');
  svg.appendChild(rightClip);

  const rightTerminalDot = document.createElementNS(svgNS, 'circle');
  rightTerminalDot.setAttribute('cx', '235'); rightTerminalDot.setAttribute('cy', '90');
  rightTerminalDot.setAttribute('r', '5');
  rightTerminalDot.setAttribute('fill', '#f59e0b');
  rightTerminalDot.setAttribute('stroke', '#78350f');
  rightTerminalDot.setAttribute('stroke-width', '1.5');
  svg.appendChild(rightTerminalDot);

  // Marcadores luminosos (visíveis apenas quando fechado)
  const flowDotsG = document.createElementNS(svgNS, 'g');
  const dotCoords = [
    [105, 90], [190, 90], [275, 90],
    [315, 200], [250, 215], [190, 215], [130, 215], [65, 200]
  ];
  dotCoords.forEach(pt => {
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', pt[0]); c.setAttribute('cy', pt[1]);
    c.setAttribute('r', '4');
    c.setAttribute('fill', '#fbbf24');
    flowDotsG.appendChild(c);
  });
  svg.appendChild(flowDotsG);

  // Pilha (x=65, y=140)
  const batG = document.createElementNS(svgNS, 'g');
  const batShadow = document.createElementNS(svgNS, 'rect');
  batShadow.setAttribute('x', '43'); batShadow.setAttribute('y', '104');
  batShadow.setAttribute('width', '44'); batShadow.setAttribute('height', '84');
  batShadow.setAttribute('rx', '6'); batShadow.setAttribute('fill', '#0f172a');
  batG.appendChild(batShadow);

  const batCap = document.createElementNS(svgNS, 'rect');
  batCap.setAttribute('x', '55'); batCap.setAttribute('y', '92');
  batCap.setAttribute('width', '20'); batCap.setAttribute('height', '10');
  batCap.setAttribute('rx', '3'); batCap.setAttribute('fill', '#cbd5e1');
  batCap.setAttribute('stroke', '#475569'); batCap.setAttribute('stroke-width', '1.5');
  batG.appendChild(batCap);

  const batBody = document.createElementNS(svgNS, 'rect');
  batBody.setAttribute('x', '43'); batBody.setAttribute('y', '100');
  batBody.setAttribute('width', '44'); batBody.setAttribute('height', '82');
  batBody.setAttribute('rx', '6'); batBody.setAttribute('fill', '#1e293b');
  batBody.setAttribute('stroke', '#0f172a'); batBody.setAttribute('stroke-width', '2');
  batG.appendChild(batBody);

  const batTopBand = document.createElementNS(svgNS, 'path');
  batTopBand.setAttribute('d', 'M 43 106 Q 43 100 49 100 L 81 100 Q 87 100 87 106 L 87 128 L 43 128 Z');
  batTopBand.setAttribute('fill', '#f59e0b');
  batG.appendChild(batTopBand);

  const plusTxt = document.createElementNS(svgNS, 'text');
  plusTxt.setAttribute('x', '65'); plusTxt.setAttribute('y', '115');
  plusTxt.setAttribute('font-family', 'system-ui, sans-serif');
  plusTxt.setAttribute('font-size', '18'); plusTxt.setAttribute('font-weight', '800');
  plusTxt.setAttribute('fill', '#0f172a'); plusTxt.setAttribute('text-anchor', 'middle');
  plusTxt.setAttribute('dominant-baseline', 'central');
  plusTxt.textContent = '+';
  batG.appendChild(plusTxt);

  const minusTxt = document.createElementNS(svgNS, 'text');
  minusTxt.setAttribute('x', '65'); minusTxt.setAttribute('y', '165');
  minusTxt.setAttribute('font-family', 'system-ui, sans-serif');
  minusTxt.setAttribute('font-size', '20'); minusTxt.setAttribute('font-weight', '800');
  minusTxt.setAttribute('fill', '#94a3b8'); minusTxt.setAttribute('text-anchor', 'middle');
  minusTxt.setAttribute('dominant-baseline', 'central');
  minusTxt.textContent = '−';
  batG.appendChild(minusTxt);
  svg.appendChild(batG);

  // Lâmpada (x=315, y=140)
  const lampG = document.createElementNS(svgNS, 'g');
  const glowOuter = document.createElementNS(svgNS, 'circle');
  glowOuter.setAttribute('cx', '315'); glowOuter.setAttribute('cy', '122');
  glowOuter.setAttribute('r', '44'); glowOuter.setAttribute('fill', '#fef08a');
  glowOuter.setAttribute('opacity', '0.45');
  lampG.appendChild(glowOuter);

  const glowInner = document.createElementNS(svgNS, 'circle');
  glowInner.setAttribute('cx', '315'); glowInner.setAttribute('cy', '122');
  glowInner.setAttribute('r', '30'); glowInner.setAttribute('fill', '#fde047');
  glowInner.setAttribute('opacity', '0.65');
  lampG.appendChild(glowInner);

  const raysG = document.createElementNS(svgNS, 'g');
  const rayAngles = [-140, -105, -70, -35, 0, 180];
  rayAngles.forEach(ang => {
    const rad = ang * Math.PI / 180;
    const r1 = 32, r2 = 43;
    const rl = document.createElementNS(svgNS, 'line');
    rl.setAttribute('x1', String(315 + Math.cos(rad) * r1));
    rl.setAttribute('y1', String(122 + Math.sin(rad) * r1));
    rl.setAttribute('x2', String(315 + Math.cos(rad) * r2));
    rl.setAttribute('y2', String(122 + Math.sin(rad) * r2));
    rl.setAttribute('stroke', '#f59e0b'); rl.setAttribute('stroke-width', '3');
    rl.setAttribute('stroke-linecap', 'round');
    raysG.appendChild(rl);
  });
  lampG.appendChild(raysG);

  const bulbGlass = document.createElementNS(svgNS, 'circle');
  bulbGlass.setAttribute('cx', '315'); bulbGlass.setAttribute('cy', '122');
  bulbGlass.setAttribute('r', '23');
  bulbGlass.setAttribute('fill', '#f1f5f9');
  bulbGlass.setAttribute('stroke', '#94a3b8');
  bulbGlass.setAttribute('stroke-width', '2.5');
  lampG.appendChild(bulbGlass);

  const filament = document.createElementNS(svgNS, 'path');
  filament.setAttribute('d', 'M 308 142 L 308 124 L 312 117 L 318 117 L 322 124 L 322 142');
  filament.setAttribute('fill', 'none');
  filament.setAttribute('stroke', '#64748b');
  filament.setAttribute('stroke-width', '2.5');
  filament.setAttribute('stroke-linejoin', 'round');
  lampG.appendChild(filament);

  const socketBase = document.createElementNS(svgNS, 'rect');
  socketBase.setAttribute('x', '299'); socketBase.setAttribute('y', '142');
  socketBase.setAttribute('width', '32'); socketBase.setAttribute('height', '24');
  socketBase.setAttribute('rx', '4'); socketBase.setAttribute('fill', '#64748b');
  socketBase.setAttribute('stroke', '#334155'); socketBase.setAttribute('stroke-width', '2');
  lampG.appendChild(socketBase);

  const socketHolder = document.createElementNS(svgNS, 'rect');
  socketHolder.setAttribute('x', '292'); socketHolder.setAttribute('y', '164');
  socketHolder.setAttribute('width', '46'); socketHolder.setAttribute('height', '16');
  socketHolder.setAttribute('rx', '4'); socketHolder.setAttribute('fill', '#1e293b');
  lampG.appendChild(socketHolder);

  const topSocketWire = document.createElementNS(svgNS, 'path');
  topSocketWire.setAttribute('d', 'M 315 95 L 333 95 L 333 152 L 331 152');
  topSocketWire.setAttribute('fill', 'none');
  topSocketWire.setAttribute('stroke', '#334155');
  topSocketWire.setAttribute('stroke-width', '4');
  topSocketWire.setAttribute('stroke-linejoin', 'round');
  lampG.appendChild(topSocketWire);
  svg.appendChild(lampG);

  // Pino esquerdo fixo articulado em (145, 90) e Lâmina de Cobre
  const leftBlock = document.createElementNS(svgNS, 'rect');
  leftBlock.setAttribute('x', '139'); leftBlock.setAttribute('y', '82');
  leftBlock.setAttribute('width', '12'); leftBlock.setAttribute('height', '12');
  leftBlock.setAttribute('rx', '2'); leftBlock.setAttribute('fill', '#d97706');
  leftBlock.setAttribute('stroke', '#78350f'); leftBlock.setAttribute('stroke-width', '1.5');
  svg.appendChild(leftBlock);

  // Grupo articulado da alavanca com pivô em (145, 90)
  const bladePivotG = document.createElementNS(svgNS, 'g');
  bladePivotG.style.cursor = 'grab';

  const copperBlade = document.createElementNS(svgNS, 'rect');
  copperBlade.setAttribute('x', '0'); copperBlade.setAttribute('y', '-4');
  copperBlade.setAttribute('width', '92'); copperBlade.setAttribute('height', '8');
  copperBlade.setAttribute('rx', '3');
  copperBlade.setAttribute('fill', '#f59e0b');
  copperBlade.setAttribute('stroke', '#b45309');
  copperBlade.setAttribute('stroke-width', '2');
  bladePivotG.appendChild(copperBlade);

  // Alça interativa azul na extremidade da lâmina (x=90, y=0 local)
  const handleTouch = document.createElementNS(svgNS, 'circle');
  handleTouch.setAttribute('cx', '90'); handleTouch.setAttribute('cy', '0');
  handleTouch.setAttribute('r', '28');
  handleTouch.setAttribute('fill', 'transparent');
  bladePivotG.appendChild(handleTouch);

  const handleHalo = document.createElementNS(svgNS, 'circle');
  handleHalo.setAttribute('cx', '90'); handleHalo.setAttribute('cy', '0');
  handleHalo.setAttribute('r', '21');
  handleHalo.setAttribute('fill', '#2563eb');
  handleHalo.setAttribute('opacity', '0.18');
  bladePivotG.appendChild(handleHalo);

  const handleKnob = document.createElementNS(svgNS, 'circle');
  handleKnob.setAttribute('cx', '90'); handleKnob.setAttribute('cy', '0');
  handleKnob.setAttribute('r', '15');
  handleKnob.setAttribute('fill', '#2563eb');
  handleKnob.setAttribute('stroke', '#ffffff');
  handleKnob.setAttribute('stroke-width', '2.5');
  bladePivotG.appendChild(handleKnob);

  svg.appendChild(bladePivotG);

  // Pino central de articulação sobreposto em (145, 90)
  const pivotPin = document.createElementNS(svgNS, 'circle');
  pivotPin.setAttribute('cx', '145'); pivotPin.setAttribute('cy', '90');
  pivotPin.setAttribute('r', '6');
  pivotPin.setAttribute('fill', '#475569');
  pivotPin.setAttribute('stroke', '#1e293b');
  pivotPin.setAttribute('stroke-width', '2');
  svg.appendChild(pivotPin);

  function updateSwitchVisuals() {
    const ang = state.bladeAngle !== undefined ? state.bladeAngle : 45;
    bladePivotG.setAttribute('transform', 'translate(145, 90) rotate(' + (-ang) + ')');

    const closed = ang <= 2;
    state.isClosed = closed;

    if (closed) {
      flowDotsG.setAttribute('display', 'inline');
      glowOuter.setAttribute('display', 'inline');
      glowInner.setAttribute('display', 'inline');
      raysG.setAttribute('display', 'inline');
      bulbGlass.setAttribute('fill', '#fef08a');
      bulbGlass.setAttribute('stroke', '#eab308');
      filament.setAttribute('stroke', '#d97706');
    } else {
      flowDotsG.setAttribute('display', 'none');
      glowOuter.setAttribute('display', 'none');
      glowInner.setAttribute('display', 'none');
      raysG.setAttribute('display', 'none');
      bulbGlass.setAttribute('fill', '#f1f5f9');
      bulbGlass.setAttribute('stroke', '#94a3b8');
      filament.setAttribute('stroke', '#64748b');
    }
  }

  if (state.bladeAngle === undefined) state.bladeAngle = 45;
  updateSwitchVisuals();

  let isDragging = false;
  let lastTickAngle = state.bladeAngle;

  bladePivotG.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    isDragging = true;
    bladePivotG.setPointerCapture(e.pointerId);
    helpers.playSound('grab');
  });

  bladePivotG.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const svgP = pt.matrixTransform(ctm.inverse());

    const dx = Math.max(10, svgP.x - 145);
    const dy = 90 - svgP.y;
    let deg = Math.atan2(dy, dx) * (180 / Math.PI);
    deg = Math.max(0, Math.min(60, deg));

    if (deg <= 5) {
      if (state.bladeAngle > 2) {
        helpers.playSound('snap');
      }
      deg = 0;
    } else if (Math.abs(deg - lastTickAngle) >= 8) {
      helpers.playSound('tick');
      lastTickAngle = deg;
    }

    state.bladeAngle = Math.round(deg);
    updateSwitchVisuals();
    onInteract(Object.assign({}, state));
  });

  const endDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    try { bladePivotG.releasePointerCapture(e.pointerId); } catch (err) {}
    if (state.bladeAngle <= 6) {
      state.bladeAngle = 0;
      helpers.playSound('snap');
    } else {
      helpers.playSound('release');
    }
    updateSwitchVisuals();
    onInteract(Object.assign({}, state));
  };

  bladePivotG.addEventListener('pointerup', endDrag);
  bladePivotG.addEventListener('pointercancel', endDrag);

  containerEl.appendChild(svg);
},
      validate: function(state) {
  if (state && (state.isClosed || state.bladeAngle <= 2)) {
    return {
      isCorrect: true,
      title: 'Circuito Fechado!',
      message: 'Excelente! Ao encostar a alavanca metálica no terminal receptor, você restabeleceu o caminho contínuo e a lâmpada voltou a acender.'
    };
  }
  return {
    isCorrect: false,
    title: 'Falta um pequeno contato',
    message: 'Mesmo uma pequena fresta de ar entre o metal da alavanca e o pino receptor já é suficiente para barrar a passagem da eletricidade.'
  };
}
    },
    {
      stepId: "step-4-localizando-a-abertura",
      stepType: "hotspot_click",
      title: "Onde o caminho esta quebrado?",
      pedagogicalIntent: "Demonstrar que uma interrupcao em qualquer posição do circuito fechado simples tem exatamente o mesmo efeito sobre a corrente total.",
      hook: "A lampada deste circuito permanece apagada. Existe uma falha no caminho.",
      instruction: "Toque exatamente no ponto onde o caminho metalico foi interrompido, impedindo o fluxo.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"12\"/><rect x=\"55\" y=\"110\" width=\"50\" height=\"100\" rx=\"6\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"70\" y=\"96\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#f59e0b\"/><text x=\"80\" y=\"150\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"14\" font-weight=\"700\">Pilha</text><text x=\"80\" y=\"125\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"16\" font-weight=\"800\">+</text><text x=\"80\" y=\"198\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"18\" font-weight=\"800\">-</text><path d=\"M 80 96 L 80 50 L 420 50 L 420 135\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linejoin=\"round\"/><circle cx=\"420\" cy=\"160\" r=\"26\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M 410 160 Q 420 145 430 160\" stroke=\"#94a3b8\" stroke-width=\"2\" fill=\"none\"/><rect x=\"410\" y=\"186\" width=\"20\" height=\"14\" fill=\"#94a3b8\" rx=\"2\"/><path d=\"M 420 200 L 420 250 L 260 250\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linejoin=\"round\"/><circle cx=\"260\" cy=\"250\" r=\"5\" fill=\"#f59e0b\"/><path d=\"M 220 250 L 80 250 L 80 210\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linejoin=\"round\"/><circle cx=\"220\" cy=\"250\" r=\"5\" fill=\"#f59e0b\"/><rect x=\"212\" y=\"235\" width=\"56\" height=\"30\" rx=\"6\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/></svg>", "hotspots": [{"id": "spot-positivo", "cx": 80, "cy": 75, "label": "A"}, {"id": "spot-lampada", "cx": 420, "cy": 160, "label": "B"}, {"id": "spot-ruptura", "cx": 240, "cy": 250, "label": "C"}, {"id": "spot-negativo", "cx": 80, "cy": 230, "label": "D"}]},
      initialState: {"selectedHotspot": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("hotspot_click", {"svg": "<svg viewBox=\"0 0 500 320\" width=\"100%\"><rect width=\"500\" height=\"320\" fill=\"#0f172a\" rx=\"12\"/><rect x=\"55\" y=\"110\" width=\"50\" height=\"100\" rx=\"6\" fill=\"#334155\" stroke=\"#64748b\" stroke-width=\"3\"/><rect x=\"70\" y=\"96\" width=\"20\" height=\"14\" rx=\"3\" fill=\"#f59e0b\"/><text x=\"80\" y=\"150\" text-anchor=\"middle\" fill=\"#f8fafc\" font-size=\"14\" font-weight=\"700\">Pilha</text><text x=\"80\" y=\"125\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"16\" font-weight=\"800\">+</text><text x=\"80\" y=\"198\" text-anchor=\"middle\" fill=\"#38bdf8\" font-size=\"18\" font-weight=\"800\">-</text><path d=\"M 80 96 L 80 50 L 420 50 L 420 135\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linejoin=\"round\"/><circle cx=\"420\" cy=\"160\" r=\"26\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M 410 160 Q 420 145 430 160\" stroke=\"#94a3b8\" stroke-width=\"2\" fill=\"none\"/><rect x=\"410\" y=\"186\" width=\"20\" height=\"14\" fill=\"#94a3b8\" rx=\"2\"/><path d=\"M 420 200 L 420 250 L 260 250\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linejoin=\"round\"/><circle cx=\"260\" cy=\"250\" r=\"5\" fill=\"#f59e0b\"/><path d=\"M 220 250 L 80 250 L 80 210\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"6\" stroke-linejoin=\"round\"/><circle cx=\"220\" cy=\"250\" r=\"5\" fill=\"#f59e0b\"/><rect x=\"212\" y=\"235\" width=\"56\" height=\"30\" rx=\"6\" fill=\"none\" stroke=\"#ef4444\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/></svg>", "hotspots": [{"id": "spot-positivo", "cx": 80, "cy": 75, "label": "A"}, {"id": "spot-lampada", "cx": 420, "cy": 160, "label": "B"}, {"id": "spot-ruptura", "cx": 240, "cy": 250, "label": "C"}, {"id": "spot-negativo", "cx": 80, "cy": 230, "label": "D"}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedHotspot) {
    return { isCorrect: false, title: 'Toque no circuito', message: 'Toque exatamente no ponto onde o caminho metálico foi interrompido, impedindo o fluxo.' };
  }
  if (state.selectedHotspot === 'spot-ruptura') {
    return { isCorrect: true, title: 'Ruptura Identificada!', message: 'Muito bem! O vão de ar entre as pontas soltas interrompeu o caminho condutor e desativou o circuito.' };
  }
  if (state.selectedHotspot === 'spot-lampada') {
    return { isCorrect: false, title: 'Examine a linha dos fios', message: 'A lâmpada está em perfeitas condições. Siga com o dedo a linha inteira dos fios condutores para encontrar onde há uma separação física.' };
  }
  return { isCorrect: false, title: 'Verifique o trajeto', message: 'Os contatos na pilha estão firmes. Olhe atentamente ao longo da extensão do fio inferior.' };
}
    },
    {
      stepId: "step-5-a-ponte-levadica",
      stepType: "conceptual_screen",
      title: "Circuito aberto e circuito fechado",
      pedagogicalIntent: "Sintetizar o modelo conceitual de circuito aberto e circuito fechado através de uma metafora visual de engenharia simples e memoravel.",
      hook: "Um interruptor funciona exatamente como uma ponte levadica sobre um rio.",
      instruction: "Quando a ponte abaixa, a pista fica continua e os carros atravessam. Quando a ponte se ergue, o caminho se abre e todo o trafego fica imovel antes mesmo de tentar atravessar.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 280\" width=\"100%\"><rect width=\"500\" height=\"280\" fill=\"#0b1329\" rx=\"12\"/><line x1=\"250\" y1=\"20\" x2=\"250\" y2=\"260\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-dasharray=\"6 6\"/><rect x=\"20\" y=\"20\" width=\"215\" height=\"240\" rx=\"8\" fill=\"#111c38\"/><text x=\"127\" y=\"50\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"15\" font-weight=\"700\">Circuito Aberto</text><text x=\"127\" y=\"70\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Ponte erguida: sem passagem</text><path d=\"M 45 150 L 95 150 L 135 120\" stroke=\"#94a3b8\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"95\" cy=\"150\" r=\"5\" fill=\"#94a3b8\"/><circle cx=\"160\" cy=\"150\" r=\"5\" fill=\"#94a3b8\"/><path d=\"M 160 150 L 210 150\" stroke=\"#94a3b8\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"127\" cy=\"210\" r=\"18\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"127\" y=\"245\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"12\" font-weight=\"700\">Corrente = Zero</text><rect x=\"265\" y=\"20\" width=\"215\" height=\"240\" rx=\"8\" fill=\"#111c38\"/><text x=\"372\" y=\"50\" text-anchor=\"middle\" fill=\"#22c55e\" font-size=\"15\" font-weight=\"700\">Circuito Fechado</text><text x=\"372\" y=\"70\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Ponte abaixada: fluxo livre</text><path d=\"M 290 150 L 455 150\" stroke=\"#f59e0b\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"340\" cy=\"150\" r=\"5\" fill=\"#fbbf24\"/><circle cx=\"405\" cy=\"150\" r=\"5\" fill=\"#fbbf24\"/><polygon points=\"375,145 385,150 375,155\" fill=\"#f59e0b\"/><circle cx=\"372\" cy=\"210\" r=\"18\" fill=\"#fef08a\" stroke=\"#f59e0b\" stroke-width=\"2\"/><line x1=\"372\" y1=\"184\" x2=\"372\" y2=\"176\" stroke=\"#f59e0b\" stroke-width=\"2\"/><line x1=\"392\" y1=\"196\" x2=\"398\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"2\"/><line x1=\"352\" y1=\"196\" x2=\"346\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"372\" y=\"245\" text-anchor=\"middle\" fill=\"#22c55e\" font-size=\"12\" font-weight=\"700\">Corrente Circulando</text></svg>", "quote": "Abrir um circuito é como erguer uma ponte levadiça: o trajeto se interrompe e o fluxo para por completo antes mesmo de tentar atravessar."},
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("conceptual_screen", {"svg": "<svg viewBox=\"0 0 500 280\" width=\"100%\"><rect width=\"500\" height=\"280\" fill=\"#0b1329\" rx=\"12\"/><line x1=\"250\" y1=\"20\" x2=\"250\" y2=\"260\" stroke=\"#1e293b\" stroke-width=\"2\" stroke-dasharray=\"6 6\"/><rect x=\"20\" y=\"20\" width=\"215\" height=\"240\" rx=\"8\" fill=\"#111c38\"/><text x=\"127\" y=\"50\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"15\" font-weight=\"700\">Circuito Aberto</text><text x=\"127\" y=\"70\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Ponte erguida: sem passagem</text><path d=\"M 45 150 L 95 150 L 135 120\" stroke=\"#94a3b8\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"95\" cy=\"150\" r=\"5\" fill=\"#94a3b8\"/><circle cx=\"160\" cy=\"150\" r=\"5\" fill=\"#94a3b8\"/><path d=\"M 160 150 L 210 150\" stroke=\"#94a3b8\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"127\" cy=\"210\" r=\"18\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"127\" y=\"245\" text-anchor=\"middle\" fill=\"#ef4444\" font-size=\"12\" font-weight=\"700\">Corrente = Zero</text><rect x=\"265\" y=\"20\" width=\"215\" height=\"240\" rx=\"8\" fill=\"#111c38\"/><text x=\"372\" y=\"50\" text-anchor=\"middle\" fill=\"#22c55e\" font-size=\"15\" font-weight=\"700\">Circuito Fechado</text><text x=\"372\" y=\"70\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Ponte abaixada: fluxo livre</text><path d=\"M 290 150 L 455 150\" stroke=\"#f59e0b\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"340\" cy=\"150\" r=\"5\" fill=\"#fbbf24\"/><circle cx=\"405\" cy=\"150\" r=\"5\" fill=\"#fbbf24\"/><polygon points=\"375,145 385,150 375,155\" fill=\"#f59e0b\"/><circle cx=\"372\" cy=\"210\" r=\"18\" fill=\"#fef08a\" stroke=\"#f59e0b\" stroke-width=\"2\"/><line x1=\"372\" y1=\"184\" x2=\"372\" y2=\"176\" stroke=\"#f59e0b\" stroke-width=\"2\"/><line x1=\"392\" y1=\"196\" x2=\"398\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"2\"/><line x1=\"352\" y1=\"196\" x2=\"346\" y2=\"190\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"372\" y=\"245\" text-anchor=\"middle\" fill=\"#22c55e\" font-size=\"12\" font-weight=\"700\">Corrente Circulando</text></svg>", "quote": "Abrir um circuito é como erguer uma ponte levadiça: o trajeto se interrompe e o fluxo para por completo antes mesmo de tentar atravessar."}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  return { isCorrect: true, title: 'Princípio da Ponte', message: 'Perfeito! Circuito aberto significa caminho interrompido e corrente zerada. Circuito fechado significa percurso contínuo de ponta a ponta.' };
}
    },
    {
      stepId: "step-6-o-interruptor-do-quarto",
      stepType: "multiple_choice",
      title: "A luz do seu quarto",
      pedagogicalIntent: "Aplicar a distincao entre circuito aberto e fechado para desmistificar o funcionamento de interruptores residenciais cotidianos e a conservacao de energia da fonte.",
      hook: "Quando você aperta o interruptor na parede para apagar a lampada do seu quarto antes de dormir, o que você acabou de fazer com aquele circuito?",
      instruction: "Escolha a alternativa que descreve com precisão o estado do circuito da sua casa quando a luz esta apagada.",
      fillBlankTarget: "",
      declarativeConfig: {"svg": "<svg viewBox=\"0 0 500 180\" width=\"100%\"><rect width=\"500\" height=\"180\" fill=\"#0f172a\" rx=\"12\"/><rect x=\"60\" y=\"40\" width=\"90\" height=\"100\" rx=\"8\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"3\"/><rect x=\"85\" y=\"60\" width=\"40\" height=\"60\" rx=\"4\" fill=\"#334155\"/><path d=\"M 90 75 L 120 65 L 120 95 L 90 105 Z\" fill=\"#64748b\"/><text x=\"105\" y=\"160\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Interruptor de Parede</text><path d=\"M 150 90 L 230 90 L 260 65\" stroke=\"#f59e0b\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"230\" cy=\"90\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"280\" cy=\"90\" r=\"4\" fill=\"#fbbf24\"/><path d=\"M 280 90 L 390 90\" stroke=\"#f59e0b\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"420\" cy=\"90\" r=\"22\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M 410 90 Q 420 75 430 90\" stroke=\"#94a3b8\" stroke-width=\"2\" fill=\"none\"/><text x=\"420\" y=\"135\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Lâmpada do Quarto</text></svg>", "options": [{"id": "opt-1", "text": "Você fechou o circuito, permitindo que a eletricidade encontre um ralo para escapar da lâmpada."}, {"id": "opt-2", "text": "Você apenas cobriu a lâmpada com uma trava interna para esconder sua luminosidade."}, {"id": "opt-3", "text": "Você desviou a corrente elétrica para que ela viaje de volta para a tomada em círculos."}, {"id": "opt-4", "text": "Você abriu o circuito, separando duas peças condutoras e impedindo qualquer corrente de circular."}]},
      initialState: {"selectedOption": null},
      render: function(containerEl, state, onInteract, helpers) {
  helpers.renderDeclarativeStep("multiple_choice", {"svg": "<svg viewBox=\"0 0 500 180\" width=\"100%\"><rect width=\"500\" height=\"180\" fill=\"#0f172a\" rx=\"12\"/><rect x=\"60\" y=\"40\" width=\"90\" height=\"100\" rx=\"8\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"3\"/><rect x=\"85\" y=\"60\" width=\"40\" height=\"60\" rx=\"4\" fill=\"#334155\"/><path d=\"M 90 75 L 120 65 L 120 95 L 90 105 Z\" fill=\"#64748b\"/><text x=\"105\" y=\"160\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Interruptor de Parede</text><path d=\"M 150 90 L 230 90 L 260 65\" stroke=\"#f59e0b\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"230\" cy=\"90\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"280\" cy=\"90\" r=\"4\" fill=\"#fbbf24\"/><path d=\"M 280 90 L 390 90\" stroke=\"#f59e0b\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"420\" cy=\"90\" r=\"22\" fill=\"#1e293b\" stroke=\"#64748b\" stroke-width=\"3\"/><path d=\"M 410 90 Q 420 75 430 90\" stroke=\"#94a3b8\" stroke-width=\"2\" fill=\"none\"/><text x=\"420\" y=\"135\" text-anchor=\"middle\" fill=\"#94a3b8\" font-size=\"12\">Lâmpada do Quarto</text></svg>", "options": [{"id": "opt-1", "text": "Você fechou o circuito, permitindo que a eletricidade encontre um ralo para escapar da lâmpada."}, {"id": "opt-2", "text": "Você apenas cobriu a lâmpada com uma trava interna para esconder sua luminosidade."}, {"id": "opt-3", "text": "Você desviou a corrente elétrica para que ela viaje de volta para a tomada em círculos."}, {"id": "opt-4", "text": "Você abriu o circuito, separando duas peças condutoras e impedindo qualquer corrente de circular."}]}, containerEl, state, onInteract, helpers);
},
      validate: function(state) {
  if (!state || !state.selectedOption) {
    return { isCorrect: false, title: 'Selecione uma resposta', message: 'Analise o que acontece mecanicamente com o circuito quando você desliga a luz do quarto.' };
  }
  if (state.selectedOption === 'opt-4') {
    return { isCorrect: true, title: 'Caminho Aberto!', message: 'Perfeito! Apagar a lâmpada significa justamente abrir o circuito: levantar a ponte metálica interna para que a corrente não consiga fluir.' };
  }
  if (state.selectedOption === 'opt-1') {
    return { isCorrect: false, title: 'Cuidado com o sentido das palavras', message: 'No dia a dia dizemos abrir a torneira para a água correr. Mas na eletricidade é o contrário: abrir o circuito significa separar as peças metálicas e deixar um vão sem passagem.' };
  }
  if (state.selectedOption === 'opt-3') {
    return { isCorrect: false, title: 'Pense no caminho físico', message: 'O interruptor comum simplesmente separa os contatos de metal. Sem uma ponte condutora para atravessar, a corrente não segue caminho algum.' };
  }
  return { isCorrect: false, title: 'Olhe a fiação', message: 'O interruptor fica na parede, distante da lâmpada. Ele atua diretamente na fiação elétrica abrindo ou fechando a passagem.' };
}
    }
  ]
};
