/* Zani Agentes — protótipo navegável (prova de conceito)
   Dados fictícios para a apresentação. Nenhum dado real. */

const AGENTES = {
  tati: {
    nome: 'Tati',
    papel: 'Recepção e triagem',
    inicial: 'T',
    resumo: 'Lê cada e-mail que chega ao escritório, identifica o assunto e a urgência, separa o que é condomínio do que é geral e encaminha ao agente certo.',
    carga: 35,
    estado: 'Ativa agora',
    ultima: 'há 3 min',
    hoje: '14 e-mails triados hoje',
    quem: 'Tati é a primeira ponte entre o escritório e a caixa de entrada. Ela lê cada mensagem como um secretário atento: entende de quem veio, sobre o que fala, se corre contra o tempo e qual área do escritório deve cuidar. Tem especialidade na pauta condominial — convenções, regulamentos, assembleias e contas — e não substitui a avaliação jurídica: apenas prepara o terreno para ela.',
    faz: [
      'Ler e resumir cada e-mail recebido na caixa do escritório',
      'Identificar assunto, remetente e grau de urgência',
      'Classificar por área (destaque: condominial) e encaminhar ao agente certo',
      'Cobrar documentos faltantes direto com o remetente',
      'Atualizar a fila "Precisa de você" quando o caso pede um advogado'
    ],
    limites: [
      'Não emite opinião jurídica nem cita fundamento legal',
      'Não responde ao remetente — quem responde é outro agente, com revisão',
      'Não acessa caixas pessoais dos advogados'
    ],
    acessos: [
      { nome: 'Caixa de entrada do escritório', nivel: 'Leitura e etiqueta' },
      { nome: 'Pasta de documentos dos condomínios', nivel: 'Somente leitura' },
      { nome: 'Contatos do escritório', nivel: 'Somente leitura' }
    ],
    tarefas: [
      { titulo: 'Triar propostas de fornecedores da semana', estado: 'chip-info', rotulo: 'Fazendo', extra: '3 de 7 lidas' },
      { titulo: 'Separar urgências da Torre B antes das 17h', estado: 'chip-alerta', rotulo: 'Hoje', extra: '' },
      { titulo: 'Atualizar rotulação da pasta Vila Nova', estado: 'chip-neutro', rotulo: 'Aguardando', extra: 'com Vicente' }
    ],
    conversa: 'Opa! Entrei hoje em dois e-mails novos da Vila Nova e um da Aurora. Classifiquei tudo e já marquei o da cobrança como urgente. Algo em especial que você quer que eu priorize?',
    evolucao: [
      { rotulo: 'E-mails triados (30 dias)', valor: 612, max: 700, cor: 'var(--tinta)' },
      { rotulo: 'Encaminhamentos precisos', valor: 566, max: 700, cor: 'var(--ok)' },
      { rotulo: 'Retornos ao remetente', valor: 84, max: 700, cor: 'var(--destaque)' }
    ],
    aprendizados: [
      { titulo: 'Aurora: obra estrutural só com assembleia', detalhe: 'Registrado no parecer nº 3.214 — toda proposta de obra estrutural vai direto ao Vicente.' },
      { titulo: 'Vila Nova responde rápido às sextas', detalhe: 'A administradora costuma retornar até 16h; enviar cobranças antes do meio-dia.' },
      { titulo: 'Síndico do Ed. Andes prefere resumo em 3 linhas', detalhe: 'Pediu objetividade; adaptar a primeira frase dos encaminhamentos.' }
    ]
  },
  vicente: {
    nome: 'Vicente',
    papel: 'Análise jurídica · Condominial',
    inicial: 'V',
    resumo: 'Analisa os casos preparados pela triagem com foco em condomínio: cruza o pedido com a convenção, o regulamento interno e o entendimento consolidado, e aponta o fundamento.',
    carga: 60,
    estado: 'Ativo agora',
    ultima: 'há 6 min',
    hoje: '6 análises em andamento',
    quem: 'Vicente é o analista condominial do escritório. Recebe o que a triagem preparou e vai fundo: relê a convenção e o regulamento interno de cada condomínio, olha atas anteriores e confronta o pedido com o Código Civil e com o entendimento consolidado dos tribunais. Sua saída nunca é uma decisão final — é um parecer claro, com fundamentos e riscos, pronto para virar resposta.',
    faz: [
      'Analisar cada caso à luz da convenção e do regulamento interno',
      'Apontar o fundamento legal (Código Civil, Lei 4.591/64, entendimento do STJ)',
      'Avaliar riscos de contencioso e sugerir caminhos',
      'Marcar os casos que exigem decisão humana como "Precisa de você"'
    ],
    limites: [
      'Não assina nem envia respostas — encaminha para redação e revisão',
      'Não opina fora da especialidade condominial sem escala para o escritório',
      'Não toma decisão em caso com risco judicial marcado'
    ],
    acessos: [
      { nome: 'Pasta de documentos dos condomínios', nivel: 'Leitura e consulta' },
      { nome: 'Base de pareceres do escritório', nivel: 'Leitura' },
      { nome: 'E-mails de análise', nivel: 'Leitura e etiqueta' }
    ],
    tarefas: [
      { titulo: 'Cobrança de taxa extraordinária — Residencial Aurora', estado: 'chip-alerta', rotulo: 'Prioridade', extra: 'resposta pronta para redação' },
      { titulo: 'Proposta de manutenção de elevadores — Vila Nova', estado: 'chip-info', rotulo: 'Fazendo', extra: 'conferindo vencimentos e multas' },
      { titulo: 'Infiltração entre unidades 41 e 42 — Ed. Andes', estado: 'chip-erro', rotulo: 'Precisa de você', extra: 'risco judicial' }
    ],
    conversa: 'Boa tarde. A questão da taxa extraordinária da Aurora está pronta: a cobrança saiu sem aprovação em assembleia, e o art. 1.341 do Código Civil exige maioria para obras extraordinárias. Enviei o parecer para a Marisa redigir. A infiltração do Andes, por outro lado, tem risco de ação dos dois lados — deixei marcada para revisão humana.',
    evolucao: [
      { rotulo: 'Análises concluídas (30 dias)', valor: 148, max: 200, cor: 'var(--tinta)' },
      { rotulo: 'Pareceres sem retrabalho', valor: 121, max: 200, cor: 'var(--ok)' },
      { rotulo: 'Casos escalados ao escritório', valor: 22, max: 200, cor: 'var(--destaque)' }
    ],
    aprendizados: [
      { titulo: 'Aurora exige quórum reforçado em fachada', detalhe: 'Convenção de 2019 altera o art. 1.342 para fachada: dois terços.' },
      { titulo: 'Andes tem prática de assembleia eletrônica', detalhe: 'Convenção prevê; registrar ata digital assinada pelos presentes.' },
      { titulo: 'Vila Nova: contrato-padrão tem multa de 20%', detalhe: 'Negociações de rescisão devem considerar a cláusula 9.4 antes de sugerir encerramento.' }
    ]
  },
  marisa: {
    nome: 'Marisa',
    papel: 'Redação de respostas',
    inicial: 'M',
    resumo: 'Escreve as respostas no tom do escritório — claro, próximo e preciso — a partir do parecer do Vicente, e se adapta ao perfil de quem recebe.',
    carga: 45,
    estado: 'Ativa agora',
    ultima: 'há 2 min',
    hoje: '9 respostas redigidas hoje',
    quem: 'Marisa transforma parecer técnico em conversa. Escreve como o escritório fala: acolhedor, objetivo e sem jargão desnecessário. Cada resposta sai do parecer do Vicente, ganha estrutura e encaminhamentos práticos e vai para revisão antes de qualquer envio.',
    faz: [
      'Redigir a resposta a partir do parecer do analista',
      'Manter o tom do escritório e a clareza para quem não é técnico',
      'Sugerir próximos passos e documentos que devem ser anexados',
      'Preparar o envio para a revisão do Otto'
    ],
    limites: [
      'Não altera o fundamento jurídico do parecer',
      'Não envia nada sem passar pela revisão',
      'Não responde casos marcados como "Precisa de você"'
    ],
    acessos: [
      { nome: 'E-mails de resposta', nivel: 'Redação (sem envio)' },
      { nome: 'Modelos de resposta do escritório', nivel: 'Leitura e uso' },
      { nome: 'Pasta de documentos dos condomínios', nivel: 'Somente leitura' }
    ],
    tarefas: [
      { titulo: 'Resposta da taxa extraordinária — Aurora', estado: 'chip-info', rotulo: 'Fazendo', extra: 'rascunho para revisão' },
      { titulo: 'Resposta sobre reserva do salão — Andes', estado: 'chip-ok', rotulo: 'Enviada', extra: 'revisada pelo Otto' },
      { titulo: 'Padronizar abertura das respostas à Vila Nova', estado: 'chip-neutro', rotulo: 'Aguardando', extra: 'validação do escritório' }
    ],
    conversa: 'Terminei o rascunho da Aurora com a estrutura que vocês pedem: acolhida, explicação em linguagem simples, fundamento e próximos passos. Está na fila de revisão do Otto. Se quiser, leio em voz alta para você conferir o tom.',
    evolucao: [
      { rotulo: 'Respostas redigidas (30 dias)', valor: 132, max: 160, cor: 'var(--tinta)' },
      { rotulo: 'Aprovadas sem ajustes', valor: 96, max: 160, cor: 'var(--ok)' },
      { rotulo: 'Ajustes de tom pedidos', valor: 28, max: 160, cor: 'var(--destaque)' }
    ],
    aprendizados: [
      { titulo: 'Conselheiros preferem listas a parágrafos', detalhe: 'Estruturar em tópicos encurtou os retornos de dúvida em 40%.' },
      { titulo: 'Nunca prometer prazo judicial no primeiro contato', detalhe: 'Parecer do Otto: datas só com o escritório definindo.' },
      { titulo: 'Síndicos respondem melhor antes das 10h', detalhe: 'Priorizar envios revisados no início da manhã.' }
    ]
  },
  otto: {
    nome: 'Otto',
    papel: 'Supervisão e rituais',
    inicial: 'O',
    resumo: 'Revisa cada resposta antes de sair, controla prazos e rituais do escritório e decide quando um caso sai da esteira e vira tarefa humana.',
    carga: 25,
    estado: 'Ativo agora',
    ultima: 'há 8 min',
    hoje: '12 revisões feitas hoje',
    quem: 'Otto é o controle de qualidade da esteira. Nada sai do escritório sem passar por ele. Revisa tom, fundamento e encaminhamentos, confere prazos e decide as duas coisas mais importantes: aprovar o envio ou marcar "Precisa de você" para um advogado entrar de fato.',
    faz: [
      'Revisar toda resposta pronta antes do envio',
      'Conferir prazos, processos e compromissos assumidos',
      'Aprovar o envio ou pedir ajuste à redação',
      'Escalar para o escritório o que exige julgamento humano'
    ],
    limites: [
      'Não redige nem analisa — supervisa',
      'Não aprova resposta sem parecer válido por trás',
      'Toda marcação "Precisa de você" é irrevogável por agente'
    ],
    acessos: [
      { nome: 'Todas as respostas da esteira', nivel: 'Aprovação de envio' },
      { nome: 'Agenda do escritório', nivel: 'Leitura' },
      { nome: 'Base de pareceres', nivel: 'Leitura' }
    ],
    tarefas: [
      { titulo: 'Revisar rascunho da Aurora (Marisa)', estado: 'chip-alerta', rotulo: 'Na fila', extra: 'desde 11h42' },
      { titulo: 'Conferir prazos da Vila Nova', estado: 'chip-info', rotulo: 'Fazendo', extra: '' },
      { titulo: 'Relatório semanal da esteira', estado: 'chip-neutro', rotulo: 'Sexta', extra: 'preparando' }
    ],
    conversa: 'Tudo em ordem. Passei o olho no rascunho da Aurora: o fundamento está correto, mas pedi um ajuste no tom da abertura. A infiltração do Andes continua como "Precisa de você" — não vi fundamento suficiente para resposta automática ali.',
    evolucao: [
      { rotulo: 'Revisões concluídas (30 dias)', valor: 118, max: 140, cor: 'var(--tinta)' },
      { rotulo: 'Envios aprovados de primeira', valor: 87, max: 140, cor: 'var(--ok)' },
      { rotulo: 'Escalas ao escritório', valor: 18, max: 140, cor: 'var(--destaque)' }
    ],
    aprendizados: [
      { titulo: 'Respostas com fundamento citado têm menos retorno', detalhe: 'Citar o artigo exato reduz idas e vindas em quase metade.' },
      { titulo: 'Nunca aprovar com processos abertos sem alerta humano', detalhe: 'Regra criada após a fila da Torre B em novembro.' },
      { titulo: 'Sextas concentram urgências da Vila Nova', detalhe: 'Antecipar revisões para quinta à noite.' }
    ]
  }
};

