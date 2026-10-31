# Sprite sheet da Vivi

Asset: `assets/vivi-actions-sheet.png`, PNG RGBA transparente de 1774 × 887, grade regular de **8 colunas × 4 linhas**. As posições são calculadas proporcionalmente, sem arredondar o PNG para uma grade diferente.

| Linha | Ação | Poses | FPS |
| --- | --- | --- | --- |
| 0 | Saudar, piscar, acenar; cauda e lenço acompanham | 8, com pausas na sequência | 6 |
| 1 | Abaixar, impulsionar, saltar com braços erguidos e pousar | 8 | 10 |
| 2 | Cabeça/orelhas abaixam, mãos se juntam, olhos e cauda mudam | 8 | 5 |
| 3 | Cruzar braços, alternar passos e reagir com determinação | 8 | 7 |

`sprite-config.js` define as sequências. `Mascot.js` recorta a célula correspondente com um viewport e percorre quadros, sem transformar o desenho inteiro para fingir animação. Redução de movimento fixa uma pose; AppState pausa em segundo plano.

Asset criado com **ImageGen integrado**, usando a Vivi original como referência, e salvo no repositório. O prompt está em `assets/vivi-actions-prompt.txt`.
