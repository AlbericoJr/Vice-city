'use strict';

const photos = [
  {
    id: 'ocean-drive',
    title: 'Última luz em Ocean Drive',
    alt: 'Esportivo escuro em uma avenida de palmeiras com um sol laranja no horizonte.'
  },
  {
    id: 'posto-praia',
    title: 'Posto de praia',
    alt: 'Posto salva-vidas rosa e turquesa sobre a areia, com o mar ao fundo.'
  },
  {
    id: 'art-deco',
    title: 'Néon na fachada',
    alt: 'Hotel art déco iluminado em tons de rosa e turquesa entre palmeiras.'
  },
  {
    id: 'leonida-keys',
    title: 'Entre as ilhas',
    alt: 'Lancha cortando a água clara entre trapiches e casas de madeira.'
  },
  {
    id: 'grassrivers',
    title: 'À margem do pântano',
    alt: 'Jacaré à beira de um canal sombreado por raízes e árvores.'
  }
];
const destinations = [
  {
    photo: 2,
    name: 'Vice City',
    kind: 'METRÓPOLE',
    text: 'O último raio de sol ainda bate nos hotéis quando o néon começa a acender. No caminho entre a orla e os prédios art déco, o rosa das fachadas se mistura ao azul do fim de tarde.',
    tip: 'Acompanhe as faixas de luz que desenham a curva do hotel.'
  },
  {
    photo: 3,
    name: 'Leonida Keys',
    kind: 'ARQUIPÉLAGO',
    text: 'Nos Keys, a rua termina em um trapiche. As casas se debruçam sobre a água clara, e o rastro de uma lancha desenha o caminho entre as ilhas.',
    tip: 'Procure a curva branca que a lancha deixou na água.'
  },
  {
    photo: 4,
    name: 'Grassrivers',
    kind: 'PÂNTANO',
    text: 'Longe do brilho da avenida, a luz atravessa as raízes e se espalha pelo canal. Um jacaré permanece quase imóvel na margem enquanto a água reflete o céu cor de cobre.',
    tip: 'Observe o contorno do jacaré na margem direita.'
  }
];

const scenes = [
  {
    photo: 0,
    location: 'Ocean Drive, Vice City'
  },
  {
    photo: 3,
    location: 'Litoral, Leonida Keys'
  },
  {
    photo: 4,
    location: 'Canais de Grassrivers'
  }
];

const tracks = [
  {
    title: 'Neon na pista',
    file: 'neon'
  },
  {
    title: 'Maré baixa',
    file: 'mare'
  },
  {
    title: 'Asfalto quente',
    file: 'asfalto'
  }
];