const EMAILS = [
  {
    id: 'e1',
    de: 'Síndico — Residencial Aurora',
    remetente: 'sindico.aurora@condominioaurora.com.br',
    assunto: 'Cobrança de taxa extraordinária sem aprovação em assembleia',
    hora: '14:02',
    status: 'resposta-pronta',
    agente: 'vicente',
    redator: 'marisa',
    corpo: 'Prezados,\n\nFui informado ontem de que a taxa extraordinária para a obra da garagem já está sendo cobrada no boleto de janeiro, mas não me recordo de assembleia aprovando essa despesa. Alguns condôminos entraram em contato comigo muito indignados.\n\nPodem nos orientar sobre o que pode ser feito?\n\nAtenciosamente,\nRogério M.\nSíndico — Residencial Aurora',
    leitura: 'A cobrança foi incluída no boleto de janeiro sem registro de aprovação em assembleia no arquivo do condomínio. Para despesas extraordinárias, o Código Civil exige deliberação da maioria dos condôminos. Sem essa aprovação, a cobrança é indevida e pode gerar pleito de devolução ou compensação.',
    fundamentos: [
      'Código Civil, art. 1.341 — obras extraordinárias dependem de aprovação da assembleia',
      'Atas e editais do Residencial Aurora (2019–2026): nenhuma deliberação sobre esta obra',
      'Decisões do STJ admitem devolução ou compensação de valores cobrados sem deliberação'
    ],
    resposta: 'Prezado Rogério,\n\nAgradecemos o contato e a confiança do Residencial Aurora no nosso escritório.\n\nRevisamos as atas e editais disponíveis e não encontramos deliberação em assembleia autorizando a obra da garagem nem a cobrança correspondente. Nesse cenário, o Código Civil (art. 1.341) exige aprovação da maioria dos condôminos para despesas extraordinárias — o que, pela documentação, não ocorreu.\n\nSugerimos os seguintes passos:\n1. Reunir os boletos de janeiro e a comunicação enviada pela administradora;\n2. Solicitar formalmente à administradora a ata (ou a ata eletrônica) que autorizou a despesa;\n3. Se a deliberação não existir, caberá pleitear a suspensão da cobrança e a compensação dos valores já pagos.\n\nPodemos conduzir essa tratativa junto à administradora, sempre com o registro por escrito. Basta o senhor nos confirmar se deseja seguir por esse caminho.\n\nPermanecemos à disposição.\n\nZani Advogados'
  },
  {
    id: 'e2',
    de: 'Administradora Vila Nova',
    remetente: 'contato@vilanovaadministradora.com.br',
    assunto: 'Envio de ata da assembleia anual — Edifício Vila Nova',
    hora: '11:37',
    status: 'triado',
    agente: 'tati',
    redator: null,
    corpo: 'Boa tarde,\n\nSegue em anexo a ata da assembleia anual realizada em 28/11, conforme solicitado pelo escritório.\n\nFico à disposição para esclarecimentos.\n\nVanessa P.\nAdministradora Vila Nova',
    leitura: 'Documento aguardado pelo escritório no processo de atualização dos arquivos do condomínio. Sem urgência. Encaminhado à pasta do Vila Nova e vinculado ao processo de revisão de convenção.',
    fundamentos: [],
    resposta: null
  },
  {
    id: 'e3',
    de: 'Condômina — Unidade 42, Ed. Andes',
    remetente: 'claudia.santos@exemplo.com.br',
    assunto: 'Infiltração proveniente da unidade vizinha — danos ao piso',
    hora: '09:58',
    status: 'precisa-voce',
    agente: 'vicente',
    redator: null,
    corpo: 'Bom dia,\n\nHá três semanas minha unidade sofre infiltração vinda do 41. Já registrei ocorridos com a síndica e o engenheiro da empresa contratada não resolve. Estou pensando em entrar com ação contra o vizinho e também contra o condomínio, porque eles avisaram várias vezes.\n\nQuero entender meus direitos.\n\nCláudia S.',
    leitura: 'Caso com risco de contencioso dos dois lados: a responsabilidade inicial é do proprietário da unidade de origem, mas o condomínio foi formalmente notificado e não agiu — o que pode gerar corresponsabilidade (art. 1.336, art. 927 CC). Há histórico de notificações e um laudo pendente. Exige julgamento humano: estratégia de notificação extrajudicial e acompanhamento do laudo técnico.',
    fundamentos: [
      'Código Civil, art. 1.336 — dever de não deteriorar a própria unidade',
      'Código Civil, art. 927 — obrigação de indenizar por ato ilícito',
      'Risco de corresponsabilidade do condomínio por omissão após notificações'
    ],
    resposta: null
  },
  {
    id: 'e4',
    de: 'Manutenção ElevaEquip Ltda.',
    remetente: 'comercial@elevaequip.com.br',
    assunto: 'Proposta de contrato de manutenção preventiva dos elevadores',
    hora: '09:12',
    status: 'analise',
    agente: 'vicente',
    redator: null,
    corpo: 'Prezados,\n\nSegue nossa proposta para manutenção preventiva mensal dos elevadores do edifício, com revisão trimestral e atendimento emergencial em até 4 horas. Contrato de 24 meses com reajuste anual pelo IPCA.\n\nQualquer dúvida, estamos à disposição.\n\nComercial — ElevaEquip',
    leitura: 'Proposta comercial de fornecedor. Ponto de atenção jurídico: multa de rescisão de 20% do valor remanescente (cláusula 9.4) e prazo de 24 meses acima do usual para esse tipo de serviço no condomínio. Aguardando confirmação de dois itens técnicos antes de parecer final.',
    fundamentos: [
      'Código Civil, arts. 594–609 — contrato de empreitada/serviços',
      'Cláusula 9.4 do contrato-padrão da Vila Nova: multa de 20% em rescisão antecipada'
    ],
    resposta: null
  },
  {
    id: 'e5',
    de: 'Inquilino — Unidade 12, Torre B',
    remetente: 'fabricio.m@exemplo.com.br',
    assunto: 'Reserva do salão de festas negada sem justificativa',
    hora: '08:45',
    status: 'enviado',
    agente: 'marisa',
    redator: 'marisa',
    corpo: 'Prezados,\n\nSolicitei o salão de festas para meu aniversário de casamento em março e a administradora negou sem explicação. Isso pode ser assim mesmo?\n\nFabrício M.',
    leitura: 'A negativa sem justificativa contraria o regulamento interno, que prevê reserva por ordem de solicitação e limita apenas pela taxa de uso em dia.',
    fundamentos: [
      'Regulamento interno da Torre B, item 4.2 — reserva por ordem de solicitação',
      'Código Civil, art. 1.335, II — faculdade de usar as áreas comuns'
    ],
    resposta: 'Prezado Fabrício,\n\nObrigado por nos procurar. Pelo regulamento interno da Torre B, a reserva do salão segue a ordem de solicitação e só pode ser negada por situações expressamente previstas, como pendência da taxa de uso. Uma negativa sem justificativa escrita não se sustenta.\n\nRecomendamos solicitar à administradora, por escrito, o motivo da negativa. Se houver irregularidade, nós encaminhamos diretamente e buscamos a correção.\n\nConte conosco.\n\nZani Advogados'
  },
  {
    id: 'e6',
    de: 'Síndico — Residencial Aurora',
    remetente: 'sindico.aurora@condominioaurora.com.br',
    assunto: 'Pet do inadimplente acessando áreas comuns — o que fazer?',
    hora: '08:20',
    status: 'resposta-pronta',
    agente: 'vicente',
    redator: 'marisa',
    corpo: 'Prezados,\n\nUm condômino inadimplente há cinco meses continua usando o salão de festas e a academia. Alguns moradores querem bloquear o acesso, outros acham exagero. A convenção fala alguma coisa sobre isso?\n\nObrigado,\nRogério M.',
    leitura: 'O entendimento consolidado do STJ permite ao condomínio restringir o uso de áreas comuns de lazer ao inadimplente, desde que previsto na convenção ou aprovado em assembleia, sem afetar o acesso à unidade nem serviços essenciais. A convenção da Aurora prevê essa restrição no art. 12.',
    fundamentos: [
      'Convenção do Residencial Aurora, art. 12 — restrição de áreas de lazer ao inadimplente',
      'Código Civil, art. 1.336, § 1º — multa e juros por atraso',
      'Entendimento consolidado do STJ sobre limitação de áreas comuns de lazer'
    ],
    resposta: 'Prezado Rogério,\n\nObrigado pela consulta. A convenção do Residencial Aurora (art. 12) permite restringir o uso das áreas de lazer — como salão e academia — ao condômino inadimplente, e o entendimento dos tribunais ampara essa prática, desde que preservado o acesso à unidade e aos serviços essenciais.\n\nSugerimos:\n1. Formalizar a restrição por aviso escrito ao condômino;\n2. Registrar a medida em ata;\n3. Evitar medidas que impeçam o acesso à moradia, que não são amparadas.\n\nSe desejar, preparamos o texto do aviso e o roteiro de aplicação.\n\nÀ disposição.\n\nZani Advogados'
  },
  {
    id: 'e7',
    de: 'Impermeabilização Andrade',
    remetente: 'orcamento1@impermandrade.com.br',
    assunto: 'Orçamento — impermeabilização da garagem (lote 3)',
    hora: '07:55',
    status: 'novo',
    agente: 'tati',
    redator: null,
    corpo: 'Bom dia,\n\nConforme solicitado pela comissão da garagem, segue o orçamento para a impermeabilização completa do lote 3, com garantia de 5 anos.\n\nAguardamos retorno.\n\nAndrade Engenharia',
    leitura: 'Proposta comercial recebida. Ainda sem triagem completa: verificar se há aprovação de assembleia vinculada e vincular ao processo da obra da garagem.',
    fundamentos: [],
    resposta: null
  },
  {
    id: 'e8',
    de: 'Condômino — Unidade 7, Vila Nova',
    remetente: 'helena.r@exemplo.com.br',
    assunto: 'Cobrança indevida após acordo de parcelamento',
    hora: 'ontem 18:40',
    status: 'enviado',
    agente: 'marisa',
    redator: 'marisa',
    corpo: 'Boa noite,\n\nFiz um acordo de parcelamento em setembro e a administradora continua lançando a parcela antiga no meu boleto. Já liguei duas vezes e não resolvem.\n\nHelena R.',
    leitura: 'Acordo registrado em setembro previa reestruturação dos boletos a partir de outubro. A manutenção da parcela antiga configura erro administrativo.',
    fundamentos: [
      'Termo de acordo de setembro (dossiê Vila Nova) — novo cronograma de boletos',
      'Código Civil, art. 389 — inadimplemento e consequências'
    ],
    resposta: 'Prezada Helena,\n\nObrigado por nos manter informada. O acordo de setembro prevê o novo cronograma a partir de outubro, e a manutenção da parcela antiga no boleto está em desacordo com o combinado.\n\nJá encaminhamos à administradora, por escrito, o pedido de correção dos boletos e a comprovação do acordo, com prazo de resposta. Se o ajuste não ocorrer, tomamos as providências cabíveis.\n\nEstamos acompanhando.\n\nZani Advogados'
  }
];

