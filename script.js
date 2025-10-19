// Conecta o código aos elementos do HTML
const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaInstrucoes = document.querySelector(".caixa-instrucoes");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

// Suas questões do teste vocacional
const questoes = [
    // Parte 1 - Interesses e Preferências
    { enunciado: "1. Gosto de resolver problemas lógicos e desafios mentais." },
    { enunciado: "2. Tenho curiosidade sobre como as coisas funcionam por dentro." },
    { enunciado: "3. Gosto de ler, escrever e me comunicar com as pessoas." },
    { enunciado: "4. Prefiro atividades práticas, em que posso 'colocar a mão na massa'." },
    { enunciado: "5. Gosto de ajudar as pessoas e cuidar do bem-estar delas." },
    { enunciado: "6. Tenho interesse em criar ou desenhar algo novo." },
    { enunciado: "7. Gosto de números, cálculos e fórmulas." },
    { enunciado: "8. Tenho facilidade em trabalhar em equipe." },
    { enunciado: "9. Me interesso por temas relacionados à natureza e meio ambiente." },
    { enunciado: "10. Gosto de pensar em soluções tecnológicas para problemas do dia a dia." },

    // Parte 2 - Habilidades e Aptidões
    { enunciado: "11. Tenho boa coordenação e raciocínio lógico." },
    { enunciado: "12. Gosto de liderar e organizar pessoas." },
    { enunciado: "13. Tenho boa imaginação e criatividade." },
    { enunciado: "14. Sinto facilidade em compreender textos e interpretar ideias." },
    { enunciado: "15. Tenho paciência para testar e corrigir erros." },
    { enunciado: "16. Gosto de falar em público ou me expressar diante de grupos." },
    { enunciado: "17. Tenho interesse em aprender linguagens de programação." },
    { enunciado: "18. Gosto de entender o comportamento humano." },
    { enunciado: "19. Tenho atenção aos detalhes." },
    { enunciado: "20. Gosto de planejar antes de executar uma tarefa." },

    // Parte 3 - Valores e Ambiente de Trabalho
    { enunciado: "21. Busco estabilidade e segurança no trabalho." },
    { enunciado: "22. Prefiro profissões que envolvam inovação constante." },
    { enunciado: "23. Quero trabalhar com algo que tenha impacto social." },
    { enunciado: "24. Gosto de ambientes dinâmicos e desafiadores." },
    { enunciado: "25. Valorizo a criatividade e a liberdade no trabalho." },
    { enunciado: "26. Gosto de seguir regras e padrões bem definidos." },
    { enunciado: "27. Gosto de trabalhos que exigem concentração e análise." },
    { enunciado: "28. Prefiro trabalhos que me permitam interagir com pessoas." },
    { enunciado: "29. Me sinto motivado quando aprendo algo novo." },
    { enunciado: "30. Quero ter autonomia para tomar decisões no meu trabalho." }
];

// Correspondência de Questões por Área (do seu documento)
const correspondenciaQuestoesPorArea = {
    "Exatas/Tecnologia": [1, 2, 7, 10, 11, 15, 17, 19, 27],
    "Humanas/Comunicação": [3, 8, 12, 14, 16, 18, 23, 28],
    "Biológicas/Saúde": [5, 9, 18, 23],
    "Artes/Criatividade": [6, 13, 25],
    "Gestão/Administração": [12, 20, 21, 24, 26, 30]
};

// Variáveis de estado
let atual = 0;
let questaoAtual;
let pontuacoes = {
    "Exatas/Tecnologia": 0,
    "Humanas/Comunicação": 0,
    "Biológicas/Saúde": 0,
    "Artes/Criatividade": 0,
    "Gestão/Administração": 0
};

// As alternativas fixas para a escala de 1 a 5
const alternativasNumericas = [
    { texto: "1 - Discordo totalmente", valor: 1 },
    { texto: "2 - Discordo parcialmente", valor: 2 },
    { texto: "3 - Neutro", valor: 3 },
    { texto: "4 - Concordo parcialmente", valor: 4 },
    { texto: "5 - Concordo totalmente", valor: 5 }
];

