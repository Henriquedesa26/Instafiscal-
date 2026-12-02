const CARDS_ESTUDO = [
  {
    id: 1,
    materia: "Tributário",
    tipo: "teoria",
    tag: "Pílula Teórica • Reforma Tributária (EC 132)",
    titulo: "Transição IBS e CBS em 2026 (Alíquotas-Teste)",
    subtitulo: "Aula 22 (Extra) • Regras do ADCT (Art. 125) que vão despencar em prova",
    conteudo: `
      <p>Em <strong>2026</strong>, começa a fase de testes dos novos tributos sobre o consumo com alíquotas reduzidas:</p>
      <div class="box-destaque">
        <strong>IBS-Teste (Art. 156-A):</strong> Cobrado à alíquota estadual de <strong>0,1%</strong>.
      </div>
      <div class="box-destaque">
        <strong>CBS-Teste (Art. 195, V):</strong> Cobrada à alíquota federal de <strong>0,9%</strong>.
      </div>
      <div class="box-destaque">
        <strong>Prouni (Exceção importante):</strong> O regime favorecido de redução em 100% da alíquota para ensino superior (Prouni) aplica-se <u>apenas à CBS</u>, não ao IBS (Art. 149-B, III).
      </div>
    `,
    bizu: "Decore o par 2026: IBS = 0,1% | CBS = 0,9% (soma 1% de alíquota-teste)."
  },
  {
    id: 2,
    materia: "Tributário",
    tipo: "comentada",
    tag: "Questão Comentada • Aula 01",
    titulo: "SEFAZ-MA (Auditor) - Exceções à Anterioridade",
    enunciado: "De acordo com o texto constitucional (art. 150), estão EXCLUÍDOS do princípio da anterioridade anual (exercício seguinte): (A) o IR, o ITR, o ITCMD e o ITBI. / (C) anterioridade nonagesimal (noventena): o II, o IE, o IR e o IOF.",
    analise: `
      <p><strong>Gabarito: Letra C (exceções à noventena).</strong></p>
      <p>Por que a Letra A está errada? Porque <strong>ITR, ITCMD e ITBI</strong> respeitam normalmente a anterioridade anual (e também a noventena)! Apenas o <strong>IR</strong> é exceção à anterioridade anual (mas respeita a anualidade? Não: IR é exceção à noventena, e segue a anterioridade anual!).</p>
      <ul>
        <li><strong>Exceções à Anterioridade Anual:</strong> II, IE, IPI, IOF, Empréstimo Compulsório (guerra/calamidade), Imposto Extraordinário de Guerra, CIDE-Combustível (redução/restabelecimento) e ICMS-Monofásico (combustíveis).</li>
        <li><strong>Exceções à Noventena:</strong> II, IE, <strong>IR</strong>, IOF, Guerra/Calamidade e Base de Cálculo do IPVA e IPTU.</li>
      </ul>
    `,
    bizu: "Pegadinha clássica: IR não espera 90 dias (exceção à noventena), mas espera o ano seguinte (respeita a anual). IPI é o inverso: vale no mesmo ano (exceção à anual), mas espera 90 dias!"
  },
  {
    id: 3,
    materia: "Tributário",
    tipo: "quiz",
    tag: "Quiz Relâmpago • Aula 02 (Imunidades)",
    titulo: "Imunidade Musical e Fonogramas (SEFAZ-PI)",
    pergunta: "A imunidade cultural veda a instituição de impostos sobre fonogramas e videofonogramas musicais produzidos no Brasil contendo obras de autores brasileiros ou interpretadas por artistas brasileiros, SALVO:",
    alternativas: [
      "Na comercialização digital via streaming.",
      "Na etapa de replicação industrial de mídias ópticas de leitura a laser.",
      "Quando o produtor fonográfico tiver finalidade lucrativa.",
      "Na importação do suporte físico gravado no exterior."
    ],
    correta: 1,
    explicacao: "Gabarito: B. A CF/88 (art. 150, VI, 'e') protege a criação artística e a venda final, mas ressalva expressamente a etapa de replicação industrial de mídias ópticas de leitura a laser (CDs/DVDs na Zona Franca de Manaus)."
  },
  {
    id: 4,
    materia: "Tributário",
    tipo: "revisao",
    tag: "Revisão Ativa • Aula 00",
    titulo: "Fato Gerador: Impostos vs. Taxas",
    perguntaFrente: "Qual é a diferença estrutural entre o fato gerador de um IMPOSTO e o fato gerador de uma TAXA quanto à atuação do Estado?",
    respostaVerso: `
      <ul>
        <li><strong>Imposto (Art. 16 CTN):</strong> Tributo <u>não vinculado</u>. O fato gerador é uma situação independente de qualquer atividade estatal específica relativa ao contribuinte (manifestação de riqueza do particular).</li>
        <li><strong>Taxa (Art. 77 CTN):</strong> Tributo <u>vinculado</u>. O fato gerador é um <strong>fato do Estado</strong> (exercício regular do poder de polícia ou utilização, efetiva ou potencial, de serviço público específico e divisível).</li>
      </ul>
    `
  },
  {
    id: 5,
    materia: "Tributário",
    tipo: "quiz",
    tag: "Quiz Relâmpago • Aula 17 (CBS)",
    titulo: "Características da CBS (EC 132/2023)",
    pergunta: "Sobre a Contribuição sobre Bens e Serviços (CBS), prevista no art. 195, V, da CF/88, assinale a afirmação INCORRETA:",
    alternativas: [
      "A CBS será informada pelo princípio da neutralidade e será não cumulativa.",
      "A CBS é de competência da União.",
      "A CBS integrará sua própria base de cálculo e poderá integrar a base de outros tributos.",
      "A CBS será instituída pela mesma lei complementar que instituir o IBS."
    ],
    correta: 2,
    explicacao: "Gabarito: C (Incorreta). Tanto o IBS quanto a CBS são cobrados 'por fora': NÃO integram sua própria base de cálculo nem a de outros tributos (como ICMS, ISS, PIS/COFINS durante a transição)."
  },
  {
    id: 6,
    materia: "Tributário",
    tipo: "comentada",
    tag: "Questão Comentada • Aula 07",
    titulo: "CESPE/SEFAZ-RS - Lançamento vs. Arrecadação vs. Recolhimento",
    enunciado: "Na importação de mercadoria com valor expresso em moeda estrangeira, a secretaria de fazenda realiza a constituição do crédito tributário. Em prova, o Cebraspe costuma trocar o conceito de Lançamento por Arrecadação ou Recolhimento.",
    analise: `
      <p><strong>Não confunda as três etapas do ciclo do crédito:</strong></p>
      <ul>
        <li><strong>Lançamento (Art. 142 CTN):</strong> É o procedimento administrativo privativo da autoridade fiscal que <u>constitui</u> o crédito tributário (verifica o fato gerador, calcula o montante e identifica o sujeito passivo).</li>
        <li><strong>Recolhimento:</strong> É o ato do <u>contribuinte</u> de pagar o tributo aos cofres públicos ou rede bancária autorizada.</li>
        <li><strong>Arrecadação:</strong> É o ato de <u>recebimento</u> dos valores dos tributos pelos agentes arrecadadores (bancos/Fisco).</li>
      </ul>
    `,
    bizu: "Fisco lança (constitui) -> Contribuinte recolhe (paga) -> Banco/Estado arrecada (recebe)."
  },
  {
    id: 7,
    materia: "Tributário",
    tipo: "teoria",
    tag: "Pílula Teórica • Aula 07",
    titulo: "Conversão de Moeda Estrangeira no Lançamento",
    subtitulo: "Art. 143 do CTN • Regra literal que cai direto na FGV",
    conteudo: `
      <p>Quando o valor tributário esteja expresso em <strong>moeda estrangeira</strong> (ex: importação), como o Fisco faz o lançamento?</p>
      <div class="box-destaque">
        <strong>Regra Geral (Art. 143 CTN):</strong> Faz-se a conversão em moeda nacional ao câmbio do dia da <strong>ocorrência do fato gerador</strong> da obrigação (e NÃO do dia do lançamento ou do pagamento!).
      </div>
      <div class="box-destaque">
        <strong>Exceção:</strong> Salvo disposição de lei em contrário.
      </div>
    `,
    bizu: "Câmbio = Data do FATO GERADOR (não é data do lançamento nem do desembaraço se a lei não dispuser diferente)."
  },
  {
    id: 8,
    materia: "Tributário",
    tipo: "revisao",
    tag: "Revisão Ativa • Aula 01",
    titulo: "Legalidade Tributária: O que pode por Decreto?",
    perguntaFrente: "Quais tributos podem ter suas ALÍQUOTAS alteradas por ato do Poder Executivo (Decreto/Portaria), respeitados os limites da lei?",
    respostaVerso: `
      <p><strong>Exceções à Legalidade (alteração de alíquota por ato do Executivo):</strong></p>
      <ol>
        <li><strong>II</strong> (Imposto de Importação)</li>
        <li><strong>IE</strong> (Imposto de Exportação)</li>
        <li><strong>IPI</strong> (Imposto sobre Produtos Industrializados)</li>
        <li><strong>IOF</strong> (Imposto sobre Operações Financeiras)</li>
        <li><strong>CIDE-Combustíveis</strong> (apenas para <u>reduzir e restabelecer</u> a alíquota)</li>
        <li><strong>ICMS-Monofásico</strong> sobre combustíveis (definido por convênio CONFAZ, não decreto unilateral, mas também foge à lei ordinária estadual).</li>
      </ol>
      <p><strong>Atenção:</strong> Alterar <u>Base de Cálculo</u> ou <u>criar/extinguir</u> tributo NUNCA pode por decreto!</p>
    `
  }
];
