/**
 * Todo o conteúdo do site SSNEX.
 *
 * Os componentes apenas leem este arquivo: para atualizar textos, links,
 * serviços ou projetos, edite aqui. Os tipos fazem um campo esquecido aparecer
 * como erro no editor e no build.
 *
 * Regras de conteúdo (estratégia do site): tudo em português do Brasil, sem
 * clientes, depoimentos, números ou certificações inventados, e sem promessas
 * de resultado. A marca SSNEX e a assinatura em inglês não são traduzidas.
 */

/* ================================================================== */
/* Tipos                                                               */
/* ================================================================== */

export type IconName =
  | "workflow"
  | "plug"
  | "sparkles"
  | "compass"
  | "repeat"
  | "unplug"
  | "database"
  | "network"
  | "target"
  | "file-check"
  | "shield"
  | "message"
  | "layout";

export type Metric = { value: string; label: string };

/**
 * Origem de um projeto. Clientes da SSNEX, projetos com a Kentro Sistemas,
 * experiência do fundador e demonstrações são sempre identificados de forma
 * diferente.
 */
export type ProjectKind = "cliente" | "kentro" | "autoral" | "fundador" | "demonstracao";

/** Área do projeto, usada nos filtros da página /projetos. */
export type ProjectArea = "produto" | "automacao" | "integracao" | "dados";

export type CaseStudy = {
  kind: ProjectKind;
  area: ProjectArea;
  slug: string;
  title: string;
  /**
   * Caminho da informação, da origem ao destino (2 a 4 etapas), em linguagem
   * de negócio: sem nomes de ferramentas.
   */
  flow: string[];
  /** Objetivo em uma frase. */
  summary: string;
  problem: string;
  solution: string;
  /** `true` exibe os passos numerados (use quando forem uma sequência). */
  stepsOrdered?: boolean;
  /** O que a solução faz pelo cliente (benefícios, não detalhes técnicos). */
  steps: string[];
  /** O que a solução automatiza ou melhora (benefício operacional, sem números). */
  benefit: string;
  /** Serviço da SSNEX relacionado, para os links entre páginas. */
  service: ServiceSlug;
  /** Aparece na página inicial (escolha 3 ou 4). */
  featured?: boolean;
  /** Números de resultado. Só são exibidos com `metricsVerified: true`. */
  metrics: Metric[];
  /**
   * Confirme que os números foram medidos, em que período, e que podem ser
   * publicados (sem dados de cliente) antes de marcar `true`.
   */
  metricsVerified: boolean;
};

/** Tecnologias agrupadas por finalidade (sem parcerias ou certificações implícitas). */
export type TechGroup = { name: string; purpose: string; items: string[] };

export type ServiceSlug = "automacao" | "integracao" | "sites" | "ia" | "consultoria";

export type Service = {
  slug: ServiceSlug;
  /** Automação, integração e sites são o foco; IA e consultoria complementam. */
  tier: "principal" | "complementar";
  icon: IconName;
  name: string;
  /** Uma frase curta para a página inicial. */
  summary: string;
  /** Problema que o serviço resolve e como a SSNEX ajuda (página /servicos). */
  description: string;
  examples: string[];
  cta: string;
  /** Detalhes da página /servicos. */
  problems: string[];
  deliverables: string[];
  included: string[];
  separate: string[];
};

/* ================================================================== */
/* Marca, contatos e identidade                                        */
/* ================================================================== */

export const brand = {
  name: "SSNEX",
  descriptor: "Technology & Business Solutions",
  /** Assinatura oficial: não traduzir. A segunda parte aparece em azul. */
  tagline: { lead: "Your systems.", highlight: "More possibilities." },
  taglineTranslation: "Seus sistemas. Mais possibilidades.",
  slogan: "Seus sistemas trabalhando juntos, para sua equipe sair do trabalho manual.",
};

export const links = {
  email: "samuelsilvasantos.tech@gmail.com",
  /** Telefone para exibição e para o link "tel:". */
  phone: "+55 (38) 99747-2560",
  phoneHref: "tel:+5538997472560",
  /** wa.me/ + 55 + DDD + número, só dígitos. Deixe "" para ocultar o WhatsApp. */
  whatsapp: "https://wa.me/5538997472560",
  linkedin: "https://www.linkedin.com/in/samuel-silva-santos-a73041191/",
  instagram: "https://www.instagram.com/samuelsilvasantoss/",
} as const;

/** Fundador. Usado na página Sobre, no currículo e nos dados estruturados. */
export const profile = {
  name: "Samuel Silva Santos",
  givenName: "Samuel",
  familyName: "Silva Santos",
  role: "Fundador e consultor de tecnologia",
  headline: "Fundador e consultor de tecnologia da SSNEX",
  city: "Montes Claros",
  region: "MG",
  country: "BR",
  worksFor: "Kentro Sistemas",
  alumniOf: "Universidade Cruzeiro do Sul",
};

export const seo = {
  title: `${brand.name} | Automação, integração de sistemas e sites para PMEs`,
  description:
    "Chega de digitar o mesmo dado duas vezes. A SSNEX automatiza cobranças e rotinas, conecta ERP, CRM e WhatsApp e cria sites para PMEs. Diagnóstico gratuito.",
  ogAlt: `${brand.name} ${brand.descriptor}: Your systems. More possibilities.`,
  knowsAbout: [
    "Automação de processos",
    "Integração de sistemas",
    "APIs REST",
    "Webhooks",
    "n8n",
    "Make",
    "CRM",
    "Atendimento omnichannel",
    "Inteligência artificial",
    "Criação de sites",
    "Desenvolvimento web",
    "BigQuery",
    "Power BI",
    "SQL",
  ],
};

/* ================================================================== */
/* Navegação e textos de interface                                     */
/* ================================================================== */

