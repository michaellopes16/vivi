# Integração do editor de avatares

Roupas e acessórios usam os encaixes individuais da rodada de revisão. As categorias estão ligadas ao compositor compartilhado do perfil/ranking. Miniaturas e prévia usam a mesma composição, com IDs persistidos no perfil e cores por roupa. Coelho R04 e capivara R12 continuam indisponíveis; não foram substituídos por outra peça.

O cavalo recebeu novo ajuste: chapéus 30 px à direita e itens de pescoço 30 px acima no canvas registrado. Os 16 corpos receberam descontaminação das bordas. Originais preservados; os arquivos tratados são derivados.

## Verificação

- Suíte de domínio, expressões, cores, persistência, originais e contornos passou.
- 16 composições com roupas/acessórios renderizadas em fundo escuro.
- Máscaras dos chapéus com limites explícitos de 1024 × 1024 para evitar desaparecimento no canvas do app.
- Logo SVG sem imagem raster, PNG 1024 com alpha transparente, geração repetível corrigida.
- Exportação web e Android (JavaScript sem bytecode) concluídas em ambiente local com dependências instaladas.

Não houve instalação/teste funcional no aparelho nesta rodada nem novo deploy online. O controle de navegador estava desativado; testes interativos do app final não foram executados. O preview local de revisão é um artefato separado.

## Limite de qualidade

Os acessórios são vetoriais; os corpos permanecem raster com cerca de 141–281 px de largura nas fontes originais. Limpar halos não recupera detalhes inexistentes. O SVG composto contém raster incorporado; não deve ser anunciado como personagem totalmente vetorizado ou em alta definição. Uma solução definitiva de nitidez exige fontes de maior definição ou vetorização artística fiel, ainda não realizada.

O bundle gerado contém aproximadamente 32 MB de JavaScript, pois incorpora o catálogo em base64. Antes do lançamento em produção, separar o carregamento dos assets e verificar o tempo de abertura em aparelho real. Esta integração não constitui uma aprovação artística automática dos estudos.
