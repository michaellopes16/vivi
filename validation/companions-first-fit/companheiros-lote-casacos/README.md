# Primeira adaptação dos companheiros

Este lote reúne os15companheiros da Vivi:11casacos e4coletes, mais15protótipos de óculos adaptados ao rosto. É uma primeira peça por personagem, não o catálogo completo de14roupas/18acessórios de cada espécie. Tudo está pendente de aprovação de encaixe e desenho; nada foi aplicado ao app público.

Abra index.html no navegador. A página é autônoma, sem servidor ou conta. Permite escolher o animal, alternar sem peças/só roupa/só óculos/ambos, testar cores da roupa, registrar observações e baixar o resumo JSON. As decisões ficam no armazenamento local e não alteram o perfil na nuvem.

## Pranchas

- prancha-15-companheiros.png: primeira roupa de cada espécie.
- prancha-15-combinacoes.png: roupa e óculos.
- comparacao-original-estudo.png: base e estudo lado a lado.
- quatro-combinacoes-lote-1.png a lote-5.png: quatro estados por personagem.
- Arquivos individuais: id-base-1024.png, id-casaco-camada.png, id-tecido-mask.png, id-oculos-frente.svg, id-composicao.png, id-oculos.png, id-completo.png.

## Anatomia e composição

Cada roupa foi criada por edição da base específica com image_gen e referência do estilo aprovado da Vivi. São desenhos adaptados, não uma peça da raposa redimensionada. Somente a peça extraída é recomposta sobre a base original; rosto, proporção e pose não são substituídos pela personagem que a geração possa ter reinterpretado.

Todas as camadas usam canvas1024×1024, mesma origem(0,0). As bases são arquivos idênticos aos originais registrados. Patas, juba, crina, asas e carapaça foram preservadas retirando os pixels da peça onde essas regiões precisam aparecer. Isso evita duplicar a opacidade dos contornos da base.

Pássaro, coruja e dragão usam coletes sem mangas, mantendo asas livres. O tatu usa colete frontal, preservando a carapaça. Os óculos foram desenhados como protótipos SVG com pupilas detectadas nos pixels reais da base, dentro das regiões observadas por espécie. Capivara, tatu e cavalo têm propostas de perfil com lente visível e hastes; isso precisa de revisão e não significa que os óculos já estejam liberados para essas espécies no app.

## Conferir antes de aprovar

Gola e extensão das mangas; limites da camisa interna; punhos e partes originais à frente; pequena exposição de pelagem junto a costuras/lapelas (especialmente Sol); comprimento das mangas do Gael; passagem das hastes atrás de pelos/orelhas; ponte dos óculos no sapo e nos animais de perfil. Estes pontos são revisão de encaixe, não defeitos validados como resolvidos.

A fonte dos animais permanece raster de resolução limitada. Não há alegação de vetorização integral ou de nova arte de alta resolução.

## Verificação

validation-report.json:15espécies com canvas, máscaras e composição verificados. Pixels fora das roupas preservados; pixels opacos fora dos óculos permanecem inalterados; nenhum arredondamento extra encontrado nas bordas transparentes do teste. Originais conferidos byte a byte. A página local teve sintaxe JavaScript validada, mas a interação no navegador/aparelho não foi executada nesta sessão, pois o controle de navegador está indisponível.

As aprovações continuam pendentes. Após validar estes encaixes básicos, adaptar as demais peças por anatomia, sem aplicar automaticamente o catálogo da Vivi a todas as espécies.
