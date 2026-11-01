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
