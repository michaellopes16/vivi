# Validação de roupas da Vivi — lote R01–R04

Primeiro lote para aprovação, ainda não aplicado no app. Casaco R07 e óculos A02 já aprovados no ciclo anterior.

As quatro peças foram geradas individualmente com image_gen a partir da mesma base e referência do casaco aprovado. Foram extraídas apenas as regiões de roupa, recompostas sobre a imagem original com origem fixa (0,0), canvas 1024×1024, sem trocar a base. A extração por máscara é provisória para revisão e pode exigir acabamento nos contornos antes da integração final. R01 camiseta sálvia, R02 gola V terracota, R03 listrada creme/verde e R04 polo azul-marinho.

Prancha: prancha-R01-R04.png. Arquivos individuais: Rxx-vivi.png; camadas: Rxx-camada.png; fontes geradas: Rxx-edicao.png. checks-R01-R04.json registra a igualdade dos pixels fora de cada peça com a base original. A linha menor usa 192×192 px e não é uma captura do aplicativo.

Prompt comum: editar somente a roupa na Vivi original, preservar escala, pose, expressão, cauda e membros, sem acessórios, fundo transparente 1024×1024, formas simples e cores sólidas com sombras discretas. Peças: camiseta básica sálvia, gola V terracota, listrada creme/verde com manga 3/4 e polo azul-marinho de manga curta.

Ainda pendentes: R05, R06, R08–R14 e acessórios exceto A02. Validar novas peças e combinações antes de expandir para as outras espécies.
