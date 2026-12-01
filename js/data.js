
const jobSources = [
  // =====================================
  // GERAL — ORDEM ALFABÉTICA
  // =====================================

  
  {
    name: "99Freelas",
    category: "general",
    url: "https://www.99freelas.com.br/como-funciona?for=freelancer",
    description: "Marketplace brasileiro de trabalho freelancer que conecta profissionais a clientes que publicam projetos em diferentes áreas.",
    filterBR: false,
    filterLATAM: false,
    observation: "Cadastro gratuito com planos opcionais."
  },

  {
    name: "Built In",
    category: "general",
    url: "https://builtin.com/jobs",
    description: "Plataforma de busca de empregos com foco em empresas de tecnologia, startups e oportunidades em diferentes áreas.",
    filterBR: true,
    filterLATAM: false
  },
  {
    name: "GeekHunter",
    category: "general",
    url: "https://www.geekhunter.com/pt/vagas",
    description: "Plataforma brasileira de recrutamento que conecta profissionais a empresas, com foco em oportunidades de tecnologia.",
    filterBR: false,
    filterLATAM: false,
    observation: "Sem filtros de países. Vagas direcionadas ao Brasil."
  },
  {
    name: "Glassdoor",
    category: "general",
    url: "https://www.glassdoor.com.br/Job/index.htm",
    description: "Plataforma de empregos que também reúne avaliações de empresas, informações salariais e opiniões de profissionais.",
    filterBR: true,
    filterLATAM: false
  },
  {
    name: "Gupy",
    category: "general",
    url: "https://portal.gupy.io/job-search/sortBy=publishedDate",
    description: "Plataforma brasileira de recrutamento que reúne oportunidades de emprego de diversas empresas.",
    filterBR: true,
    filterLATAM: false
  },
  {
    name: "HiringCafe",
    category: "general",
    url: "https://hiringcafe.com/",
    description: "Mecanismo de busca de empregos que reúne oportunidades publicadas em páginas de carreira das empresas.",
    filterBR: true,
    filterLATAM: false,
    observation: "Sem filtro para LATAM. Com filtro para South America."
  },
  {
    name: "HiringTempo",
    category: "general",
    url: "https://www.hiringtempo.com/jobs",
    description: "Plataforma de busca de empregos com oportunidades remotas e filtros para explorar vagas internacionais.",
    filterBR: true,
    filterLATAM: true
  },
  
  {
    name: "Job Direto",
    category: "general",
    url: "https://jobdireto.com.br/",
    description: "Plataforma brasileira de curadoria de vagas remotas internacionais em dólar, com oportunidades selecionadas para quem mora no Brasil.",
    filterBR: false,
    filterLATAM: false,
    observation: "Cadastro gratuito com planos opcionais."
  },

  {
    name: "Himalayas",
    category: "general",
    url: "https://himalayas.app/jobs",
    description: "Job board internacional especializado em vagas remotas, com oportunidades em tecnologia, operações, atendimento, marketing e outras áreas.",
    filterBR: true,
    filterLATAM: true
  },
  {
    name: "jobnagringa",
    category: "general",
    url: "https://app.jobnagringa.com.br/search",
    description: "Plataforma brasileira que reúne vagas remotas de empresas internacionais abertas a pessoas que moram no Brasil.",
    filterBR: true,
    filterLATAM: true
  },
  {
    name: "Jobgether",
    category: "general",
    url: "https://jobgether.com/remote-jobs",
    description: "Plataforma de busca e matching de vagas remotas e flexíveis, com recomendações e ferramentas de carreira baseadas em inteligência artificial.",
    filterBR: true,
    filterLATAM: true
  },
  {
    name: "RemJobs",
    category: "general",
    url: "https://www.remjobs.works/?workplace=remote&continent=south-america",
    description: "Job board com oportunidades remotas de startups e empresas de diferentes países e áreas profissionais.",
    filterBR: true,
    filterLATAM: true
  },
  {
    name: "Remote.co",
    category: "general",
    url: "https://remote.co/",
    description: "Portal especializado em trabalho remoto, com vagas de diferentes áreas, conteúdos e orientações sobre carreira e trabalho à distância.",
    filterBR: true,
    filterLATAM: false
  },
  {
    name: "Remote OK",
    category: "general",
    url: "https://remoteok.com/",
    description: "Job board internacional de trabalho remoto, com oportunidades em desenvolvimento, design, vendas, atendimento e outras áreas.",
    filterBR: true,
    filterLATAM: true
  },
  
  {
    name: "Remote Talent LATAM",
    category: "general",
    url: "https://apply.workable.com/remote-talent-latam/",
    description: "Empresa de recrutamento que conecta profissionais da América Latina a oportunidades remotas em empresas internacionais.",
    filterBR: true,
    filterLATAM: true
  },
  {
    name: "Remotely Scaled",
    category: "general",
    url: "https://remotelyscaled.com/jobs/",
    description: "Agregador de vagas remotas que coleta diariamente oportunidades diretamente das páginas de carreira de empresas.",
    filterBR: true,
    filterLATAM: true
  },
  {
    name: "Remotar",
    category: "general",
    url: "https://remotar.com.br/",
    description: "Plataforma brasileira de curadoria de vagas 100% remotas, com oportunidades em diferentes áreas profissionais.",
    filterBR: true,
    filterLATAM: false
  },
  {
    name: "Remotive",
    category: "general",
    url: "https://remotive.com/",
    description: "Job board internacional especializado em trabalho remoto, com filtros por localização, categoria, idioma e modalidade de contratação.",
    filterBR: true,
    filterLATAM: true,
    observation: "Paywall para acessar todos os resultados."
  },
  {
    name: "Sólides Vagas",
    category: "general",
    url: "https://vagas.solides.com.br/vagas/todas/remoto",
    description: "Portal brasileiro de vagas de emprego que reúne oportunidades publicadas por empresas que utilizam a plataforma de recrutamento Sólides.",
    filterBR: false,
    filterLATAM: false,
    observation: "Sem filtros de países. Vagas direcionadas ao Brasil."
  },
  {
    name: "SmartRecruiters",
    category: "general",
    url: "https://jobs.smartrecruiters.com/?keyword=brazil&locationType=REMOTE",
    description: "Plataforma de recrutamento utilizada por empresas para divulgar vagas e receber candidaturas, com busca por localização e modalidade.",
    filterBR: true,
    filterLATAM: true
  },

  {
    name: "Startup Jobs",
    category: "general",
    url: "https://startup.jobs/",
    description: "Job board internacional especializado em vagas de startups, com oportunidades em tecnologia, negócios, marketing e outras áreas.",
    filterBR: true,
    filterLATAM: false
  },
  {
    name: "Tidal",
    category: "general",
    url: "https://www.careers-page.com/hiretidal#openings",
    description: "Empresa de recrutamento que conecta profissionais da América Latina e outras regiões a empresas internacionais com equipes remotas.",
    filterBR: false,
    filterLATAM: true
  },
  {
    name: "UpVagas",
    category: "general",
    url: "https://upvagas.com.br/en/worldwide-remote",
    description: "Portal de empregos que reúne oportunidades nacionais e internacionais, incluindo vagas remotas com elegibilidade para Brasil, LATAM e outros países.",
    filterBR: true,
    filterLATAM: true
  },
  {
    name: "Upwork",
    category: "general",
    url: "https://www.upwork.com/nx/s/find-work/",
    description: "Marketplace de trabalho freelancer que conecta profissionais independentes a clientes e projetos de diferentes países e áreas.",
    filterBR: true,
    filterLATAM: false,
    observation: "Marketplace para freelancers."
  },
  {
    name: "We Work Remotely",
    category: "general",
    url: "https://weworkremotely.com/",
    description: "Job board internacional especializado em trabalho remoto, com oportunidades em diversas áreas e indicação das regiões aceitas em cada vaga.",
    filterBR: true,
    filterLATAM: true
  },
  {
    name: "Wellfound",
    category: "general",
    url: "https://wellfound.com/jobs",
    description: "Plataforma de recrutamento voltada a startups, com oportunidades em tecnologia, produto, operações, marketing e outras áreas.",
    filterBR: true,
    filterLATAM: false
  },
  {
    name: "Working Nomads",
    category: "general",
    url: "https://www.workingnomads.com/jobs",
    description: "Job board internacional especializado em trabalho remoto, com oportunidades em desenvolvimento, marketing, design, atendimento, gestão e outras áreas.",
    filterBR: true,
    filterLATAM: true,
    observation: "Algumas vagas têm restrições geográficas. Confira os países aceitos em cada anúncio."
  },

  // =====================================
  // IMPACTO SOCIAL — ORDEM ALFABÉTICA
  // =====================================

 {
    name: "80,000 Hours",
    category: "impact",
    url: "https://jobs.80000hours.org/",
    description: "Organização que ajuda profissionais a encontrar carreiras capazes de contribuir para a solução de problemas globais importantes, mantendo também um job board de oportunidades de alto impacto.",
    filterBR: true,
    filterLATAM: false,
    observation: "Sem filtro para LATAM. Com filtro para South America. Sem filtro para remote-only."
  },
  {
    name: "Greenpeace",
    category: "impact",
    url: "https://workfor.international.greenpeace.org/?_gl=1%2A5q9l3x%2A_up%2AMQ..%2A_ga%2ANzM1MzE1NTM4LjE3OTU4MTQ4NDQ.%2A_ga_94MRTN8HG4%2AczE3OTU4MTQ4NDQkbzEkZzAkdDE3OTU4MTQ4NTMkajUxJGwwJGgxMDg3MTAwODM2",
    description: "Rede internacional de campanhas ambientais que divulga oportunidades de trabalho e estágio em áreas como comunicação, tecnologia, campanhas, operações e finanças.",
    filterBR: false,
    filterLATAM: false,
    observation: "Entidade específica."
  },
  {
    name: "Idealist",
    category: "impact",
    url: "https://www.idealist.org/en/jobs",
    description: "Plataforma internacional que reúne vagas, estágios e oportunidades de voluntariado em organizações sem fins lucrativos e iniciativas de impacto social.",
    filterBR: true,
    filterLATAM: true
  },
  {
    name: "Laboratorio de Emprendimientos Sociales",
    category: "impact",
    url: "https://www.emprendimientosocial.org/pt/carreiras",
    description: "Iniciativa voltada ao empreendedorismo social e à transformação de desafios sociais em soluções.",
    filterBR: false,
    filterLATAM: false,
    observation: "Entidade específica."
  },
  {
    name: "Impactpool",
    category: "impact",
    url: "https://www.impactpool.org/search",
    description: "Plataforma de carreiras especializada em oportunidades em organizações internacionais, agências da ONU, ONGs e instituições de desenvolvimento e sustentabilidade.",
    filterBR: true,
    filterLATAM: false,
    observation: "Ativar o filtro de remote-only exige cadastro."
  },
  {
    name: "Mercy For Animals",
    category: "impact",
    url: "https://global.mercyforanimals.org/about/careers/",
    description: "Organização internacional dedicada à proteção de animais explorados para consumo, com oportunidades em campanhas, comunicação, pesquisa e outras áreas.",
    filterBR: false,
    filterLATAM: false,
    observation: "Entidade específica."
  },
  {
    name: "ONU Brasil",
    category: "impact",
    url: "https://brasil.un.org/pt-br/jobs",
    description: "Portal das Nações Unidas no Brasil que divulga oportunidades profissionais e processos seletivos relacionados às agências e entidades da ONU no país.",
    filterBR: false,
    filterLATAM: false,
    observation: "Entidade específica. Sem filtros de região ou trabalho remoto. Vagas direcionadas ao Brasil."
  },
  {
    name: "Plan International",
    category: "impact",
    url: "https://jobs.plan-international.org/search/?createNewAlert=false&q=&optionsFacetsDD_title=&optionsFacetsDD_facility=",
    description: "Organização humanitária e de desenvolvimento que trabalha pelos direitos das crianças e pela igualdade para meninas, com oportunidades em diferentes países e áreas profissionais.",
    filterBR: true,
    filterLATAM: true,
    observation: "Entidade específica. Possui a categoria Region of the Americas."
  },
  {
    name: "The Nature Conservancy",
    category: "impact",
    url: "https://www.tnc.org.br/conecte-se/trabalhe-conosco/",
    description: "Organização da sociedade civil que trabalha em escala global para a conservação do meio ambiente.",
    filterBR: true,
    filterLATAM: false,
    observation: "Entidade específica. Permite filtrar por país, incluindo o Brasil. A modalidade de trabalho remoto deve ser confirmada em cada anúncio."
  },
  {
    name: "UNICEF",
    category: "impact",
    url: "https://jobs.unicef.org/jobs/search",
    description: "Agência das Nações Unidas dedicada à proteção dos direitos das crianças, com oportunidades em programas sociais, educação, saúde, comunicação, operações e outras áreas.",
    filterBR: true,
    filterLATAM: false,
    observation: "Entidade específica. Permite filtrar por país, incluindo o Brasil. A modalidade de trabalho remoto deve ser confirmada em cada anúncio."
  },
  {
    name: "World Wildlife Fund (WWF)",
    category: "impact",
    url: "https://careers.smartrecruiters.com/WorldWildlifeFundInc1/wwfus",
    description: "Organização internacional de conservação ambiental que atua na proteção da biodiversidade, dos ecossistemas e no enfrentamento das mudanças climáticas.",
    filterBR: false,
    filterLATAM: false,
    observation: "Entidade específica. Página específica do WWF-US. Não apresenta filtro geográfico nessa página."
  }
];
