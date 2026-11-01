# Roupas dos 16 personagens — estudos para revisão

Este catálogo pertence à branch `feature/avatar-wardrobe-validation`. Não altera a versão pública do Vivi. A disponibilidade exata de cada combinação está em `catalogue-manifest.json`; um espaço no catálogo não significa que a peça foi gerada ou aprovada.

Resultado deste lote: **222 de 224 combinações disponíveis**. Faltam coelho R04 (recusa do serviço de imagem) e capivara R12 (limite de uso do serviço). Nenhuma das duas foi substituída por outra peça. O conjunto ainda requer aprovação artística e ajustes de acabamento antes da integração no editor.

Abra `review/index.html` e escolha um personagem ou uma roupa. As páginas individuais permitem alternar entre a base e a composição, testar cores no tecido, adicionar os óculos de estudo, escrever observações e exportar uma revisão JSON. As decisões ficam apenas neste navegador; exporte o JSON para preservá-las.

## Escopo

São 16 personagens e 14 modelos de roupa, totalizando 224 combinações esperadas. R07 reaproveita o primeiro estudo de encaixe de cada animal. As demais adaptações são estudos novos, exceto o conjunto da Vivi já produzido anteriormente. Aprovações anteriores não são transferidas automaticamente para outra espécie ou modelo.

- R01 camiseta; R02 gola V; R03 listrada; R04 polo; R05 camisa.
- R06 jaqueta jeans; R07 casaco casual; R08 moletom com capuz; R09 moletom amplo.
- R10 cardigã; R11 blazer; R12 regata; R13 parte superior de terno; R14 jaqueta de couro.

Pássaro, coruja, dragão e tatu usam adaptações sem mangas ou painéis frontais para preservar asas e carapaça. São variantes anatômicas explícitas, ainda sujeitas à revisão visual.

## Arquivos e composição

Cada base, camada e máscara mantém o canvas de 1024 × 1024 e a origem (0, 0). A ordem usada é base original → roupa → óculos opcionais. A roupa já exclui as áreas protegidas do rosto, patas e demais partes que precisam permanecer à frente. Não se deve centralizar ou redimensionar cada camada separadamente.

`assets/<personagem>/Rxx-layer.png` contém a roupa; `Rxx-mask.png` identifica apenas o tecido recolorível. Camiseta interna, listras claras, gravata e ferragens não devem receber o mesmo tingimento. `Rxx-preview.png` é uma composição para inspeção; não substitui as camadas editáveis.

As imagens-base continuam sendo os originais aprovados, que são rasterizados. Um canvas de 1024 px não acrescenta detalhes à ilustração original. Não se trata de uma vetorização nem de um conjunto final aprovado.

As edições geradas para extração ficam em `sources`, com os pedidos em `prompts`. A cor de calibração dessas edições é intencional: ela permite separar o tecido antes de aplicar a cor de apresentação. Não use a edição de calibração diretamente no aplicativo.

## Conferência

Inspecione gola, mangas, punhos, cintura e encontro com asas/carapaça. Alterne base/roupa: olhos, pose, cauda, orelhas e escala precisam permanecer imóveis. Verifique também a composição no tamanho usado no app, cores claras/escuras e combinações com óculos.

As verificações automáticas conferem dimensões, integridade das bases, limites das máscaras e preservação dos pixels fora da roupa. Elas não substituem a aprovação artística. A página de revisão é local; não salva no Firebase nem publica assets. A validação interativa em navegador não foi executada nesta sessão porque o controle de navegador está desativado.
