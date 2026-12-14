# Site da IASD Nova Porto Velho

Site estático (HTML, CSS e JavaScript), pronto para hospedar de graça no GitHub Pages.

## Páginas
- index.html: Início (foto do topo, horários, caminhos de atendimento, próximas programações, boletim, perguntas frequentes, material grátis, história, igreja no mundo, voluntários)
- boletim.html: Boletim digital da semana
- programacoes.html: Calendário de programações com filtro por departamento
- oracao.html: Pedido de oração e visita
- quem-somos.html: Nossa história em linha do tempo com fotos antigas
- contato.html: Endereço, canais, imprensa e voluntariado

## Onde editar
Quase tudo fica em **js/dados.js**: horários, contatos, programações, avisos do boletim, perguntas e história.
O que está entre [COLCHETES] aparece destacado em amarelo no site até ser preenchido.

## Fotos
Coloque as fotos na pasta imagens/ e escreva o caminho em js/dados.js
(ex.: fotoTopo: "imagens/fachada.jpg"). Fotos antigas: imagens/fotos-antigas/.

## Pedidos de oração e mensagens
O formulário da página oracao.html envia para uma planilha do Google na conta da igreja.
Depois de criar o formulário do Google, preencha googleForm em js/dados.js.
O site não usa WhatsApp.

## Páginas de evento (compartilhar no WhatsApp)
- Sempre que mudar PROGRAMACOES em js/dados.js, rode: `node ferramentas/gerar-eventos.js`
- Isso recria a pasta eventos/ com uma página por evento, com a arte que aparece na prévia do link.
- `siteUrl` em js/dados.js precisa ter o endereço do site no ar (https://adventistasnovaportovelho.github.io), senão a imagem não aparece no WhatsApp.
- Cada evento pode ter `descricao` (texto da página; a primeira frase aparece no cartão) e `convite` (mensagem que vai junto ao tocar em Compartilhar, sem aparecer na página). Sem `convite`, vão só o nome, a data e o local. `regional: true` marca eventos fora da igreja.