const ROTULOS = {
  'novo': { rotulo: 'Novo', chip: 'chip-neutro' },
  'triado': { rotulo: 'Triado', chip: 'chip-info' },
  'analise': { rotulo: 'Em análise', chip: 'chip-alerta' },
  'resposta-pronta': { rotulo: 'Resposta pronta', chip: 'chip-destaque' },
  'enviado': { rotulo: 'Enviado', chip: 'chip-ok' },
  'precisa-voce': { rotulo: 'Precisa de você', chip: 'chip-erro' }
};

const FILTROS = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'novo', rotulo: 'Novos' },
  { id: 'triado', rotulo: 'Triados' },
  { id: 'analise', rotulo: 'Em análise' },
  { id: 'resposta-pronta', rotulo: 'Resposta pronta' },
  { id: 'enviado', rotulo: 'Enviados' },
  { id: 'precisa-voce', rotulo: 'Precisa de você' }
];

const TITULOS = {
  painel: ['Visão geral', 'O que os agentes fizeram pelo escritório hoje.'],
  caixa: ['Caixa de entrada', 'E-mails jurídicos recebidos e tratados pelos agentes.'],
  agentes: ['Agentes', 'Os secretários digitais do escritório — cada um com um ofício.'],
  agente: ['Agente', 'Perfil, rotina e aprendizados deste agente.']
};

