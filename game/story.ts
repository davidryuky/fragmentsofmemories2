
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
        text: [
          'Acordei na Catedral dos Lamentos. O ar cheira a poeira de ossos e música esquecida.',
          'Malakor, o Arquiteto do Silêncio, me deixou um fardo: o Calamitas. Um violino sem cordas.',
          'Isolde... seu nome é a única melodia que ainda ressoa em minha mente fragmentada.'
        ],
    },
    text: [
      'O silêncio aqui não é a ausência de som, mas uma criatura viva que devora qualquer vibração. Você desperta sobre o {|Altar das Lamentações|}, cercado por velas que queimam com chamas negras que não emitem calor.',
      'Em suas mãos trêmulas repousa o {|Calamitas|}. Um violino cujo corpo é esculpido em marfim humano polido até brilhar como luar morto. Suas cordas foram arrancadas por {|Malakor, o Rei que Silenciou o Mundo|} — um tirano que baniu a música do reino para que apenas sua vontade soberana fosse ouvida.',
      'Sua memória é um mosaico quebrado por uma guilhotina de esquecimento. Você lembra do cheiro de rosas, do som de uma risada cristalina... {|Isolde|}. Mas o rosto dela se desfaz como fumaça quando você tenta alcançá-lo, deixando apenas a sensação de perda absoluta.',
      'Um sussurro gélido acaricia seu ouvido, fazendo sua pele arrepiar: "Toque para mim, Elian... Reconstrua as cordas que o medo rompeu. Só assim poderemos estar juntos novamente."'
    ],
    choices: [
      { text: 'Clamar pelo nome de Isolde na escuridão.', nextId: 'talk_isolde_prologue' },
      { text: 'Examinar o Calamitas detalhadamente.', nextId: 'examine_violin_deep' },
      { text: 'Seguir para o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Tentar ouvir o próprio batimento cardíaco.', nextId: 'listen_heartbeat' },
    ],
  },

  listen_heartbeat: {
    id: 'listen_heartbeat',
    sanityChange: -5,
    text: [
      'Você fecha os olhos e pressiona o ouvido contra o peito. No silêncio absoluto imposto por {|Malakor|}, seu coração soa como o rufar de tambores de guerra ecoando em uma catedral vazia.',
      'Tum-tum... Tum-tum... É o único ritmo que resta neste mundo congelado. O {|Calamitas|} vibra contra suas costelas, como se estivesse faminto por esse som orgânico e proibido.',
      'Cada batida cardíaca parece uma nota de percussão blasfema. Você percebe com horror crescente que sua própria vida é a última melodia que o Rei ainda não conseguiu apagar completamente.',
      'Uma voz sibilante emerge das sombras esculpidas nas paredes: "Eles chamam isso de o último pecado. Manter a própria pulsação é um ato de rebeldia neste lugar onde até o tempo foi silenciado."'
    ],
    choices: [
      { text: '"Quem está aí? Mostre-se!"', nextId: 'shadow_encounter' },
      { text: 'Ignorar a voz e seguir para o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Tentar sufocar o coração em submissão.', nextId: 'heart_stop_fail' },
      { text: 'Cantar baixo para acompanhar a batida cardíaca.', nextId: 'sing_low' },
    ]
  },

  heart_stop_fail: {
    id: 'heart_stop_fail',
    sanityChange: -15,
    text: [
      'O medo te domina como uma onda gelada. Você prende a respiração até seus pulmões arderem, ordenando mentalmente que seu coração se cale, querendo se dissolver no vácuo para parar de sofrer.',
      'Mas o {|Calamitas|} reage violentamente. Ele emite um zumbido agudo de advertência que racha o mármore sob seus pés em teias de fissuras brilhantes.',
      '"Não ainda," a voz fantasmagórica de Isolde ecoa das profundezas do violino. "Se você parar agora, o vácuo não apenas vencerá — ele consumirá até a memória de que um dia existimos. Continue batendo, meu amor. Continue resistindo."'
    ],
    choices: [
      { text: 'Recuperar o fôlego e seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  sing_low: {
    id: 'sing_low',
    sanityChange: +10,
    journalEntry: {
      id: 'first_defiance',
      title: 'O Primeiro Ato de Desafio',
      category: 'revelations',
      text: [
        'Hoje ousei cantar. Foi apenas uma nota pequena, quase imperceptível.',
        'Mas por um breve momento, senti que a própria catedral hesitou. As sombras recuaram.',
        'Talvez a música não esteja morta. Talvez ela apenas esteja adormecida, esperando.'
      ],
    },
    text: [
      'Você solta uma nota vocal pequena e trêmula, quase imperceptível — um Lá sustenido que se eleva como uma chama de vela em um furacão de trevas.',
      'Por um momento impossível, a geometria da catedral parece amolecer e pulsar. As sombras recuaram como animais feridos pela luz. As velas negras brilham um instante com chamas douradas.',
      'Uma sensação de {|Calor e Força|} flui através de seu corpo exausto. Você se sente vivo pela primeira vez desde que acordou neste pesadelo arquitetônico.'
    ],
    choices: [
      { text: 'Caminhar para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  shadow_encounter: {
    id: 'shadow_encounter',
    glyph: React.createElement(GhostGlyph),
    journalEntry: {
      id: 'tongeless_courtier',
      title: 'O Cortesão Sem Língua',
      category: 'characters',
      text: [
        'Conheci um dos servos mudos de Malakor. Seus lábios estão costurados com fios de prata.',
        'Ele me deu um fragmento de breu — material que absorve luz e som.',
        'Vi medo em seus olhos. Medo de Malakor... e medo de mim.'
      ],
    },
    text: [
      'Um vulto macilento se desprende da escuridão como uma folha caindo de uma árvore morta. É um {|Cortesão Sem Língua|}, veste trapos de seda azul que um dia foram luxuosos mas agora pendem como mortalhas.',
      'Ele aponta com dedos trêmulos para o violino em suas mãos e depois para os próprios lábios, que foram costurados com fios de prata que brilham sob a luz das velas. Seus olhos injetados de vermelho transmitem uma dor muda e antiga.',
      'Com gestos hesitantes, ele entrega a você um pequeno {|Fragmento de Breu|}. O material é negro como carvão, denso como chumbo, e parece absorver a pouca luz das velas ao redor.',
      'Ele gesticula: passa o dedo pelo ar como se tocasse um violino invisível, depois aponta para o breu. "Para que o arco não escorregue no sangue," seus olhos parecem dizer. Ele treme violentamente, como se o próprio ato de ajudá-lo fosse uma sentença de morte.'
    ],
    addItem: 'Fragmento de Breu',
    choices: [
      { text: 'Agradecer e seguir para o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Perguntar sobre como ele perdeu a língua.', nextId: 'inquire_tongue' },
      { text: 'Oferecer o Anel de Prata para reconfortá-lo.', nextId: 'give_ring_shadow', requiredItem: 'Anel de Prata' },
    ]
  },

  inquire_tongue: {
    id: 'inquire_tongue',
    text: [
      'O cortesão faz um gesto dramático de corte no pescoço, os dedos simulando uma lâmina. Ele aponta para cima, onde as sombras se condensam em nuvens de trevas — o {|Pináculo de Malakor|}.',
      '"M-M-M..." ele tenta balbuciar através dos pontos de prata, mas nenhum som verdadeiro emerge, apenas o sibilar do ar escapando.',
      'Com o dedo sujo de sangue seco, ele desenha uma nota musical no chão empoeirado e depois a esmaga violentamente com o pé. A mensagem é cristalina: qualquer um que tentasse expressar beleza ou melodia era mutilado como exemplo.',
      'Lágrimas de mercúrio escorrem de seus olhos enquanto ele aponta para uma cicatriz no peito — onde um dia havia um coração que cantava.'
    ],
    choices: [
      { text: 'Prometer vingança contra Malakor.', nextId: 'promise_vengeance_cortier' },
      { text: 'Seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  promise_vengeance_cortier: {
    id: 'promise_vengeance_cortier',
    sanityChange: +5,
    text: [
      'Você coloca a mão no ombro do cortesão. "Eu trarei de volta a música. Malakor pagará por cada língua arrancada, cada canção sufocada."',
      'O homem fecha os olhos, e por um momento sua postura muda — não mais curvada em derrota, mas ereta com uma centelha de esperança perdida.',
      'Ele aponta para o Ossário antes de se desvanecer nas sombras, deixando apenas o eco visual de sua gratidão.'
    ],
    choices: [
      { text: 'Caminhar para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  give_ring_shadow: {
    id: 'give_ring_shadow',
    sanityChange: +20,
    journalEntry: {
      id: 'ring_gift',
      title: 'Um Gesto de Humanidade',
      category: 'revelations',
      text: [
        'Dei o anel de Isolde ao cortesão mudo. Ele chorou lágrimas de mercúrio.',
        'Por um momento, vi humanidade retornar aos seus olhos mortos.',
        'Ele me mostrou um caminho secreto no Ossário. Talvez a compaixão ainda tenha poder aqui.'
      ],
    },
    text: [
      'Você estende o {|Anel de Prata|} de Isolde ao homem quebrado. Sua mão treme quando ele o recebe, segurando-o contra o peito como se fosse o tesouro mais precioso do mundo.',
      'Lágrimas de mercúrio líquido escorrem de seus olhos, deixando rastros brilhantes em suas bochechas pálidas. "Obrigado..." ele sussurra não com a boca, mas você ouve as palavras diretamente em sua mente.',
      'O anel emite um brilho suave e dourado que parece restaurar um fragmento da humanidade perdida dele. Por um momento, você vê o homem que ele foi: um nobre de riso fácil e voz melodiosa.',
      'Antes de desaparecer completamente nas sombras, ele aponta insistentemente para uma direção específica — uma passagem oculta no {|Ossário dos Ecos|} que você nunca teria encontrado sozinho.'
    ],
    choices: [
      { text: 'Seguir a dica e ir para o Ossário investigar.', nextId: 'ossuary_secret_entry' },
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  talk_isolde_prologue: {
    id: 'talk_isolde_prologue',
    glyph: React.createElement(GhostGlyph),
    journalEntry: {
      id: 'isolde_appears',
      title: 'Isolde, Meu Amor Perdido',
      category: 'characters',
      text: [
        'Ela apareceu. Não como memória, mas como presença real e etérea.',
        'Isolde me contou a verdade: Malakor a aprisionou no Calamitas.',
        'Preciso encontrar três cordas: Agonia, Traição e Sopro. Só assim posso libertá-la.',
        'Mas o tempo é curto. O vácuo está se fechando ao nosso redor.'
      ],
    },
    text: [
      '"Elian..." A voz dela é um acorde maior perfeito em um mundo de dissonância crua. Isolde se materializa diante de você — uma figura translúcida vestida com o mesmo vestido de gala que usava na noite em que tudo terminou.',
      '"Malakor não apenas nos matou; ele nos fragmentou em notas isoladas e discordantes. O {|Calamitas|} que você segura é a única ponte que resta entre a vida e o nada absoluto. Eu estou presa dentro dele, Elian. Presa nas fibras de marfim."',
      '"Você deve encontrar as três {|Cordas Primordiais|} para me libertar: a {|Corda da Agonia|} que vibra com a dor de mil torturas, a {|Corda da Traição|} tecida com as mentiras de seu próprio sangue, e a {|Corda do Sopro|} que contém o último suspiro de todos os que Malakor silenciou."',
      '"Elas foram confiadas aos Guardiões do Silêncio — generais leais que vigiam os três cantos do reino morto. Sem todas as cordas instaladas, minha alma permanecerá fragmentada para sempre nesta prisão de madeira e osso."',
      'A figura dela trepida e distorce, como se a própria catedral estivesse tentando apagá-la da realidade. "O tempo é curto, meu amor. Sinto o cheiro do vácuo se aproximando. Ele quer nos devorar antes que tenhamos chance de nos reunir."'
    ],
    choices: [
      { text: '"Onde encontro a primeira corda?"', nextId: 'ask_directions' },
      { text: '"Quem é Malakor verdadeiramente? Por que fez isso?"', nextId: 'ask_malakor_lore' },
      { text: 'Tentar abraçar a aparição (Arriscado).', nextId: 'touch_ghost_deep' },
      { text: '"Eu trarei você de volta, não importa o custo."', nextId: 'promise_isolde' },
    ]
  },

  ask_malakor_lore: {
    id: 'ask_malakor_lore',
    journalEntry: {
      id: 'malakor_origin',
      title: 'A Origem do Arquiteto',
      category: 'mysteries',
      text: [
        'Isolde me revelou a verdade sobre Malakor: ele era seu pai.',
        'Um compositor que acreditava que apenas o silêncio era puro.',
        'Ele não é malévolo por natureza — está convencido de que silenciar o mundo é um ato de misericórdia.',
        'Que tipo de dor transforma um artista em destruidor da arte?'
      ],
    },
    text: [
      'Isolde suspira profundamente, e o ar ao redor gela até cristalizar em pequenos flocos de gelo que flutuam como neve.',
      '"Meu pai, Malakor, não nasceu um tirano sedento por poder. Ele era um compositor brilhante que acreditava que a verdadeira perfeição só existia no silêncio entre as notas — aquele espaço sagrado onde a música respira."',
      '"Mas ele ficou obcecado. Passou décadas estudando a natureza do som, e eventualmente concluiu que toda vibração carrega consigo a dor do mundo. Para ele, silenciar tudo é o ato supremo de misericórdia — libertar a humanidade do peso de ter que ouvir seu próprio sofrimento."',
      '"Ele não percebe que silêncio sem som não é paz. Es apenas o vácuo gelado da morte. Um mundo sem música é um mundo sem alma, Elian. E ele transformou nosso reino em exatamente isso."'
    ],
    choices: [
      { text: 'Jurar derrotar o Rei e restaurar a música.', nextId: 'promise_isolde' },
      { text: 'Perguntar sobre as cordas primordiais.', nextId: 'ask_directions' },
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  touch_ghost_deep: {
    id: 'touch_ghost_deep',
    sanityChange: -20,
    text: [
      'Movido por um desejo desesperado, você estende a mão tremendo para tocar o rosto pálido de Isolde, querendo sentir a pele dela mais uma vez.',
      'Seus dedos passam através dela como se atravessassem fumaça gélida. Uma sensação de queimadura por frio extremo percorre seus ossos, fazendo-o gritar em agonia.',
      'Uma visão grotesca invade sua mente com força brutal: você vê sua própria execução na guilhistina de Malakor. A lâmina cai em câmera lenta, mas quando deveria haver impacto e dor, há apenas... silêncio. Um silêncio eterno, pesado, sufocante que se estende por toda a eternidade.',
      'Você cambaleia para trás, agarrando o peito. Seu coração bate descontrolado, quase escapando da caixa torácica.'
    ],
    choices: [
      { text: 'Recompor-se e seguir para o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Pedir desculpas a Isolde pelo ato imprudente.', nextId: 'apologize_isolde' },
    ]
  },

  apologize_isolde: {
    id: 'apologize_isolde',
    sanityChange: +5,
    text: [
      '"Me perdoe, Isolde. Eu só... queria sentir que você era real."',
      'Ela sorri tristemente. "Eu entendo, Elian. Mas neste lugar, até o toque se tornou uma arma. Malakor corrompeu tudo, até os gestos mais simples de amor."',
      '"Quando você me libertar, poderemos nos tocar novamente. Prometo."'
    ],
    choices: [
      { text: 'Acenar e seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  ask_directions: {
    id: 'ask_directions',
    text: [
      'Isolde aponta para três direções com dedos translúcidos que brilham com luz fantasmagórica.',
      '"A {|Corda da Agonia|} vibra no Leste, guardada no {|Ossário dos Ecos|}. Lá, o Maestro de Marfim rege uma orquestra de esqueletos condenados a repetir eternamente a última nota que tocaram em vida."',
      '"A {|Corda da Traição|} jaz no {|Jardim Oeste dos Suspiros Petrificados|}, onde as estátuas de nossa corte guardam os segredos mais sombrios de nossa família. Lá... você encontrará verdades dolorosas sobre aqueles em quem confiávamos."',
      '"E a {|Corda do Sopro|} — a mais perigosa — Malakor a guarda para si mesmo no topo do mundo, no {|Pináculo de Vidro Negro|}. Ninguém que subiu até lá jamais retornou com a sanidade intacta."'
    ],
    choices: [
      { text: 'Agradecer e caminhar para o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Perguntar mais sobre o Maestro de Marfim.', nextId: 'ask_maestro' },
    ]
  },

  ask_maestro: {
    id: 'ask_maestro',
    text: [
      '"O Maestro era o compositor da corte antes de Malakor ascender. Quando o silêncio caiu, ele se recusou a parar de reger."',
      '"Malakor o transformou em uma criatura de marfim e osso, condenada a comandar uma orquestra que nunca mais poderá emitir som."',
      '"Seja cauteloso, Elian. A frustração dele é absoluta e explosiva."'
    ],
    choices: [
      { text: 'Seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  promise_isolde: {
    id: 'promise_isolde',
    sanityChange: +5,
    text: [
      'Você coloca a mão sobre o coração e faz um juramento solene: "Eu trarei você de volta, Isolde. Não importa quantos guardiões eu precise derrotar ou quanta sanidade eu perca. Você será livre."',
      'Isolde sorri — um gesto tão luminoso que ilumina todo o salão por um breve segundo de esperança impossível. "Sua vontade é o meu compasso, Elian. Seu coração batendo é a única metrônomo que me mantém ancorada à realidade."',
      '"Mas lembre-se: {|Reconstruir|} nem sempre significa {|Restaurar|}. Algumas coisas quebradas mudam de forma quando coladas. Algumas cicatrizes nunca desaparecem completamente. Esteja preparado para aceitar uma versão diferente de mim."',
      'Ela começa a se dissipar como névoa matinal. "Vá agora, meu amor. Sinto o olhar ardente de Malakor queimando minhas costas. Ele sabe que você acordou."'
    ],
    choices: [
      { text: 'Seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  examine_violin_deep: {
    id: 'examine_violin_deep',
    journalEntry: {
      id: 'calamitas_details',
      title: 'O Calamitas — Instrumento Amaldiçoado',
      category: 'items',
      text: [
        'Examinei o violino em detalhes. Es uma obra-prima de horror.',
        'A voluta tem forma de cabeça gritando. O cavalete es uma vértebra humana.',
        'Encontrei o anel de Isolde preso na resina interna. Consegui soltá-lo.',
        'Este instrumento não foi feito para criar beleza — foi feito para capturá-la.'
      ],
    },
    text: [
      'Você examina o {|Calamitas|} sob a luz trêmula das velas negras. Es uma obra simultânea de horror absoluto e beleza impossível.',
      'A {|voluta|} — normalmente decorativa — foi esculpida na forma de uma cabeça humana gritando em agonia eterna. Os olhos da face esculpida parecem segui-lo quando você move o instrumento.',
      'O {|cavalete|} que sustenta onde as cordas deveriam repousar es esculpido em uma {|Vértebra Cervical|} humana polida até brilharem. Você pode ver as marcas de ferramentas delicadas que moldaram o osso.',
      'Ao examinar o interior da caixa de ressonância através das {|efes|} (os cortes em forma de f), você vê algo brilhando fracamente. Um pequeno {|Anel de Prata|} que pertencia a Isolde está preso por resina endurecida, quase como se o próprio instrumento estivesse tentando digeri-lo lentamente.',
      'Com cuidado cirúrgico e unhas ensanguentadas, você consegue soltá-lo. O anel está gelado ao toque, mas pulsa com uma luz pálida e reconfortante — a última memória tangível de Isolde.'
    ],
    addItem: 'Anel de Prata',
    choices: [
        { text: 'Guardar o anel e ir para o Grande Salão.', nextId: 'explore_hub' },
        { text: 'Tentar tocar uma "nota fantasma" sem cordas.', nextId: 'ghost_note_try' },
        { text: 'Cheirar a madeira antiga do violino.', nextId: 'smell_violin' },
    ]
  },

  smell_violin: {
    id: 'smell_violin',
    text: [
      'Você aproxima o nariz da caixa de ressonância e inala profundamente. O cheiro es uma mistura complexa e perturbadora.',
      'Há o aroma de {|Verniz Antigo|} aplicado por mãos há muito mortas, o odor metálico de {|Sangue Seco|} impregnado nas fibras da madeira, e — surpreendentemente — o perfume doce de {|Rosas Brancas|} que Isolde sempre usava no cabelo.',
      'A fragrância te transporta instantaneamente: você vê memórias fragmentadas de um salão de baile iluminado por mil candelabros de cristal, riso musical preenchendo o ar, e Isolde girando em seus braços enquanto a orquestra tocava uma valsa em Ré maior.',
      'Por um momento doloroso, você quase esquece onde está. Então a realidade retorna como um tapa gelado.'
    ],
    choices: [
      { text: 'Guardar as memórias e seguir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  ghost_note_try: {
    id: 'ghost_note_try',
    sanityChange: -10,
    text: [
      'Movido por curiosidade mórbida ou desespero, você posiciona o arco onde deveria haver uma corda. Você move o arco através do vazio.',
      'O som que emerge não es ouvido pelos ouvidos — es sentido diretamente na medula espinhal. Um {|Lamento Inaudível|} que faz seus dentes vibrarem dolorosamente e sua visão turvar.',
      'As paredes da catedral tremem violentamente. Poeira de osso moído cai do teto em cascata. O silêncio de Malakor não tolera ser desafiado por ressonâncias de fantasmas.',
      'Você sente um olhar furioso e onipresente fixado em você vindo de cima — do Pináculo.'
    ],
    choices: [
      { text: 'Parar antes que a catedral desabe e ir para o Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  // ==========================================
  // ATO I: O HUB CENTRAL E EXPLORAÇÃO
  // ==========================================

  explore_hub: {
    id: 'explore_hub',
    text: [
      'O {|Grande Salão|} da Catedral dos Lamentos es um octógono perfeito de mármore negro polido como espelho. O chão reflete não sua imagem, mas versões distorcidas e espectrais de você — versões que falharam, que se renderam, que enlouqueram.',
      'Quatro grandes arcos góticos — cada um com vinte metros de altura — levam a diferentes círculos de pesadelo arquitetônico.',
      'Ao {|Leste|}, o {|Ossário dos Ecos|}, onde milhões de ossos suspiram memórias esquecidas. Ao {|Oeste|}, o {|Jardim dos Suspiros Petrificados|}, onde estátuas de mármore guardam segredos de traição. Ao {|Sul|}, a {|Galeria das Línguas Cortadas|}, um museu macabro de vozes roubadas.',
      'Ao {|Norte|}, uma escadaria vertiginosa de vidro negro ascende através das nuvens de trevas condensadas, levando ao {|Pináculo de Malakor|} — onde o Rei do Silêncio aguarda em seu trono de gelo e vácuo.',
      'No centro exato do {|Grande Salão|}, há um {|Diário Ensanguentado|} sobre um pedestal. Ele parece pulsar com vida própria.'
    ],
    choices: [
      { text: 'Ir para o Ossário (Leste - Corda da Agonia).', nextId: 'ossuary_gate' },
      { text: 'Ir para o Jardim (Oeste - Corda da Traição).', nextId: 'garden_gate' },
      { 
        text: (inv: string[]) => (inv.includes('Corda da Agonia') && inv.includes('Corda da Traição')) 
            ? 'Subir ao Pináculo (Norte - Talvez há esperança).' 
            : 'Subir ao Pináculo (Norte - Bloqueado).', 
        nextId: 'spire_blocked' 
      },
      { text: 'Ir para a Galeria das Línguas (Sul).', nextId: 'gallery_gate' },
      { text: 'Consultar o Diário Ensanguentado.', nextId: 'consult_journal_node' },
    ]
  },

  consult_journal_node: {
    id: 'consult_journal_node',
    journalEntry: {
      id: 'forbidden_chord',
      title: 'O Acorde Proibido',
      category: 'mysteries',
      text: [
        'O diário menciona um acorde capaz de paralisar os Guardiões.',
        'Está escondido na Galeria das Línguas Cortadas.',
        'O preço por tocá-lo es parte da própria sanidade. Será que vale a pena?'
      ],
    },
    text: [
      'Você abre o diário com mãos trêmulas. As páginas parecem se escrever sozinhas com tinta que brota de seus próprios poros, respondendo às perguntas que você ainda não formulou.',
      'Há uma entrada detalhada sobre o {|Acorde Proibido de Dissonância Absoluta|} — uma combinação de notas que não deveria existir no mundo físico. Dizem que ele pode paralisar temporariamente os Guardiões do Silêncio, deixando-os vulneráveis.',
      'A partitura está escondida na {|Galeria das Línguas Cortadas|}, vigiada pelo Colecionador de Verbos. O preço por aprender e tocar este acorde es pedaços da própria sanidade — cada execução consome memórias preciosas.',
      'Também há desenhos técnicos das três cordas primordiais: uma {|vermelha como sangue arterial|} (Agonia), uma {|negra como vácuo interestelar|} (Traição), e uma {|branca como luz de estrela morta|} (Sopro).'
    ],
    choices: [
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
      { text: 'Ler mais sobre a história de Malakor.', nextId: 'read_malakor_history' },
    ]
  },

  read_malakor_history: {
    id: 'read_malakor_history',
    text: [
      'As páginas revelam a ascensão de Malakor: ele não tomou o trono pela força, mas pela persuasão filosófica.',
      'Convenceu o reino de que o sofrimento vinha do som, que cada nota musical carregava a dor coletiva da humanidade.',
      'Quando declarou o Grande Silêncio, metade da população apoiou. A outra metade foi silenciada à força.',
      'Isolde foi a última a resistir. Por isso, recebeu a punição mais cruel: aprisionamento eterno no próprio instrumento que amava.'
    ],
    choices: [
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  // --- O OSSÁRIO DOS ECOS ---
  ossuary_gate: {
    id: 'ossuary_gate',
    glyph: React.createElement(BloodGlyph),
    sanityChange: -10,
    journalEntry: {
      id: 'maestro_ivory',
      title: 'O Maestro de Marfim',
      category: 'enemies',
      text: [
        'Encontrei o guardião da Corda da Agonia.',
        'O Maestro de Marfim rege uma orquestra de esqueletos eternamente mudos.',
        'Sua frustração es palpável — condenado a comandar música que nunca será ouvida.'
      ],
    },
    text: [
      'Você atravessa o arco oriental e o ar imediatamente muda — torna-se seco, gelado e carregado de uma estática invisível que faz sua pele formigar.',
      'O chão do {|Ossário dos Ecos|} es composto por milhões de fêmures humanos polidos até brilharem como porcelana, dispostos em padrões geométricos hipnóticos. Cada passo produz um rangido sutil que ecoa infinitamente nas paredes côncavas.',
      'No centro de uma arena circular perfeitamente simétrica, o {|Maestro de Marfim|} ergue-se em toda sua glória grotesca. Ele es uma criatura de três metros de altura, corpo inteiramente feito de ossos humanos fundidos e polidos, vestindo uma capa esfarrapada de veludo carmesim.',
      'Em uma mão esquelética, ele segura a {|Corda da Agonia|}. Ela es vermelha e pulsante, feita dos tendões e ligamentos de um bardo que desafiou Malakor. A corda vibra constantemente em um Lá menor perpétuo — uma nota de luto eterno.',
      'Ao redor dele, uma orquestra de cem esqueletos permanece congelada em posição de tocar, instrumentos de osso erguidos, mas condenados ao silêncio eterno. Seus crânios vazios parecem chorar lágrimas invisíveis.',
      'O Maestro percebe sua presença. Ele gira lentamente, os ossos rangendo como galhos secos. Levanta a batuta feita de um úmero humano, e a orquestra se posiciona mecanicamente. O silêncio ao redor se torna {|Cortante como Lâminas|}.'
    ],
    choices: [
      { text: 'Desafiar o Maestro para um duelo rítmico mortal.', nextId: 'maestro_duel' },
      { text: 'Oferecer o Anel de Prata em troca da corda.', nextId: 'maestro_trade', requiredItem: 'Anel de Prata' },
      { text: 'Preparar o arco com o Fragmento de Breu.', nextId: 'maestro_breu', requiredItem: 'Fragmento de Breu' },
      { text: 'Tentar dialogar sobre a crueldade de Malakor.', nextId: 'maestro_talk' },
      { text: 'Fugir de volta ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  maestro_talk: {
    id: 'maestro_talk',
    text: [
      'Você dá um passo à frente, abaixando o violino em gesto de paz. "Maestro, nós dois somos vítimas de Malakor. Você já foi humano, amava a música."',
      'O Maestro congela. Por um momento, algo que pode ser memória lampeja nas órbitas vazias de seu crânio.',
      'Mas então ele sacode a cabeça violentamente, ossos chocalhando. Levanta a batuta e ataca — a única linguagem que ainda lhe resta.'
    ],
    choices: [
      { text: 'Defender-se no duelo.', nextId: 'maestro_duel' },
    ]
  },

  ossuary_secret_entry: {
    id: 'ossuary_secret_entry',
    text: [
      'Seguindo a orientação sussurrada do cortesão, você encontra uma fenda estreita entre duas colunas de vértebras empilhadas. Ela leva ao {|Fosso das Cordas Perdidas|} — um subcâmara esquecida.',
      'A iluminação aqui es fantasmagórica — um brilho verde emanando de musgo bioluminescente que cresce sobre crânios antigos.',
      'No centro, você vê a {|Corda da Agonia|} guardada não pelo Maestro temível, mas por um {|Autômato Quebrado|} — uma marionete mecânica de bronze enferrujado que se move em espasmos irregulares.',
      'O caminho parece significativamente mais seguro, embora moralmente questionável.'
    ],
    choices: [
      { text: 'Aproveitar a vantagem e pegar a corda do autômato.', nextId: 'maestro_defeat_fast' },
      { text: 'Voltar e enfrentar o Maestro por honra.', nextId: 'ossuary_gate' },
    ]
  },

  maestro_breu: {
    id: 'maestro_breu',
    text: [
      'Você aplica o {|Fragmento de Breu|} na madeira seca do arco do violino. O material se espalha como tinta viva, tornando a superfície negra e absurdamente áspera.',
      'O arco agora morde o ar com uma fricção sobrenatural. Quando você o aproxima do Calamitas, pequenas faíscas de som bruto saltam entre eles.',
      'Você toca a primeira nota fantasma experimental. O som que emerge es tão áspero e violento que racha instantaneamente os crânios de dois esqueletos da orquestra, reduzindo-os a pó de cálcio.',
      'O Maestro recua três passos, sua postura mudando de predatória para defensiva. Seus olhos vazios brilham com uma chama azul de surpresa genuína — talvez medo.'
    ],
    choices: [
      { text: 'Atacar com uma "Sinfonia de Dor" devastadora.', nextId: 'maestro_defeat_fast' },
      { text: 'Exigir a Corda da Agonia com autoridade recém-ganha.', nextId: 'maestro_surrender' },
    ]
  },

  maestro_surrender: {
    id: 'maestro_surrender',
    sanityChange: +5,
    text: [
      'Você aponta o violino para o Maestro como se fosse uma arma carregada. "Entregue a corda. Você sabe que não pode me vencer agora."',
      'O Maestro hesita. Suas mãos de osso tremem. Lentamente, quase respeitosamente, ele estende a {|Corda da Agonia|} em sua direção.',
      'Há reconhecimento em seus movimentos — um músico reconhecendo outro músico superior. Ele faz uma reverência antes de retornar à sua orquestra silenciosa.'
    ],
    addItem: 'Corda da Agonia',
    choices: [
      { text: 'Aceitar a corda e retornar ao Grande Salão.', nextId: 'install_agony_cord' },
    ]
  },

  maestro_duel: {
    id: 'maestro_duel',
    sanityChange: -20,
    text: [
      'Você posiciona o Calamitas sob o queixo e começa a percutir violentamente o corpo de marfim, criando um ritmo tribal e primal.',
      'O Maestro responde with movimento frenético de sua batuta, regendo a orquestra fantasma. O que você ouve não são instrumentos, mas um {|Vácuo Sonoro Condensado|} — uma ausência de som tão intensa que tenta literalmente esvaziar seus pulmões e sugar a cor de sua pele.',
      'A batalha se desenrola em câmera lenta e velocidade impossível simultaneamente. Você luta para manter o ritmo do seu próprio coração batendo como metrônomo final.',
      'Minutos se tornam horas. Seu corpo sangra pelos ouvidos. Finalmente, após uma eternidade subjetiva, o Maestro emite um grito silencioso e se desfaz — ossos colapsando em uma pilha ordenada de poeira de cálcio branco.',
      'A {|Corda da Agonia|} flutua no ar no centro da arena, pulsando with luz vermelha doentia.'
    ],
    addItem: 'Corda da Agonia',
    choices: [
      { text: 'Reivindicar a corda e sair imediatamente.', nextId: 'install_agony_cord' },
      { text: 'Dançar sobre as cinzas em triunfo mórbido.', nextId: 'ossuary_dance' },
    ]
  },

  install_agony_cord: {
    id: 'install_agony_cord',
    journalEntry: {
      id: 'agony_installed',
      title: 'Primeira Corda Instalada',
      category: 'progress',
      text: [
        'Instalei a Corda da Agonia no Calamitas.',
        'Quando a toquei, senti a dor de mil almas concentrada em uma única nota.',
        'O violino está começando a despertar. Posso sentir Isolde mais próxima.'
      ],
    },
    text: [
      'Você pega a {|Corda da Agonia|} com mãos trêmulas. Ela está quente ao toque, quase febril.',
      'Ao instalá-la no Calamitas, a corda se enrola automaticamente nos cravelhos como uma criatura viva, ajustando-se perfeitamente.',
      'Você testa uma nota. O som que emerge es um lamento puro e cristalino — a essência destilada de mil torturas transformada em música.',
      'Por um momento, você vê rostos fantasmagóricos na vibração do ar — todos aqueles que sofreram para criar esta corda.'
    ],
    choices: [
      { text: 'Retornar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  ossuary_dance: {
    id: 'ossuary_dance',
    sanityChange: -30,
    text: [
      'Em um surto de loucura eufórica, você começa a dançar descontroladamente sobre os ossos pulverizados. O som do cálcio quebrando sob seus pés es a música mais doce que você já ouviu — cada estalo es uma nota perfeita de vitória.',
      'Você ri, mas es uma risada que não reconhece como sua. Algo fundamental está mudando dentro de você.',
      'Isolde observa das sombras, materialização parcial. Seu rosto transparece {|Preocupação Profunda|}. "Elian... você está se tornando algo diferente. Algo perigoso."',
      'Você para de repente, sem fôlego, percebendo o quanto se deixou levar pela violência do momento.'
    ],
    choices: [
      { text: 'Pegar a corda e retornar ao Grande Salão.', nextId: 'install_agony_cord' },
    ]
  },

  maestro_trade: {
    id: 'maestro_trade',
    text: [
      'O Maestro para sua regência fantasma. O silêncio que se segue es absoluto, quase sólido.',
      'Você ergue o {|Anel de Prata|} de Isolde na luz trêmula das velas. Ele brilha com uma luz suave que parece impossível neste lugar.',
      'O Maestro estende uma mão esquelética trêmula, com reverência quase religiosa. Quando seus dedos de osso tocam o anel, toda a orquestra emite um suspiro coletivo — cem almas liberadas por um momento de beleza.',
      'Um som de choro irrompe da orquestra muda — um coro etéreo de suspiros que parecem de alívio. Por primeiro vez em séculos, eles sentiram algo além de frustração.',
      'O Maestro entrega a {|Corda da Agonia|} com ambas as mãos, depois aponta firmemente para a saída — indicando que você deve partir antes que Malakor perceba esta transação proibida.'
    ],
    addItem: 'Corda da Agonia',
    choices: [
      { text: 'Retornar ao Grande Salão.', nextId: 'install_agony_cord' },
    ]
  },

  maestro_defeat_fast: {
    id: 'maestro_defeat_fast',
    text: [
      'Com o arco preparado with breu ou aproveitando o caminho secreto, sua tarefa es dramaticamente simplificada.',
      'O som que você emite quando toca o Calamitas es imparável — uma força da natureza condensada em frequência. O autômato ou qualquer obstáculo simplesmente se desintegra sob a pressão sônica.',
      'A {|Corda da Agonia|} vibra no chão, emitindo um calor febril que distorce o ar ao redor. Ao pegá-la, ela se enrola em seu dedo indicador como uma sanguessuga vermelho-sangue antes de se fundir magneticamente ao violino.'
    ],
    addItem: 'Corda da Agonia',
    choices: [
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  // --- O JARDIM DOS SUSPIROS PETRIFICADOS ---
  garden_gate: {
    id: 'garden_gate',
    glyph: React.createElement(HeartGlyph),
    sanityChange: -10,
    journalEntry: {
      id: 'father_statue',
      title: 'A Estátua de Meu Pai',
      category: 'mysteries',
      text: [
        'Encontrei a estátua de meu pai no Jardim Oeste.',
        'Ele segura a Corda da Traição — prova física de sua cumplicidade.',
        'As outras estátuas sussurram a verdade: ele vendeu o reino para salvar a própria pele.',
        'Ele entregou Isolde ao carrasco. Como posso perdoar isso?'
      ],
    },
    text: [
      'O {|Jardim Oeste dos Suspiros Petrificados|} es um labirinto claustrofóbico de rosas negras feitas de ferro retorcido e estátuas de mármore branco representando cortesãos congelados em poses de deboche aristocrático.',
      'O cheiro es uma mistura sufocante de {|lavanda podre|} e {|putrefação doce|} — como se flores estivessem tentando mascarar a decomposição e falhando miseravelmente.',
      'No centro geométrico do jardim, elevada sobre um pedestal de obsidiana de três metros, ergue-se a estátua de seu {|Pai|} — Dorian, o antigo Arauto do Reino. Ele está vestido em suas roupas de cerimônia, mas o rosto de mármore está contorcido em uma expressão de remorso eterno.',
      'Em suas mãos petrificadas, ele segura a {|Corda da Traição|}. Ela es negra como petróleo, oleosa e viva, parecendo sugar a luz das velas próximas como um buraco negro em miniatura.',
      'As estátuas ao redor começam a sussurrar em coro macabro: "Ele vendeu o som do reino para salvar a própria pele miserável... Ele entregou Isolde, sua própria aliada, ao carrasco de Malakor para que fosse poupado... Cobarde... Traidor..."'
    ],
    choices: [
      { text: 'Confrontar a memória do pai com palavras.', nextId: 'father_confront' },
      { text: 'Usar a Corda da Agonia para torturá-lo.', nextId: 'father_torture', requiredItem: 'Corda da Agonia' },
      { text: 'Quebrar a estátua com força bruta.', nextId: 'father_break' },
      { text: 'Procurar outras memórias petrificadas.', nextId: 'garden_explore' },
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  garden_explore: {
    id: 'garden_explore',
    text: [
      'Você caminha entre as rosas de ferro que cortam o ar quando o vento passa. Encontra uma estátua menor, quase escondida: uma criança de não mais que sete anos segurando uma flauta quebrada em duas partes.',
      'Ao tocar na estátua gelada, você sente uma onda devastadora de {|Inocência Perdida e Sonhos Assassinados|}. Malakor não poupou nem os sonhos mais puros das crianças — ele silenciou até as canções de ninar.',
      'Lágrimas involuntárias escorrem pelo seu rosto. Este lugar es um cemitério de tudo que um dia foi belo.'
    ],
    choices: [
      { text: 'Voltar ao pedestal do pai.', nextId: 'garden_gate' },
      { text: 'Procurar mais estátuas escondidas.', nextId: 'garden_mother_statue' },
    ]
  },

  garden_mother_statue: {
    id: 'garden_mother_statue',
    text: [
      'Você encontra outra estátua parcialmente coberta por vinhas de ferro: sua mãe, Elara.',
      'Diferente das outras, ela não está em pose de deboche, mas ajoelhada em oração silenciosa.',
      'Uma placa de bronze aos seus pés diz: "Ela se recusou a falar contra o som. Silenciou por escolha, não por força."'
    ],
    choices: [
      { text: 'Voltar ao pedestal do pai.', nextId: 'garden_gate' },
    ]
  },

  father_break: {
    id: 'father_break',
    sanityChange: -20,
    text: [
      'Em um acesso de fúria cega e terapêutica, você ergue o Calamitas acima da cabeça e o abate contra a estátua como se fosse um machado de guerra.',
      'O marfim do instrumento — forjado em sofrimento — es mais forte que o mármore. Rachaduras se espalham pelo corpo petrificado de seu pai como teias de aranha.',
      'A estátua se estilhaça em uma explosão de fragmentos brancos. Entre os pedaços de pedra fria, a {|Corda da Traição|} emerge, serpenteando pelo chão como uma cobra negra e consciente, deixando rastros oleosos.',
      'Você se sente simultaneamente vingado e vazio.'
    ],
    addItem: 'Corda da Traição',
    choices: [
      { text: 'Pegar a corda e retornar ao Grande Salão.', nextId: 'install_betrayal_cord' },
    ]
  },

  father_torture: {
    id: 'father_torture',
    sanityChange: -15,
    text: [
      'Você instala a {|Corda da Agonia|} no Calamitas with mãos trêmulas de raiva. Posiciona o arco e toca uma nota dissonante e violenta — um Mi bemol torturado.',
      'A vibração faz a estátua do seu pai sangrar um óleo negro e fétido de todas as juntas. Fissuras se abrem no mármore, revelando uma escuridão pulsante interior.',
      'Um grito de mármore rachando ecoa pelo jardim: "PARE! EU FIZ O QUE ERA NECESSÁRIO! Malakor teria matado todos nós — a família inteira — se eu não cedesse às suas demandas! VOCÊ FARIA DIFERENTE?!"',
      'A estátua se desintegra em agonia vibratória, reduzindo-se a pó. No centro de onde estava seu peito vazio, a {|Corda da Traição|} repousa, ainda quente do ódio.'
    ],
    addItem: 'Corda da Traição',
    choices: [
      { text: 'Recuperar-se e retornar ao Grande Salão.', nextId: 'install_betrayal_cord' },
    ]
  },

  father_confront: {
    id: 'father_confront',
    text: [
      'Você olha diretamente nos olhos sem pupila da estátua, forçando-se a encarar o passado. "Por que, pai? Por que nos traiu? Por que traiu Isolde, que confiava em você?"',
      'O espírito dele emerge lentamente — uma névoa cinzenta e trêmula que se condensa em uma forma semi-humana. Sua voz es um sussurro carregado de cinzas:',
      '"O som es uma mentira sedutora, Elian. Malakor nos mostrou a verdade implacável do {|Vazio Absoluto|}. A música apenas nos distraía da nossa insignificância diante da eternidade do tempo. Ela tornava o sofrimento mais doloroso porque nos fazia acreditar que havia beleza."',
      '"Se você quer a corda que me define, deve admitir em voz alta que também sente o peso do nada. Deve reconhecer que talvez... talvez eu estivesse certo."'
    ],
    choices: [
      { text: '"Você está errado. A beleza vale qualquer preço."', nextId: 'father_forgive' },
      { text: '"Talvez você esteja certo. O nada es mais fácil."', nextId: 'father_condemn' },
      { text: '"Você es um covarde e merece o esquecimento."', nextId: 'father_curse' },
    ]
  },

  father_curse: {
    id: 'father_curse',
    sanityChange: -10,
    text: [
      '"Você escolheu a segurança em vez do amor. A sobrevivência em vez da lealdade. Você merece ser esquecido pela história."',
      'O espírito de seu pai encolhe, diminuindo como uma chama morrendo. "Talvez... você esteja certo."',
      'Ele se dissolve em cinzas que sobem em espiral. A {|Corda da Traição|} cai aos seus pés.'
    ],
    addItem: 'Corda da Traição',
    choices: [
      { text: 'Pegar a corda e retornar ao Grande Salão.', nextId: 'install_betrayal_cord' },
    ]
  },

  father_forgive: {
    id: 'father_forgive',
    sanityChange: +10,
    journalEntry: {
      id: 'forgiveness',
      title: 'O Perdão Impossível',
      category: 'revelations',
      text: [
        'Perdoei meu pai. Ou tentei.',
        'Vi um homem quebrado pelo medo, não um monstro.',
        'A Corda da Traição parece menos pesada agora. Talvez o perdão purifique.',
      ],
    },
    text: [
      'Você respira fundo, lutando contra a raiva. "Você fez escolhas terríveis por medo. Mas eu escolho não deixar que seu legado me defina."',
      'Sua convicção genuína enfraquece a maldição de Malakor que prende o espírito. O fantasma de seu pai chora luz — não lágrimas, mas feixes de claridade pura que dissolvem o peso do passado.',
      'Ele entrega a {|Corda da Traição|}, que agora parece menos sombria, quase translúcida. "Seja melhor que eu, meu filho. Toque a canção que eu não tive coragem de compor. Peça perdão a Isolde em meu nome... se ela ainda puder ouvir."'
    ],
    addItem: 'Corda da Traição',
    choices: [
      { text: 'Aceitar a corda e retornar ao Grande Salão.', nextId: 'install_betrayal_cord' },
    ]
  },

  father_condemn: {
    id: 'father_condemn',
    sanityChange: -20,
    text: [
      'Você acena lentamente with a cabeça, sentindo uma frieza crescer dentro. "Talvez você esteja certo. O nada es mais silencioso. Mais seguro. Mais honesto que qualquer melodia."',
      'O espírito do seu pai sorri tristemente — um sorriso de reconhecimento mútuo. "Então você entende." Ele se dissolve no vácuo sem resistência.',
      'A {|Corda da Traição|} torna-se ainda mais pesada e escura, quase sólida. Você a instala no Calamitas, sentindo uma frieza absoluta emanar do instrumento, como se ele estivesse decepcionado with sua escolha.'
    ],
    addItem: 'Corda da Traição',
    choices: [
      { text: 'Retornar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  install_betrayal_cord: {
    id: 'install_betrayal_cord',
    journalEntry: {
      id: 'betrayal_installed',
      title: 'Segunda Corda Instalada',
      category: 'progress',
      text: [
        'A Corda da Traição está instalada.',
        'Quando a toco, sinto o peso de escolhas impossíveis.',
        'Duas cordas de três. O Calamitas está quase completo.'
      ],
    },
    text: [
      'Você instala a {|Corda da Traição|} with mãos que não param de tremer.',
      'Ela se funde ao violino, e por um momento você vê através dela: imagens de seu pai entregando documentos a Malakor, de Isolde sendo arrastada, de escolhas impossíveis feitas em quartos escuros.',
      'O Calamitas agora possui duas cordas. Ele está quase completo. Você pode sentir Isolde mais próxima, sua presença se fortalecendo.'
    ],
    choices: [
      { text: 'Retornar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  // --- GALERIA DAS LÍNGUAS CORTADAS ---
  gallery_gate: {
    id: 'gallery_gate',
    glyph: React.createElement(VoidGlyph),
    journalEntry: {
      id: 'forbidden_chord_location',
      title: 'A Galeria das Atrocidades',
      category: 'locations',
      text: [
        'Entrei na Galeria das Línguas Cortadas.',
        'Milhares de línguas preservadas em frascos, ainda tentando falar.',
        'O Acorde Proibido está no final. Um guardião cego vigia.',
        'Este lugar es um museu de vozes assassinadas.'
      ],
    },
    text: [
      'As paredes desta galeria infinita são cobertas do chão ao teto por frascos de vidro perfeitamente alinhados — milhares, talvez dezenas de milhares. Dentro de cada um, uma {|Língua Viva|} preservada em líquido âmbar viscoso.',
      'Elas ainda se contorcem e se agitam, tentando desesperadamente pronunciar palavras perdidas, formar sons que nunca mais serão ouvidos. Você pode ler seus movimentos: "ajuda", "perdão", "música", "mãe".',
      'O corredor se estende por centenas de metros. A iluminação vem de lamparinas de óleo que queimam with chamas verdes e doentias, criando sombras dançantes que parecem vivas.',
      'No final do corredor, sobre um pedestal de obsidiana negra polida, repousa uma partitura feita de pele humana curtida e esticada. Es o {|Acorde Proibido de Dissonância Absoluta|} — notas que não deveriam existir escritas em tinta de sangue seco.',
      'Entre você e a partitura, um guardião colosssal: o {|Colecionador de Verbos|}. Uma criatura de quatro metros de altura, cega, with pele translúcida que revela músculos pulsantes. Seus dedos são absurdamente longos e tateiam o ar constantemente.'
    ],
    choices: [
      { text: 'Esgueirar-se silenciosamente entre os frascos.', nextId: 'gallery_stealth' },
      { text: 'Usar o Calamitas para distraí-lo with eco.', nextId: 'gallery_distract' },
      { text: 'Tentar ler a partitura à distância.', nextId: 'gallery_read' },
      { text: 'Quebrar um frasco para criar caos.', nextId: 'gallery_chaos' },
      { text: 'Voltar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  gallery_chaos: {
    id: 'gallery_chaos',
    sanityChange: -15,
    text: [
      'Em um ato de desespero criativo, você deliberadamente derruba uma prateleira inteira de frascos.',
      'O som de vidro quebrando es ensurdecedor neste lugar de silêncio. Dezenas de línguas caem no chão de mármore, se contorcendo em agonia renovada.',
      'O {|Colecionador|} ruge — um som que não vem de boca, mas parece emanar de cada poro de sua pele. Ele se move with velocidade impossível para algo tão grande, destruindo tudo em seu caminho.',
      'Mas isso te dá tempo para correr.'
    ],
    choices: [
      { text: 'Correr para o pedestal durante o caos.', nextId: 'gallery_stealth' },
    ]
  },

  gallery_read: {
    id: 'gallery_read',
    sanityChange: -10,
    text: [
      'Você força sua visão, estreitando os olhos para ler os símbolos na partitura à distância.',
      'Os símbolos na página de pele são {|Dissonâncias Puras|} — frequências que violam as leis da harmonia natural.',
      'Você solta um suspiro involuntário de espanto e horror.',
      'O Colecionador ouve. Sua cabeça sem olhos se vira with precisão cirúrgica na sua direção. Ele avança.'
    ],
    choices: [
      { text: 'Correr para o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Ficar e enfrentar o Colecionador.', nextId: 'gallery_distract' },
    ]
  },

  gallery_distract: {
    id: 'gallery_distract',
    text: [
      'Você pega um dos frascos menores e o atira with força no chão a dez metros de distância.',
      'O som da língua caindo no mármore atrai o monstro instantaneamente. O {|Colecionador|} ruge um som oco e profundo que faz as paredes vibrarem.',
      'Ele avança sobre os cacos de vidro, esmagando-os sob pés imensos, completamente distraído.',
      'O pedestal está temporariamente desprotegido.'
    ],
    choices: [
      { text: 'Correr silenciosamente para pegar o Acorde Proibido.', nextId: 'gallery_stealth' },
    ]
  },

  gallery_stealth: {
    id: 'gallery_stealth',
    addItem: 'Acorde Proibido',
    journalEntry: {
      id: 'forbidden_chord_acquired',
      title: 'O Acorde Proibido',
      category: 'items',
      text: [
        'Consegui o Acorde Proibido.',
        'Memorizei as notas, embora minha mente tenha queimado no processo.',
        'Este acorde pode paralisar os Guardiões do Silêncio.',
        'Mas cada uso custará pedaços de minha sanidade.'
      ],
    },
    text: [
      'Você se move como uma sombra fria e calculada. O {|Colecionador|} passa por você a menos de dois metros.',
      'Você congela completamente, transformando-se em estátua. Após uma eternidade de segundos, ele se afasta. Você alcança a partitura.',
      'As notas parecem vermes negros se contorcendo na pele seca. Você memoriza o {|Acorde Proibido|}: Dó sustenido, Fá, Si bemol, Ré — tocados simultaneamente.',
      'Sua mente queima como se tivesse sido marcada with ferro em brasa. Mas agora você possui a arma final contra o silêncio.'
    ],
    choices: [
      { text: 'Sair rapidamente para o Grande Salão.', nextId: 'explore_hub' },
      { text: 'Roubar mais partituras arriscadamente.', nextId: 'gallery_greed' },
    ]
  },

  gallery_greed: {
    id: 'gallery_greed',
    sanityChange: -25,
    text: [
      'Movido por ambição perigosa, você tenta pegar outras partituras do pedestal.',
      'Mas elas estão presas por fios invisíveis. Ao puxá-las, um alarme sonoro ensurdecedor explode.',
      'O {|Colecionador|} se volta instantaneamente. Seus dedos se fecham ao redor do seu tornozelo with força esmagadora.',
      'Você consegue se soltar deixando pele para trás, mas foge with nova compreensão: a ganância tem preço.'
    ],
    choices: [
      { text: 'Fugir sangrando de volta ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  // ==========================================
  // ATO II: O CONFRONTO DO VAZIO
  // ==========================================

  spire_blocked: {
    id: 'spire_blocked',
    text: [
      'A escadaria monumental que ascende ao Norte es protegida por uma barreira translúcida de puro {|Vácuo Condensado|}.',
      'Você tenta gritar, mas qualquer som que tenta fazer es engolido antes de sair de sua garganta. Es como tentar respirar debaixo d\'água.',
      'Isolde materializa ao seu lado. "Elian, o Calamitas precisa de voz completa para romper isso. Sem as cordas da Agonia e da Traição, o vácuo vencerá."',
      'Você olha para o topo vertiginoso, onde as nuvens de trevas se condensam. Malakor está lá em cima, observando cada movimento.'
    ],
    choices: [
      { text: 'Tentar romper a barreira com as duas cordas.', nextId: 'spire_attempt', requiredItems: ['Corda da Agonia', 'Corda da Traição'] },
      { text: 'Voltar e procurar o que ainda falta.', nextId: 'explore_hub' },
      { text: 'Estudar a barreira mais detalhedamente.', nextId: 'spire_study' },
    ]
  },

  spire_study: {
    id: 'spire_study',
    text: [
      'Você observa a barreira with atenção meticulosa. Ela não es sólida — pulsa levemente, como se respirasse.',
      'Percebe que es feita de todas as últimas palavras não ditas daqueles que Malakor silenciou.',
      'Para atravessá-la, você precisará ter algo mais forte que o silêncio: uma canção completa.'
    ],
    choices: [
      { text: 'Retornar ao Grande Salão.', nextId: 'explore_hub' },
    ]
  },

  spire_attempt: {
    id: 'spire_attempt',
    journalEntry: {
      id: 'barrier_broken',
      title: 'A Barreira Quebrada',
      category: 'progress',
      text: [
        'Rompi a barreira de vácuo com duas cordas.',
        'O som foi uma lâmina que cortou o impossível.',
        'O caminho para Malakor está aberto. Não há mais volta.'
      ],
    },
    text: [
      'Você instala a {|Corda da Agonia|} e a {|Corda da Traição|} no Calamitas. O violino vibra with poder contido.',
      'Você puxa o arco with toda a força de sua alma. O som que emerge es uma {|Lâmina de Ruído Puro|} que rasga o vácuo como se fosse tecido podre.',
      'A barreira se estilhaça em milhões de cacos de vidro negro. Um túnel de ar respirável se abre.',
      'O caminho para o trono de Malakor está aberto. Não há mais volta. Apenas para frente.'
    ],
    choices: [
      { text: 'Subir para o confronto final.', nextId: 'spire_ascent' },
      { text: 'Parar para respirar e rezar por Isolde.', nextId: 'spire_prayer' },
    ]
  },

  spire_prayer: {
    id: 'spire_prayer',
    sanityChange: +10,
    text: [
      'Você se ajoelha por um momento, segurando o Calamitas contra o peito.',
      '"Isolde, se você pode me ouvir... dê-me força."',
      'Um calor suave flui através do violino. Você sente que ela ouviu.'
    ],
    choices: [
      { text: 'Subir with determinação renovada.', nextId: 'spire_ascent' },
    ]
  },

  spire_ascent: {
    id: 'spire_ascent',
    text: [
      'Você sobe a escadaria de vidro negro. Cada passo ressoa por toda a catedral.',
      'Você vê a transformação dele: de homem que amava música demais, para aquele que decidiu destruí-la.',
      'O ar fica tão fino que você mal consegue respirar. Finalmente, você emerge no topo.'
    ],
    choices: [
      { text: 'Enfrentar Malakor.', nextId: 'spire_final' },
    ]
  },

  // ==========================================
  // ATO III: A SINFONIA FINAL
  // ==========================================

  spire_final: {
    id: 'spire_final',
    glyph: React.createElement(VoidGlyph),
    journalEntry: {
      id: 'malakor_confrontation',
      title: 'O Rei do Silêncio',
      category: 'characters',
      text: [
        'Finalmente enfrentei Malakor.',
        'Ele não tem boca — apenas uma cicatriz onde a voz existiu.',
        'Isolde está presa em uma jaula de notas quebradas.',
        'Ele ofereceu a última corda. Agora devo escolher.'
      ],
    },
    text: [
      'Malakor está sentado em um trono majestoso feito de {|Gelo Vivo e Sombras|}.',
      'Ele não tem boca. No lugar, há apenas uma cicatriz perfeitamente horizontal. Ao lado dele, suspensa em uma jaula etérea, está a alma de Isolde.',
      'A voz de Malakor ressoa em seu crânio: "Você reconstruiu o instrumento do sofrimento. O som es o pai de todas as mentiras. Por que insiste em restaurar a dor?"',
      'Ele estende uma mão pálida. A última corda — o {|Sopro do Vazio|} — flutua na sua direção, brilhando with uma luz branca.',
      '"Tome-a. Complete seu instrumento. Toque sua última canção. Depois descobriremos... quem estava certo."'
    ],
    choices: [
      { text: 'Tocar a "Sinfonia da Vingança Sangrenta".', nextId: 'end_vengeance' },
      { text: 'Usar o "Acorde Proibido" para destruir tudo.', nextId: 'end_chaos', requiredItem: 'Acorde Proibido' },
      { text: 'Tocar uma melodia de "Perdão e Reconciliação".', nextId: 'end_forgiveness' },
      { text: 'Oferecer sua vida para libertar Isolde.', nextId: 'end_sacrifice' },
      { text: 'Entregar o violino e aceitar o silêncio eterno.', nextId: 'end_submission' },
      { text: 'Dialogar with Malakor antes de decidir.', nextId: 'malakor_dialogue' },
    ]
  },

  malakor_dialogue: {
    id: 'malakor_dialogue',
    text: [
      '"Por que fez isso with sua própria filha?" você pergunta.',
      'Malakor olha para Isolde with remorso. "Porque ela era a última a acreditar na mentira. Tive que mostrar a ela que até a música mais bela termina em silêncio."',
      '"Mas você me trouxe um dilema, Elian. Agora devo decidir o que fazer with você."'
    ],
    choices: [
      { text: 'Atacar with a sinfonia de vingança.', nextId: 'end_vengeance' },
      { text: 'Oferecer perdão impossível.', nextId: 'end_forgiveness' },
      { text: 'Usar o acorde proibido.', nextId: 'end_chaos', requiredItem: 'Acorde Proibido' },
    ]
  },

  // --- FINAIS ---

  end_vengeance: {
    id: 'end_vengeance',
    isEnding: true,
    sanityChange: -100,
    text: [
      'Você toca with um ódio que transcende mortalidade. A música incendeia a realidade.',
      'O Rei do Silêncio explode em um grito primordial que devolve o som ao mundo... mas es um som de agonia eterna.',
      'Você se tornou o novo carrasco. Sua música será a trilha sonora de um reino em ruínas.',
      '',
      'FINAL ALCANÇADO: {|O AVATAR DA DISCÓRDIA|}'
    ],
    choices: []
  },

  end_forgiveness: {
    id: 'end_forgiveness',
    isEnding: true,
    text: [
      'A melodia es suave como chuva de verão. Malakor abaixa a guarda e solta um suspiro de alívio que dura mil anos.',
      'A catedral se transforma em pétalas de flores. Você desperta em um prado ensolarado with Isolde viva ao seu lado.',
      'O silêncio agora es apenas uma pausa necessária entre duas notas de alegria.',
      '',
      'FINAL ALCANÇADO: {|O RECOMEÇO MORTAL|}'
    ],
    choices: []
  },

  end_sacrifice: {
    id: 'end_sacrifice',
    isEnding: true,
    sanityChange: -100,
    text: [
      'Você enfia o arco em seu próprio peito. Seu sangue flui pelas cordas, tornando-as carne viva.',
      'Isolde es puxada de volta para a realidade, mas você desaparece na madeira do instrumento.',
      'Ela agora viaja pelo mundo tocando o violino que contém sua alma. Uma união perfeita e uma separação eterna.',
      '',
      'FINAL ALCANÇADO: {|A CANÇÃO DO ETERNO SACRIFÍCIO|}'
    ],
    choices: []
  },

  end_chaos: {
    id: 'end_chaos',
    isEnding: true,
    sanityChange: -100,
    text: [
      'Você toca o {|Acorde Proibido|}. A própria lógica da criação se desfaz.',
      'Tudo torna-se uma única massa de vibração descontrolada. Não há mais silêncio, nem música, nem história.',
      'Apenas o {|Caos Primal|}, onde tudo es um e nada existe verdadeiramente.',
      '',
      'FINAL ALCANÇADO: {|O DELÍRIO DIVINO|}'
    ],
    choices: []
  },

  end_submission: {
    id: 'end_submission',
    isEnding: true,
    text: [
      'Você entrega o {|Calamitas|} para Malakor. Ele o esmaga sob seus pés.',
      'O Rei apaga todas as suas memórias de música, cor e de Isolde.',
      'Você agora vaga pela catedral como um dos cortesãos mudos por toda a eternidade.',
      '',
      'FINAL ALCANÇADO: {|O ESCRAVO DO VÁCUO|}'
    ],
    choices: []
  }
};
