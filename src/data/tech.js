// Projetos de tech. Cada item vira um botão na aba Tech e uma página própria.
//
// Campos:
//   slug         usado na URL: /#/projeto/slug (letras minúsculas, números e hífen)
//   title        nome exibido
//   pagePreview (opcional) GIF mostrado só na página do projeto; sem ele, usa preview
//   pageWidth / pageHeight (opcionais) dimensões do pagePreview; sem eles, usa width / height
//   subtitle     (opcional) texto pequeno logo abaixo do título no cartão
//   stack        (opcional) tecnologias, mostradas abaixo do título
//   year         (opcional) ano
//   preview      GIF de prévia em public/tech/ (botão da aba Tech)
//   previewAlt   (opcional) texto alternativo do GIF
//   width        largura real do GIF em px (evita pulo na tela)
//   height       altura real do GIF em px
//   description  (opcional) lista de parágrafos da introdução
//   sections     (opcional) blocos com título, parágrafos e/ou itens
//   video        (opcional) vídeo MP4 em public/tech/, mostrado com controles na página
//   videoPoster  (opcional) imagem de capa do vídeo, em public/tech/
//   link         (opcional) botão "Ver projeto"
//   gallery      (opcional) imagens extras: [{ src, alt }]
//   comingSoon   (opcional) true: mostra o botão "Em breve", sem página nem GIF
//
// Projetos "Em breve" não têm preview, então basta:
//   { slug: 'landing-page', title: 'Landing Page', comingSoon: true }

export const techProjects = [
  {
    slug: 'pdi',
    title: 'PDI - Painel de Implantações',
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS 4',
      'lucide-react',
      'recharts',
      'motion',
      'jsPDF',
      'Python (http.server)',
      'PostgreSQL',
      'psycopg 3',
      'Git e GitHub',
      'Bash e PowerShell',
    ],
    preview: '/tech/pdi.gif',
    previewAlt: 'Prévia do PDI - Painel de Implantações',
    width: 960,
    height: 456,
    video: '/tech/pdi-demo.mp4',
    description: [
      'Painel criado com o objetivo de resolver quatro grandes problemas que encontrei enquanto implantadora de sistemas: a falta de centralização das informações, a falta de rastreamento do projeto, cuidado com prazos e gestão de múltiplos projetos simultâneos. O meu objetivo é centralizar tudo em um portal só.',
    ],
    sections: [
      {
        title: 'Arquitetura',
        paragraphs: [
          'Portal web dividido em duas áreas. O painel interno é usado pela equipe de implantação. A área do cliente mostra apenas o andamento da implantação dele.',
          'Cada implantação é um projeto, com etapas, tarefas, responsáveis e prazos.',
        ],
      },
      {
        title: 'Lógica de funcionamento',
        paragraphs: [
          'Cada tarefa tem responsável, prazo e um status: não iniciada, em andamento, bloqueada ou concluída. Toda mudança de status fica registrada com data e autor, o que permite rastrear o que aconteceu no projeto.',
          'Quando o prazo de uma tarefa passa sem conclusão, ela é sinalizada como atrasada.',
        ],
      },
      {
        title: 'Campos principais',
        items: [
          'Cliente e sistema implantado',
          'Responsável pelo projeto',
          'Data de início e previsão de término',
          'Etapas, tarefas, status e prazos',
          'Observações e anexos',
        ],
      },
      {
        title: 'Acompanhamento e métricas',
        items: [
          'Percentual concluído de cada projeto',
          'Tarefas atrasadas e prazos próximos do vencimento',
          'Carga de trabalho por responsável',
          'Visão geral de todos os projetos em andamento ao mesmo tempo',
        ],
      },
      {
        title: 'Usuários e perfis de acesso',
        items: [
          'Administrador: acesso a todos os projetos e à gestão de usuários',
          'Implantador: acesso somente aos projetos em que está atribuído',
          'Cliente: acesso somente leitura ao próprio projeto',
        ],
      },
      {
        title: 'Modo cliente',
        paragraphs: [
          'O cliente acessa uma visão própria da implantação, com o progresso, as etapas concluídas, as próximas etapas e as datas previstas. Observações internas e dados de outros projetos não aparecem para ele.',
        ],
      },
    ],
  },
  {
    slug: 'app-supermarket',
    title: 'App Supermarket',
    comingSoon: true,
  },
  {
    slug: 'landing-page',
    title: 'Landing Page',
    subtitle: 'Verbum',
    stack: ['Figma', 'React', 'Tailwind CSS'],
    preview: '/tech/baloes.gif',
    previewAlt: 'Prévia da landing page Verbum',
    pagePreview: '/tech/rolar.gif',
    width: 960,
    height: 734,
    pageWidth: 960,
    pageHeight: 602,
    description: [
      'Landing page criada para a Verbum, uma empresa fictícia de dicção, oratória e argumentação.',
    ],
    link: 'https://anadarabelmont.github.io/verbum/',
  },
];