/* ===================== gráficos da visão geral ===================== */
const SEMANA = {
  rotulos: ['ter 9', 'qua 10', 'qui 11', 'sex 12', 'sáb 13', 'dom 14', 'seg 15'],
  recebidos: [6, 7, 5, 9, 4, 3, 8],
  tratados: [6, 7, 5, 8, 4, 3, 7]
};

const PAUTA = [
  { nome: 'Cobranças e taxas', n: 248 },
  { nome: 'Obras e vistorias', n: 126 },
  { nome: 'Regulamento interno', n: 102 },
  { nome: 'Fornecedores e contratos', n: 84 },
  { nome: 'Assembleias e atas', n: 52 }
];

const ESTEIRA = [
  { status: 'novo', rotulo: 'Novo', cor: '#a39d92', chip: 'chip-neutro' },
  { status: 'triado', rotulo: 'Triado', cor: '#22577e', chip: 'chip-info' },
  { status: 'analise', rotulo: 'Em análise', cor: '#8a5a00', chip: 'chip-alerta' },
  { status: 'resposta-pronta', rotulo: 'Resposta pronta', cor: '#fd7e14', chip: 'chip-destaque' },
  { status: 'enviado', rotulo: 'Enviado', cor: '#1d6b46', chip: 'chip-ok' },
  { status: 'precisa-voce', rotulo: 'Precisa de você', cor: '#9c2f26', chip: 'chip-erro' }
];

