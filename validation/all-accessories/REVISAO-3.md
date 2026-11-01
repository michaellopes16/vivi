# Revisão 3 — chapéus e itens de pescoço

Foram reobservados os centros, alturas e larguras dos 12 itens A07–A18 nas 16 espécies: 192 encaixes. As medidas estão em `fits.json` e as regiões de proteção em `scripts/accessory-ear-polygons.cjs`.

Mudanças: correção de deslocamentos laterais; apoio dos itens de pescoço junto à gola R07; chapéus posicionados acima dos olhos; substituição das máscaras retangulares por contornos poligonais de orelhas/chifres. A base original permanece imóvel. Os óculos A01–A06 não tiveram o desenho alterado nesta rodada.

Ainda é uma revisão de protótipos. Conferir a anatomia, os pontos de apoio e o desenho das aberturas para as orelhas: a geometria não equivale à aprovação artística. Não publicado no app.

## Preview

Execute `node serve-preview.cjs` nesta pasta e abra `http://127.0.0.1:8094/review/index.html`. Os controles de galeria ficam na própria página. “Usar combinação” aplica óculos, chapéu, item de pescoço e R07 na prévia. As camadas de visualização são PNGs transparentes; os SVGs originais ficam preservados e são usados na exportação SVG composta.

Os comentários feitos por essa página são salvos no navegador e em `reviews/<personagem>.json` pelo servidor local. O assistente pode ler esses arquivos. Notas antigas em outro endereço/origem do navegador precisam ser exportadas em JSON; não são copiadas automaticamente. Notas não são publicadas nem enviadas ao Firebase.

## Definição

O personagem é raster, com a definição dos originais. O SVG composto incorpora essa base raster e mantém os acessórios vetoriais. Ele não é um personagem totalmente vetorizado, e aumentar o tamanho do PNG não recupera detalhes da base.
