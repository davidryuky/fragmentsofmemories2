
import { Story } from '../types';
import React from 'react';
import { ViolinGlyph, NoteGlyph, VoidGlyph, BloodGlyph, HeartGlyph, GhostGlyph } from '../components/Glyphs';

export const story: Story = {
  // ==========================================
  // PRÓLOGO: O DESPERTAR NO VÁCUO
  // ==========================================
  start: {
    id: 'start',
    glyph: React.createElement(ViolinGlyph),
    journalEntry: {
        id: 'awakening',
        title: 'O Despertar do Condenado',
        category: 'mysteries',
        text: ['Acordei na Catedral dos Lamentos. O ar cheira a poeira de ossos e música esquecida. Malakor, o Arquiteto do Silêncio, me deixou um fardo: o Calamitas.'],
    },
    text: [
      'O silêncio aqui não é a ausência de som, mas uma criatura viva que devora qualquer vibração. Você desperta sobre o {|Altar das Lamentações|}, cercado por velas que queimam com chamas negras.',
      'Em suas mãos trêmulas, o {|Calamitas|}. Um violino cujo corpo é feito de marfim humano e cujas cordas foram arrancadas por {|Malakor|}, o Rei que baniu a música do mundo para que apenas sua vontade soberana fosse ouvida.',
      'Sua memória é um mosaico quebrado. Você lembra do cheiro de rosas, do som de uma risada... {|Isolde|}. Mas o rosto dela se desfaz como fumaça quando você tenta alcançá-lo.',
      'Um sussurro gélido acaricia seu ouvido: "Toque para mim, Elian... Reconstrua a corda que o medo rompeu."'
    ],
    choices: [
      { text: 'Clamar pelo nome de Isolde na escuridão.', nextId: 'talk_isolde_prologue' },
      { text: 'Examinar o Calamitas detalhadamente.', nextId: 'examine_violin_deep' },
      { text: 'Afastar-se do Altar e explorar o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Tentar ouvir o próprio batimento cardíaco.', nextId: 'listen_heartbeat' },
    ],
  },

  listen_heartbeat: {
    id: 'listen_heartbeat',
    sanityChange: -5,
    text: [
      'Você fecha os olhos e pressiona o ouvido contra o peito. No silêncio absoluto de {|Malakor|}, seu coração soa como o rufar de tambores de guerra.',
      'Tum-tum... Tum-tum... É o único ritmo que resta. O Calamitas vibra contra suas costelas, como se estivesse com fome desse som.',
      'Cada batida parece uma nota de percussão proibida. Você percebe que sua própria vida é a última melodia que o Rei ainda não conseguiu apagar.',
      '"Eles chamam isso de o último pecado," sussurra uma voz vinda das sombras. "Manter a própria pulsação é um ato de rebeldia neste lugar."'
    ],
    choices: [
      { text: '"Quem está aí?"', nextId: 'shadow_encounter' },
      { text: 'Ignorar a voz e seguir para o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Tentar forçar o coração a parar.', nextId: 'heart_stop_fail' },
      { text: 'Cantar baixo para acompanhar a batida.', nextId: 'sing_low' },
    ]
  },

  heart_stop_fail: {
    id: 'heart_stop_fail',
    sanityChange: -15,
    text: [
      'O medo te domina. Você tenta prender a respiração e ordenar que seu coração se cale, querendo se misturar ao silêncio para parar de sofrer.',
      'Mas o {|Calamitas|} reage. Ele emite um zumbido de advertência que racha o chão sob seus pés. "Não ainda," a voz de Isolde ecoa. "Se você parar agora, o vácuo vencerá."'
    ],
    choices: [
      { text: 'Recuperar o fôlego e seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  sing_low: {
    id: 'sing_low',
    sanityChange: +10,
    text: [
      'Você solta uma nota vocal pequena, quase imperceptível. O som parece uma chama de vela em um furacão de trevas.',
      'Por um momento, a geometria da catedral parece amolecer. As sombras recuam. Você se sente {|Fortalecido|}.'
    ],
    choices: [
      { text: 'Caminhar para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  shadow_encounter: {
    id: 'shadow_encounter',
    text: [
      'Um vulto se desprende da escuridão. É um {|Cortesão Sem Língua|}. Ele veste trapos de seda que um dia foram luxuosos. Ele aponta para o violino e depois para os próprios lábios costurados com fios de prata.',
      'Ele entrega a você um pequeno {|Fragmento de Breu|}. O material é negro, denso e parece absorver a pouca luz das velas.',
      '"Para que o arco não escorregue no sangue," ele parece dizer com os olhos injetados. Ele treme como se o próprio ato de entregar o item fosse uma sentença de morte.'
    ],
    addItem: 'Fragmento de Breu',
    choices: [
      { text: 'Agradecer e seguir para o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Inquirir sobre como ele perdeu a língua.', nextId: 'inquire_tongue' },
      { text: 'Repelir a criatura com o violino.', nextId: 'explore_hub' },
      { text: 'Dar o Anel de Prata para ele.', nextId: 'give_ring_shadow', requiredItem: 'Anel de Prata' },
    ]
  },

  inquire_tongue: {
    id: 'inquire_tongue',
    text: [
      'O cortesão faz um gesto de corte no pescoço. Ele aponta para o Pináculo. "M-M-Malakor," ele tenta balbuciar sem sucesso.',
      'Ele desenha uma nota musical no chão com o dedo e depois a esmaga. A mensagem é clara: qualquer um que tentasse expressar beleza era mutilado.'
    ],
    choices: [
      { text: 'Seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  give_ring_shadow: {
    id: 'give_ring_shadow',
    sanityChange: +20,
    text: [
      'Você entrega o {|Anel de Prata|} de Isolde ao homem. Ele o segura contra o peito e chora lágrimas de mercúrio.',
      '"Obrigado..." ele sussurra mentalmente. O anel emite um brilho que parece restaurar um fragmento da humanidade dele.',
      'Ele aponta para uma passagem secreta no Ossário antes de desaparecer.'
    ],
    choices: [
      { text: 'Ir para o Ossário investigar a passagem.', nextId: 'ossuary_secret_entry' },
      { text: 'Voltar ao plano original.', nextId: 'explore_hub' },
    ]
  },

  talk_isolde_prologue: {
    id: 'talk_isolde_prologue',
    glyph: React.createElement(GhostGlyph),
    text: [
      '"Elian..." A voz dela é um acorde maior em um mundo de dissonância. "Malakor não apenas nos matou; ele nos dividiu em notas isoladas. O {|Calamitas|} é a única ponte que resta entre a vida e o nada."',
      '"Você deve encontrar as três {|Cordas Primordiais|}: Agonia, Traição e Sopro. Elas foram confiadas aos seus generais, os Guardiões do Silêncio. Sem elas, minha alma permanecerá presa nesta caixa de madeira para sempre."',
      'A figura dela trepida, como se a própria estrutura da catedral estivesse tentando apagá-la. "O tempo é curto. O silêncio está se fechando ao nosso redor. Sinto o cheiro do vácuo chegando."'
    ],
    choices: [
      { text: '"Onde encontro a primeira corda?"', nextId: 'ask_directions' },
      { text: '"Quem é Malakor verdadeiramente?"', nextId: 'ask_malakor_lore' },
      { text: 'Tentar abraçar a aparição (Risco).', nextId: 'touch_ghost_deep' },
      { text: '"Eu trarei você de volta, prometo."', nextId: 'promise_isolde' },
    ]
  },

  ask_malakor_lore: {
    id: 'ask_malakor_lore',
    text: [
      'Isolde suspira, e o ar ao redor gela. "Meu pai, Malakor, não nasceu um tirano. Ele era um compositor que acreditava que a perfeição só existia no silêncio entre as notas."',
      '"Ele ficou obcecado com a ideia de que o som carrega a dor. Para ele, silenciar o mundo é o ato supremo de misericórdia. Ele não percebe que o silêncio sem som é apenas o vácuo da morte."'
    ],
    choices: [
      { text: 'Prometer derrotar o Rei.', nextId: 'promise_isolde' },
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  touch_ghost_deep: {
    id: 'touch_ghost_deep',
    sanityChange: -20,
    text: [
      'Você estende a mão para tocar o rosto pálido de Isolde. Seus dedos passam através dela como fumaça gélida que queima seus ossos.',
      'Uma visão de sua própria morte invade sua mente: o som da guilhotina caindo, mas sem o impacto, apenas um silêncio eterno e pesado.',
      'Você cambaleia para trás, o coração batendo descontrolado.'
    ],
    choices: [
      { text: 'Recompor-se e seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  ask_directions: {
    id: 'ask_directions',
    text: [
      '"A {|Corda da Agonia|} vibra no Leste, no {|Ossário|}. Lá, o Maestro de Marfim rege os gritos dos esquecidos."',
      '"A {|Corda da Traição|} está no {|Jardim Oeste|}, onde as estátuas guardam o que restou de nossa família."',
      '"E a {|Corda do Sopro|}... essa, Malakor guarda para si, no topo do mundo."'
    ],
    choices: [
      { text: 'Seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  promise_isolde: {
    id: 'promise_isolde',
    sanityChange: +5,
    text: [
      'Isolde sorri, um gesto que ilumina o interior da catedral por um breve segundo. "Sua vontade é o meu compasso, Elian. Mas lembre-se: {|Reconstruir|} nem sempre significa {|Restaurar|}. Algumas coisas quebradas mudam de forma quando coladas."',
      '"Vá agora. Sinto o olhar de Malakor queimando minhas costas."'
    ],
    choices: [
      { text: 'Seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  examine_violin_deep: {
    id: 'examine_violin_deep',
    text: [
      'O {|Calamitas|} é uma obra de horror e beleza. A voluta tem a forma de uma cabeça gritando. O cavalete é esculpido em uma {|Vértebra Cervical|} humana.',
      'Ao fundo da caixa de ressonância, você vê algo brilhando. Um pequeno {|Anel de Prata|} que pertencia a Isolde. Ele está preso por resina endurecida, quase como se o instrumento estivesse tentando digeri-lo.',
      'Você consegue soltá-lo com cuidado. O anel está frio, mas pulsa com uma luz pálida.'
    ],
    addItem: 'Anel de Prata',
    choices: [
        { text: 'Guardar o anel e seguir para o Grande Salão.', nextId: 'explore_hub' },
        { text: 'Tentar tocar uma nota fantasma.', nextId: 'ghost_note_try' },
        { text: 'Cheirar a madeira do violino.', nextId: 'smell_violin' },
    ]
  },

  smell_violin: {
    id: 'smell_violin',
    text: [
      'O cheiro é uma mistura inebriante de {|Verniz Antigo|}, {|Sangue Seco|} e o perfume de {|Rosas Brancas|} que Isolde sempre usava.',
      'A fragrância te traz memórias de um salão de baile iluminado por candelabros, antes do Silêncio cair.'
    ],
    choices: [
      { text: 'Seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  ghost_note_try: {
    id: 'ghost_note_try',
    sanityChange: -10,
    text: [
      'Você passa o dedo onde deveria haver uma corda. O som que sai não é ouvido pelos ouvidos, mas sentido na espinha. Um {|Lamento Inaudível|} que faz seus dentes vibrarem.',
      'As paredes da catedral tremem. O silêncio de Malakor não gosta de ser desafiado por ressonâncias de fantasmas.'
    ],
    choices: [
      { text: 'Parar antes que a estrutura desabe e ir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  // ==========================================
  // ATO I: O HUB E EXPLORAÇÃO
  // ==========================================

  explore_hub: {
    id: 'explore_hub',
    text: [
      'O {|Grande Salão|} da Catedral dos Lamentos é um octógono de mármore negro polido como um espelho. Quatro grandes arcos levam a diferentes pesadelos.',
      'Ao Leste, o {|Ossário dos Ecos|}. Ao Oeste, o {|Jardim dos Suspiros Petrificados|}. Ao Sul, a {|Galeria das Línguas Cortadas|}.',
      'Ao Norte, uma escadaria de vidro negro ascende para as nuvens de trevas, onde o {|Pináculo de Malakor|} aguarda aqueles que ousam reconstruir a música.'
    ],
    choices: [
      { text: 'Ir para o Ossário (Agonia).', nextId: 'ossuary_gate' },
      { text: 'Ir para o Jardim (Traição).', nextId: 'garden_gate' },
      { text: 'Subir ao Pináculo (Norte).', nextId: 'spire_blocked' },
      { text: 'Ir para a Galeria das Línguas.', nextId: 'gallery_gate' },
    ]
  },

  consult_journal_node: {
    id: 'consult_journal_node',
    text: [
      'Você abre seu diário. As páginas parecem se escrever sozinhas com o sangue que brota de seus poros.',
      'Há uma menção sobre o {|Acorde Proibido|} escondido na Galeria das Línguas. Dizem que ele pode paralisar os Guardiões do Silêncio, mas o preço é a própria sanidade.',
      'Também há desenhos de três cordas: uma vermelha como sangue, uma negra como vácuo e uma branca como luz.'
    ],
    choices: [
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  // --- O OSSÁRIO DOS ECOS ---
  ossuary_gate: {
    id: 'ossuary_gate',
    sanityChange: -10,
    text: [
      'O ar aqui é seco e gelado. O chão é composto por milhões de fêmures polidos que rangem sob seus pés. No centro de uma arena circular, o {|Maestro de Marfim|} rege uma orquestra de esqueletos mudos.',
      'Ele segura a {|Corda da Agonia|}. Ela é vermelha, pulsante, feita dos tendões de um bardo que desafiou o Rei. Ela vibra com um tom de Lá menor perpétuo.',
      'O Maestro percebe sua presença. Ele levanta a batuta de osso e a orquestra se posiciona. O silêncio se torna {|Cortante|}.'
    ],
    choices: [
      { text: 'Desafiar o Maestro para um duelo rítmico.', nextId: 'maestro_duel' },
      { text: 'Oferecer o Anel de Prata em troca.', nextId: 'maestro_trade', requiredItem: 'Anel de Prata' },
      { text: 'Usar o Fragmento de Breu para preparar o arco.', nextId: 'maestro_breu', requiredItem: 'Fragmento de Breu' },
      { text: 'Fugir de volta para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  ossuary_secret_entry: {
    id: 'ossuary_secret_entry',
    text: [
      'Seguindo a dica do cortesão, você encontra uma fenda entre duas colunas de vértebras. Ela leva ao {|Fosso das Cordas Perdidas|}.',
      'Lá, você vê a {|Corda da Agonia|} guardada por um autômato quebrado, não pelo Maestro. O caminho parece mais seguro.'
    ],
    choices: [
      { text: 'Tentar pegar a corda do autômato.', nextId: 'maestro_defeat_fast' },
      { text: 'Voltar e enfrentar o Maestro por honra.', nextId: 'ossuary_gate' },
    ]
  },

  maestro_breu: {
    id: 'maestro_breu',
    text: [
      'Você aplica o {|Fragmento de Breu|} na madeira seca do violino. O arco agora morde o ar com uma fricção sobrenatural.',
      'Ao tocar a primeira nota fantasma, o som é tão áspero que racha o crânio de dois esqueletos da orquestra instantaneamente.',
      'O Maestro recua, seus olhos vazios brilhando com uma chama azul de surpresa.'
    ],
    choices: [
      { text: 'Atacar com uma "Sinfonia de Dor".', nextId: 'maestro_defeat_fast' },
      { text: 'Exigir a Corda da Agonia com autoridade.', nextId: 'maestro_defeat_fast' },
    ]
  },

  maestro_duel: {
    id: 'maestro_duel',
    sanityChange: -20,
    text: [
      'Você posiciona o violino e começa a percutir o corpo de marfim. O Maestro responde com um movimento frenético de sua batuta.',
      'A música dele é um {|Vácuo Sonoro|} que tenta esvaziar seus pulmões e sugar a cor de sua pele. Você luta para manter o ritmo de seu próprio coração.',
      'A batalha dura uma eternidade subjetiva. Finalmente, o Maestro se desfaz em uma pilha de poeira de cálcio, derrotado pela sua persistência vital.',
      'A corda vermelha flutua livremente no centro da arena.'
    ],
    addItem: 'Corda da Agonia',
    choices: [
      { text: 'Reivindicar a Corda da Agonia e sair.', nextId: 'explore_hub' },
      { text: 'Dançar sobre as cinzas do Maestro.', nextId: 'ossuary_dance' },
    ]
  },

  ossuary_dance: {
    id: 'ossuary_dance',
    sanityChange: -30,
    text: [
      'Em um surto de loucura, você começa a dançar sobre os ossos. O som do cálcio quebrando sob seus pés é a música mais doce que você já ouviu.',
      'Isolde observa das sombras, seu rosto transparecendo {|Preocupação|}. Você está se tornando algo diferente.'
    ],
    choices: [
      { text: 'Pegar a corda e voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  maestro_trade: {
    id: 'maestro_trade',
    text: [
      'O Maestro para sua regência. Ele estende uma mão esquelética trêmula. Você entrega o {|Anel de Prata|}.',
      'A criatura observa o anel. Um som de choro irrompe da orquestra mudez, um coro de suspiros que parecem de alívio.',
      'O Maestro entrega a {|Corda da Agonia|} com reverência. Ele aponta para a saída, indicando que você deve partir antes que Malakor perceba a transação.'
    ],
    addItem: 'Corda da Agonia',
    choices: [
      { text: 'Retornar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  maestro_defeat_fast: {
    id: 'maestro_defeat_fast',
    text: [
      'Com o arco preparado ou o caminho secreto, sua tarefa é simplificada. O som que você emite é imparável.',
      'A {|Corda da Agonia|} vibra no chão, emitindo um calor febril. Ao pegá-la, ela se enrola em seu dedo como uma sanguessuga antes de se fundir ao violino.'
    ],
    addItem: 'Corda da Agonia',
    choices: [
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  // --- O JARDIM DOS SUSPIROS ---
  garden_gate: {
    id: 'garden_gate',
    sanityChange: -10,
    text: [
      'O Jardim Oeste é um labirinto de rosas negras feitas de ferro e estátuas de cortesãos congelados em poses de deboche. O cheiro de lavanda e putrefação é sufocante.',
      'No centro, a estátua de seu {|Pai|}, o antigo Arauto do Reino. Ele segura a {|Corda da Traição|}. Ela é negra, oleosa e parece sugar a luz das velas.',
      'As estátuas ao redor começam a sussurrar: "Ele vendeu o som do reino para salvar a própria pele. Ele entregou Isolde ao carrasco para que Malakor o deixasse viver."'
    ],
    choices: [
      { text: 'Confrontar a memória do seu Pai.', nextId: 'father_confront' },
      { text: 'Usar a Corda da Agonia para extrair a verdade.', nextId: 'father_torture', requiredItem: 'Corda da Agonia' },
      { text: 'Tentar quebrar a estátua com força bruta.', nextId: 'father_break' },
      { text: 'Procurar por outras memórias no jardim.', nextId: 'garden_explore' },
      { text: 'Voltar para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  garden_explore: {
    id: 'garden_explore',
    text: [
      'Você caminha entre as rosas de ferro. Encontra uma estátua menor: uma criança segurando uma flauta quebrada.',
      'Ao tocar na estátua, você sente uma onda de {|Inocência Perdida|}. Malakor não poupou nem os sonhos das crianças.'
    ],
    choices: [
      { text: 'Voltar ao Altar do Pai.', nextId: 'garden_gate' },
    ]
  },

  father_break: {
    id: 'father_break',
    sanityChange: -20,
    text: [
      'Em um acesso de fúria, você golpeia a estátua com o violino. O marfim do instrumento é mais forte que o mármore.',
      'A estátua se estilhaça. Entre os pedaços de pedra fria, a {|Corda da Traição|} emerge, serpenteando pelo chão como uma cobra negra.'
    ],
    addItem: 'Corda da Traição',
    choices: [
      { text: 'Pegar a corda e sair.', nextId: 'explore_hub' },
    ]
  },

  father_torture: {
    id: 'father_torture',
    sanityChange: -15,
    text: [
      'Você instala a {|Corda da Agonia|} e toca uma nota dissonante e violenta. A vibração faz a estátua do seu pai sangrar um óleo negro e fétido.',
      'Um grito de mármore ecoa no jardim. "PARE! EU FIZ O QUE ERA NECESSÁRIO! Malakor teria matado a todos nós se eu não cedesse!"',
      'A estátua se desintegra em agonia, revelando a {|Corda da Traição|} no centro de seu peito vazio.'
    ],
    addItem: 'Corda da Traição',
    choices: [
      { text: 'Recuperar-se e voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  father_confront: {
    id: 'father_confront',
    text: [
      'Você olha nos olhos sem pupila da estátua. "Por que, pai? Por que nos traiu?"',
      'O espírito dele emerge, uma névoa cinzenta e trêmula. "O som é uma mentira, Elian. Malakor nos mostrou a verdade do {|Vazio|}. A música apenas nos distraía da nossa insignificância diante do tempo."',
      '"Se você quer a corda, deve admitir que também sente o peso do nada."'
    ],
    choices: [
      { text: '"Eu não odeio a beleza. Eu a salvarei."', nextId: 'father_forgive' },
      { text: '"Talvez você esteja certo. O nada é mais fácil."', nextId: 'father_condemn' },
      { text: '"Você é um covarde e merece o esquecimento."', nextId: 'father_break' },
    ]
  },

  father_forgive: {
    id: 'father_forgive',
    sanityChange: +10,
    text: [
      'Sua convicção enfraquece a maldição de Malakor. O espírito do seu pai chora luz e entrega a {|Corda da Traição|}, que agora parece menos sombria.',
      '"Seja melhor que eu, meu filho. Toque a canção que eu não tive coragem de compor. Peça perdão a Isolde por mim."'
    ],
    addItem: 'Corda da Traição',
    choices: [
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  father_condemn: {
    id: 'father_condemn',
    sanityChange: -20,
    text: [
      'Você acena com a cabeça. "O nada é mais silencioso." O espírito do seu pai sorri tristemente e se dissolve no vácuo.',
      'A {|Corda da Traição|} torna-se ainda mais pesada. Você a instala no Calamitas, sentindo uma frieza absoluta emanar do instrumento.'
    ],
    addItem: 'Corda da Traição',
    choices: [
      { text: 'Continuar a jornada.', nextId: 'explore_hub' },
    ]
  },

  // --- GALERIA DAS LÍNGUAS ---
  gallery_gate: {
    id: 'gallery_gate',
    text: [
      'As paredes desta galeria infinita são cobertas por frascos de vidro. Dentro de cada um, uma {|Língua Viva|} preservada em um líquido âmbar, ainda tentando pronunciar palavras perdidas.',
      'No final do corredor, sobre um pedestal de obsidiana, repousa uma partitura feita de pele humana. É o {|Acorde Proibido|}.',
      'Um guardião cego e colossal, o {|Colecionador de Verbos|}, tateia o ar com dedos longos, buscando por qualquer intruso que traga som.'
    ],
    choices: [
      { text: 'Esgueirar-se silenciosamente entre os frascos.', nextId: 'gallery_stealth' },
      { text: 'Usar o Calamitas para distraí-lo com um eco.', nextId: 'gallery_distract' },
      { text: 'Tentar ler a partitura à distância.', nextId: 'gallery_read' },
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  gallery_read: {
    id: 'gallery_read',
    sanityChange: -10,
    text: [
      'Você força a visão. Os símbolos na partitura são {|Dissonâncias Puras|}, frequências que não deveriam existir no mundo físico.',
      'O Colecionador ouve o seu suspiro de espanto e se vira rapidamente em sua direção.'
    ],
    choices: [
      { text: 'Correr para a saída.', nextId: 'explore_hub' },
      { text: 'Lutar contra o Colecionador.', nextId: 'gallery_distract' },
    ]
  },

  gallery_distract: {
    id: 'gallery_distract',
    text: [
      'Você joga um frasco no chão. O som da língua caindo no mármore atrai o monstro para longe da partitura.',
      'O {|Colecionador|} ruge um som oco e avança sobre o caco de vidro, deixando o pedestal desprotegido.'
    ],
    choices: [
      { text: 'Pegar o Acorde Proibido.', nextId: 'gallery_stealth' },
    ]
  },

  gallery_stealth: {
    id: 'gallery_stealth',
    addItem: 'Acorde Proibido',
    text: [
      'Você se move como uma sombra fria. O {|Colecionador|} passa por você, o cheiro de formol e morte antiga é nauseante. Você alcança a partitura.',
      'As notas parecem vermes se contorcendo na pele seca. Você memoriza o {|Acorde Proibido|}. Sua mente queima, mas você agora possui a arma final contra o silêncio.'
    ],
    choices: [
      { text: 'Sair rapidamente da galeria antes de ser pego.', nextId: 'explore_hub' },
    ]
  },

  // ==========================================
  // ATO II: O CONFRONTO DO VAZIO
  // ==========================================

  spire_blocked: {
    id: 'spire_blocked',
    text: [
      'A escadaria para o Norte é protegida por uma barreira de puro {|Vácuo|}. Qualquer som que você tenta fazer é engolido antes de sair de sua garganta.',
      'Isolde aparece ao seu lado, sua forma quase transparente agora. "Elian, o Calamitas precisa de voz. Sem as cordas da Agonia e da Traição, o vácuo vencerá."',
      'Você olha para o topo, onde as nuvens de trevas se encontram. Malakor está lá, observando tudo.'
    ],
    choices: [
      { text: 'Tentar romper a barreira (Requer as Cordas).', nextId: 'spire_attempt', requiredItem: 'Corda da Traição' },
      { text: 'Voltar e procurar o que falta.', nextId: 'explore_hub' },
    ]
  },

  spire_attempt: {
    id: 'spire_attempt',
    text: [
      'Você instala a {|Corda da Agonia|} e a {|Corda da Traição|}. O violino agora parece um animal ferido lutando para escapar de suas mãos.',
      'Você puxa o arco com toda a sua alma. O som é uma {|Lâmina de Ruído|} que rasga o vácuo como se fosse tecido podre. A barreira se estilhaça em milhões de cacos de vidro negro.',
      'O caminho para o trono de Malakor está aberto. O ar torna-se rarefeito e o silêncio, de repente, torna-se {|Ensurdecedor|}.'
    ],
    choices: [
      { text: 'Subir para o confronto final.', nextId: 'spire_final' },
      { text: 'Parar para respirar e rezar por Isolde.', nextId: 'spire_final' },
    ]
  },

  // ==========================================
  // ATO III: A SINFONIA FINAL
  // ==========================================

  spire_final: {
    id: 'spire_final',
    glyph: React.createElement(VoidGlyph),
    text: [
      'Malakor está sentado em um trono feito de {|Gelo e Sombras Estranguladas|}. Ele não tem boca; em seu lugar, há apenas uma cicatriz perfeita onde a voz um dia existiu.',
      'Ao lado dele, a alma de Isolde está presa em uma jaula feita de {|Notas Quebradas|} e arame farpado espectral.',
      '"Você reconstruiu o instrumento do sofrimento," a voz de Malakor ressoa diretamente em seu crânio, fria como o vácuo entre as estrelas. "O som é o pai da mentira. Eu dei a este mundo a {|Paz do Abismo|}. Por que você insiste em despertar o caos?"',
      'Ele estende a mão e a última corda — o {|Sopro do Vazio|} — flutua em sua direção, brilhando com uma luz branca e mortal.'
    ],
    choices: [
      { text: 'Tocar a "Sinfonia da Vingança Sangrenta".', nextId: 'end_vengeance' },
      { text: 'Usar o "Acorde Proibido" para desfazer a realidade.', nextId: 'end_chaos', requiredItem: 'Acorde Proibido' },
      { text: 'Tocar uma melodia de "Perdão e Luz".', nextId: 'end_forgiveness' },
      { text: 'Oferecer sua própria vida no Calamitas para libertá-la.', nextId: 'end_sacrifice' },
      { text: 'Entregar o violino a Malakor e aceitar o fim.', nextId: 'end_submission' },
    ]
  },

  // --- FINAIS ---

  end_vengeance: {
    id: 'end_vengeance',
    isEnding: true,
    sanityChange: -100,
    text: [
      'Você toca com um ódio que incendeia a própria estrutura da catedral. As notas são lâminas que cortam Malakor em mil pedaços de vácuo sem som.',
      'O Rei do Silêncio explode em um grito primordial que devolve o som ao mundo... mas é um som de agonia eterna que nunca cessará.',
      'Isolde é libertada, mas você se tornou o novo carrasco. Suas mãos nunca mais pararão de sangrar, e sua música será a trilha sonora de um reino em ruínas perpétuas.',
      'FINAL: {|O AVATAR DA DISCÓRDIA|}.'
    ],
    choices: []
  },

  end_forgiveness: {
    id: 'end_forgiveness',
    isEnding: true,
    text: [
      'Você não toca com ódio, mas com a tristeza de quem aceita a perda. A melodia é suave, lembrando o som da chuva em um telhado e do riso de Isolde.',
      'Malakor abaixa a guarda. A cicatriz em sua boca se abre e ele solta um suspiro de alívio que dura um milênio. A catedral se transforma em pétalas de flores de cerejeira e luz pura.',
      'Você acorda em um prado ensolarado. O violino sumiu. Isolde está ao seu lado, viva e mortal. O silêncio agora é apenas uma pausa necessária entre duas notas de alegria.',
      'FINAL: {|O RECOMEÇO MORTAL|}.'
    ],
    choices: []
  },

  end_sacrifice: {
    id: 'end_sacrifice',
    isEnding: true,
    sanityChange: -100,
    text: [
      'Você percebe que o {|Calamitas|} exige um coração batendo para funcionar como uma ponte. Você enfia o arco de osso em seu próprio peito.',
      'Seu sangue flui pelas cordas, transformando-as em carne viva e melodia real. Isolde é puxada do vácuo para a realidade, enquanto você desaparece na madeira do instrumento.',
      'Ela agora viaja pelo mundo, tocando o violino que contém sua alma. Vocês nunca estarão separados, mas nunca mais poderão se tocar no mundo físico.',
      'FINAL: {|A CANÇÃO DO ETERNO SACRIFÍCIO|}.'
    ],
    choices: []
  },

  end_chaos: {
    id: 'end_chaos',
    isEnding: true,
    sanityChange: -100,
    text: [
      'Você toca o {|Acorde Proibido|}. O som é tão absoluto que a própria lógica da criação se desfaz diante de seus ouvidos.',
      'Malakor, Isolde, a Catedral e você tornam-se uma única massa de vibração descontrolada. As estrelas se apagam sob o peso da nota final de sua composição.',
      'Não há mais silêncio, nem música, nem história. Apenas o {|Caos Primal|} onde tudo é um e nada existe realmente.',
      'FINAL: {|O DELÍRIO DIVINO|}.'
    ],
    choices: []
  },

  end_submission: {
    id: 'end_submission',
    isEnding: true,
    text: [
      'O medo venceu. Você entrega o {|Calamitas|} a Malakor. Ele o esmaga sob seus pés com um prazer silencioso e cruel.',
      'O Rei toca sua testa e apaga todas as suas memórias de música, de cor, de beleza e de Isolde.',
      'Você agora vaga pela catedral como um dos cortesãos mudos, um receptáculo vazio servindo ao Arquiteto do Silêncio por toda a eternidade.',
      'FINAL: {|O ESCRAVO DO VÁCUO|}.'
    ],
    choices: []
  }
};
