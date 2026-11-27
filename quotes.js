"use strict";
const quotes = [
  {
    "id": "gibran-love",
    "text": "You were never the place I ran to in order to hide from the world. You were the person who made me feel I could finally be myself in it.",
    "author": "Khalil Gibran",
    "work": "Frase original",
    "source": "#palavras",
    "original": "Love gives naught but itself and takes naught but from itself.",
    "note": "Frase original para este site."
  },
  {
    "id": "romantic-pt-destiny",
    "text": "Como posso fugir dela, se ela é o meu destino?",
    "author": "Gabriel",
    "work": "Frase original",
    "source": "#palavras",
    "original": "Como posso fugir dela, se ela é o meu destino?",
    "note": "Frase original para este site."
  },
  {
    "id": "romantic-en-destiny",
    "text": "How can I run from her if she is my destiny?",
    "author": "Gabriel",
    "work": "Frase original",
    "source": "#palavras",
    "original": "How can I run from her if she is my destiny?",
    "note": "Frase original para este site."
  },
  {
    "id": "gibran-dawn",
    "text": "Acordar ao amanhecer com um coração alado e agradecer por mais um dia de amor.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o amor",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "To wake at dawn with a winged heart and give thanks for another day of loving;",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-space",
    "text": "Que haja espaços na vossa união, e que os ventos dos céus dancem entre vós.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o casamento",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "But let there be spaces in your togetherness, And let the winds of the heavens dance between you.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-sufficient",
    "text": "O amor não possui nem quer ser possuído; pois o amor basta ao amor.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o amor",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "Love possesses not nor would it be possessed; For love is sufficient unto love.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-follow",
    "text": "Quando o amor vos chamar, segui-o, ainda que seus caminhos sejam difíceis e íngremes.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o amor",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "When love beckons to you, follow him, Though his ways are hard and steep.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-desire",
    "text": "O amor não tem outro desejo senão realizar-se.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o amor",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "Love has no other desire but to fulfil itself.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-night",
    "text": "Dormir com uma prece pela pessoa amada no coração e um canto de louvor nos lábios.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o amor",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "And then to sleep with a prayer for the beloved in your heart and a song of praise upon your lips.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-sea",
    "text": "Amai-vos, mas não façais do amor uma prisão: que ele seja um mar em movimento entre as margens de vossas almas.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o casamento",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "Love one another but make not a bond of love: Let it rather be a moving sea between the shores of your souls.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-lute",
    "text": "As cordas de um alaúde estão separadas, embora vibrem com a mesma música.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o casamento",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "Even as the strings of a lute are alone though they quiver with the same music.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-trees",
    "text": "O carvalho e o cipreste não crescem à sombra um do outro.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o casamento",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "And the oak tree and the cypress grow not in each other’s shadow.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-giving",
    "text": "É quando dais de vós mesmos que verdadeiramente dais.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre a dádiva",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "It is when you give of yourself that you truly give.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-joy",
    "text": "Há os que dão com alegria, e essa alegria é sua recompensa.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre a dádiva",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "There are those who give with joy, and that joy is their reward.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-silence",
    "text": "Quando ele está em silêncio, teu coração não deixa de ouvir o coração dele.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre a amizade",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "And when he is silent your heart ceases not to listen to his heart;",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-hours",
    "text": "Procura-o sempre com horas para viver.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre a amizade",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "Seek him always with hours to live.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-small",
    "text": "No orvalho das pequenas coisas, o coração encontra sua manhã e se renova.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre a amizade",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "For in the dew of little things the heart finds its morning and is refreshed.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-laughter",
    "text": "Na doçura da amizade, que haja riso e partilha de prazeres.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre a amizade",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "And in the sweetness of friendship let there be laughter, and sharing of pleasures.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-time",
    "text": "Ontem é apenas a memória de hoje, e amanhã é o sonho de hoje.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o tempo",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "And knows that yesterday is but today’s memory and tomorrow is today’s dream.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-today",
    "text": "Que o hoje abrace o passado com lembrança e o futuro com desejo.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre o tempo",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "And let today embrace the past with remembrance and the future with longing.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-reason",
    "text": "Vossa razão e vossa paixão são o leme e as velas de vossa alma navegante.",
    "author": "Khalil Gibran",
    "work": "O Profeta · Sobre a razão e a paixão",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "Your reason and your passion are the rudder and the sails of your seafaring soul.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "gibran-separation",
    "text": "O amor só conhece a própria profundidade na hora da separação.",
    "author": "Khalil Gibran",
    "work": "O Profeta · A partida",
    "source": "https://en.wikisource.org/wiki/The_Prophet_(Gibran)",
    "original": "And ever has it been that love knows not its own depth until the hour of separation.",
    "note": "Tradução livre do inglês · obra de 1923."
  },
  {
    "id": "nietzsche-153",
    "text": "O que se faz por amor acontece sempre além do bem e do mal.",
    "author": "Friedrich Nietzsche",
    "work": "Além do bem e do mal · §153",
    "source": "https://en.wikisource.org/wiki/Beyond_Good_and_Evil/Chapter_IV",
    "original": "What is done out of love always takes place beyond good and evil.",
    "note": "Tradução livre da versão inglesa de Helen Zimmern."
  },
  {
    "id": "nietzsche-72",
    "text": "Não é a força, mas a duração dos grandes sentimentos que faz os grandes homens.",
    "author": "Friedrich Nietzsche",
    "work": "Além do bem e do mal · §72",
    "source": "https://en.wikisource.org/wiki/Beyond_Good_and_Evil/Chapter_IV",
    "original": "It is not the strength, but the duration of great sentiments that makes great men.",
    "note": "Tradução livre da versão inglesa de Helen Zimmern."
  },
  {
    "id": "nietzsche-94",
    "text": "A maturidade do homem: ter reencontrado a seriedade que tinha quando criança, ao brincar.",
    "author": "Friedrich Nietzsche",
    "work": "Além do bem e do mal · §94",
    "source": "https://en.wikisource.org/wiki/Beyond_Good_and_Evil/Chapter_IV",
    "original": "The maturity of man—that means, to have reacquired the seriousness that one had as a child at play.",
    "note": "Tradução livre da versão inglesa de Helen Zimmern."
  },
  {
    "id": "nietzsche-106",
    "text": "Por meio da música, as próprias paixões desfrutam de si mesmas.",
    "author": "Friedrich Nietzsche",
    "work": "Além do bem e do mal · §106",
    "source": "https://en.wikisource.org/wiki/Beyond_Good_and_Evil/Chapter_IV",
    "original": "By means of music the very passions enjoy themselves.",
    "note": "Tradução livre da versão inglesa de Helen Zimmern."
  },
  {
    "id": "gabriel-1",
    "text": "Eu não estive nessas cenas, mas elas são tão vivas para mim, porque é muito você.",
    "author": "Gabriel",
    "work": "Archive · Desde pequeno, eu tentava entender o mundo",
    "source": "#carta-1",
    "original": "Eu não estive nessas cenas, mas elas são tão vivas para mim, porque é muito você.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-2",
    "text": "E é entrelaçado com você que quero ficar",
    "author": "Gabriel",
    "work": "Archive · Desde pequeno, eu tentava entender o mundo",
    "source": "#carta-1",
    "original": "E é entrelaçado com você que quero ficar",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-3",
    "text": "Mas fazer o quê, se te amar tornou tudo isso inevitável?",
    "author": "Gabriel",
    "work": "Archive · Dois meses podem parecer pouco",
    "source": "#carta-2",
    "original": "Mas fazer o quê, se te amar tornou tudo isso inevitável?",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-4",
    "text": "Mas a verdade é que, por mais que eu tente não gostar de você, eu gosto da sua companhia muito mais do que dos meus próprios medos.",
    "author": "Gabriel",
    "work": "Archive · Isso é uma forma de me convencer a não gostar de você",
    "source": "#carta-6",
    "original": "Mas a verdade é que, por mais que eu tente não gostar de você, eu gosto da sua companhia muito mais do que dos meus próprios medos.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-5",
    "text": "Em outras palavras: o universo inteiro é feito de música.",
    "author": "Gabriel",
    "work": "Archive · A gente é feito da mesma música",
    "source": "#carta-7",
    "original": "Em outras palavras: o universo inteiro é feito de música.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-6",
    "text": "Te amo em todas as realidades possíveis.",
    "author": "Gabriel",
    "work": "Archive · A gente é feito da mesma música",
    "source": "#carta-7",
    "original": "Te amo em todas as realidades possíveis.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-7",
    "text": "Que a gente nunca perca a capacidade de reconhecer o milagre que é caminhar juntos.",
    "author": "Gabriel",
    "work": "Archive · Feliz Páscoa, meu amor",
    "source": "#carta-10",
    "original": "Que a gente nunca perca a capacidade de reconhecer o milagre que é caminhar juntos.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-8",
    "text": "Eu nunca ouço Portugal 2 sozinho, não é o meu tipo de música, mas quando você coloca e eu tô do seu lado, ela faz sentido, porque é você ali do meu lado.",
    "author": "Gabriel",
    "work": "Archive · Quatro meses",
    "source": "#carta-11",
    "original": "Eu nunca ouço Portugal 2 sozinho, não é o meu tipo de música, mas quando você coloca e eu tô do seu lado, ela faz sentido, porque é você ali do meu lado.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-9",
    "text": "O primeiro espelho de um ser humano não é de vidro. É um rosto.",
    "author": "Gabriel",
    "work": "Archive · Obrigado, tia Fernanda",
    "source": "#carta-13",
    "original": "O primeiro espelho de um ser humano não é de vidro. É um rosto.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-10",
    "text": "E nenhuma daquelas duas crianças fazia ideia de que um dia se amariam.",
    "author": "Gabriel",
    "work": "Archive · Minha lindinha",
    "source": "#carta-14",
    "original": "E nenhuma daquelas duas crianças fazia ideia de que um dia se amariam.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-11",
    "text": "Não para mudar nada, mas simplesmente porque eu teria gostado de você também.",
    "author": "Gabriel",
    "work": "Archive · Minha lindinha",
    "source": "#carta-14",
    "original": "Não para mudar nada, mas simplesmente porque eu teria gostado de você também.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-12",
    "text": "E eu acho tão bonito poder sentir falta de você.",
    "author": "Gabriel",
    "work": "Archive · Minha lindinha",
    "source": "#carta-14",
    "original": "E eu acho tão bonito poder sentir falta de você.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-13",
    "text": "Debaixo do mesmo teto, depois de tantos anos debaixo do mesmo céu.",
    "author": "Gabriel",
    "work": "Archive · Minha lindinha",
    "source": "#carta-14",
    "original": "Debaixo do mesmo teto, depois de tantos anos debaixo do mesmo céu.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-14",
    "text": "E, mesmo assim, não existe outra história na qual eu gostaria de estar.",
    "author": "Gabriel",
    "work": "Archive · Minha lindinha",
    "source": "#carta-14",
    "original": "E, mesmo assim, não existe outra história na qual eu gostaria de estar.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-15",
    "text": "E eu quero amar você por todo o tempo que Ele nos permitir.",
    "author": "Gabriel",
    "work": "Archive · Minha lindinha",
    "source": "#carta-14",
    "original": "E eu quero amar você por todo o tempo que Ele nos permitir.",
    "note": "Trecho literal da carta."
  },
  {
    "id": "gabriel-16",
    "text": "E eu espero que, entre elas, esteja uma vida inteira de nós dois.",
    "author": "Gabriel",
    "work": "Archive · Minha lindinha",
    "source": "#carta-14",
    "original": "E eu espero que, entre elas, esteja uma vida inteira de nós dois.",
    "note": "Trecho literal da carta."
  }
];
