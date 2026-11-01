# Acessórios — estudos de encaixe para os 16 personagens

Abra `review/index.html`. Cada personagem tem 18 opções (seis óculos, seis chapéus e seis itens de pescoço), pranchas sem roupa e com casaco R07 e testes de combinações. As páginas permitem combinar um item por categoria, alternar a base, escrever observações e exportar a revisão JSON.

Este lote adapta os **SVGs editáveis existentes**. Não são novas imagens geradas nem uma nova versão dos personagens. A prancha ilustrada aprovada continua sendo a direção visual; a fidelidade desses protótipos a ela ainda precisa de aprovação artística. Nenhuma peça foi adicionada ao editor público.

A primeira inspeção marcou **102 encaixes para ajuste**: os 96 chapéus/copas/máscaras e os seis itens de pescoço do leão. Os outros 185 estudos aguardam revisão visual; apenas a geometria de A02 da Vivi já tinha aprovação anterior. Isso é resultado do teste, não um conjunto de 288 peças prontas para publicar. Consulte `artistic-review-findings.json` e `visual-review-notes.md`.

Cada arquivo conserva canvas de 1024 × 1024, origem (0,0) e base original. Os óculos usam as pupilas medidas na imagem real; em capivara, tatu e cavalo a proposta mantém uma lente visível na orientação de perfil. Chapéus usam largura, centro e altura anotados individualmente. As abas têm máscara para preservar orelhas/chifres, sem redesenhar a base nem duplicar sua transparência. Os itens de pescoço usam pontos e escalas distintos por animal.

## Limites importantes

- Os protótipos não são assets finais aprovados. Conferir proporções, ponte e hastes dos óculos, apoio dos chapéus e encontro com pescoço e roupa.
- No leão, os itens de pescoço ficam abaixo da juba; no sapo, chapéus são estreitos entre os olhos salientes. Essas propostas anatômicas precisam de revisão específica.
- A02 da Vivi conserva a geometria aprovada anteriormente. Essa aprovação não é transferida para outras peças ou espécies.
- As pranchas com roupa usam R07. Também há seis combinações de três acessórios com esse casaco por espécie. Não foi testado todo o produto cartesiano de roupas e acessórios.
- As bases são rasterizadas e conservam os limites de definição dos originais. Os acessórios novos deste lote são vetoriais.
- Os testes verificam hashes, dimensões, cortes no canvas e pixels fora da peça. Não substituem a aprovação visual.
- O controle de navegador está desativado nesta sessão. O HTML/JavaScript foi verificado por parser, mas a interação em navegador precisa ser conferida.

`fits.json` registra os encaixes observados. `manifest.json` registra arquivos, camadas, variantes e estado de revisão. `integrity-report.json` e `combination-report.json` registram as verificações automáticas. As anotações das páginas ficam apenas no navegador até exportar o JSON; não são enviadas à nuvem.

O conjunto de roupas anterior continua com duas pendências de geração (coelho R04 e capivara R12). Este trabalho não as marca como concluídas.
