/**
 * Módulo de Lição Interativa: A Linguagem dos Números Mistos
 * Curso: alem-da-unidade
 * Corrigido para alinhar perfeitamente com o enunciado e intenção pedagógica de cada atividade.
 */

window.currentLessonModule = {
  courseId: "alem-da-unidade",
  lessonId: "a-linguagem-dos-numeros-mistos",
  title: "A Linguagem dos Números Mistos",
  description: "Aprenda a descrever a mesma quantidade de duas formas práticas: contando todas as fatias soltas ou reunindo as pizzas inteiras com os pedaços que restaram.",
  steps: [
    {
      stepId: "step-1-reunindo-fatias",
      stepType: "svg_interactive",
      title: "Juntando pedaços na mesa",
      pedagogicalIntent: "Perceber visualmente que uma pilha de fatias soltas pode ser vista tanto como um punhado de pedaços quanto como caixas cheias mais uma sobra.",
      hook: "Imagine que sobraram 7 fatias iguais de pizza sobre a mesa, e cada pizza inteira tem 4 fatias.",
      instruction: "Toque nas fatias soltas para colocá-las dentro da primeira caixa redonda até completá-la.",
      fillBlankTarget: "",
      initialState: {
        caixa1_preenchida: 0,
        fatias_restantes_fora: 7,
        sliceLocations: ["board", "board", "board", "board", "board", "board", "board"]
      },
      render: function(containerEl, state, onInteract, helpers) {
        containerEl.innerHTML = '';
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 380 250');
        svg.style.width = '100%';
        svg.style.height = 'auto';
        svg.style.display = 'block';
        svg.style.userSelect = 'none';

        function drawUI() {
          svg.innerHTML = '';
          if (!Array.isArray(state.sliceLocations)) {
            state.sliceLocations = ['board', 'board', 'board', 'board', 'board', 'board', 'board'];
          }
          const boxCount = state.sliceLocations.filter(loc => loc === 'box1').length;
          state.caixa1_preenchida = boxCount;
          state.fatias_restantes_fora = 7 - boxCount;

          // Caixa 1 (Esquerda)
          const boxG = document.createElementNS(svgNS, 'g');
          const boxShadow = document.createElementNS(svgNS, 'rect');
          boxShadow.setAttribute('x', '16');
          boxShadow.setAttribute('y', '38');
          boxShadow.setAttribute('width', '148');
          boxShadow.setAttribute('height', '148');
          boxShadow.setAttribute('rx', '18');
          boxShadow.setAttribute('fill', '#0f172a');
          boxShadow.setAttribute('opacity', '0.08');
          boxG.appendChild(boxShadow);

          const boxBody = document.createElementNS(svgNS, 'rect');
          boxBody.setAttribute('x', '16');
          boxBody.setAttribute('y', '34');
          boxBody.setAttribute('width', '148');
          boxBody.setAttribute('height', '148');
          boxBody.setAttribute('rx', '18');
          boxBody.setAttribute('fill', '#f8fafc');
          boxBody.setAttribute('stroke', '#334155');
          boxBody.setAttribute('stroke-width', '2.5');
          boxG.appendChild(boxBody);

          const plate = document.createElementNS(svgNS, 'circle');
          plate.setAttribute('cx', '90');
          plate.setAttribute('cy', '108');
          plate.setAttribute('r', '54');
          plate.setAttribute('fill', '#f1f5f9');
          plate.setAttribute('stroke', '#cbd5e1');
          plate.setAttribute('stroke-width', '2');
          plate.setAttribute('stroke-dasharray', '4,4');
          boxG.appendChild(plate);

          const lineH = document.createElementNS(svgNS, 'line');
          lineH.setAttribute('x1', '36');
          lineH.setAttribute('y1', '108');
          lineH.setAttribute('x2', '144');
          lineH.setAttribute('y2', '108');
          lineH.setAttribute('stroke', '#cbd5e1');
          lineH.setAttribute('stroke-width', '2');
          lineH.setAttribute('stroke-dasharray', '4,4');
          boxG.appendChild(lineH);

          const lineV = document.createElementNS(svgNS, 'line');
          lineV.setAttribute('x1', '90');
          lineV.setAttribute('y1', '54');
          lineV.setAttribute('x2', '90');
          lineV.setAttribute('y2', '162');
          lineV.setAttribute('stroke', '#cbd5e1');
          lineV.setAttribute('stroke-width', '2');
          lineV.setAttribute('stroke-dasharray', '4,4');
          boxG.appendChild(lineV);

          const boxTitle = document.createElementNS(svgNS, 'text');
          boxTitle.setAttribute('x', '90');
          boxTitle.setAttribute('y', '22');
          boxTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
          boxTitle.setAttribute('font-size', '16');
          boxTitle.setAttribute('font-weight', '700');
          boxTitle.setAttribute('fill', '#1e293b');
          boxTitle.setAttribute('text-anchor', 'middle');
          boxTitle.textContent = 'Caixa 1 (1 Inteira)';
          boxG.appendChild(boxTitle);

          const boxCountText = document.createElementNS(svgNS, 'text');
          boxCountText.setAttribute('x', '90');
          boxCountText.setAttribute('y', '206');
          boxCountText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
          boxCountText.setAttribute('font-size', '18');
          boxCountText.setAttribute('font-weight', '700');
          boxCountText.setAttribute('fill', boxCount === 4 ? '#16a34a' : '#2563eb');
          boxCountText.setAttribute('text-anchor', 'middle');
          boxCountText.textContent = boxCount + ' / 4 fatias';
          boxG.appendChild(boxCountText);

          svg.appendChild(boxG);

          // Tábua de corte (Direita)
          const boardG = document.createElementNS(svgNS, 'g');
          const boardShadow = document.createElementNS(svgNS, 'rect');
          boardShadow.setAttribute('x', '184');
          boardShadow.setAttribute('y', '38');
          boardShadow.setAttribute('width', '180');
          boardShadow.setAttribute('height', '148');
          boardShadow.setAttribute('rx', '18');
          boardShadow.setAttribute('fill', '#0f172a');
          boardShadow.setAttribute('opacity', '0.08');
          boardG.appendChild(boardShadow);

          const boardBody = document.createElementNS(svgNS, 'rect');
          boardBody.setAttribute('x', '184');
          boardBody.setAttribute('y', '34');
          boardBody.setAttribute('width', '180');
          boardBody.setAttribute('height', '148');
          boardBody.setAttribute('rx', '18');
          boardBody.setAttribute('fill', '#f8fafc');
          boardBody.setAttribute('stroke', '#94a3b8');
          boardBody.setAttribute('stroke-width', '2');
          boardG.appendChild(boardBody);

          const boardTitle = document.createElementNS(svgNS, 'text');
          boardTitle.setAttribute('x', '274');
          boardTitle.setAttribute('y', '22');
          boardTitle.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
          boardTitle.setAttribute('font-size', '16');
          boardTitle.setAttribute('font-weight', '700');
          boardTitle.setAttribute('fill', '#1e293b');
          boardTitle.setAttribute('text-anchor', 'middle');
          boardTitle.textContent = 'Mesa com fatias soltas';
          boardG.appendChild(boardTitle);

          const boardCountText = document.createElementNS(svgNS, 'text');
          boardCountText.setAttribute('x', '274');
          boardCountText.setAttribute('y', '206');
          boardCountText.setAttribute('font-family', 'system-ui, -apple-system, sans-serif');
          boardCountText.setAttribute('font-size', '18');
          boardCountText.setAttribute('font-weight', '700');
          boardCountText.setAttribute('fill', '#475569');
          boardCountText.setAttribute('text-anchor', 'middle');
          boardCountText.textContent = state.fatias_restantes_fora + ' restantes fora';
          boardG.appendChild(boardCountText);

          svg.appendChild(boardG);

          // Quadrantes da Caixa 1
          const quadrantPaths = [
            { d: 'M 90 108 L 90 56 A 52 52 0 0 1 142 108 Z', crust: 'M 90 56 A 52 52 0 0 1 142 108', pepX: 112, pepY: 86 },
            { d: 'M 90 108 L 142 108 A 52 52 0 0 1 90 160 Z', crust: 'M 142 108 A 52 52 0 0 1 90 160', pepX: 112, pepY: 130 },
            { d: 'M 90 108 L 90 160 A 52 52 0 0 1 38 108 Z', crust: 'M 90 160 A 52 52 0 0 1 38 108', pepX: 68, pepY: 130 },
            { d: 'M 90 108 L 38 108 A 52 52 0 0 1 90 56 Z', crust: 'M 38 108 A 52 52 0 0 1 90 56', pepX: 68, pepY: 86 }
          ];

          let currentBoxSlot = 0;
          state.sliceLocations.forEach((loc, idx) => {
            if (loc === 'box1' && currentBoxSlot < 4) {
              const q = quadrantPaths[currentBoxSlot];
              currentBoxSlot++;
              const sliceG = document.createElementNS(svgNS, 'g');
              sliceG.classList.add('interactive-piece');
              sliceG.style.cursor = 'pointer';

              const wedge = document.createElementNS(svgNS, 'path');
              wedge.setAttribute('d', q.d);
              wedge.setAttribute('fill', '#f59e0b');
              wedge.setAttribute('stroke', '#b45309');
              wedge.setAttribute('stroke-width', '1.5');
              sliceG.appendChild(wedge);

              const crust = document.createElementNS(svgNS, 'path');
              crust.setAttribute('d', q.crust);
              crust.setAttribute('fill', 'none');
              crust.setAttribute('stroke', '#b45309');
              crust.setAttribute('stroke-width', '5.5');
              crust.setAttribute('stroke-linecap', 'round');
              sliceG.appendChild(crust);

              const pep = document.createElementNS(svgNS, 'circle');
              pep.setAttribute('cx', String(q.pepX));
              pep.setAttribute('cy', String(q.pepY));
              pep.setAttribute('r', '4.5');
              pep.setAttribute('fill', '#ef4444');
              sliceG.appendChild(pep);

              sliceG.addEventListener('click', () => {
                helpers.playSound('release');
                state.sliceLocations[idx] = 'board';
                const newBoxCount = state.sliceLocations.filter(l => l === 'box1').length;
                state.caixa1_preenchida = newBoxCount;
                state.fatias_restantes_fora = 7 - newBoxCount;
                onInteract(Object.assign({}, state));
                drawUI();
              });
              svg.appendChild(sliceG);
            }
          });

          // Posições fixas na tábua (7 slots bem distribuídos)
          const boardPositions = [
            { cx: 216, cy: 74 },
            { cx: 274, cy: 74 },
            { cx: 332, cy: 74 },
            { cx: 210, cy: 136 },
            { cx: 252, cy: 136 },
            { cx: 296, cy: 136 },
            { cx: 338, cy: 136 }
          ];

          state.sliceLocations.forEach((loc, idx) => {
            if (loc === 'board') {
              const pos = boardPositions[idx];
              const itemG = document.createElementNS(svgNS, 'g');
              itemG.classList.add('interactive-piece');
              itemG.style.cursor = 'pointer';

              const hit = document.createElementNS(svgNS, 'circle');
              hit.setAttribute('cx', String(pos.cx));
              hit.setAttribute('cy', String(pos.cy));
              hit.setAttribute('r', '26');
              hit.setAttribute('fill', 'transparent');
              itemG.appendChild(hit);

              const x0 = pos.cx - 13;
              const y0 = pos.cy + 13;
              const dWedge = `M ${x0} ${y0} L ${x0} ${y0 - 28} A 28 28 0 0 1 ${x0 + 28} ${y0} Z`;
              const dCrust = `M ${x0} ${y0 - 28} A 28 28 0 0 1 ${x0 + 28} ${y0}`;

              const wedge = document.createElementNS(svgNS, 'path');
              wedge.setAttribute('d', dWedge);
              wedge.setAttribute('fill', '#f59e0b');
              wedge.setAttribute('stroke', '#b45309');
              wedge.setAttribute('stroke-width', '1.5');
              itemG.appendChild(wedge);

              const crust = document.createElementNS(svgNS, 'path');
              crust.setAttribute('d', dCrust);
              crust.setAttribute('fill', 'none');
              crust.setAttribute('stroke', '#b45309');
              crust.setAttribute('stroke-width', '4.5');
              crust.setAttribute('stroke-linecap', 'round');
              itemG.appendChild(crust);

              const pep = document.createElementNS(svgNS, 'circle');
              pep.setAttribute('cx', String(x0 + 12));
              pep.setAttribute('cy', String(y0 - 12));
              pep.setAttribute('r', '4');
              pep.setAttribute('fill', '#ef4444');
              itemG.appendChild(pep);

              itemG.addEventListener('click', () => {
                const currentBoxCount = state.sliceLocations.filter(l => l === 'box1').length;
                if (currentBoxCount < 4) {
                  helpers.playSound('snap');
                  state.sliceLocations[idx] = 'box1';
                  const updatedCount = state.sliceLocations.filter(l => l === 'box1').length;
                  state.caixa1_preenchida = updatedCount;
                  state.fatias_restantes_fora = 7 - updatedCount;
                  onInteract(Object.assign({}, state));
                  drawUI();
                } else {
                  helpers.playSound('tick');
                }
              });
              svg.appendChild(itemG);
            }
          });
        }

        drawUI();
        containerEl.appendChild(svg);
      },
      validate: function(state) {
        if (state && state.caixa1_preenchida === 4 && state.fatias_restantes_fora === 3) {
          return {
            isCorrect: true,
            title: 'Uma caixa garantida',
            message: 'Com 4 fatias você montou exatamente 1 pizza inteira. Ainda sobraram 3 fatias soltas sobre a tábua.'
          };
        }
        if (!state || state.caixa1_preenchida < 4) {
          return {
            isCorrect: false,
            title: 'Ainda cabe mais',
            message: 'Lembre-se de que a caixa foi feita para receber 4 fatias idênticas. Continue preenchendo até que ela fique completamente cheia.'
          };
        }
        return {
          isCorrect: false,
          title: 'Observe o espaço',
          message: 'Coloque exatamente o número de fatias necessário para fechar a primeira pizza inteira.'
        };
      }
    },
    {
      stepId: "step-2-dois-olhares",
      stepType: "multiple_choice",
      title: "Duas maneiras de falar",
      pedagogicalIntent: "Conectar a representação em fração imprópria (7/4) com a visualização mista (1 inteira e 3/4) sem recorrer a regras abstratas de conversão.",
      hook: "Agora temos 1 pizza inteira fechada na caixa e 3 fatias soltas na outra bandeja.",
      instruction: "Se cada fatia representa um quarto (1/4) de pizza, como duas pessoas diferentes podem descrever essa mesma quantidade com exatidão?",
      fillBlankTarget: "",
      initialState: { selectedOption: null },
      render: function(containerEl, state, onInteract, helpers) {
        containerEl.innerHTML = '';
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 380 220');
        svg.style.width = '100%';
        svg.style.height = 'auto';
        svg.style.display = 'block';

        svg.innerHTML = `
          <!-- Caixa 1 (4 de 4) -->
          <rect x="22" y="24" width="148" height="148" rx="18" fill="#0f172a" opacity="0.08" />
          <rect x="22" y="20" width="148" height="148" rx="18" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
          <g>
            <path d="M 96 94 L 96 42 A 52 52 0 0 1 148 94 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <path d="M 96 42 A 52 52 0 0 1 148 94" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round" />
            <circle cx="118" cy="72" r="4.5" fill="#ef4444" />

            <path d="M 96 94 L 148 94 A 52 52 0 0 1 96 146 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <path d="M 148 94 A 52 52 0 0 1 96 146" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round" />
            <circle cx="118" cy="116" r="4.5" fill="#ef4444" />

            <path d="M 96 94 L 96 146 A 52 52 0 0 1 44 94 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <path d="M 96 146 A 52 52 0 0 1 44 94" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round" />
            <circle cx="74" cy="116" r="4.5" fill="#ef4444" />

            <path d="M 96 94 L 44 94 A 52 52 0 0 1 96 42 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <path d="M 44 94 A 52 52 0 0 1 96 42" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round" />
            <circle cx="74" cy="72" r="4.5" fill="#ef4444" />
          </g>
          <text x="96" y="196" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#1e293b" text-anchor="middle">Caixa 1 (1 inteira: 4/4)</text>

          <!-- Caixa 2 (3 de 4) -->
          <rect x="210" y="24" width="148" height="148" rx="18" fill="#0f172a" opacity="0.08" />
          <rect x="210" y="20" width="148" height="148" rx="18" fill="#f8fafc" stroke="#334155" stroke-width="2.5" />
          <circle cx="284" cy="94" r="52" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4" />
          <line x1="232" y1="94" x2="336" y2="94" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4" />
          <line x1="284" y1="42" x2="284" y2="146" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,4" />
          <g>
            <path d="M 284 94 L 284 42 A 52 52 0 0 1 336 94 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <path d="M 284 42 A 52 52 0 0 1 336 94" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round" />
            <circle cx="306" cy="72" r="4.5" fill="#ef4444" />

            <path d="M 284 94 L 336 94 A 52 52 0 0 1 284 146 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <path d="M 336 94 A 52 52 0 0 1 284 146" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round" />
            <circle cx="306" cy="116" r="4.5" fill="#ef4444" />

            <path d="M 284 94 L 284 146 A 52 52 0 0 1 232 94 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <path d="M 284 146 A 52 52 0 0 1 232 94" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round" />
            <circle cx="262" cy="116" r="4.5" fill="#ef4444" />
          </g>
          <text x="284" y="196" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#2563eb" text-anchor="middle">Caixa 2 (sobra: 3/4)</text>
        `;
        containerEl.appendChild(svg);

        const options = [
          { id: 'opt-1', text: 'Dizendo que temos 7 quartos de pizza ou dizendo que temos 1 pizza inteira mais 3 quartos.' },
          { id: 'opt-2', text: 'Dizendo que temos 7 pizzas completas ou dizendo que temos 4 fatias soltas.' },
          { id: 'opt-3', text: 'Dizendo que temos 3 pizzas inteiras e apenas 1 quarto de sobra.' }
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
        if (state.selectedOption === 'opt-1') {
          return {
            isCorrect: true,
            title: 'Dois pontos de vista perfeitos',
            message: 'Contar fatia por fatia nos dá 7 quartos (7/4). Olhar para as caixas nos dá 1 inteira e 3 quartos (1 3/4). As duas frases representam a mesma quantidade de comida.'
          };
        }
        if (state.selectedOption === 'opt-2') {
          return {
            isCorrect: false,
            title: 'Fatias não são pizzas inteiras',
            message: 'Sete fatias pequenas de um quarto formam sete pizzas inteiras ou apenas alguns pedaços reunidos? Pense no tamanho real de cada pedaço.'
          };
        }
        if (state.selectedOption === 'opt-3') {
          return {
            isCorrect: false,
            title: 'Conte as caixas completas',
            message: 'Quantas caixas estão completamente fechadas e cheias? Apenas uma caixa conseguiu ser completada.'
          };
        }
        return {
          isCorrect: false,
          title: 'Análise a mesa',
          message: 'Pense nas duas falas: uma conta todos os pedacinhos soltos de tamanho 1/4; a outra diz quantas caixas cheias temos e quantos pedaços sobraram.'
        };
      }
    },
    {
      stepId: "step-3-anatomia-do-numero-misto",
      stepType: "conceptual_screen",
      title: "O que chamamos de número misto",
      pedagogicalIntent: "Compreender a anatomia e a leitura de um número misto, distinguindo a parte inteira da fração que a acompanha.",
      hook: "Quando juntamos um número inteiro com uma fraçãozinha logo ao lado, criamos um número misto.",
      instruction: "O número grande representa as caixas totalmente cheias, enquanto a fração menor ao lado indica a sobra de fatias da caixa seguinte.",
      fillBlankTarget: "",
      initialState: {},
      render: function(containerEl, state, onInteract, helpers) {
        containerEl.innerHTML = '';
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 500 240');
        svg.style.width = '100%';
        svg.style.maxWidth = '520px';
        svg.style.margin = '0 auto 12px auto';
        svg.style.display = 'block';

        svg.innerHTML = `
          <!-- Fundo suave do diagrama -->
          <rect x="8" y="8" width="484" height="224" rx="20" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5" />

          <!-- Balão explicativo da Parte Inteira -->
          <rect x="42" y="24" width="168" height="42" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
          <text x="126" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#0f172a" text-anchor="middle">Parte Inteira</text>
          <text x="126" y="58" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748b" text-anchor="middle">(caixas cheias completas)</text>
          <path d="M 126 66 L 126 82" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
          <polygon points="126,86 122,78 130,78" fill="#94a3b8" />

          <!-- Balão explicativo da Fração da Sobra -->
          <rect x="282" y="24" width="176" height="42" rx="10" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5" />
          <text x="370" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#1d4ed8" text-anchor="middle">Fração da Sobra</text>
          <text x="370" y="58" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#3b82f6" text-anchor="middle">(pedaços que restaram)</text>
          <path d="M 370 66 L 370 82" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" />
          <polygon points="370,86 366,78 374,78" fill="#3b82f6" />

          <!-- Número Misto em Destaque Editorial -->
          <!-- Inteiro '1' -->
          <text x="195" y="146" font-family="system-ui, -apple-system, sans-serif" font-size="76" font-weight="800" fill="#0f172a" text-anchor="middle">1</text>

          <!-- Fração '3/4' -->
          <text x="280" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="40" font-weight="800" fill="#2563eb" text-anchor="middle">3</text>
          <line x1="260" y1="130" x2="300" y2="130" stroke="#2563eb" stroke-width="4" stroke-linecap="round" />
          <text x="280" y="165" font-family="system-ui, -apple-system, sans-serif" font-size="40" font-weight="800" fill="#2563eb" text-anchor="middle">4</text>

          <!-- Representação Visual Reduzida Abaixo -->
          <!-- Caixa Fechada (1 Inteiro) -->
          <g transform="translate(100, 172)">
            <rect x="0" y="0" width="76" height="42" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.5" />
            <circle cx="22" cy="21" r="12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5" />
            <path d="M 18 21 L 21 24 L 27 18" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <text x="40" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#15803d">1 inteira</text>
          </g>

          <text x="245" y="198" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#94a3b8" text-anchor="middle">+</text>

          <!-- Caixa Aberta (3/4) -->
          <g transform="translate(305, 172)">
            <rect x="0" y="0" width="88" height="42" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5" />
            <circle cx="22" cy="21" r="12" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="2,2" />
            <path d="M 22 21 L 22 9 A 12 12 0 1 1 10 21 Z" fill="#f59e0b" />
            <text x="44" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#1d4ed8">3/4 sobra</text>
          </g>
        `;

        containerEl.appendChild(svg);

        const quote = document.createElement('div');
        quote.className = 'statement-quote';
        quote.innerHTML = 'O número misto <strong>1 ¾</strong> simplesmente junta o mundo dos <strong>inteiros</strong> com as <strong>fatias soltas</strong>. Lemos como: <em>"uma pizza inteira e três quartos"</em>.';
        containerEl.appendChild(quote);
      },
      validate: function(state) {
        return {
          isCorrect: true,
          title: 'Estrutura compreendida',
          message: 'O número misto simplesmente combina o mundo das coisas inteiras com o mundo das fatias que não completaram mais uma unidade.'
        };
      }
    },
    {
      stepId: "step-4-pareando-linguagens",
      stepType: "drag_match",
      title: "Duas linguagens, mesma comida",
      pedagogicalIntent: "Consolidar a equivalência direta entre a contagem de fatias puras (fração) e a contagem de caixas cheias com sobra (número misto) em diferentes quantidades.",
      hook: "Cada pizza agora é cortada em 3 pedaços iguais (terços).",
      instruction: "Arraste cada total de fatias até a sua forma mista equivalente ou toque no cartão e depois no seu par correspondente.",
      fillBlankTarget: "",
      initialState: {
        matches: {},
        selectedItem: null
      },
      render: function(containerEl, state, onInteract, helpers) {
        containerEl.innerHTML = '';
        const stateObj = Object.assign({ matches: {}, selectedItem: null }, state);
        stateObj.matches = Object.assign({}, stateObj.matches);

        // SVG ilustrando as 3 quantidades em terços
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 450 110');
        svg.style.width = '100%';
        svg.style.maxWidth = '450px';
        svg.style.margin = '0 auto 12px auto';
        svg.style.display = 'block';

        svg.innerHTML = `
          <!-- Grupo 1: 4 terços -->
          <g transform="translate(15, 10)">
            <rect x="0" y="0" width="125" height="90" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5" />
            <circle cx="45" cy="40" r="22" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <line x1="45" y1="40" x2="45" y2="18" stroke="#ffffff" stroke-width="1.5" />
            <line x1="45" y1="40" x2="64" y2="51" stroke="#ffffff" stroke-width="1.5" />
            <line x1="45" y1="40" x2="26" y2="51" stroke="#ffffff" stroke-width="1.5" />

            <path d="M 85 40 L 85 24 A 16 16 0 0 1 98 48 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <text x="62" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">4 terços (4/3)</text>
          </g>

          <!-- Grupo 2: 5 terços -->
          <g transform="translate(162, 10)">
            <rect x="0" y="0" width="125" height="90" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5" />
            <circle cx="42" cy="40" r="22" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <line x1="42" y1="40" x2="42" y2="18" stroke="#ffffff" stroke-width="1.5" />
            <line x1="42" y1="40" x2="61" y2="51" stroke="#ffffff" stroke-width="1.5" />
            <line x1="42" y1="40" x2="23" y2="51" stroke="#ffffff" stroke-width="1.5" />

            <path d="M 82 40 L 82 22 A 18 18 0 0 1 97 49 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <path d="M 94 40 L 94 22 A 18 18 0 0 1 109 49 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <text x="62" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">5 terços (5/3)</text>
          </g>

          <!-- Grupo 3: 7 terços -->
          <g transform="translate(310, 10)">
            <rect x="0" y="0" width="125" height="90" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5" />
            <circle cx="32" cy="40" r="18" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <line x1="32" y1="40" x2="32" y2="22" stroke="#ffffff" stroke-width="1.2" />
            <line x1="32" y1="40" x2="48" y2="49" stroke="#ffffff" stroke-width="1.2" />
            <line x1="32" y1="40" x2="16" y2="49" stroke="#ffffff" stroke-width="1.2" />

            <circle cx="70" cy="40" r="18" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <line x1="70" y1="40" x2="70" y2="22" stroke="#ffffff" stroke-width="1.2" />
            <line x1="70" y1="40" x2="86" y2="49" stroke="#ffffff" stroke-width="1.2" />
            <line x1="70" y1="40" x2="54" y2="49" stroke="#ffffff" stroke-width="1.2" />

            <path d="M 100 40 L 100 26 A 14 14 0 0 1 112 47 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <text x="62" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#1e293b" text-anchor="middle">7 terços (7/3)</text>
          </g>
        `;
        containerEl.appendChild(svg);

        // Configuração dos Alvos
        const targets = [
          { id: 'target-4-3', label: '4 terços de pizza (4/3)', expected: '1 e 1/3' },
          { id: 'target-5-3', label: '5 terços de pizza (5/3)', expected: '1 e 2/3' },
          { id: 'target-7-3', label: '7 terços de pizza (7/3)', expected: '2 e 1/3' }
        ];

        const allItems = ['1 e 1/3', '1 e 2/3', '2 e 1/3'];

        const board = document.createElement('div');
        board.className = 'match-board';

        function renderBoard() {
          board.innerHTML = '';
          const used = Object.values(stateObj.matches).filter(Boolean);
          const available = allItems.filter(item => !used.includes(item));

          // Pool de cartões disponíveis
          const pool = document.createElement('div');
          pool.className = 'match-pool';

          available.forEach(itemId => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'match-card' + (stateObj.selectedItem === itemId ? ' selected' : '');
            card.textContent = itemId;

            card.addEventListener('click', () => {
              if (stateObj.selectedItem === itemId) {
                stateObj.selectedItem = null;
                helpers.playSound('release');
              } else {
                stateObj.selectedItem = itemId;
                helpers.playSound('grab');
              }
              onInteract(Object.assign({}, stateObj));
              renderBoard();
            });

            pool.appendChild(card);
          });

          board.appendChild(pool);

          // Grid de correspondências
          const slotsGrid = document.createElement('div');
          slotsGrid.className = 'match-slots-grid';

          targets.forEach(target => {
            const row = document.createElement('div');
            row.className = 'match-pair-row';

            const labelEl = document.createElement('div');
            labelEl.className = 'match-target-label';
            labelEl.textContent = target.label;

            const slotEl = document.createElement('div');
            slotEl.className = 'match-slot';
            slotEl.setAttribute('data-slot-id', target.id);

            const matchedCard = stateObj.matches[target.id];
            if (matchedCard) {
              const placedBtn = document.createElement('button');
              placedBtn.type = 'button';
              placedBtn.className = 'match-card';
              placedBtn.textContent = matchedCard;
              placedBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                helpers.playSound('release');
                delete stateObj.matches[target.id];
                onInteract(Object.assign({}, stateObj));
                renderBoard();
              });
              slotEl.appendChild(placedBtn);
            } else {
              slotEl.textContent = stateObj.selectedItem ? 'Toque para encaixar' : 'Vazio (toque no cartão)';
            }

            slotEl.addEventListener('click', () => {
              if (stateObj.selectedItem) {
                helpers.playSound('snap');
                stateObj.matches[target.id] = stateObj.selectedItem;
                stateObj.selectedItem = null;
                onInteract(Object.assign({}, stateObj));
                renderBoard();
              }
            });

            row.appendChild(labelEl);
            row.appendChild(slotEl);
            slotsGrid.appendChild(row);
          });

          board.appendChild(slotsGrid);
        }

        renderBoard();
        containerEl.appendChild(board);
      },
      validate: function(state) {
        const m = (state && state.matches) || {};
        const slot1 = m['target-4-3'];
        const slot2 = m['target-5-3'];
        const slot3 = m['target-7-3'];

        const filledCount = [slot1, slot2, slot3].filter(Boolean).length;
        if (filledCount < 3) {
          return {
            isCorrect: false,
            title: 'Complete todos os pares',
            message: 'Associe cada contagem de fatias ao seu respectivo número misto para continuar.'
          };
        }

        if (slot1 === '1 e 1/3' && slot2 === '1 e 2/3' && slot3 === '2 e 1/3') {
          return {
            isCorrect: true,
            title: 'Equivalências exatas',
            message: 'Você percebeu o agrupamento: com 3 fatias formamos 1 pizza. Logo, 4 fatias dão 1 inteira e sobra 1; 5 fatias dão 1 inteira e sobram 2; 7 fatias completam 2 pizzas inteiras e ainda sobra 1 fatia.'
          };
        }

        if (slot3 === '1 e 1/3') {
          return {
            isCorrect: false,
            title: 'Conte quantas caixas fecham',
            message: 'Se cada pizza precisa de 3 fatias, quantas caixas completas conseguimos encher usando 7 fatias? Lembre-se: 3 fatias enchem a primeira e mais 3 enchem a segunda.'
          };
        }

        return {
          isCorrect: false,
          title: 'Agrupe de 3 em 3',
          message: 'Cada grupo de 3 fatias vira 1 pizza inteira. Veja quantas caixas completas você consegue formar e conte quantas fatias ficam sozinhas.'
        };
      }
    },
    {
      stepId: "step-5-descobrindo-as-sobras",
      stepType: "fill_in_the_blank",
      title: "Quantas fatias sobraram?",
      pedagogicalIntent: "Deduzir a quantidade de fatias restantes sem depender de desenhos pré-divididos, aplicando o princípio da divisão por caixas completas.",
      hook: "Uma turma encomendou fatias avulsas: no total chegaram 11 quartos (11/4) de pizza.",
      instruction: "Sabendo que cada pizza inteira precisa de 4 quartos, quantas fatias soltas sobraram depois de montar o máximo de pizzas inteiras possíveis?",
      fillBlankTarget: "3",
      initialState: {
        input_value: ""
      },
      render: function(containerEl, state, onInteract, helpers) {
        containerEl.innerHTML = '';
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 460 170');
        svg.style.width = '100%';
        svg.style.maxWidth = '480px';
        svg.style.margin = '0 auto 14px auto';
        svg.style.display = 'block';

        // Bancada com as 11 fatias alinhadas
        svg.innerHTML = `
          <!-- Bancada -->
          <rect x="8" y="14" width="444" height="110" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />

          <!-- Título da bancada -->
          <text x="230" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#475569" text-anchor="middle">11 fatias de 1/4 sobre a mesa (cada 4 formam 1 pizza)</text>

          <!-- 11 fatias desenhadas -->
          <!-- Pizza 1 (Fatias 1 a 4) -->
          <rect x="18" y="46" width="144" height="66" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5" stroke-dasharray="3,3" />
          <text x="90" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#2563eb" text-anchor="middle">1ª Pizza (4 fatias)</text>

          <!-- Pizza 2 (Fatias 5 a 8) -->
          <rect x="168" y="46" width="144" height="66" rx="8" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5" stroke-dasharray="3,3" />
          <text x="240" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#2563eb" text-anchor="middle">2ª Pizza (4 fatias)</text>

          <!-- Sobras (Fatias 9 a 11) -->
          <rect x="318" y="46" width="124" height="66" rx="8" fill="#fef3c7" stroke="#fcd34d" stroke-width="1.5" />
          <text x="380" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#b45309" text-anchor="middle">? Sobras</text>
        `;

        // Coordenadas x para as 11 fatias
        const sliceX = [32, 68, 104, 140, 182, 218, 254, 290, 335, 375, 415];
        sliceX.forEach((cx, i) => {
          const g = document.createElementNS(svgNS, 'g');
          const dWedge = `M ${cx} 84 L ${cx - 10} 56 A 16 16 0 0 1 ${cx + 10} 56 Z`;
          const wedge = document.createElementNS(svgNS, 'path');
          wedge.setAttribute('d', dWedge);
          wedge.setAttribute('fill', i < 8 ? '#f59e0b' : '#fbbf24');
          wedge.setAttribute('stroke', '#b45309');
          wedge.setAttribute('stroke-width', '1.2');
          g.appendChild(wedge);

          const crust = document.createElementNS(svgNS, 'path');
          crust.setAttribute('d', `M ${cx - 10} 56 A 16 16 0 0 1 ${cx + 10} 56`);
          crust.setAttribute('fill', 'none');
          crust.setAttribute('stroke', '#b45309');
          crust.setAttribute('stroke-width', '2.5');
          g.appendChild(crust);

          const pep = document.createElementNS(svgNS, 'circle');
          pep.setAttribute('cx', String(cx));
          pep.setAttribute('cy', '66');
          pep.setAttribute('r', '2.5');
          pep.setAttribute('fill', '#ef4444');
          g.appendChild(pep);

          svg.appendChild(g);
        });

        containerEl.appendChild(svg);

        // Bloco de entrada da resposta
        const formWrap = document.createElement('div');
        formWrap.className = 'statement-quote';
        formWrap.style.display = 'flex';
        formWrap.style.alignItems = 'center';
        formWrap.style.justifyContent = 'center';
        formWrap.style.gap = '12px';
        formWrap.style.padding = '16px';
        formWrap.style.flexWrap = 'wrap';

        const label = document.createElement('span');
        label.style.fontWeight = '700';
        label.style.fontSize = '1.05rem';
        label.style.color = '#1e293b';
        label.textContent = 'Fatias que sobraram soltas:';

        const input = document.createElement('input');
        input.type = 'text';
        input.inputMode = 'numeric';
        input.placeholder = '?';
        input.value = state.input_value || '';
        input.style.width = '70px';
        input.style.height = '46px';
        input.style.textAlign = 'center';
        input.style.fontSize = '1.4rem';
        input.style.fontWeight = '700';
        input.style.color = '#0f172a';
        input.style.border = '2px solid #2563eb';
        input.style.borderRadius = '10px';
        input.style.background = '#ffffff';
        input.style.outline = 'none';

        input.addEventListener('input', (e) => {
          state.input_value = e.target.value;
          onInteract(Object.assign({}, state, { input_value: e.target.value }));
        });

        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            document.getElementById('btnCheckAnswer')?.click();
          }
        });

        const suffix = document.createElement('span');
        suffix.style.fontWeight = '700';
        suffix.style.fontSize = '1.05rem';
        suffix.style.color = '#1e293b';
        suffix.textContent = 'fatias';

        formWrap.appendChild(label);
        formWrap.appendChild(input);
        formWrap.appendChild(suffix);
        containerEl.appendChild(formWrap);

        setTimeout(() => input.focus(), 100);
      },
      validate: function(state) {
        const val = String((state && state.input_value) || '').trim();
        if (val === '') {
          return {
            isCorrect: false,
            title: 'Digite sua resposta',
            message: 'Informe a quantidade de fatias que restaram soltas sobre a mesa.'
          };
        }
        if (val === '3') {
          return {
            isCorrect: true,
            title: 'Sobra calculada com precisão',
            message: 'Com 11 fatias, você usa 4 para a primeira pizza e 4 para a segunda pizza (totalizando 8 fatias em 2 pizzas inteiras). Restam exatamente 3 fatias soltas, formando 2 inteiras e 3/4.'
          };
        }
        if (val === '2') {
          return {
            isCorrect: false,
            title: 'Atenção ao que foi pedido',
            message: 'Duas é o número de pizzas que ficaram totalmente cheias. A pergunta busca os pedacinhos soltos que não conseguiram encher mais uma caixa.'
          };
        }
        if (val === '8') {
          return {
            isCorrect: false,
            title: 'Essas fatias já foram guardadas',
            message: 'Oito fatias foram usadas para fechar as caixas completas. Das 11 fatias do início, quantas ainda continuam sobre a mesa?'
          };
        }
        return {
          isCorrect: false,
          title: 'Conte de 4 em 4',
          message: 'Separe grupos de 4 fatias para cada pizza inteira. Veja quantas fatias restam depois de tirar todos os grupos de 4 possíveis.'
        };
      }
    },
    {
      stepId: "step-6-desafio-integrado",
      stepType: "multiple_choice",
      title: "Quem comeu mais pizza?",
      pedagogicalIntent: "Desconstruir o erro conceitual clássico de achar que frações com numerador maior que o denominador são 'impossíveis' ou representam números menores do que 1.",
      hook: "Dois amigos pediram pizzas do mesmo tamanho cortadas em 6 fatias iguais.",
      instruction: "Lucas disse: 'Eu comi 13 sextos (13/6) de pizza'. Sofia disse: 'Eu comi 2 pizzas inteiras e mais 1 sexto (2 1/6)'. Quem comeu mais?",
      fillBlankTarget: "",
      initialState: { selectedOption: null },
      render: function(containerEl, state, onInteract, helpers) {
        containerEl.innerHTML = '';
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 460 210');
        svg.style.width = '100%';
        svg.style.maxWidth = '480px';
        svg.style.margin = '0 auto 12px auto';
        svg.style.display = 'block';

        // Bandeja de Lucas vs Bandeja de Sofia
        svg.innerHTML = `
          <!-- Bandeja do Lucas (Esquerda) -->
          <rect x="12" y="14" width="206" height="182" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
          <text x="115" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">Lucas: 13/6 de pizza</text>

          <!-- Lucas: Pizza 1 (6 fatias) -->
          <g transform="translate(62, 85)">
            <circle cx="0" cy="0" r="28" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke="#ffffff" stroke-width="1.5" />
            <line x1="-24.2" y1="-14" x2="24.2" y2="14" stroke="#ffffff" stroke-width="1.5" />
            <line x1="-24.2" y1="14" x2="24.2" y2="-14" stroke="#ffffff" stroke-width="1.5" />
            <text x="0" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">6 fatias</text>
          </g>

          <text x="115" y="88" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#94a3b8" text-anchor="middle">+</text>

          <!-- Lucas: Pizza 2 (6 fatias) -->
          <g transform="translate(168, 85)">
            <circle cx="0" cy="0" r="28" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke="#ffffff" stroke-width="1.5" />
            <line x1="-24.2" y1="-14" x2="24.2" y2="14" stroke="#ffffff" stroke-width="1.5" />
            <line x1="-24.2" y1="14" x2="24.2" y2="-14" stroke="#ffffff" stroke-width="1.5" />
            <text x="0" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">6 fatias</text>
          </g>

          <!-- Lucas: Prato com a 13ª fatia (1 fatia solta) -->
          <g transform="translate(115, 150)">
            <rect x="-42" y="-14" width="84" height="28" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2" />
            <text x="0" y="4" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#2563eb" text-anchor="middle">+ 1 fatia = 13/6</text>
          </g>

          <!-- Bandeja da Sofia (Direita) -->
          <rect x="242" y="14" width="206" height="182" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2" />
          <text x="345" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#0f172a" text-anchor="middle">Sofia: 2 e 1/6 de pizza</text>

          <!-- Sofia: Caixa 1 (1 Inteira) -->
          <g transform="translate(292, 85)">
            <circle cx="0" cy="0" r="28" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke="#ffffff" stroke-width="1.5" />
            <line x1="-24.2" y1="-14" x2="24.2" y2="14" stroke="#ffffff" stroke-width="1.5" />
            <line x1="-24.2" y1="14" x2="24.2" y2="-14" stroke="#ffffff" stroke-width="1.5" />
            <text x="0" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#16a34a" text-anchor="middle">1 inteira</text>
          </g>

          <text x="345" y="88" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#94a3b8" text-anchor="middle">+</text>

          <!-- Sofia: Caixa 2 (1 Inteira) -->
          <g transform="translate(398, 85)">
            <circle cx="0" cy="0" r="28" fill="#f59e0b" stroke="#b45309" stroke-width="1.5" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke="#ffffff" stroke-width="1.5" />
            <line x1="-24.2" y1="-14" x2="24.2" y2="14" stroke="#ffffff" stroke-width="1.5" />
            <line x1="-24.2" y1="14" x2="24.2" y2="-14" stroke="#ffffff" stroke-width="1.5" />
            <text x="0" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#16a34a" text-anchor="middle">1 inteira</text>
          </g>

          <!-- Sofia: Prato com a sobra de 1/6 -->
          <g transform="translate(345, 150)">
            <rect x="-42" y="-14" width="84" height="28" rx="6" fill="#dcfce7" stroke="#86efac" stroke-width="1.2" />
            <text x="0" y="4" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#15803d" text-anchor="middle">+ 1/6 sobra</text>
          </g>
        `;

        containerEl.appendChild(svg);

        const options = [
          {
            id: 'opt-1',
            text: 'Lucas comeu mais, pois 13 fatias é um número maior do que 2.'
          },
          {
            id: 'opt-2',
            text: 'Sofia comeu mais, porque duas pizzas inteiras sempre superam qualquer contagem de fatias.'
          },
          {
            id: 'opt-3',
            text: 'Os dois comeram exatamente a mesma quantidade de pizza.'
          }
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
            title: 'Mestres da mesma linguagem',
            message: 'Como cada pizza tem 6 fatias, 2 pizzas inteiras usam 12 fatias. Com mais 1 fatia de sobra, temos 13 fatias no total. Lucas falou contando as fatias soltas (13/6) e Sofia falou reunindo as caixas cheias (2 1/6). Ambos comeram exatamente o mesmo.'
          };
        }

        if (state.selectedOption === 'opt-1') {
          return {
            isCorrect: false,
            title: 'Pense no tamanho dos pedaços',
            message: 'Treze fatias de um sexto formam quantas pizzas completas? Lembre-se de que a cada 6 fatias completamos uma caixa cheia.'
          };
        }

        if (state.selectedOption === 'opt-2') {
          return {
            isCorrect: false,
            title: 'Converta as fatias de Lucas',
            message: 'Quantas caixas inteiras de 6 fatias você consegue encher com os 13 pedaços que Lucas comeu? Faça as contas de quantas pizzas inteiras cabem ali.'
          };
        }

        return {
          isCorrect: false,
          title: 'Compare os dois jeitos de falar',
          message: 'Transforme mentalmente as 13 fatias em caixas de 6 pedaços para descobrir quantas pizzas inteiras e quantas sobras Lucas realmente consumiu.'
        };
      }
    }
  ]
};