function mostraQuestao() {
    if (atual >= questoes.length) {
        mostraResultado();
        return;
    }
    // Esconde as instruções uma vez que o teste começa
    if (atual === 0) {
        caixaInstrucoes.style.display = 'none';
        // Ajusta o título para quando o teste está em andamento
        document.querySelector("h1").textContent = "Teste Vocacional";
    }

    questaoAtual = questoes[atual];
    // Adiciona o número da questão para facilitar o acompanhamento
    caixaPerguntas.textContent = `${questaoAtual.enunciado}`; // O número já está no enunciado
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of alternativasNumericas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa.valor));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(valorResposta) {
    const numeroQuestao = atual + 1; // Ajuste para começar do 1

    for (const area in correspondenciaQuestoesPorArea) {
        if (correspondenciaQuestoesPorArea[area].includes(numeroQuestao)) {
            pontuacoes[area] += valorResposta;
        }
    }

    atual++;
    mostraQuestao();
}

function mostraResultado() {
    // Restaura o título original para a tela de resultados
    document.querySelector("h1").textContent = "Teste Vocacional: Seu Perfil Profissional";
    caixaPerguntas.textContent = ""; // Limpa a pergunta
    caixaAlternativas.textContent = "";

    let perfilFinal = "Não foi possível determinar um perfil claro.";
    let maiorPontuacao = -1;
    let areasComMaiorPontuacao = [];

    for (const area in pontuacoes) {
        if (pontuacoes[area] > maiorPontuacao) {
            maiorPontuacao = pontuacoes[area];
            areasComMaiorPontuacao = [area];
        } else if (pontuacoes[area] === maiorPontuacao && maiorPontuacao > 0) {
            areasComMaiorPontuacao.push(area);
        }
    }

    // Descrições das áreas (do seu documento)
    const caracteristicasAreas = {
        "Exatas/Tecnologia": "Interesse por lógica, números, sistemas, raciocínio e tecnologia. Ótimo para programação, desenvolvimento de sistemas, análise de dados e áreas de engenharia.",
        "Humanas/Comunicação": "Facilidade para lidar com pessoas, comunicação e liderança. Perfeito para marketing, jornalismo, psicologia, direito, relações públicas e gestão de equipes.",
        "Biológicas/Saúde": "Interesse em cuidar, ajudar e compreender o funcionamento da vida. Relevante para medicina, enfermagem, biologia, veterinária, nutrição e pesquisa.",
        "Artes/Criatividade": "Criatividade, expressão artística e originalidade. Ideal para design gráfico, moda, arquitetura, música, artes plásticas, cinema e publicidade.",
        "Gestão/Administração": "Organização, liderança, planejamento e decisão. Essencial para administração de empresas, contabilidade, recursos humanos, logística e empreendedorismo."
    };

    if (areasComMaiorPontuacao.length > 0) {
        if (areasComMaiorPontuacao.length === 1) {
            perfilFinal = `Seu perfil predominante é em: <strong>${areasComMaiorPontuacao[0]}</strong>.`;
            perfilFinal += `<p>${caracteristicasAreas[areasComMaiorPontuacao[0]]}</p>`;
        } else {
            perfilFinal = `Você possui um perfil híbrido, com destaque em: <strong>${areasComMaiorPontuacao.join(" e ")}</strong>.`;
            perfilFinal += `<p>Isso significa que você combina habilidades e interesses de múltiplas áreas. Essa flexibilidade é uma grande vantagem no mercado de trabalho atual!</p>`;
            areasComMaiorPontuacao.forEach(area => {
                perfilFinal += `<p><strong>${area}:</strong> ${caracteristicasAreas[area]}</p>`;
            });
        }
    }

    perfilFinal += `<br><p>Lembre-se: O desenvolvimento de jogos, por exemplo, é uma área vasta e multidisciplinar. Um perfil híbrido, como tecnologia + criatividade, combina muito bem com ela! Mas este teste serve para qualquer área.</p>`;
    perfilFinal += `<p>Prof.ª Anete T. Trasel – Coordenação do Curso Técnico de Programação de Jogos</p>`;

    textoResultado.innerHTML = `
        <h2>Seu Resultado no Teste Vocacional</h2>
        <p>${perfilFinal}</p>
        <button onclick="location.reload()">Refazer Teste</button>
    `;
    caixaResultado.style.display = 'block';
}

// Inicia o quiz
mostraQuestao();