let graficosIniciados = false;

function initGraficosPainel() {
  if (graficosIniciados) { renderEsteira(); return; }
  graficosIniciados = true;
  if (typeof Chart === 'undefined') { renderPauta(); renderEsteira(); return; }
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fonteG = { family: 'Inter', size: 11.5 };
  const ctx = document.getElementById('grafico-semana');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: SEMANA.rotulos,
      datasets: [
        {
          label: 'Recebidos',
          data: SEMANA.recebidos,
          borderColor: '#2b353c',
          pointBackgroundColor: '#2b353c',
          borderWidth: 1.5,
          pointRadius: 2.5,
          pointHoverRadius: 4,
          tension: 0.3,
          fill: false
        },
        {
          label: 'Tratados',
          data: SEMANA.tratados,
          borderColor: '#fd7e14',
          pointBackgroundColor: '#fd7e14',
          borderWidth: 1.5,
          pointRadius: 2.5,
          pointHoverRadius: 4,
          tension: 0.3,
          fill: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: reduzir ? false : { duration: 400 },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#6c757d',
            font: fonteG,
            boxWidth: 20,
            boxHeight: 2,
            padding: 14
          }
        },
        tooltip: {
          backgroundColor: '#151515',
          titleFont: { family: 'Inter', size: 12 },
          bodyFont: { family: 'Inter', size: 12 },
          padding: 10,
          cornerRadius: 2,
          boxPadding: 4
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { color: '#e5e2dc' },
          ticks: { color: '#6c757d', font: fonteG }
        },
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(21, 21, 21, 0.06)' },
          border: { display: false },
          ticks: { color: '#6c757d', font: fonteG, stepSize: 2, precision: 0 }
        }
      }
    }
  });

  /* resumo em texto para leitores de tela */
  const totalR = SEMANA.recebidos.reduce((a, b) => a + b, 0);
  const totalT = SEMANA.tratados.reduce((a, b) => a + b, 0);
  ctx.setAttribute('aria-label',
    'Nos últimos 7 dias entraram ' + totalR + ' e-mails jurídicos e os agentes trataram ' + totalT +
    '; hoje entraram 8 e 7 já foram tratados.');

  renderPauta();
  renderEsteira();
}

