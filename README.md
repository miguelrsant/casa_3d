<div align="center">

<a href="https://casa-3d-woad.vercel.app"><img src="docs/capa.jpg" alt="A piscina da Casa Brisa em render 3D: deck claro, cascata no muro de pedra, guarda-sol e palmeiras ao fim da tarde" width="100%"></a>

# Casa Brisa

**Toda casa começa como uma planta.**

<a href="https://casa-3d-woad.vercel.app"><img src="https://img.shields.io/badge/%E2%96%B6%20Ver%20projeto-E2512A?style=for-the-badge" alt="Ver projeto" height="36"></a>

<img src="https://img.shields.io/badge/three.js-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="three.js">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite">
<img src="https://img.shields.io/badge/GSAP-0AE448?style=flat-square&logo=greensock&logoColor=black" alt="GSAP">
<img src="https://img.shields.io/badge/GLSL-5586A4?style=flat-square&logo=opengl&logoColor=white" alt="GLSL">

</div>

<br>

Site de uma página em que a **planta baixa vira casa 3D conforme o scroll**. A câmera entra pela porta pivotante e percorre 7 ambientes. Cada ambiente passa de desenho a traço para render realista, em blocos com contorno laranja. No fim, uma folha de papel desenrola e devolve a planta.

Tudo é gerado por código: arquitetura, móveis, vegetação, texturas e céu. Não há modelos 3D nem imagens de terceiros.

<p align="center">
  <img src="docs/planta.jpg" alt="Abertura do site: a planta baixa da Casa Brisa desenhada a traço, com o título Toda casa começa como uma planta" width="49%">
  <img src="docs/estar.jpg" alt="O estar no meio da revelação: o forro de madeira já em render e o sofá ainda em desenho a traço" width="49%">
</p>
<p align="center"><sub>Da planta ao 3D: o mesmo desenho vira casa conforme a página rola.</sub></p>

## Rodar