export const nav = [
  { href: "/servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
] as const;

/** CTA principal, o mesmo em todo o site. */
export const primaryCta = { label: "Solicitar diagnóstico", href: "/contato" } as const;

export const ui = {
  skip: "Pular para o conteúdo",
  openMenu: "Abrir menu",
  closeMenu: "Fechar menu",
  toggleTheme: "Alternar tema claro e escuro",
  mainNav: "Navegação principal",
  footerNav: "Rodapé",
  social: "Redes e contato",
  home: "Página inicial",
  problem: "O desafio",
  solution: "A solução",
  benefit: "Resultado para o negócio",
  flow: "Como funciona",
  relatedService: "Serviço relacionado",
  relatedProjects: "Exemplos relacionados",
  implementation: "O que a solução faz",
  results: "Resultado verificado",
  allProjects: "Todos os projetos",
  previousProject: "Projeto anterior",
  nextProject: "Próximo projeto",
  viewProject: "Ver projeto",
  copyEmail: "Copiar e-mail",
  emailCopied: "E-mail copiado",
  emailCopyFailed: "Não foi possível copiar. O e-mail é",
  resume: "Ver currículo",
  printResume: "Imprimir ou salvar em PDF",
  backHome: "Voltar ao início",
  search: "Buscar",
  whatsapp: "Falar no WhatsApp",
  orWhatsapp: "Prefere conversar agora?",
  commandTitle: "Menu de comandos",
  commandDescription: "Navegue pelo site, abra um projeto ou entre em contato.",
  commandPlaceholder: "Digite um comando ou procure um projeto…",
  commandEmpty: "Nada encontrado com esse termo.",
  commandGroups: { pages: "Páginas", projects: "Projetos", actions: "Ações", links: "Links" },
};

/* ================================================================== */
/* Página inicial                                                      */
/* ================================================================== */

export const hero = {
  headline: "Seus sistemas conversando. Sua equipe livre do retrabalho.",
  description:
    "Pedido digitado duas vezes, boleto enviado um por um, cliente esperando resposta no WhatsApp. A SSNEX conecta seus sistemas e automatiza essa rotina.",
  secondaryCta: { label: "Ver o que a SSNEX resolve", href: "/servicos" },
  /** Rótulos da ilustração de sistemas conectados (decorativa). */
  diagram: {
    hub: brand.name,
    nodes: ["CRM", "ERP", "WhatsApp", "Planilhas", "Dashboards", "IA"],
  },
};

export const problems = {
  headline: "Isso acontece na sua empresa?",
  intro:
    "Se você se reconheceu em algum destes cenários, dá para resolver, sem jogar fora o que já funciona.",
  cards: [
    {
      icon: "repeat" as IconName,
      title: "Tarefas que só saem se alguém lembrar",
      description:
        "Boleto enviado um por um, confirmação de agenda que ninguém mandou. Se a pessoa falta, a rotina para.",
      solution: { label: "Automação de Processos", href: "/servicos#automacao" },
    },
    {
      icon: "unplug" as IconName,
      title: "O mesmo pedido digitado duas vezes",
      description:
        "A venda fecha no sistema de vendas e alguém digita tudo de novo no de gestão. Um erro e os números não batem.",
      solution: { label: "Integração de Sistemas", href: "/servicos#integracao" },
    },
    {
      icon: "database" as IconName,
      title: "Relatório que leva a tarde inteira",
      description:
        "Vendas numa planilha, atendimento em outra tela, anúncios em outro painel. Juntar tudo para decidir dá trabalho.",
      solution: { label: "Integração de Sistemas", href: "/servicos#integracao" },
    },
    {
      icon: "network" as IconName,
      title: "Cliente esperando, e ninguém sabe por quê",
      description:
        "O lead esfriou, o cliente ficou sem resposta no WhatsApp, e ninguém sabe em que etapa o processo travou.",
      solution: { label: "Consultoria e Suporte Tecnológico", href: "/servicos#consultoria" },
    },
  ],
};

export const services: { headline: string; intro: string; items: Service[] } = {
  headline: "O que sai das mãos da sua equipe",
  intro:
    "Automatizar o que se repete, conectar os sistemas que você já usa e criar sites que trazem contato. IA e consultoria entram quando ajudam de verdade.",
  items: [
    {
      slug: "automacao",
      tier: "principal",
      icon: "workflow",
      name: "Automação de Processos",
      summary:
        "Cobrança, aviso e retorno ao cliente saindo na hora certa, sem ninguém precisar lembrar.",
      description:
        "Se uma tarefa se repete todo dia, ela pode rodar sozinha. A SSNEX automatiza cobranças, avisos a clientes, distribuição de leads e rotinas de planilha, com registro de cada execução para você saber o que saiu e o que falhou.",
      examples: [
        "Boleto e lembrete de vencimento enviados pelo WhatsApp.",
        "Lead novo encaminhado na hora para o vendedor certo.",
        "Confirmação de pedido ou de horário enviada ao cliente.",
        "Aviso para a equipe quando algo sai do normal.",
        "Planilhas e relatórios atualizados sozinhos, todo dia.",
      ],
      cta: "Ver o que dá para automatizar",
      problems: [
        "Alguém da equipe passa boa parte do dia copiando dados de um lugar para outro.",
        "A cobrança só sai se alguém lembrar, e quando essa pessoa falta, tudo atrasa.",
        "Você não sabe o que foi enviado ao cliente e o que ficou para trás.",
      ],
      deliverables: [
        "Mapeamento do processo atual e do fluxo automatizado proposto.",
        "Fluxos configurados e testados com dados reais.",
        "Registro das execuções e tratamento de falhas.",
        "Documentação de funcionamento e orientação à equipe.",
      ],
      included: [
        "Levantamento do processo dentro do escopo combinado.",
        "Desenvolvimento, testes e entrada em produção.",
        "Ajustes durante o acompanhamento combinado na proposta.",
      ],
      separate: [
        "Licenças de ferramentas e serviços de terceiros.",
        "Novos fluxos ou mudanças de escopo depois da entrega.",
        "Suporte contínuo, quando contratado.",
      ],
    },
    {
      slug: "integracao",
      tier: "principal",
      icon: "plug",
      name: "Integração de Sistemas",
      summary: "A venda fechada aparece no financeiro sem ninguém digitar de novo.",
      description:
        "Quando os sistemas não conversam, a sua equipe vira a ponte entre eles. A SSNEX conecta ERP, CRM, WhatsApp, meios de pagamento e planilhas para que a informação digitada uma vez apareça onde precisa, certa e na hora.",
      examples: [
        "Venda fechada no CRM criada sozinha no ERP.",
        "Dados do cliente na tela de quem atende no WhatsApp.",
        "Pagamento confirmado atualizando o pedido na hora.",
        "Lead do anúncio entrando no CRM no mesmo minuto.",
        "Vendas, atendimento e anúncios reunidos em um só painel.",
      ],
      cta: "Ver o que dá para conectar",
      problems: [
        "O mesmo pedido é digitado em dois sistemas, e os números nunca batem.",
        "Para responder o cliente, a equipe abre três telas e ele fica esperando.",
        "Uma integração para de funcionar e ninguém percebe até o cliente reclamar.",
      ],
      deliverables: [
        "Análise das APIs e dos dados que precisam circular.",
        "Integração configurada, com autenticação, paginação e limites de uso tratados.",
        "Monitoramento de falhas e possibilidade de reprocessamento.",
        "Documentação técnica da integração.",
      ],
      included: [
        "Integração entre os sistemas definidos no escopo.",
        "Testes com dados reais antes da entrada em produção.",
        "Acompanhamento das primeiras execuções.",
      ],
      separate: [
        "Custos de API, planos ou licenças dos sistemas envolvidos.",
        "Desenvolvimento dentro dos sistemas de terceiros.",
        "Manutenção contínua, quando contratada.",
      ],
    },
    {
      slug: "sites",
      tier: "principal",
      icon: "layout",
      name: "Criação de Sites e Sistemas Web",
      summary: "Um site que explica o que você faz e leva o visitante a chamar você.",
      description:
        "Site bonito que não traz contato é só despesa. A SSNEX cria sites, páginas de venda, áreas de membros e sistemas web com mensagem clara, rápidos no celular e com cada contato caindo direto no seu WhatsApp ou CRM, sem se perder no e-mail.",
      examples: [
        "Site que apresenta a empresa e leva ao contato.",
        "Página de venda para um produto ou campanha.",
        "Área de membros e plataforma de cursos para clientes.",
        "Sistema web interno no lugar da planilha compartilhada.",
        "Formulário que entrega o contato direto no CRM ou no WhatsApp.",
      ],
      cta: "Ver criação de sites",
      problems: [
        "O visitante não entende o que você vende e vai embora sem chamar.",
        "Para trocar um texto do site, você precisa esperar alguém técnico.",
        "O contato do formulário cai no e-mail e ninguém responde a tempo.",
      ],
      deliverables: [
        "Estrutura e textos organizados a partir do que o cliente precisa entender.",
        "Site ou sistema publicado, rápido no celular e no computador.",
        "Boas práticas de acessibilidade, SEO e segurança desde o início.",
        "Formulários e contatos ligados aos sistemas da empresa.",
      ],
      included: [
        "Planejamento das páginas e do conteúdo dentro do escopo.",
        "Desenvolvimento, testes e publicação.",
        "Orientação para a equipe atualizar o conteúdo, quando previsto.",
      ],
      separate: [
        "Domínio, hospedagem e licenças de terceiros.",
        "Produção de fotos, vídeos e identidade visual.",
        "Novas páginas, funcionalidades e manutenção contínua, quando contratadas.",
      ],
    },
    {
      slug: "ia",
      tier: "complementar",
      icon: "sparkles",
      name: "Soluções com Inteligência Artificial",
      summary:
        "IA para separar pedidos, resumir mensagens e ler documentos, com uma pessoa revisando.",
      description:
        "Nem todo problema precisa de IA, e a SSNEX diz isso com franqueza. Quando ela ajuda, entra em tarefas bem definidas: separar pedidos de dúvidas, resumir conversas, tirar dados de documentos. Sempre ligada aos seus sistemas e com uma pessoa revisando.",
      examples: [
        "Mensagens separadas por assunto e enviadas ao setor certo.",
        "Dados de documentos e e-mails organizados sem digitação.",
        "Sugestão de resposta para o atendente revisar e enviar.",
        "Resumo da conversa salvo no cadastro do cliente.",
      ],
      cta: "Ver onde a IA ajuda",
      problems: [
        "Chegam muitas mensagens misturadas, e a equipe perde tempo só separando.",
        "Informação importante fica presa em e-mails, PDFs e conversas.",
        "Você quer usar IA, mas não sabe onde ela ajuda e onde só complica.",
      ],
      deliverables: [
        "Avaliação do caso de uso e dos riscos antes de implementar.",
        "Solução aplicada a uma tarefa específica, com pontos de revisão humana.",
        "Testes com exemplos reais da operação.",
        "Orientação sobre uso, limites e cuidados com dados.",
      ],
      included: [
        "Definição do caso de uso e dos critérios de qualidade.",
        "Implementação e testes dentro do escopo.",
        "Ajustes durante o acompanhamento combinado na proposta.",
      ],
      separate: [
        "Custos de uso de modelos e plataformas de IA.",
        "Novos casos de uso além do escopo combinado.",
        "Acompanhamento contínuo, quando contratado.",
      ],
    },
    {
      slug: "consultoria",
      tier: "complementar",
      icon: "compass",
      name: "Consultoria e Suporte Tecnológico",
      summary: "Um olhar de fora para achar onde a operação trava e por onde começar.",
      description:
        "Antes de gastar com ferramenta nova, vale saber onde está o gargalo. A SSNEX olha como o trabalho acontece hoje, aponta o que vale resolver primeiro e cuida da evolução do que já foi implantado.",
      examples: [
        "Mapa de onde o processo trava e por quê.",
        "Segunda opinião antes de contratar um sistema novo.",
        "Plano do que resolver primeiro, com escopo e passos.",
        "Suporte para manter e melhorar o que já funciona.",
      ],
      cta: "Conversar sobre o meu caso",
      problems: [
        "Você sabe que dá para melhorar, mas não sabe por onde começar.",
        "A automação funciona, mas quem montou saiu e ninguém sabe como mexer.",
        "Falta alguém técnico de confiança para acompanhar o que já existe.",
      ],
      deliverables: [
        "Diagnóstico com os pontos de melhoria priorizados.",
        "Recomendações de solução, com escopo e próximos passos.",
        "Documentação técnica do que existe hoje.",
        "Suporte e evolução nas condições combinadas.",
      ],
      included: [
        "Reuniões de levantamento e análise dentro do escopo.",
        "Relatório ou plano de ação combinado.",
      ],
      separate: [
        "Implementação das melhorias recomendadas.",
        "Suporte contínuo, com escopo definido em contrato.",
      ],
    },
  ],
};

export const howItWorks = {
  headline: "Do primeiro contato à solução funcionando",
  intro: "O diagnóstico é gratuito. Você só decide contratar depois de ler a proposta.",
  steps: [
    {
      title: "Diagnóstico gratuito",
      description:
        "Uma conversa sobre como o trabalho acontece hoje, onde ele trava e o que você quer resolver.",
    },
    {
      title: "Proposta por escrito",
      description:
        "Você recebe o que será feito, o que fica de fora, o prazo e o investimento, antes de qualquer compromisso.",
    },
    {
      title: "Construção e testes",
      description:
        "A SSNEX constrói, conecta e testa tudo com dados reais da sua operação antes de colocar para rodar.",
    },
    {
      title: "Acompanhamento",
      description:
        "As primeiras execuções são acompanhadas de perto, os ajustes combinados são feitos e tudo fica documentado.",
    },
  ],
};

export const principles = {
  headline: "Feito para funcionar na segunda-feira de manhã.",
  intro: "O que você pode esperar de qualquer projeto da SSNEX.",
  items: [
    {
      icon: "target" as IconName,
      title: "Seu problema vem antes da ferramenta",
      description:
        "Se uma planilha bem organizada resolve, a SSNEX diz. Tecnologia entra só onde faz diferença.",
    },
    {
      icon: "file-check" as IconName,
      title: "Você sabe o que está contratando",
      description: "Entregas, prazo e o que fica de fora por escrito, antes de começar.",
    },
    {
      icon: "plug" as IconName,
      title: "Testado com os seus dados",
      description:
        "Cada integração é testada com dados reais da operação e documentada, sem caixa-preta.",
    },
    {
      icon: "shield" as IconName,
      title: "Feito para durar",
      description:
        "Senhas protegidas, falhas que avisam em vez de parar em silêncio e solução fácil de manter.",
    },
    {
      icon: "message" as IconName,
      title: "Você fala com quem faz",
      description:
        "Sem intermediário e sem jargão: quem conversa com você é quem constrói a solução.",
    },
  ],
};

export const finalCta = {
  headline: "Qual tarefa da sua empresa você queria nunca mais fazer à mão?",
  description:
    "Conte qual é. No diagnóstico gratuito e sem compromisso, você recebe uma resposta franca: se dá para resolver, como e por onde começar.",
  secondaryLabel: "Falar com a SSNEX",
  whatsappMessage:
    "Olá! Vim pelo site da SSNEX. Tem uma tarefa na minha empresa que eu queria parar de fazer à mão.",
};

/* ================================================================== */
/* Projetos                                                            */
/* ================================================================== */

/** Aviso de origem exibido junto dos projetos. Ajuste se a autoria for mais específica. */
export const portfolioDisclaimer =
  "Os exemplos apresentados demonstram experiências e soluções técnicas desenvolvidas pelo fundador em sua trajetória profissional, incluindo projetos com a Kentro Sistemas, onde atua como Analista de Implantação. Nem todos representam projetos contratados diretamente pela SSNEX. Informações confidenciais e dados de clientes não são divulgados.";

/** Filtros da página /projetos. */
export const projectAreas: Record<ProjectArea, string> = {
  produto: "Produtos digitais",
  automacao: "Automação",
  integracao: "Integração",
  dados: "Dados",
};

export const projectKinds: Record<ProjectKind, { label: string; description: string }> = {
  cliente: {
    label: "Projeto SSNEX",
    description: "Projeto contratado e entregue diretamente pela SSNEX, publicado com autorização.",
  },
  autoral: {
    label: "Projeto autoral",
    description: "Projeto idealizado e desenvolvido pelo fundador, do conceito à publicação.",
  },
  kentro: {
    label: "Projeto com a Kentro Sistemas",
    description:
      "Projeto desenvolvido pelo fundador com a Kentro Sistemas, onde atua como Analista de Implantação. Dados internos e de clientes não são divulgados.",
  },
  fundador: {
    label: "Experiência profissional do fundador",
    description:
      "Solução desenvolvida pelo fundador em sua atuação profissional como Analista de Implantação. Clientes e dados confidenciais não são identificados.",
  },
  demonstracao: {
    label: "Demonstração",
    description: "Protótipo ou demonstração técnica com dados fictícios.",
  },
};

export const projects: { headline: string; intro: string; items: CaseStudy[] } = {
  headline: "A experiência por trás da SSNEX",
  intro:
    "Cobranças que saem sozinhas, leads que chegam na hora, atendimento sem troca de tela. São projetos da trajetória do fundador, Samuel Silva Santos, vários com a Kentro Sistemas, e cada um mostra de onde vem.",
  items: [
    {
      kind: "kentro",
      slug: "kentro-academy",
      area: "produto",
      title: "Reestruturação do Kentro Academy",
      service: "sites",
      featured: true,
      benefit:
        "Clientes aprendendo no próprio ritmo, com um caminho claro para cada função, e a equipe publicando conteúdo novo sem depender de desenvolvimento.",
      flow: ["Conteúdo espalhado", "Nova área de membros", "Clientes capacitados"],
      summary:
        "A área onde os clientes da Kentro aprendem a usar o sistema de atendimento foi refeita do zero, organizada por função e fácil de manter.",
      problem:
        "Os cursos tinham crescido sem organização: aulas repetidas em mais de um curso, conteúdo faltando, nomes que não correspondiam ao que era ensinado e nenhum caminho claro para quem chegava. Cada cliente precisava descobrir sozinho por onde começar, e as dúvidas voltavam para a equipe de implantação e suporte.",
      solution:
        "Todo o conteúdo existente foi mapeado: repetições eliminadas, lacunas identificadas e tudo reorganizado em trilhas por função, do atendente à gestão e às integrações. Uma nova área de membros foi construída com acompanhamento de progresso, avaliações, certificado e um painel para a equipe publicar conteúdo sem mexer em código.",
      stepsOrdered: true,
      steps: [
        "Levantamento do conteúdo atual, com repetições e lacunas identificadas",
        "Trilhas de aprendizado organizadas por função de quem usa o sistema",
        "Progresso por aula, avaliação ao fim de cada módulo e certificado de conclusão",
        "Dúvidas dos alunos respondidas pela equipe dentro da própria plataforma",
        "Painel para a equipe publicar e atualizar aulas sem depender de desenvolvimento",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "kentro",
      slug: "clinfy",
      area: "produto",
      title: "ClinFy: o atendimento da clínica sem sair da conversa",
      service: "integracao",
      featured: true,
      benefit:
        "Paciente atendido mais rápido, recepção sem trocar de tela e gestão da clínica enxergando o que a equipe fez.",
      flow: ["Conversa com o paciente", "ClinFy", "Sistema da clínica"],
      summary:
        "Uma extensão que fica ao lado da conversa com o paciente e conecta o atendimento ao sistema de gestão da clínica.",
      problem:
        "O paciente chama no WhatsApp e o atendente precisa sair da conversa, abrir o sistema da clínica, procurar a agenda, voltar e copiar o horário. Cada troca de tela é um paciente esperando e uma chance de errar, e a gestão não tinha como acompanhar o que a recepção fazia.",
      solution:
        "Com a Kentro Sistemas, o fundador desenvolveu o ClinFy, uma extensão que fica ao lado de cada conversa e grava direto no sistema da clínica. O atendente encontra o paciente, vê a agenda e marca a consulta sem sair do atendimento, e a gestão ganha um painel com o que acontece na recepção.",
      steps: [
        "Paciente encontrado na hora, sem sair da conversa",
        "Agenda dos profissionais e horários livres à vista",
        "Consultas marcadas, remarcadas e canceladas direto no sistema da clínica",
        "Confirmação de véspera enviada ao paciente pelo WhatsApp",
        "Tempo de espera acompanhado, da chegada ao fim da consulta",
        "Painel para a gestão com confirmações, atividade da equipe e cobranças",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "autoral",
      slug: "site-ssnex",
      area: "produto",
      title: "SSNEX: o site que apresenta a consultoria",
      service: "sites",
      benefit:
        "Quem visita entende em poucos segundos o que a SSNEX resolve e tem um caminho curto até a conversa, sem números, clientes ou promessas inventados.",
      flow: ["Visitante", "Site da SSNEX", "Diagnóstico gratuito"],
      summary:
        "Idealização da SSNEX e criação do site que apresenta a proposta e transforma visitas em conversas.",
      problem:
        "Pequenas e médias empresas sentem a dor de processos manuais e sistemas desconectados, mas nem sempre sabem que existe solução ou por onde começar. A proposta precisava ser explicada em linguagem de negócio, sem jargão, e levar o visitante até o contato.",
      solution:
        "O fundador idealizou a SSNEX e construiu o site do zero: mensagem organizada em problema, solução e benefício, serviços explicados com o que entregam e o que fica fora, exemplos de projetos e um diagnóstico gratuito com formulário guiado e contato direto pelo WhatsApp.",
      steps: [
        "Mensagem em linguagem de negócio, do problema ao benefício",
        "Serviços explicados com entregas e limites do escopo",
        "Projetos contados como desafio, solução e resultado",
        "Diagnóstico gratuito com formulário guiado e WhatsApp",
        "Cena 3D interativa e animações que acompanham a leitura",
        "Acessibilidade, desempenho, SEO, segurança e aviso de privacidade alinhado à LGPD",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "fundador",
      slug: "disparo-boletos",
      area: "automacao",
      title: "Cobranças enviadas pelo WhatsApp, sem trabalho manual",
      service: "automacao",
      featured: true,
      benefit:
        "Equipe financeira livre do envio manual, cobranças entregues no prazo e menos erros no contato com o cliente.",
      flow: ["Sistema financeiro", "Envio automático", "WhatsApp do cliente"],
      summary:
        "O financeiro deixou de enviar boleto por boleto. As cobranças chegam ao cliente no canal que ele mais usa.",
      problem:
        "O financeiro enviava cada boleto à mão pelo WhatsApp. Com o volume de cobranças do mês, o envio atrasava, tomava horas da equipe e qualquer erro de digitação virava retrabalho.",
      solution:
        "Uma rotina de cobrança que trabalha sozinha: todos os dias, em horários definidos, ela reúne as cobranças do sistema financeiro, prepara a mensagem com o boleto e entrega ao cliente pelo WhatsApp.",
      steps: [
        "Reúne todas as cobranças do período, sem deixar nenhuma de fora",
        "Envia cada boleto com uma mensagem clara e personalizada",
        "Registra cada envio, para o financeiro acompanhar o que foi entregue",
        "Funciona todos os dias, em horários definidos, sem ninguém precisar lembrar",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "fundador",
      slug: "regua-cobranca",
      area: "automacao",
      title: "Régua de cobrança inteligente",
      service: "automacao",
      benefit:
        "Cobrança organizada e profissional, sem mensagens duplicadas e sem constranger quem já pagou.",
      flow: ["Sistema financeiro", "Régua de cobrança", "WhatsApp do cliente"],
      summary:
        "Cada cliente recebe a mensagem certa, no momento certo, conforme a situação da sua cobrança.",
      problem:
        "Cobrar no dia certo e com o tom certo exige saber em que pé está cada cobrança. Sem esse controle, quem já tinha pago podia receber lembrete, e quem estava em atraso podia ficar sem contato.",
      solution:
        "Uma régua de cobrança que acompanha cada título do vencimento ao pagamento e decide sozinha quem deve ser lembrado, quando e com qual mensagem.",
      stepsOrdered: true,
      steps: [
        "Acompanha a situação de cada cobrança: em aberto, vencida ou paga",
        "Aplica as regras de contato definidas junto com o financeiro",
        "Envia lembretes antes e depois do vencimento, no tom adequado",
        "Evita mensagens repetidas e não cobra quem já pagou",
        "Guarda o histórico de cada contato realizado",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "fundador",
      slug: "vendas-automaticas",
      area: "integracao",
      title: "Vendas do CRM direto no ERP",
      service: "integracao",
      benefit:
        "Faturamento mais ágil, fim do recadastro e comercial e financeiro trabalhando com os mesmos dados.",
      flow: ["CRM", "Integração automática", "ERP"],
      summary: "Negócio fechado pelo comercial já nasce no sistema de gestão, sem digitar de novo.",
      problem:
        "Cada venda fechada no CRM precisava ser cadastrada outra vez no ERP, à mão. O faturamento atrasava e os dois sistemas mostravam informações diferentes.",
      solution:
        "O CRM passou a conversar com o ERP: quando o vendedor fecha o negócio, a venda é criada automaticamente no sistema de gestão, já seguindo as regras de cobrança de vendas avulsas e de contratos recorrentes.",
      steps: [
        "Venda registrada no ERP no momento em que o negócio é fechado",
        "Tratamento próprio para vendas avulsas e para contratos recorrentes",
        "Conferência de cliente e produto antes de registrar, para evitar erros",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "fundador",
      slug: "erp-no-atendimento",
      area: "integracao",
      title: "Dados do ERP dentro do atendimento",
      service: "integracao",
      benefit:
        "Atendimento mais ágil e seguro, com a informação certa na tela de quem está falando com o cliente.",
      flow: ["ERP", "Integração automática", "Atendimento"],
      summary:
        "Quem atende vê cadastro, pedidos e financeiro do cliente na mesma tela da conversa.",
      problem:
        "Para responder dúvidas sobre pedidos e pagamentos, a equipe de atendimento precisava consultar o ERP em outra tela. O cliente ficava esperando e a conversa perdia o ritmo.",
      solution:
        "O ERP foi integrado à plataforma de atendimento: as informações do cliente aparecem junto da conversa, prontas para a resposta.",
      steps: [
        "Cadastro, pedidos e situação financeira visíveis durante o atendimento",
        "Informações sempre atualizadas com o sistema de gestão",
        "Respostas sem precisar sair da conversa nem trocar de tela",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "fundador",
      slug: "pagamentos-integrados",
      area: "integracao",
      title: "Pagamentos integrados à gestão",
      service: "integracao",
      benefit:
        "Fechamento financeiro com menos trabalho manual e informações de pagamento sempre à mão.",
      flow: ["Operadora de cartão", "Coleta automática", "Gestão financeira"],
      summary: "Vendas e recebimentos chegam aos sistemas da empresa sem conferência manual.",
      problem:
        "As informações de vendas e pagamentos ficavam no portal da operadora de cartão e eram conferidas e repassadas à mão, com risco de erro e atraso no fechamento.",
      solution:
        "A operadora de pagamentos foi conectada aos sistemas da empresa: vendas e recebimentos são coletados e entregues automaticamente a quem precisa deles.",
      steps: [
        "Coleta automática das vendas e dos recebimentos",
        "Informações organizadas e prontas para conferência",
        "Dados entregues aos sistemas que usam essa informação no dia a dia",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "fundador",
      slug: "leads-tempo-real",
      area: "integracao",
      title: "Leads das campanhas direto no CRM",
      service: "integracao",
      featured: true,
      benefit: "Comercial falando com o lead enquanto o interesse ainda está quente.",
      flow: ["Anúncios", "Integração em tempo real", "CRM"],
      summary: "Quem preenche o formulário do anúncio aparece para o comercial na mesma hora.",
      problem:
        "Os leads das campanhas nas redes sociais chegavam ao comercial com atraso, em planilhas exportadas, e esfriavam antes do primeiro contato.",
      solution:
        "Os formulários dos anúncios foram integrados ao CRM: cada contato entra no funil em tempo real, com a campanha de origem identificada e pronto para o vendedor agir.",
      steps: [
        "Lead criado no CRM assim que o formulário é enviado",
        "Origem e campanha identificadas em cada contato",
        "Fim das planilhas exportadas e importadas à mão",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "fundador",
      slug: "bi-atendimento",
      area: "dados",
      title: "Indicadores do negócio em um só painel",
      service: "integracao",
      benefit: "Decisões tomadas com base em dados, com a operação inteira visível em um só lugar.",
      flow: ["Atendimento e vendas", "Base de dados única", "Painéis de gestão"],
      summary: "Atendimento, vendas, leads e anúncios reunidos em uma única visão para decidir.",
      problem:
        "Os dados de atendimento, vendas, leads e anúncios estavam espalhados em fontes diferentes. Montar um relatório dava trabalho, e a gestão decidia sem enxergar o todo.",
      solution:
        "As informações foram centralizadas em uma base única, com painéis com os indicadores que a gestão acompanha: atendimento, funil de vendas, origem dos leads e desempenho dos anúncios.",
      steps: [
        "Dados de diferentes áreas reunidos em um só lugar",
        "Indicadores definidos junto com a gestão",
        "Painéis sempre atualizados, sem montar planilhas à mão",
      ],
      metrics: [],
      metricsVerified: false,
    },
    {
      kind: "fundador",
      slug: "scripts-manutencao",
      area: "integracao",
      title: "CRM limpo e confiável",
      service: "integracao",
      benefit:
        "CRM organizado, relatórios em que dá para confiar e equipe trabalhando sobre dados corretos.",
      flow: ["Base desorganizada", "Revisão com conferência", "CRM confiável"],
      summary: "Correção e carga de dados em massa, com conferência antes de qualquer alteração.",
      problem:
        "Com o tempo, o CRM acumulou oportunidades antigas e duplicadas. Corrigir registro por registro pela tela era inviável e arriscado, e os relatórios perdiam a confiabilidade.",
      solution:
        "Rotinas de limpeza e carga de dados em massa que primeiro mostram tudo o que será alterado e só executam depois da aprovação.",
      steps: [
        "Simulação que mostra cada alteração antes de gravar",
        "Correções em massa, com registro de cada item alterado",
        "Carga de dados para implantações e grandes ajustes",
      ],
      metrics: [],
      metricsVerified: false,
    },
  ],
};

/* ================================================================== */
/* Sobre                                                               */
/* ================================================================== */

export const about = {
  headline: "Do atendimento ao cliente para a tecnologia.",
  intro:
    "A SSNEX nasceu de quem já esteve do outro lado: atendendo cliente com sistema lento, informação em outra tela e fila parada. Hoje, o trabalho da SSNEX é evitar que a sua equipe passe por isso, com tecnologia do tamanho da sua empresa.",
  approachTitle: "Como a SSNEX pensa tecnologia",
  approach: [
    {
      title: "Primeiro o processo, depois a ferramenta",
      description:
        "Antes de falar em sistema, a SSNEX entende quem faz o trabalho, quando e o que acontece quando algo dá errado.",
    },
    {
      title: "Integrações que não param no mês seguinte",
      description:
        "O que pode falhar é pensado desde o início, para a solução avisar em vez de parar em silêncio. E tudo fica documentado.",
    },
    {
      title: "Começar pelo que mais pesa",
      description:
        "Primeiro sai das mãos da equipe o que mais toma tempo. Depois a solução evolui com o uso real, sem complicar o que já funciona.",
    },
  ],
  founderTitle: "Quem está por trás da SSNEX",
  founderParagraphs: [
    "A SSNEX foi fundada por Samuel Silva Santos, de Montes Claros/MG. A história dele começou num contact center, na linha de frente do atendimento: cliente esperando, informação digitada duas vezes, sistema que não mostrava o que precisava. Foi ali que ele viu quanto a tecnologia errada custa para quem atende e para quem é atendido.",
    "Hoje, como Analista de Implantação na Kentro Sistemas, ele implanta plataformas de atendimento por WhatsApp, chat e e-mail e conecta esses canais a ERPs, CRMs, meios de pagamento e painéis de dados. Desse trabalho saíram cobranças enviadas sozinhas pelo WhatsApp, leads chegando ao comercial em tempo real e, com a Kentro, o novo Kentro Academy e o ClinFy, que já é usado em clínicas.",
    "A SSNEX é nova, e quem atende é o próprio fundador. Na prática, você fala direto com quem faz o trabalho, do diagnóstico à entrega, e cada projeto recebe a atenção de quem precisa que ele dê certo.",
  ],
  /** Foto opcional em `public/` (ex.: "/samuel.webp", 600×600). `null` oculta. */
  photo: null as string | null,
  photoAlt: `Foto de ${profile.name}`,
};

export const integrations: { title: string; intro: string; groups: TechGroup[] } = {
  title: "Ferramentas e tecnologias",
  intro:
    "Usadas em projetos reais, conforme a necessidade de cada solução. Nenhuma delas é obrigatória, e nenhuma indica parceria formal com o fornecedor.",
  groups: [
    { name: "Automação", purpose: "Fluxos e rotinas automatizadas", items: ["n8n", "Make"] },
    {
      name: "Integração",
      purpose: "Conexão entre sistemas",
      items: ["APIs REST", "Webhooks", "Postman"],
    },
    {
      name: "Dados",
      purpose: "Armazenamento, análise e relatórios",
      items: ["SQL", "Supabase", "BigQuery", "Power BI"],
    },
    {
      name: "Desenvolvimento",
      purpose: "Sites, sistemas web e scripts sob medida",
      items: ["Next.js", "React", "TypeScript", "Python", "Node.js", "Git"],
    },
    {
      name: "Sistemas de negócio",
      purpose: "Onde as integrações acontecem",
      items: ["ERPs", "CRMs", "Plataformas de atendimento", "WhatsApp"],
    },
  ],
};

export const experience = {
  title: "Trajetória do fundador",
  jobs: [
    {
      company: "AeC Contact Center",
      role: "Operação de atendimento",
      period: "Início da trajetória",
      current: false,
      text: "Atendimento ao cliente na linha de frente. Aprendi como filas, scripts e sistemas afetam o tempo de resposta e a experiência de quem está do outro lado.",
    },
    {
      company: "Kentro Sistemas",
      role: "Analista de Implantação",
      period: "dez 2024 – atual",
      current: true,
      text: "Implantação da plataforma omnichannel (WhatsApp, chat e e-mail) e desenvolvimento de integrações com ERPs, CRMs, meios de pagamento e ferramentas de dados. Projetos com a Kentro: reestruturação do Kentro Academy e desenvolvimento do ClinFy, extensão que conecta o atendimento ao sistema das clínicas.",
    },
  ],
  educationTitle: "Formação",
  education: [
    {
      course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      school: "Universidade Cruzeiro do Sul",
      period: "Em andamento",
    },
  ],
};

/* ================================================================== */
/* Serviços (página)                                                   */
/* ================================================================== */

export const servicesPage = {
  headline: "Serviços",
  intro:
    "Cada serviço explicado sem rodeio: o problema que resolve, o que você recebe e o que não está incluído. Assim você sabe exatamente o que está contratando.",
  labels: {
    problems: "Problemas que o serviço resolve",
    deliverables: "Possíveis entregas",
    included: "Normalmente incluído",
    separate: "Pode exigir contratação à parte",
    examples: "Casos de uso",
  },
  complementaryTitle: "Serviços complementares",
  complementaryIntro:
    "Entram quando agregam valor ao processo, sozinhos ou junto com os serviços principais.",
  hiring: {
    title: "Como funciona a contratação",
    items: [
      "Cada projeto é dimensionado conforme as necessidades da operação e os requisitos técnicos.",
      "A implementação pode ser contratada como um projeto com escopo definido.",
      "Suporte contínuo, monitoramento e melhorias podem ser combinados à parte, quando fizer sentido.",
      "Escopo, prazo, entregas e investimento finais dependem do diagnóstico.",
    ],
  },
  faq: {
    title: "Dúvidas frequentes",
    items: [
      {
        question: "A SSNEX é uma empresa nova?",
        answer:
          "Sim, e ainda não tem clientes próprios para mostrar. A experiência vem do fundador, Samuel Silva Santos: ele começou no atendimento de um contact center e hoje, como Analista de Implantação na Kentro Sistemas, implanta plataformas de atendimento e integra ERPs, CRMs, pagamentos e WhatsApp. Os projetos do site mostram esse trabalho e dizem de onde cada um vem. E, para avaliar sem risco, o primeiro passo é um diagnóstico gratuito e sem compromisso.",
      },
      {
        question: "Quem vai fazer o trabalho?",
        answer:
          "O próprio fundador, do diagnóstico à entrega. Você conversa com quem constrói a solução, sem repasse de recado e sem precisar explicar o problema duas vezes.",
      },
      {
        question: "Funciona com o sistema que eu já uso?",
        answer:
          "Se o seu sistema tem API ou webhook, que são as portas que ele oferece para trocar informações com outros sistemas, em geral dá para conectar. Isso é confirmado no diagnóstico, antes de qualquer cobrança. Se não der, você fica sabendo ali, com a explicação do motivo.",
      },
      {
        question: "Preciso trocar de sistema?",
        answer:
          "Não. A ideia é fazer os sistemas que você já usa trabalharem juntos. A SSNEX só sugere trocar algo quando ele realmente impede a solução, e explica o motivo antes.",
      },
      {
        question: "Quanto tempo leva?",
        answer:
          "Depende do tamanho do processo e de quantos sistemas estão envolvidos: uma automação de cobrança é bem diferente de um sistema web completo. Por isso não há prazo antes de entender o seu caso. Depois do diagnóstico, o prazo vem por escrito na proposta.",
      },
      {
        question: "Quanto custa?",
        answer:
          "Depende do que precisa ser feito e dos sistemas envolvidos. O diagnóstico é gratuito. Depois dele, você recebe uma proposta com escopo, prazo e investimento, e só decide depois de ler.",
      },
      {
        question: "E se algo parar de funcionar depois da entrega?",
        answer:
          "As soluções registram o que foi executado e avisam quando algo falha, para que nada pare em silêncio. Quando possível, o que falhou pode ser reenviado. O suporte depois da entrega pode ser contratado, nas condições combinadas na proposta.",
      },
    ],
  },
};

/* ================================================================== */
/* Contato                                                             */
/* ================================================================== */

export const serviceOptions = [
  "Automação de processos",
  "Integração de sistemas",
  "Criação de site ou sistema web",
  "Soluções com inteligência artificial",
  "Consultoria e suporte tecnológico",
  "Ainda preciso entender a melhor solução",
] as const;

export const contactPage = {
  headline: "Conte o que está travando na sua empresa.",
  intro:
    "Pode ser uma tarefa que toma a manhã da equipe, uma agenda controlada no papel, dois sistemas que não conversam ou um site que não traz contato. O diagnóstico é gratuito e sem compromisso, e a resposta é franca.",
  firstTalkTitle: "O que você leva do diagnóstico gratuito",
  firstTalk: [
    "Onde o processo trava hoje e o que dá para tirar das mãos da equipe.",
    "Se os sistemas que você já usa conseguem trabalhar juntos.",
    "Uma resposta direta: dá ou não dá para resolver, e de que jeito.",
    "Por onde começar, se fizer sentido seguir.",
    "Tudo sem custo e sem compromisso de contratar.",
  ],
  nextStepsTitle: "Como funciona o primeiro contato",
  nextSteps: [
    "Você descreve o desafio pelo formulário ou pelos canais diretos.",
    "A SSNEX lê a sua mensagem e, se precisar, pede mais detalhes.",
    "Vocês combinam uma conversa para entender o processo e os sistemas.",
    "Se a SSNEX puder ajudar, você recebe uma proposta com escopo, entregas, prazo e investimento.",
  ],
  channelsTitle: "Canais diretos",
  form: {
    name: "Nome",
    company: "Empresa",
    email: "E-mail profissional",
    contact: "WhatsApp ou telefone",
    service: "O que sua empresa precisa?",
    servicePlaceholder: "Selecione uma opção",
    message: "Conte brevemente sobre o desafio",
    messagePlaceholder:
      "Ex.: hoje copiamos os pedidos do e-commerce para o ERP manualmente, e isso gera erros.",
    optional: "opcional",
    /** Etapas visuais do formulário (todas na mesma tela). */
    steps: ["Sobre você", "O desafio", "Confirmação"],
    progress: (done: number, total: number) => `${done} de ${total} campos obrigatórios`,
    consent: "Li e estou de acordo com o",
    privacyLink: "Aviso de Privacidade",
    submit: "Enviar solicitação",
    sending: "Enviando…",
    success:
      "Mensagem enviada com sucesso! Obrigado pelo contato. A SSNEX vai analisar as informações e retornar assim que possível.",
    error:
      "Não foi possível enviar sua mensagem agora. Tente novamente ou entre em contato diretamente pelo WhatsApp ou e-mail:",
    tooFast: "Por segurança, aguarde alguns segundos e envie novamente.",
    notConfigured:
      "O envio pelo formulário ainda não está ativo. Para falar com a SSNEX agora, escreva para",
  },
};

/* ================================================================== */
/* Política de Privacidade                                              */
/* ================================================================== */

export const privacy = {
  headline: "Aviso de Privacidade",
  updatedAt: "1º de dezembro de 2026",
  /** Mantenha alinhado com o que o site realmente faz. Revisão por profissional de privacidade é recomendada. */
  sections: [
    {
      title: "Quem é o responsável",
      paragraphs: [
        `Este site é da SSNEX, marca de consultoria em tecnologia de ${profile.name}. Para qualquer assunto sobre seus dados pessoais, escreva para ${links.email}.`,
      ],
    },
    {
      title: "Quais dados coletamos e por quê",
      paragraphs: [
        "Formulário de contato: nome, empresa (opcional), e-mail profissional, WhatsApp ou telefone (opcional), o serviço de interesse e a mensagem. Esses dados servem apenas para responder ao seu contato e, se fizer sentido, preparar uma proposta. A base legal é o seu consentimento, dado ao marcar a caixa no formulário.",
        "Contato direto: se você escrever por e-mail ou WhatsApp, recebemos as informações que você enviar por esses canais, com a mesma finalidade.",
        "Uso do site: a hospedagem registra dados técnicos de acesso (como endereço IP, navegador e páginas acessadas) para segurança e funcionamento. Também coletamos métricas agregadas de visitas e de desempenho, e eventos de uso (como o início e o envio do formulário e cliques em botões de contato), sem identificar você pelo nome ou pelo e-mail.",
        "Não pedimos dados sensíveis. Por favor, não os envie pela mensagem.",
      ],
    },
    {
      title: "Serviços de terceiros",
      paragraphs: [
        "Hospedagem, métricas de visitas (Vercel Web Analytics) e de desempenho (Vercel Speed Insights): Vercel Inc.",
        "Recebimento do formulário, quando ativo: Formspree, que guarda uma cópia da mensagem no próprio painel e a entrega por e-mail ao responsável.",
        "WhatsApp, LinkedIn e Instagram: só quando você clica nos links para esses serviços, que têm políticas próprias.",
        "Alguns desses fornecedores processam dados fora do Brasil, especialmente nos Estados Unidos. Essa transferência internacional ocorre com base no seu consentimento, para a finalidade de responder ao contato (art. 33 da LGPD). Não vendemos nem cedemos seus dados para fins de marketing.",
      ],
    },
    {
      title: "Cookies e armazenamento local",
      paragraphs: [
        "O site não usa cookies de publicidade. As métricas da Vercel são agregadas e, segundo o fornecedor, não usam cookies.",
        "Sua preferência de tema (claro ou escuro) fica salva apenas no seu navegador, no armazenamento local.",
      ],
    },
    {
      title: "Por quanto tempo guardamos",
      paragraphs: [
        "As mensagens de contato são mantidas pelo tempo necessário para tratar a solicitação e uma eventual proposta, e excluídas em até 12 meses quando não houver proposta em andamento. Você pode pedir a exclusão a qualquer momento. Os prazos de retenção dos fornecedores seguem as políticas de cada um.",
      ],
    },
    {
      title: "Seus direitos",
      paragraphs: [
        `Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir confirmação de tratamento, acesso, correção, anonimização ou exclusão dos seus dados, informações sobre compartilhamento e a revogação do consentimento. Basta escrever para ${links.email}. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).`,
      ],
    },
    {
      title: "Alterações",
      paragraphs: [
        "Este aviso é atualizado quando o site muda a forma de tratar dados. A data da última atualização aparece no topo da página.",
      ],
    },
  ],
};

/* ================================================================== */
/* Outros                                                              */
/* ================================================================== */

export const footer = {
  note: "Todos os direitos reservados.",
};

/** Página /curriculo (do fundador). */
export const resume = {
  title: "Currículo",
  summary:
    "Fundador da SSNEX e Analista de Implantação, com base em atendimento ao cliente. Integra ERPs, CRMs, meios de pagamento e WhatsApp por APIs REST, webhooks, n8n e Make, e implanta atendimento omnichannel do levantamento à entrada em produção.",
  sections: {
    experience: "Experiência",
    projects: "Projetos selecionados",
    skills: "Competências",
    education: "Formação",
  },
};

export const notFound = {
  title: "Esta página não existe",
  text: "O endereço pode ter mudado ou ter sido digitado errado. A requisição",
  textAfter: "voltou com 404.",
  cta: "Voltar para o início",
};
