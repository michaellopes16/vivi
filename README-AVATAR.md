# Avatar público — versão 1.3.0

A versão pública oferece os 16 personagens originais, recoloração regional, sete expressões e seis fundos. Roupas e acessórios não são renderizados nem oferecidos no editor, mesmo para perfis antigos; os campos de configuração legados continuam aceitos para preservar dados e compatibilidade.

Expressões: Original, Sorriso, Concentrado, Piscada, Alegre, Curioso e Sonolento. Fundos: Liso, Halo suave, Contorno, Colinas, Ondas e Noite. As três cenas são vetoriais e não dependem de imagens externas. A cor de base pode ser escolhida; Noite usa uma paleta própria escura para preservar o cenário.

A composição é compartilhada por prévia, perfil e ranking. A arte original não foi redesenhada. São PNGs com composição SVG, sem vetorização da fonte.

`npm test` inclui testes de domínio, temas, preservação dos pixels da fonte, sete expressões renderizadas nas 16 espécies e verificação de ausência de peças em perfis legados. As novas escolhas também foram verificadas no Firestore com conta descartável.

## Desenvolvimento de roupas

O trabalho anterior está preservado na branch local `feature/avatar-wardrobe-validation`, com worktree separado em `work/avatar-wardrobe-branch`. Inclui o casaco e óculos aprovados, as provas R01–R04 e o código de composição em validação. R01–R04 têm aprovação visual, mas ainda exigem acabamento de máscaras. Demais peças e espécies continuam pendentes.

Continuar nesse worktree e levar para main somente após todas as validações solicitadas. A branch contém o editor anterior; ao integrar futuramente, aplicar os componentes de roupas sobre a main atual, preservando as novas expressões e fundos. Não restaurar o App inteiro por cima da versão pública. Não há remoto Git independente configurado neste checkout; ver estado de sincronização Sites no relatório de validação.

## Limites

Prévias são renderizações do compositor, não capturas de sessão interativa. Validação no aparelho e no navegador permanece pendente. AdMob continua pendente de cadastro e integração.

## Correção 1.3.1 — recoloração

A máscara de cor principal excluía tons claros pouco saturados e produzia manchas da pelagem original. Faixas de identificação ampliadas, com tratamento específico do coelho. Regiões principal/secundária agora são mutuamente exclusivas também para lobo e guaxinim. Amostras das camadas de expressão regeneradas a partir das máscaras corrigidas; campos dos olhos/sobrancelhas do coelho vinculados à pelagem.

A mesma composição e os mesmos assets são usados em web e Android: o defeito existia em ambos, embora menos evidente em tamanho pequeno. `recolor-checks.cjs` valida pixels de regressão, ausência de sobreposição e transparência nas 16 espécies. Arte original sem alteração; nenhuma regra de nuvem mudou. Pranchas em resolução grande e pequena são renderizações, sem confirmação interativa no aparelho.

## Correção 1.3.2 — contornos e pequenas falhas

O aplicativo agora usa derivados de apresentação em `lib/avatar-clean-data.cjs`, gerados por `node scripts/clean-avatar-edges.cjs`. Os 16 originais continuam intactos em avatar-original-data.cjs e assets/avatar/originals.

Tratamento determinístico: fechamento e mediana das máscaras para eliminar pequenas brechas; transições suaves de opacidade; remoção de contaminação do fundo creme nos pixels de contorno; preservação das dimensões, origem e pontos de encaixe. Máscaras ficam limitadas à silhueta e áreas escuras dos detalhes são preservadas. Não há geração de outro personagem nem filtros globais de recoloração.

A limpeza reduz serrilhado e pontilhado. Não é vetorização nem reconstrução de detalhes: a prancha fornecida continua sendo uma fonte raster de resolução limitada. A ampliação extrema tem esse limite; não se deve descrever os derivados como uma arte vetorial ou uma nova ilustração de alta resolução.

`edge-checks.cjs` verifica antialias real, máscaras suaves, limite de silhueta e estabilidade de dimensão/origem nas 16 espécies. Revisão em fundos escuros e tamanhos grandes/pequenos disponível em outputs/recolor-validation-16.png; comparação dos exemplos em outputs/avatar-edge-comparison.png. Renderizações do mesmo compositor usado por web/Android, não capturas de execução no aparelho.

## Correção 1.3.3 — contornos e tatu

A experiência com vetorização automática integral foi rejeitada por perder detalhes; não está no pacote público. A composição usa a arte raster original tratada no interior, com contornos e máscaras SVG traçados em curvas. Não se trata de uma ilustração inteiramente vetorial ou reconstruída em alta resolução.

O tatu tem agora uma região clara anatômica contínua, em vez de seleção por brilho que confundia manchas das orelhas e da testa com o focinho. Sua máscara primária é a silhueta menos essa região. Expressão do tatu vinculada à pelagem; contraste dos traços calculado pela cor selecionada. Os 16 personagens usam os contornos comuns. `scripts/prepare-avatar-contours.cjs` regenera os dados; `contour-checks.cjs` verifica a composição.

## Desenvolvimento: primeiros encaixes dos companheiros

Na branch feature/avatar-wardrobe-validation, validation/companions-first-fit reúne15estudos iniciais de roupa e óculos. As bases são imutáveis; camadas por espécie em1024×1024, com máscaras e áreas frontais de preservação. O laboratório local permite quatro combinações, cores da roupa e notas/decisões exportáveis. Esse material não reativa roupas no app público e não representa o catálogo completo adaptado.