```bash
npm install
npm run dev        # http://localhost:5173
```

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento (com painel de debug no topo da tela) |
| `npm run build` | checagem de tipos + build de produção em `dist/` |
| `npm run preview` | serve o build de produção (http://localhost:4173) |
| `npm test` | testes da planta e da linha do tempo (vitest) |
| `npm run e2e` | testes no Chrome: logo/link, console sem erros, callout e ficha técnica |

## Onde mexer

| Arquivo | Conteúdo |
|---|---|
| `src/content/brand.ts` | nome, logo, link do logo e do botão "Iniciar um projeto" |
| `src/content/copy.pt-BR.ts` | **todos os textos** do site (os marcados `PLACEHOLDER` esperam a versão final) |
| `src/data/house.ts` | a planta: eixos, ambientes (retângulos em metros), aberturas (portas com `anim: true` abrem com o scroll), áreas externas |
| `src/story/stops.ts` | o percurso: câmera, quando cada ambiente revela, quando cada porta abre (`doorKeys`), textos das fichas, horário do sol |
| `src/gen/furniture.ts` | móveis (posição de cada peça por ambiente) |
| `src/gen/vegetation.ts` | espécies e plano de plantio |
| `public/brand/` | logo da marca (M preto, fundo transparente) e ícones PNG (Apple/Android) |
| `public/favicon.svg` / `favicon.ico` | favicon do site (M sobre o papel da prancha, detalhes em laranja) |

As paredes são derivadas automaticamente das bordas dos ambientes. Para mudar a casa, edite os retângulos em `house.ts` e rode `npm test`: o validador confere sobreposições, áreas, se as aberturas cabem nas paredes e se a câmera só atravessa paredes pelos vãos.

## Parâmetros de URL (úteis para testar)

- `?t=0.42`: abre num ponto do percurso (0 = início, 1 = fim).
- `?q=high|medium|low`: força o nível de qualidade (e desliga o ajuste automático). Sem ele, o nível é detectado automaticamente.
- `?tm=aces|agx|neutral`: tone mapping (padrão: ACES).
- `?pp=0`, `?ao=0`, `?bloom=0`, `?smaa=0`, `?hf=0`: desligam partes do pós-processamento (diagnóstico). `?sh=0` desliga as sombras.

## Como funciona (resumo)

- **Scroll → `t` → cena.** O scroll (Lenis) vira um número `t` de 0 a 1, e `stateAt(t)` calcula câmera, revelação de cada ambiente, sol e céu. Voltar o scroll reproduz exatamente os mesmos quadros.
- **Um material, dois mundos.** Todos os materiais compartilham um trecho de shader (`src/render/shaders/reveal.glsl.ts`) que decide, pixel a pixel, se aquele ponto ainda é "desenho" (papel) ou já é "render" (PBR), com a borda laranja nos blocos recém-revelados.
- **Traço de nanquim.** Um pré-passe grava ID da peça, normal e profundidade. O efeito de composição (`CompositeEffect`) desenha as linhas só onde ainda é desenho.
- **Luz de fim de tarde.** O percurso inteiro acontece por volta das 17 h: sol baixo e quente, com a direção ajustada em cada parada para entrar pelos panos de vidro. No fim, a câmera sobe para uma vista aérea do lote inteiro antes de o papel desenrolar.
- **Mata em volta do lote.** Árvores leves (menos folhas, maiores) num anel em volta do lote, fora do desenho da planta; o terreno usa a mesma textura de grama do lote, sem emenda na divisa. No nível de qualidade baixo, só ~55% das árvores.
- **Celular.** O 3D usa o viewport grande (`100lvh`), então a barra de endereço não redimensiona o pós-processamento a cada rolagem. A régua dos ambientes vira horizontal no rodapé e a ficha do ambiente fica fixa acima dela.
- **Suíte → closet → banho.** As portas de freijó do closet e do banho ficam fechadas até a câmera chegar e abrem com o scroll; o ambiente seguinte revela pelo vão enquanto a porta abre.
- **Pulos pela régua.** Para o próximo ambiente, a câmera segue o percurso; para trás ou para longe, o quadro atual se dissolve sobre o destino (sem rolar todas as cenas no caminho).

## Desempenho

- **Nível de qualidade** (`src/render/quality.ts`): escolhido pelo nome da GPU (Intel HD/UHD, GeForce antigas, celulares → baixo; Iris Xe, Radeon integrada, GTX 7xx–9xx → médio). Se a GPU for desconhecida, decide pelo número de núcleos do processador. A tabela `QUALITY` define, por nível, a resolução das texturas e da sombra, a densidade das folhas, a mata distante, o AO, o SMAA, o número de luzes e o orçamento de pixels.
- **Ajuste automático:** durante toda a visita o site mede o tempo de quadro. Abaixo de ~26 fps ele reduz a qualidade em degraus: desliga o AO, reduz a sombra à metade e depois baixa a resolução (85% → 72% → 60%).
- **Vegetação com LOD:** as plantas são agrupadas por região. Os lotes fora da câmera ou da sombra são descartados, e os que estão a mais de ~38 m usam uma versão com menos folhas (maiores).
- **Carregamento:** as texturas são geradas uma por quadro, e todos os shaders do percurso são compilados antes de o site abrir (sem travadas no meio do scroll).

## SEO, agentes de IA e crédito

Metadados, JSON-LD, o texto do percurso sem JavaScript, as páginas Sobre, Contato e Privacidade, a 404 e o site em Markdown para agentes de IA são gerados no build por `seo/` (com `middleware.js` e `vercel.json`). O fim do percurso leva o crédito de quem desenvolveu o site, com o site, o Instagram e o repositório (`src/content/brand.ts`). Detalhes em `seo/README.md`.

## Publicar (Vercel)

É um site estático: `npm run build` gera `dist/`. Na Vercel, importe o repositório com o preset **Vite** (build `npm run build`, saída `dist`).

## Limitações conhecidas

- **GPUs antigas com driver nouveau** (por exemplo, GeForce GTX 550 Ti no Linux): o driver trava a GPU de forma intermitente e roda a ~10 fps, mesmo sem pós-processamento. Nos testes, a queda veio da pressão de memória e de banda: a 1280×760 caía ~70% das vezes, e com ~0,6 Mpx renderizados não caiu nenhuma vez. Por isso, no nouveau o site usa um orçamento de pixels menor (a imagem é ampliada na tela). Se o contexto cair mesmo assim, a página recarrega sozinha até 2 vezes, voltando ao mesmo ponto do percurso. Depois disso, mostra a planta estática com o botão "Tentar o 3D de novo". Testes repetidos de queda podem travar o driver no kernel; aí só reiniciando o PC. O site detecta isso, começa no nível de qualidade baixo e, se o contexto WebGL cair, mostra a planta estática (`public/fallback/planta.png`). Para regenerar essa imagem: `node tests/e2e/fallback.mjs` com o `npm run dev` rodando.
- O bundle JS tem ~430 KB gzip (three.js + pós-processamento + texto 3D).


## Licença

O código original deste projeto está disponível sob a [licença MIT](LICENSE). Marcas, fontes e outros recursos de terceiros seguem seus termos próprios.

---

<div align="center">

Feito por **Miguel Angelo** · [miguelrsant.com.br](https://miguelrsant.com.br) · [LinkedIn](https://www.linkedin.com/in/miguelrsant) · [GitHub](https://github.com/miguelrsant)

</div>
