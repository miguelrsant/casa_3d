// Dados deste site para SEO e agentes de IA (seo/kit.mjs monta o resto). O texto da home sai dos textos e dos ambientes do site.
import { copy } from '../src/content/copy.pt-BR.ts';
import { stops } from '../src/story/stops.ts';

const frase = (t) => t.charAt(0) + t.slice(1).toLowerCase();
const titulo = `${copy.hero.titleLines.join(' ')}${copy.hero.titleAccent}`;

export default {
  url: 'https://casa-3d-woad.vercel.app',
  name: 'Casa Brisa',
  article: 'a ',
  kind: 'uma planta baixa que vira casa 3D',
  title: 'Casa Brisa · Uma planta baixa que vira casa 3D',
  description: 'Uma planta baixa que vira casa 3D conforme você rola a página: um passeio por uma casa térrea de 605 m² entre palmeiras, com a piscina no centro de tudo.',
  headline: frase(titulo),
  genre: 'Passeio 3D interativo',
  keywords: ['planta baixa 3D', 'casa 3D', 'passeio virtual', 'arquitetura', 'site 3D', 'three.js', 'WebGL', 'site para arquitetos'],
  knowsAbout: ['three.js', 'visualização de arquitetura na web'],
  ogImage: '/og.jpg',
  ogAlt: 'A planta baixa da Casa Brisa em papel, com o título Toda casa começa como uma planta',
  updated: '2026-11-11',
  repo: 'https://github.com/miguelrsant/casa_3d',
  iconTags: '<link rel="icon" href="/favicon.ico" sizes="32x32">\n<link rel="icon" type="image/svg+xml" href="/favicon.svg">\n<link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">',
  // Sem JavaScript, a tela de carregamento e o canvas saem da frente e fica o texto.
  fallbackInto: '<main id="story">',
  noJsCss: 'html:not(.js) .loader,html:not(.js) #scene{display:none}',
  theme: {
    bg: '#e8e5df',
    text: '#262522',
    muted: '#4a4843',
    accent: '#b83d1c',
    line: 'rgba(38,37,34,.3)',
    display: 'system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif',
    body: 'system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif',
    mono: 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace',
    h1Weight: 700,
    markWeight: 700,
  },
  home: {
    h1: `Casa Brisa: ${frase(titulo).replace(/\.$/, '')}`,
    lead: [
      copy.hero.body,
      'A página abre com a planta baixa do térreo desenhada em papel, na escala 1:200. Ao rolar, a planta ganha paredes, materiais e luz de fim de tarde, e a câmera percorre a casa ambiente por ambiente. Em cada parada, um marcador abre a ficha técnica do ambiente, com área, medidas, pé-direito e acabamentos.',
    ],
    sections: [
      { h: 'O percurso pela casa' },
      ...stops.filter((s) => s.index > 0 && s.text).map((s) => ({ h: `${s.index}. ${frase(s.title)}`, sub: true, p: [s.text] })),
      {
        h: 'Como é feito',
        p: ['A casa inteira é gerada por código a partir dos dados da planta: paredes, esquadrias, móveis, vegetação, água e fogo. O 3D roda no navegador, com three.js. Quando o aparelho não tem WebGL, o site mostra a planta estática no lugar do passeio.'],
      },
    ],
  },
  about: {
    description: 'A Casa Brisa é um projeto de conceito de Miguel Angelo: uma planta baixa que vira casa 3D conforme a página rola, feita com three.js.',
    intro: [
      'A Casa Brisa é um passeio em 3D que começa numa planta baixa. Ao rolar a página, o desenho em papel ganha paredes, materiais e luz, e a câmera percorre a casa: a entrada, o estar, a cozinha e o jantar, a varanda, a piscina, a suíte e o lounge do fogo.',
      'Em cada ambiente dá para abrir a ficha técnica, com área, medidas, pé-direito e acabamentos. No fim, a câmera sobe e a casa volta a ser planta.',
    ],
    concept: [
      'Este site é um projeto de conceito. A Casa Brisa não existe: a casa, o terreno e as medidas foram inventados para o projeto, e o site não é de um escritório de arquitetura nem de uma construtora.',
      'Ele foi criado para mostrar como um projeto de arquitetura pode ser apresentado na web, da planta ao passeio pelos ambientes.',
    ],
    made: [
      'TypeScript, Vite e three.js, sem framework de interface.',
      'A casa é gerada por código a partir dos dados da planta (paredes, esquadrias, móveis, paisagismo, água e fogo), com um traço de tinta sobre o 3D para lembrar o desenho técnico.',
      'A rolagem conduz a câmera (GSAP e Lenis), e a qualidade se ajusta ao aparelho para o passeio continuar fluido.',
      'Testes automáticos conferem os dados da planta, a linha do tempo da rolagem e as cenas no navegador.',
    ],
  },
  contact: { when: ['Você é arquiteto, tem um escritório, uma construtora ou uma marca e quer um site com 3D, narrativa e movimento como este.'] },
  privacy: {
    description: 'O que a Casa Brisa coleta: nada além dos registros técnicos da hospedagem. O site não tem formulário, cadastro, cookies nem análise de audiência.',
    blocks: [
      {
        h: 'O que fica guardado no seu navegador',
        p: ['Se a placa de vídeo interrompe o 3D, o site anota no armazenamento de sessão do navegador quantas vezes já tentou recarregar e em que ponto do passeio você estava, para retomar dali. Essa anotação não sai do seu aparelho, não identifica você e some quando a aba é fechada.'],
      },
    ],
  },
  notFound: { h1: 'Este cômodo não está na planta.', lead: 'O endereço que você abriu não existe, ou mudou de lugar. A casa continua logo ali.' },
  llms: {
    summary:
      'Casa Brisa is a one-page interactive 3D walkthrough, in Brazilian Portuguese: a paper floor plan turns into a 3D house as the page scrolls, and the camera visits each room of a fictional 605 m² single-storey house with a pool at its centre. Built with three.js. It is a concept project designed and built by Miguel Angelo (miguelrsant.com.br).',
    note: 'The house is fictional: it is not a real property, listing or architecture firm.',
    whenHome: 'use when someone wants an example of a floor plan that becomes a scroll-driven 3D house tour in the browser, or of how an architecture project can be presented on the web.',
    whenAbout: 'use when someone asks who made Casa Brisa, whether the house is real, or how it was built (TypeScript, three.js, Vite).',
    whenContact: 'use when an architect, studio, builder or brand needs a developer and designer in Brazil to build a 3D, narrative website like this one.',
    home: 'the walkthrough room by room and how the house is generated.',
  },
};
