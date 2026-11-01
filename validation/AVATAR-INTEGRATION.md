# Integração do editor de avatares

Roupas e acessórios usam os encaixes individuais da rodada de revisão. As categorias estão ligadas ao compositor compartilhado do perfil/ranking. Miniaturas e prévia usam a mesma composição, com IDs persistidos no perfil e cores por roupa. Coelho R04 e capivara R12 continuam indisponíveis; não foram substituídos por outra peça.

O cavalo recebeu novo ajuste: chapéus 30 px à direita e itens de pescoço 30 px acima no canvas registrado. Os 16 corpos receberam descontaminação das bordas. Originais preservados; os arquivos tratados são derivados.

## Verificação

- Suíte de domínio, expressões, cores, persistência, originais e contornos passou.
- 16 composições com roupas/acessórios renderizadas em fundo escuro.
- Máscaras dos chapéus com limites explícitos de 1024 × 1024 para evitar desaparecimento no canvas do app.
- Logo SVG sem imagem raster, PNG 1024 com alpha transparente, geração repetível corrigida.
- Exportação web e Android (JavaScript sem bytecode) concluídas em ambiente local com dependências instaladas.

Na validação inicial não houve instalação/teste funcional no aparelho nem deploy; o estado da publicação 1.4.0 está registrado abaixo. O controle de navegador estava desativado; testes interativos do app final não foram executados. O preview local de revisão é um artefato separado.

## Limite de qualidade

Os acessórios são vetoriais; os corpos permanecem raster com cerca de 141–281 px de largura nas fontes originais. Limpar halos não recupera detalhes inexistentes. O SVG composto contém raster incorporado; não deve ser anunciado como personagem totalmente vetorizado ou em alta definição. Uma solução definitiva de nitidez exige fontes de maior definição ou vetorização artística fiel, ainda não realizada.

O bundle inicial de aproximadamente 32 MB foi reduzido para 5,41 MB na versão 1.4.0, separando os PNGs do catálogo. O tempo de abertura ainda precisa ser medido em aparelho real. Esta integração não constitui uma aprovação artística automática dos estudos.

## Atualização 1.4.0 (2026-11-01)

- Catálogo de roupas externalizado em 444 PNGs carregados pelo Expo Asset; metadados de 27,8 MB para 936 KB. Bundle web: aproximadamente 5,41 MB.
- `npm test` passou, incluindo 16 espécies, composição, cores, expressões e checks de notificação idempotentes.
- Firebase: regras publicadas; FCM habilitado. Testes reais locais e no endpoint Vercel passaram com duas contas temporárias em cada execução, removidas ao final: autenticação, adesão idempotente, cutucada com amizade mútua/intervalo e pódio de 180 diamantes creditado uma única vez.
- Produção web: https://viva-rouge-delta.vercel.app/ — deploy dpl_CrCHd8e6oz56YsJiYvCwtcUGSBKc, READY. HTTP 200; cron sem credencial retorna 401.
- Navegador automatizado indisponível nas configurações do Work. Não houve teste visual interativo nesta rodada. ADB sem dispositivos; entrega FCM e ações na notificação ainda exigem teste no aparelho.
- A resolução raster original dos personagens continua sendo um limite conhecido e não foi apresentada como arte vetorial em alta definição.


## Publicação 1.4.1

Cards de foto/mosaico agora têm imagens até as bordas e marca/mensagem sobrepostas. Vercel: dpl_BNDMbr9SUnJbrGNpmbAGCnK9Ev7k, READY. APK 1.4.1, código 11, arm64 gerado com bundle e 445 assets. A etapa final de lint foi omitida no pacote de teste após erro de escrita do relatório; não declarar lint release aprovado. Instalação tentada: ADB sem dispositivo. Galeria/câmera/notificações e compartilhamento precisam de conferência física.

## Integração AdMob 1.5.0 — 01/11/2026

- IDs corrigidos conforme a captura do painel (três premiados e banner do ranking).
- SDK 15.7.0 compilado para Android/Expo 54. APK arm64, versionCode 12, gerado com anúncios oficiais de TESTE, sem crédito real. Assinatura verificada pelo apksigner. SHA256: 8306C2FD679B96BBC896F02C7D8FE16DE7C1EE9FF266B0A11582442BC2A078FC.
- Oferta após 3,2 s da comemoração; anúncios voluntários nas recompensas e no bloqueio. Banner no final do ranking, oculto se largura da tela menor que 360 para evitar corte do formato 320px. Web não importa SDK nativo.
- Suíte completa passou. Testes ECDSA, adulteração, repetição, concorrência, limite diário e preservação de XP passaram. API publicada testada com duas contas temporárias removidas: adStatus indica desativado e adStart não libera créditos; regressões de competições/cutucadas passaram.
- Callback SSV publicado; chamadas sem assinatura retornam 400 por projeto. Campos personalizados vazios permitem verificação assinada do painel sem crédito.
- Falta confirmar SSV no painel e testar exibição/consentimento em aparelho. Instalação tentada: ADB sem dispositivos. Os IDs reais não estão ativos no APK de teste. Relatório final de lint continua com limitação Windows documentada; empacotamento omite lintVitalRelease.

## 1.5.1 — retorno do teste no aparelho

O usuário confirmou a publicação da mensagem UMP no AdMob em 01/11/2026. A propagação do painel e a nova tentativa de exibição ainda precisam ser confirmadas. Correção: erros de atualização de consentimento consultam canRequestAds antes de qualquer inicialização; nenhum anúncio é solicitado quando essa permissão é falsa. Mensagens de configuração não são expostas em inglês ao usuário. A comemoração passa a respeitar insets, altura máxima e rolagem. Testes de consentimento e recompensas passaram. Web publicada: dpl_JApwtRWV7C4pXvJVVS8gNP6L4vdL, READY.

## Build 1.6.0 — sons e ambiente dos anúncios

APK arm64 compilado, código 15, assinatura verificada. Os quatro WAVs originais foram encontrados dentro do APK por hash idêntico, mesmo com caminhos de recursos otimizados; os nomes raw/vivi_* permanecem disponíveis. SHA256 APK: 811485DE069E79097B3542FF568F33AB4CBD34E3E9CAC4421A2A286FAF0D0989. Instalação tentada: ADB sem dispositivos. Não há teste de reprodução no aparelho ainda.

Web/servidor publicado: dpl_3f3foxwfJRiRwUfF4SJMDbNr7Ukf, READY. Som de cutucada escolhido por soundVersion do token, preservando compatibilidade de versões anteriores. A notificação fixa continua silenciosa. Anúncios de teste continuam com falha JavascriptEngine no aparelho do usuário, inclusive em dados móveis; o novo APK inclui o provedor/versão WebView em Detalhes do teste. Causa e resolução não confirmadas. A consulta é local e não envia diagnósticos automaticamente.
