# Vivi: prova de encaixe v1

Base original preservada em vivi-base-1024.png e SVG, canvas 1024×1024 transparente. Transformação registrada em base-transform.json; pontos observados na base em anchors-vivi.json, ainda propostos.

vivi-casaco-prova-gerada.png é a edição gerada pela ferramenta image_gen. vivi-casaco-prova-1024.png é a apresentação no canvas de revisão. A geração reinterpreta pixels fora da roupa; portanto esta prova NÃO passou o requisito de base pixel a pixel imutável. Não substituir a base do app nem usar a imagem vestida como nova base.

Aprovar primeiro o desenho e o encaixe do casaco. Depois preparar somente a roupa em camadas alinhadas à base original, mantendo patas à frente e todos os canvases na mesma origem. Óculos, quatro combinações e teste de alternância ficam para a etapa seguinte. Nenhuma alteração foi publicada no app nesta etapa.

Ferramenta: image_gen, edição com referência local e transparência. Prompt: adicionar somente casaco casual verde-escuro aberto e camiseta creme sobre a própria base; preservar canvas, escala, pose, expressão, cauda e membros; ilustração plana, formas simples e sombras discretas, sem acessórios, tecido realista ou detalhes excessivos.

## Progresso após aprovação do casaco

Casaco aprovado pelo usuário. Separados camiseta, casaco e patas dianteiras, todos em canvas 1024×1024. Os óculos são um novo SVG desenhado nos olhos da base real, ainda sujeitos a aprovação. Não foi usada a personagem regenerada como base da composição.

Arquivos 01-base, 02-casaco, 03-oculos e 04-casaco-oculos disponíveis em PNG e SVG. composition.json registra ordem, hashes e aprovações. Comparação da composição renderizada: 966.660 pixels fora das camadas idênticos à composição sem peças. Isso valida imobilidade fora das regiões cobertas, não substitui revisão de anatomia/encaixe.

Abra validacao-vivi.html para alternar as combinações, ver fundos claro/escuro e tamanhos 1024, 600, 192 e 44 px. Arquivo autônomo, sem acesso à nuvem. Prancha estática: vivi-quatro-combinacoes.png. Ainda não integrado/publicado no aplicativo: aguardando aprovação dos óculos e da composição final. Nenhuma outra espécie alterada.