function renderPauta() {
  const box = document.getElementById('pauta-lista');
  if (!box) return;
  const maior = Math.max(...PAUTA.map(p => p.n));
  const total = PAUTA.reduce((a, p) => a + p.n, 0);
  box.innerHTML =
    PAUTA.map(p =>
      '<div class="linha-pauta"><span class="nome-p">' + p.nome + '</span>' +
      '<span class="barra-p"><i style="width:' + Math.round(p.n / maior * 100) + '%"></i></span>' +
      '<span class="n-p">' + p.n + '</span></div>'
    ).join('') +
    '<div class="pauta-nota">' + total + ' e-mails triados em 30 dias · 86% da pauta é condominial</div>';
}

function renderEsteira() {
  const barra = document.getElementById('esteira-barra');
  const legenda = document.getElementById('esteira-legenda');
  if (!barra || !legenda) return;
  const contagem = contagemPorStatus();
  const total = EMAILS.length;
  barra.innerHTML = ESTEIRA.map(e =>
    contagem[e.status] ? '<i style="width:' + (contagem[e.status] / total * 100).toFixed(1) + '%;background:' + e.cor + '"></i>' : ''
  ).join('');
  legenda.innerHTML = ESTEIRA.map(e =>
    contagem[e.status] ? '<span class="chip ' + e.chip + '"><span class="ponto"></span>' + e.rotulo + ' · ' + contagem[e.status] + '</span>' : ''
  ).join('');
}

/* ===================== navegação ===================== */
let telaAtual = 'login';
let filtroAtual = 'todos';
let emailSelecionado = null;
let agenteAberto = null;

function ir(tela, extra) {
  if (tela === 'login') {
    document.getElementById('app').hidden = true;
    document.getElementById('tela-login').classList.add('ativa');
    telaAtual = 'login';
    atualizarNav();
    return;
  }
  document.getElementById('tela-login').classList.remove('ativa');
  const app = document.getElementById('app');
  app.hidden = false;
  document.querySelectorAll('#app .tela').forEach(s => s.classList.remove('ativa'));
  const alvo = document.getElementById('tela-' + tela);
  if (alvo) alvo.classList.add('ativa');
  telaAtual = tela;
  const tit = TITULOS[tela] || TITULOS.painel;
  document.getElementById('titulo-tela').textContent = tit[0];
  document.getElementById('sub-tela').textContent = tit[1];
  atualizarNav();
  if (tela === 'painel') { initGraficosPainel(); if (graficosIniciados) renderEsteira(); }
  if (tela === 'caixa') renderCaixa();
  if (tela === 'agente' && extra) abrirAgente(extra, false);
  if (tela === 'agentes') renderAgentes();
  window.scrollTo({ top: 0 });
}

function atualizarNav() {
  document.querySelectorAll('.navegacao button[data-go]').forEach(b => {
    b.classList.toggle('ativo', b.dataset.go === telaAtual);
    if (b.dataset.go === telaAtual) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
}

function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('visivel');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('visivel'), 3200);
}

/* ===================== login ===================== */
document.getElementById('form-login').addEventListener('submit', function (ev) {
  ev.preventDefault();
  ir('painel');
  toast('Sessão iniciada como Gabriela Zani (simulação)');
});

/* ===================== caixa de entrada ===================== */
function contagemPorStatus() {
  const c = { todos: EMAILS.length };
  for (const e of EMAILS) c[e.status] = (c[e.status] || 0) + 1;
  return c;
}

function renderFiltros() {
  const c = contagemPorStatus();
  const box = document.getElementById('filtros');
  box.innerHTML = '';
  for (const f of FILTROS) {
    const n = c[f.id] || 0;
    const b = document.createElement('button');
    b.className = 'filtro' + (filtroAtual === f.id ? ' ativo' : '');
    b.innerHTML = f.rotulo + ' <span class="n">' + n + '</span>';
    b.addEventListener('click', () => { filtroAtual = f.id; renderCaixa(); });
    box.appendChild(b);
  }
}

function renderListaEmails() {
  const lista = document.getElementById('lista-emails');
  lista.innerHTML = '';
  const termo = (document.getElementById('busca-emails').value || '').toLowerCase().trim();
  let visiveis = 0;
  for (const e of EMAILS) {
    if (filtroAtual !== 'todos' && e.status !== filtroAtual) continue;
    if (termo && !(e.de + ' ' + e.assunto + ' ' + e.corpo).toLowerCase().includes(termo)) continue;
    visiveis++;
    const r = ROTULOS[e.status];
    const ag = AGENTES[e.agente];
    const item = document.createElement('button');
    item.className = 'item-email' + (emailSelecionado === e.id ? ' selecionado' : '');
    item.innerHTML =
      '<span class="linha1"><span class="de">' + e.de + '</span><span class="hora">' + e.hora + '</span></span>' +
      '<span class="assunto">' + e.assunto + '</span>' +
      '<span class="previa">' + e.corpo.replace(/\n+/g, ' ') + '</span>' +
      '<span class="linha3"><span class="chip ' + r.chip + '"><span class="ponto"></span>' + r.rotulo + '</span>' +
      '<span class="tag-agente"><span class="avatar">' + ag.inicial + '</span>' + ag.nome + '</span></span>';
    item.addEventListener('click', () => selecionarEmail(e.id));
    lista.appendChild(item);
  }
  if (!visiveis) {
    lista.innerHTML = '<div class="detalhe-vazio"><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></div>Nenhum e-mail neste filtro.</div>';
  }
}

