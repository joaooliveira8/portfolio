// Dados pessoais e de carreira. Fonte: currículo de dez/2026.
// Para mudar texto do site, comece por aqui e por projects.ts.

export const profile = {
  name: 'João Pedro Oliveira',
  shortName: 'João Pedro',
  initials: 'JP',
  role: 'Desenvolvedor Full Stack Júnior',
  location: 'Vargem Grande Paulista, SP',
  email: 'jpramiro5@gmail.com',
  phone: '(11) 97063-1515',
  whatsapp: 'https://wa.me/5511970631515',
  github: 'https://github.com/joaooliveira8',
  linkedin: 'https://www.linkedin.com/in/jo%C3%A3o-pedro-de-oliveira-8a1684262/',
  resume: `${import.meta.env.BASE_URL}curriculo-joao-pedro-oliveira.pdf`,
  // Chave do Web3Forms (https://web3forms.com): informe seu e-mail lá e cole aqui a chave que chegar.
  // Ela é pública por design, pode ficar no código. Vazia, o formulário abre o app de e-mail.
  contactFormKey: '',
  now: 'Dev Full Stack Júnior na DataSmartCom desde jul/2026 e cursando o 5º semestre de Sistemas de Informação na Faculdade Impacta.',
  language: 'Inglês intermediário, com leitura técnica avançada.',
}

// Mostrada como um package.json no início do site.
export const stack: { key: string; items: string[] }[] = [
  {
    key: 'front-end',
    items: ['react', 'react-native', 'typescript', 'javascript', 'tailwindcss', 'rtk-query', 'zod', 'html', 'css'],
  },
  { key: 'back-end', items: ['dotnet', 'csharp', 'entity-framework', 'apis-rest', 'sql', 'postgresql', 'nodejs'] },
  { key: 'qualidade', items: ['xunit', 'testcontainers', 'casos-de-teste', 'criterios-de-aceite', 'code-review'] },
  { key: 'processo', items: ['git', 'github', 'github-actions', 'jira', 'kanban', 'requisitos', 'uml'] },
]

export type Job = {
  period: string
  role: string
  company: string
  summary: string
}

export const jobs: Job[] = [
  {
    period: 'jul/2026 — hoje',
    role: 'Desenvolvedor Front-end → Full Stack Júnior',
    company: 'DataSmartCom',
    summary:
      'Contratado como front-end, hoje entrego da tela ao banco: React e TypeScript, API em .NET (C#) com PostgreSQL e app em React Native. Testes automatizados com xUnit e Testcontainers e roteiro de teste em cada PR.',
  },
  {
    period: 'out/2024 — jul/2026',
    role: 'Analista de Service Desk N2',
    company: 'Delfia – Field Service',
    summary:
      'Análise e resolução de incidentes em sistemas bancários críticos, com SLA, documentação de ocorrências e acompanhamento no JIRA.',
  },
  {
    period: 'fev/2023 — set/2024',
    role: 'Auxiliar Administrativo',
    company: 'M&A Serviços Mecânicos',
    summary: 'Organização administrativa, atendimento ao cliente e suporte às rotinas do dia a dia.',
  },
  {
    period: 'mar/2021 — jul/2022',
    role: 'Designer Gráfico e Edição de Vídeo',
    company: 'Nabat Comunicação Audiovisual',
    summary: 'Edição de vídeos e criação de artes gráficas para projetos audiovisuais.',
  },
]

export const education = {
  course: 'Sistemas de Informação',
  school: 'Faculdade Impacta',
  status: 'Cursando o 5º semestre',
}

export const certificates: { title: string; issuer: string; year: number }[] = [
  { title: 'SQL – Criando Sistemas de Banco de Dados', issuer: 'Faculdade Impacta', year: 2025 },
  { title: 'UX – Do Conceito à Aplicação', issuer: 'Faculdade Impacta', year: 2025 },
  { title: 'UX – Trabalhando com Projetos Web', issuer: 'Faculdade Impacta', year: 2025 },
  { title: 'Web Moderno Completo com JavaScript + Projetos', issuer: 'Udemy', year: 2024 },
  { title: 'Imersão Dev com Google Gemini', issuer: 'Alura', year: 2024 },
  { title: 'Programação Orientada a Objetos (POO)', issuer: 'Faculdade Impacta', year: 2024 },
]
