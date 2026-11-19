# Vice City After Hours

**Um guia visual interativo de Leonida, inspirado em GTA VI.** O passeio começa ao pôr do sol em Ocean Drive. Ligue a Vice FM e siga das fachadas de néon de Vice City até as águas claras de Leonida Keys e os canais de Grassrivers.

![Ilustração de Ocean Drive ao pôr do sol, com um carro esportivo em primeiro plano e palmeiras ao longo da avenida](assets/imagens/ocean-drive.webp)

**HTML semântico · CSS · JavaScript puro · Ícones Lucide**

[Explorar o projeto](#explorar-o-projeto) · [Executar localmente](#executar-localmente) · [Personalizar](#personalizar) · [Publicar](#publicar)

## Explorar o projeto

| Experiência | O que você pode fazer |
| --- | --- |
| **Paisagens** | Alterne entre Ocean Drive, Leonida Keys e Grassrivers usando as setas. No desktop, o cenário reage suavemente ao movimento do mouse. |
| **Guia de destinos** | Abra um dos três cartões para ler sobre o local. Cada destino traz um detalhe para procurar na ilustração, como o rastro da lancha nos Keys. |
| **Vice FM · 98.6** | Escolha entre *Neon na pista*, *Maré baixa* e *Asfalto quente*. A faixa escolhida toca em loop enquanto você explora. O som começa quando você clica para ouvir. |
| **Cartões-postais** | Amplie cinco ilustrações e percorra a galeria pelas setas da tela, pelo teclado ou deslizando o dedo no celular. |

O cabeçalho acompanha a rolagem, indica a seção visível e reúne os links em um menu no celular. A barra de progresso mostra quanto da página já foi percorrido. Os efeitos respeitam a preferência de movimento reduzido do dispositivo.

## Executar localmente

O site é estático. As imagens, músicas, fontes e a biblioteca de ícones acompanham o código.

1. Extraia o ZIP, caso tenha baixado o projeto compactado.
2. Abra a pasta que contém `index.html` no VS Code ou no Cursor.
3. Abra `index.html` no navegador. Ao editar um arquivo, salve e recarregue a página.

## Personalizar

| Para alterar | Onde editar |
| --- | --- |
| Título da aba, menu, chamadas, cartões e rodapé | [index.html](index.html) |
| Paleta em `:root`, fontes e foco do teclado | [css/base.css](css/base.css) |
| Aparência da abertura, rádio, galeria e janelas dos destinos | [css/componentes.css](css/componentes.css) |
| Layout em telas menores e movimento reduzido | [css/responsivo.css](css/responsivo.css) |
| Legendas, descrições de destinos, paisagens e lista de faixas | [js/conteudo.js](js/conteudo.js) |
| Movimento do mouse, efeitos de rolagem e menu mobile | [js/navegacao.js](js/navegacao.js) |
| Abertura dos cartões, navegação por teclado e gestos da galeria | [js/galeria.js](js/galeria.js) |
| Reprodução, pausa, próxima faixa e volume inicial | [js/radio.js](js/radio.js) |
| Funções compartilhadas e inicialização dos ícones Lucide | [js/utilitarios.js](js/utilitarios.js) |

## Publicar

Envie `index.html` e as pastas `css/`, `js/`, `assets/`, `vendor/` e `licencas/` para o mesmo diretório da hospedagem. Se a publicação for feita a partir de um repositório Git, selecione como origem a pasta que contém `index.html`. O projeto dispensa instalação de pacotes e etapa de build.

No endereço publicado, abra um destino, amplie um cartão-postal e reproduza uma faixa. Se um recurso falhar, confira o caminho e o uso de maiúsculas e minúsculas no nome do arquivo.

---

Projeto de fã independente, sem afiliação com a Rockstar Games. As fontes WOFF estão em [assets/fontes](assets/fontes/). Consulte os [avisos das fontes](licencas/) e a [licença dos ícones Lucide](vendor/lucide/LICENSE.txt).