function selecionarEmail(id) {
  emailSelecionado = id;
  const e = EMAILS.find(x => x.id === id);
  const r = ROTULOS[e.status];
  const ag = AGENTES[e.agente];
  const box = document.getElementById('detalhe-email');
  let html =
    '<div class="email-cab">' +
      '<span class="chip ' + r.chip + '"><span class="ponto"></span>' + r.rotulo + '</span>' +
      '<div class="assunto-e">' + e.assunto + '</div>' +
      '<div class="meta">De: <b>' + e.remetente + '</b> · ' + e.hora + ' · tratado por <b>' + ag.nome + '</b> (' + ag.papel + ')</div>' +
    '</div>' +
    '<div class="corpo-email"><span class="rotulo-secao">E-mail original</span>' + esc(e.corpo) + '</div>';
  if (e.leitura) {
    html +=
      '<div class="leitura-agente">' +
        '<span class="rotulo-secao" style="margin-bottom:8px">Leitura do agente</span>' +
        '<p>' + esc(e.leitura) + '</p>' +
        (e.fundamentos && e.fundamentos.length ?
          '<ul class="fundamentos">' + e.fundamentos.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul>' : '') +
      '</div>';
  }
  if (e.resposta) {
    html +=
      '<div class="resposta-sugerida">' +
        '<span class="rotulo-secao" style="margin-bottom:8px">Resposta sugerida — redigida pela ' + AGENTES[e.redator].nome + ', aguardando revisão</span>' +
        '<textarea id="texto-resposta">' + esc(e.resposta) + '</textarea>' +
      '</div>' +
      '<div class="acoes-email">' +
        '<button class="btn btn-primario" id="btn-enviar">Aprovar e enviar (simulação)</button>' +
        '<button class="btn btn-suave" id="btn-escalar">Precisa de você — mandar para o escritório</button>' +
      '</div>';
  } else {
    html +=
      '<div class="acoes-email">' +
        '<button class="btn btn-suave" id="btn-escalar">Precisa de você — mandar para o escritório</button>' +
        (e.status === 'novo' || e.status === 'triado' ?
          '<button class="btn btn-fantasma" id="btn-analisar">Enviar para análise condominial</button>' : '') +
      '</div>';
  }
  box.innerHTML = html;
  const btnE = document.getElementById('btn-enviar');
  if (btnE) btnE.addEventListener('click', () => {
    e.status = 'enviado';
    e.resposta = document.getElementById('texto-resposta').value;
    renderCaixa();
    toast('Resposta aprovada e enviada (simulação) — status atualizado.');
  });
  const btnX = document.getElementById('btn-escalar');
  if (btnX) btnX.addEventListener('click', () => {
    e.status = 'precisa-voce';
    renderCaixa();
    toast('Caso marcado como "Precisa de você" (simulação).');
  });
  const btnA = document.getElementById('btn-analisar');
  if (btnA) btnA.addEventListener('click', () => {
    e.status = 'analise';
    e.agente = 'vicente';
    renderCaixa();
    toast('Encaminhado ao Vicente — análise condominial (simulação).');
  });
  renderListaEmails();
}

function esc(t) {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderCaixa() {
  renderFiltros();
  renderListaEmails();
  if (emailSelecionado) selecionarEmail(emailSelecionado);
  else document.getElementById('detalhe-email').innerHTML =
  '<div class="detalhe-vazio"><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg></div>Selecione um e-mail para ver a leitura do agente e a resposta sugerida.</div>';
}

document.getElementById('busca-emails').addEventListener('input', renderListaEmails);

/* ===================== agentes ===================== */
function renderAgentes() {
  const grade = document.getElementById('grade-agentes');
  grade.innerHTML = '';
  for (const k of Object.keys(AGENTES)) {
    const a = AGENTES[k];
    const card = document.createElement('div');
    card.className = 'cartao-agente';
    card.innerHTML =
      '<div class="cab-ag"><span class="avatar">' + a.inicial + '</span>' +
        '<div><div class="nome-ag">' + a.nome + '</div><div class="papel-ag">' + a.papel + '</div></div>' +
      '</div>' +
      '<p class="resumo-ag">' + a.resumo + '</p>' +
      '<div class="linha-ag"><span>' + a.hoje + '</span><span class="carga"><i style="width:' + a.carga + '%"></i></span></div>' +
      '<div class="rod-ag"><span>' + a.estado + ' · última atividade ' + a.ultima + '</span>' +
        '<button class="btn btn-escuro btn-mini" data-abrir="' + k + '">Abrir</button></div>';
    grade.appendChild(card);
    card.querySelector('[data-abrir]').addEventListener('click', () => abrirAgente(k, true));
  }
}

function abrirAgente(k, mudaTela) {
  const a = AGENTES[k];
  agenteAberto = k;
  if (mudaTela) {
    document.querySelectorAll('#app .tela').forEach(s => s.classList.remove('ativa'));
    document.getElementById('tela-agente').classList.add('ativa');
    telaAtual = 'agente';
    const tit = TITULOS.agente;
    document.getElementById('titulo-tela').textContent = a.nome + ' — ' + a.papel;
    document.getElementById('sub-tela').textContent = tit[1];
    atualizarNav();
  }
  document.getElementById('cab-agente').innerHTML =
    '<span class="avatar">' + a.inicial + '</span>' +
    '<div><h2>' + a.nome + '</h2><div class="cargo-a">' + a.papel + '</div></div>' +
    '<div class="estado-ag"><b>' + a.estado + '</b>última atividade ' + a.ultima + '<br>' + a.hoje + '</div>';
  const abas = ['tarefas', 'conversa', 'quem', 'faz', 'limites', 'acessos', 'evolucao', 'aprendizados'];
  const rotulos = { tarefas: 'Tarefas', conversa: 'Conversa', quem: 'Quem é', faz: 'O que faz', limites: 'Limites', acessos: 'Acessos', evolucao: 'Evolução', aprendizados: 'Aprendizados' };
  const nav = document.getElementById('abas-agente');
  nav.innerHTML = '';
  const panes = document.getElementById('panes-agente');
  panes.innerHTML = '';
  abas.forEach((aba, i) => {
    const b = document.createElement('button');
    b.className = 'aba' + (i === 0 ? ' ativa' : '');
    b.textContent = rotulos[aba];
    b.addEventListener('click', () => {
      nav.querySelectorAll('.aba').forEach(x => x.classList.remove('ativa'));
      panes.querySelectorAll('.painel-aba').forEach(x => x.classList.remove('ativa'));
      b.classList.add('ativa');
      document.getElementById('aba-' + aba).classList.add('ativa');
    });
    nav.appendChild(b);

    const pane = document.createElement('div');
    pane.className = 'painel-aba' + (i === 0 ? ' ativa' : '');
    pane.id = 'aba-' + aba;
    pane.innerHTML = conteudoAba(aba, a);
    panes.appendChild(pane);
  });
  ligarConversa();
  window.scrollTo({ top: 0 });
}

function conteudoAba(aba, a) {
  switch (aba) {
    case 'tarefas':
      return '<div class="listagem">' + a.tarefas.map(t =>
        '<div class="linha-lista"><span class="titulo-l">' + t.titulo + '</span>' +
        '<span class="detalhe-l">' + t.extra + '</span>' +
        '<span class="dir chip ' + t.estado + '"><span class="ponto"></span>' + t.rotulo + '</span></div>'
      ).join('') + '</div>';
    case 'conversa':
      return '<div class="conversa">' +
        '<div class="fio-conversa" id="fio-conversa">' +
          '<div class="bolha agente-b"><span class="quem">' + a.nome + ' · ' + a.papel + '</span>' + esc(a.conversa) + '</div>' +
        '</div>' +
        '<div class="barra-enviar">' +
          '<input id="entrada-conversa" type="text" placeholder="Mensagem para o ' + a.nome + '">' +
          '<button class="btn btn-escuro" id="btn-conversa">Enviar</button>' +
        '</div></div>';
    case 'quem':
      return '<div class="grade-metade">' +
        '<div class="bloco-texto"><h4>Quem é</h4><p>' + esc(a.quem) + '</p></div>' +
        '<div class="bloco-texto"><h4>Resumo do ofício</h4><p>' + esc(a.resumo) + '</p>' +
        '<ul><li>Carga de trabalho hoje: ' + a.carga + '%</li><li>Estado: ' + a.estado.toLowerCase() + '</li><li>Última atividade: ' + a.ultima + '</li></ul></div></div>';
    case 'faz':
      return '<div class="bloco-texto"><h4>O que faz</h4><ul>' + a.faz.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul></div>';
    case 'limites':
      return '<div class="bloco-texto"><h4>Limites</h4><ul>' + a.limites.map(f => '<li>' + esc(f) + '</li>').join('') + '</ul></div>';
    case 'acessos':
      return '<div class="listagem">' + a.acessos.map(x =>
        '<div class="linha-lista"><span class="titulo-l">' + x.nome + '</span><span class="dir chip chip-info"><span class="ponto"></span>' + x.nivel + '</span></div>'
      ).join('') + '</div>';
    case 'evolucao':
      return '<div class="bloco-texto"><h4>Evolução (últimos 30 dias)</h4><div class="barras-evolucao">' +
        a.evolucao.map(ev =>
          '<div class="barra-evo"><div class="rotulo-e"><span>' + ev.rotulo + '</span><span>' + ev.valor + '</span></div>' +
          '<div class="pista"><i style="width:' + Math.round(ev.valor / ev.max * 100) + '%;background:' + ev.cor + '"></i></div></div>'
        ).join('') + '</div></div>';
    case 'aprendizados':
      return '<div class="listagem">' + a.aprendizados.map(ap =>
        '<div class="linha-lista"><span><span class="titulo-l">' + ap.titulo + '</span><br><span class="detalhe-l">' + esc(ap.detalhe) + '</span></span></div>'
      ).join('') + '</div>';
  }
  return '';
}

/* conversa do protótipo: resposta pronta após envio */
function ligarConversa() {
  const btn = document.getElementById('btn-conversa');
  const entrada = document.getElementById('entrada-conversa');
  if (!btn || !entrada) return;
  btn.addEventListener('click', enviarMensagem);
  entrada.addEventListener('keydown', ev => { if (ev.key === 'Enter') enviarMensagem(); });

  function enviarMensagem() {
    const texto = entrada.value.trim();
    if (!texto) return;
    const fio = document.getElementById('fio-conversa');
    const a = AGENTES[agenteAberto];
    const minha = document.createElement('div');
    minha.className = 'bolha eu';
    minha.textContent = texto;
    fio.appendChild(minha);
    entrada.value = '';
    fio.scrollTop = fio.scrollHeight;
    setTimeout(() => {
      const resp = document.createElement('div');
      resp.className = 'bolha agente-b';
      resp.innerHTML = '<span class="quem">' + a.nome + '</span>Anotado. No protótipo eu respondo com um aviso demonstrativo — no produto, eu executaria e informaria aqui o resultado.';
      fio.appendChild(resp);
      fio.scrollTop = fio.scrollHeight;
    }, 700);
  }
}

/* ===================== arranque ===================== */
document.querySelectorAll('[data-go]').forEach(b => {
  b.addEventListener('click', () => ir(b.dataset.go));
});

const params = new URLSearchParams(location.search);
const telaParam = params.get('tela');
if (telaParam && telaParam !== 'login') {
  ir(telaParam, params.get('agente') || undefined);
} else {
  document.getElementById('tela-login').classList.add('ativa');
}
