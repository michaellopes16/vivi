# Editor de avatares — integração 1.2.0

## Arte original e composição

Os 16 animais são recortes exatos da prancha fornecida pelo usuário, sem redesenho dos personagens. `scripts/verify-avatar-originals.cjs` compara 472.596 pixels opacos com o arquivo fonte. A arte base permanece intacta; roupas, acessórios e expressões são camadas opcionais. Original/Sem remove essas camadas.

O formato é PNG com transparência composto em SVG, não uma vetorização da prancha. As máscaras de recoloração afetam regiões específicas, sem filtros globais. Cor principal/secundária não altera a roupa, os olhos ou os acessórios.

## Catálogo ativo

- 16 personagens originais.
- 14 roupas R01–R14, incluindo paletó social e jaqueta de couro.
- 18 acessórios A01–A18: seis óculos, seis chapéus e seis peças de pescoço.
- Expressões: Original, Sorriso, Concentrado e Piscada. São camadas locais nos olhos/sobrancelhas; não substituem o personagem inteiro.
- Cores e fundos discretos, Aleatório, Restaurar, Cancelar e Salvar.

As opções são filtradas por espécie e encaixe: asas/chifres limitam certas roupas e chapéus; poses de perfil não exibem óculos frontais. O tatu oferece regata para preservar a carapaça. O terno R13 já inclui camisa e gravata e não acumula outra peça no pescoço. Trocar de espécie remove itens incompatíveis e mantém os demais.

## Cor por roupa e persistência

`outfitColors` guarda `{R14: 'wine', R13: 'denim'}`, por IDs de peça e cor. Trocar de roupa e voltar recupera a cor anterior. Original remove a entrada daquele item e restaura a arte aprovada. Máscaras do tecido e uma camada de luminosidade preservam sombras e detalhes; ferragens, camisa e gravata do terno ficam fora da máscara de tecido.

A configuração é persistida no perfil pelo cache por UID e Firestore, incluindo expressão, roupa, cores e acessórios. Regras validam IDs, o mapa limitado a 14 peças, cores e combinações por espécie. Configurações antigas são migradas para IDs novos.

## Arquivos

- `lib/avatar-catalogue.cjs`: espécies e compatibilidade.
- `lib/avatar-items.cjs`: IDs e nomes dos itens aprovados.
- `lib/avatar-fit.cjs`: posições por espécie no espaço 240 × 360.
- `lib/avatar-original-data.cjs`: recortes e máscaras dos animais.
- `lib/avatar-wearable-data.cjs`: itens aprovados separados, máscara de tecido e luminosidade.
- `lib/avatar-wear.cjs`: encaixe das roupas/acessórios e miniaturas dos itens.
- `lib/avatar-face-samples.cjs` e `avatar-expressions.cjs`: cores locais e expressões.
- `lib/avatar-composer.cjs`: composição comum usada na prévia, perfil e ranking.
- `assets/avatar/approved`: pranchas aprovadas, preservadas como fonte.

## Gerar e testar

Após `npm ci`, use `node scripts/extract-avatar-originals.cjs`, `node scripts/extract-avatar-wearables.cjs` e `node scripts/generate-avatar-assets.cjs`. Os recortes de roupas são preparados com transparência e resolução limitada, mantendo as fontes aprovadas. Mudanças nas fontes exigem nova revisão dos pontos de encaixe.

`npm test` valida domínio, temas, IDs, 500 combinações, compatibilidade, cores por peça, persistência e fidelidade da arte original. A integração Firestore foi verificada com contas temporárias removidas ao final.

## Interface e limites de verificação

Prévia lateral no desktop e compacta no celular; opções com rolagem independente; foco/teclado na web; ações fora da rolagem e área segura do sistema. Claro/escuro preservados.

Foram revisadas pranchas renderizadas pelo compositor para roupas, óculos, chapéus e expressões nas 16 espécies. Ainda falta validação interativa no aparelho e no navegador: o ADB não detectou o celular e o controle do navegador local está desativado no Work.
