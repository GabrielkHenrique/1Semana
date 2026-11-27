# Para a Fernanda

Site estático local, sem build. Abra `index.html`. Nenhuma publicação realizada.

## Versão atual

Contador desde 18/12/2025 em São Paulo como destaque inicial. Visual simplificado, sem gatinha, adesivos ou slogans de seção. Slime removido; fundo ilustrado em giz de cera, inspirado em Yoshi’s Island, com parallax discreto por rolagem/mouse. Música reunida em uma única seção, com Portugal 2, Armandinho, Teen Beach Movie e a playlist original. Os players carregam ao abrir e são removidos ao fechar, interrompendo reprodução oculta.

### Cartas

14 textos e a introdução de `Downloads/Archive.pdf`, incluídos por autorização explícita do Gabriel, mesmo betas/incompletos. Conteúdo em HTML e cópia estruturada em `archive-content.json`. Apenas espaços, quebras de linha do PDF e caracteres invisíveis foram normalizados. Verificada a preservação de todos os caracteres não brancos de cada texto. A numeração original foi mantida, inclusive os dois XIII. Títulos de navegação são trechos usados para identificar as cartas, não títulos atribuídos ao documento. Nenhuma correção de conteúdo ou conclusão de rascunho realizada.

### Frases

`quotes.js`: 40 entradas, sendo 20 de Khalil Gibran, 4 de Nietzsche e 16 trechos literais das cartas. As traduções livres têm o trecho inglês e a obra de referência para conferência. Os textos históricos de referência estão em domínio público; as traduções portuguesas foram preparadas para o site.

Carrossel automático com intervalo mínimo de 10 segundos, ampliado conforme o comprimento. Pausa explícita, ao passar o mouse, durante foco de teclado, fora da área visível ou com a aba oculta. Preferência por movimento reduzido inicia pausado. A revisão permite buscar, filtrar, excluir do carrossel e exportar a seleção. Preferências e favoritos ficam em localStorage, neste navegador; não alteram o arquivo-fonte para outros visitantes.

Fontes:
- https://en.wikisource.org/wiki/The_Prophet_(Gibran)
- https://en.wikisource.org/wiki/Beyond_Good_and_Evil/Chapter_IV

### Filmes

Zootopia 2 como primeiro filme; Avatar sem versão definida, aguardando identificação. Toy Story aparece pela menção explícita no texto VII ao filme na TV no pedido de namoro. Teen Beach Movie é identificado como favorito, sem alegar sessão conjunta. Outros títulos podem ser adicionados/removidos no navegador, sem sincronização entre dispositivos.

## Verificação

Importação integral das 14 cartas verificada contra a extração do PDF; sintaxe JavaScript; inspeção visual de celular. Chromium/Playwright: 1440/390/320 px sem overflow; contador no primeiro quadro; 15 entradas do Archive e 80 frases; avanço automático, pausa, exclusão, persistência e seleção vazia; filtros e links das cartas; abertura/fechamento dos players; inclusão/remoção/persistência de filmes; favoritos; movimento reduzido; sem erros JavaScript. Áudio efetivo dos serviços externos não verificado. Fontes Google têm fallback local.


## Descobertas e fundo

Oito recomendações selecionadas para animação, romance e clima de Sessão da Tarde. Capas locais em `assets/films`, fontes oficiais Disney/Sony e dados em `recommendations.json`. Cada sugestão tem contexto de escolha e link de referência; não se afirma disponibilidade em streaming no Brasil. Filtros Todos/Animação/Romance/Quero ver, lista persistida em `gf-watchlist`, sorteio sem repetição imediata. Guardar sugestão não registra filme como assistido.

Fundo CSS/SVG com luz e cores em camadas; parallax usa requestAnimationFrame apenas em eventos de rolagem, mouse ou redimensionamento. Pausa global, aba oculta e preferência por movimento reduzido interrompem o movimento. O conteúdo continua sobre uma superfície clara para leitura.

Verificação desta mudança: Chromium em 1440, 390 e 320 px sem overflow; oito capas carregadas; ausência dos controles/rotas do slime; filtros, lista salva após recarregar, remoção e estado vazio; sorteio; parallax ao rolar e congelamento na pausa; movimento reduzido; 15 entradas do Archive e 80 frases mantidas; nenhum erro JavaScript. Inspeção visual do topo e de toda a seção Descobertas.

Atualização visual: fundo mais saturado em azul, rosa, lilás e dourado, com cinco camadas, deslocamentos contínuos maiores e parallax ampliado. Frases em painel ameixa de alto contraste, tipografia serifada maior e entrada suave ao trocar o texto. Pausa e movimento reduzido mantidos. Todas as 80 frases verificadas em 320, 390 e 1440 px sem overflow; testes das recomendações, pausa e parallax passaram novamente.

## Fundo de giz de cera

`assets/crayon-landscape.webp`: ilustração gerada com a ferramenta integrada de imagens. Prompt: paisagem de giz de cera inspirada em Yoshi’s Island, textura de papel marfim e traços de cera visíveis, céu azul, nuvens claras, colinas verdes, lilás, rosa e pêssego, flores nos cantos e centro tranquilo para leitura; sem texto, personagens ou interface. A imagem acompanha o tamanho da tela; o parallax respeita a pausa e a preferência por movimento reduzido.


Fundo novo: ilustração panorâmica original em giz de cera, com ilhas flutuantes, colinas, rio, flores e céu colorido, salva em `assets/yoshi-island-crayon-bg.png`. Referência de atmosfera a uma ilha de videogame aconchegante, sem personagens ou elementos de franquias. Parallax sutil preservado.


Ilustração do casal em giz de cera: duas figuras originais de mãos dadas, ela loira, com coração flutuante. Movimento CSS suave, pausável pelo controle geral e desativado com movimento reduzido.


Ilustração do casal: versão atual com cabelo cacheado escuro no personagem masculino; movida para dentro da seção de cartas. Textos da interface simplificados.
