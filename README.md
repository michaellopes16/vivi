# Viva

Aplicativo de hábitos em React Native + Expo, com exportação web para Sites e Vercel. Vivi, a raposinha feita com componentes React Native, é a mascote original.

## Executar

`npm ci`, depois `npm run web` ou `npm start`. Para gerar Android localmente: `npm run android` (requer Android Studio, SDK e Java). `npm run build` exporta o web em `dist`. O Android não foi compilado nem testado em dispositivo nesta entrega.

## Funcionalidades

- Atividades com quantidade, horário, check, remoção e compartilhamento.
- Histórico local, ofensiva diária e virada de dia pelo fuso do dispositivo.
- 30 cristais por dia completo e mais 100 a cada sete dias de ofensiva.
- Bloqueio custa 100 cristais. Um bloqueio protege um dia incompleto automaticamente; sem bloqueio a ofensiva reinicia. Dias protegidos não aumentam o contador.
- Criação e participação em desafios locais; convites por compartilhamento de texto.
- Ranking semanal com perfis fictícios explicitamente identificados. XP do usuário baseado na semana atual.
- Lembretes locais no Android mediante permissão. Na web requer permissão e app aberto; não há Web Push em segundo plano.

## Limites desta primeira versão

Dados são persistidos via AsyncStorage no dispositivo/navegador. Não há servidor, autenticação, sincronização entre pessoas/dispositivos, validação de resultados nem ranking competitivo real. Os perfis demonstrativos não são contas externas. Compartilhar abre a interface do sistema ou copia texto, sem publicar automaticamente em redes sociais. Desafios compartilhados não sincronizam os participantes. Editar horários existentes e rotinas específicas por dia da semana ainda não foi implementado.

Próxima etapa: backend com autenticação e grupos, convites com links, ranking semanal calculado no servidor, push web e build Android em dispositivo. A base Expo permite futura versão iOS, ainda não validada.

## Versionamento e publicação

Git gerenciado com repositório de origem do Sites. Manifesto em `.openai/hosting.json`. Configuração Vercel em `vercel.json`; a versão web é uma exportação estática.

O audit do npm identifica avisos na árvore de ferramentas Expo/Metro. A tentativa de correção compatível não eliminou os alertas; mudanças de SDK precisam de nova validação Android.

## Vivi e compartilhamento

A Vivi agora usa o mesmo desenho vetorial em todas as telas e artes. Os estados são animada (balanço suave), comemoração (pulos, braços levantados e confetes), preocupada (depois das 21h com ofensiva ativa e atividades pendentes), e brava com o relógio (depois das 23h). As animações respeitam a preferência de reduzir movimento do sistema.

Concluir o dia abre a comemoração uma vez, sem repeti-la ao recarregar. Toque na Vivi após concluir para rever. O cartão compartilhável é PNG 1080 × 1350, com contador e data reais. Na web, prepare a imagem e toque novamente para compartilhar; sem Web Share de arquivos, use o download. No Android, usa captura de view e a folha de compartilhamento do sistema, ainda sem teste em aparelho.

A criação de atividades inclui 16 ícones. Toque no ícone de uma atividade existente para alterá-lo.

O bloqueio de ofensiva mantém o saldo antigo de gelos, sem perda de dados. O novo símbolo é uma chama azul dentro de um cristal congelado.

Na web, o favicon e as imagens de notificações acompanham o humor. No Android, o ícone instalado é a Vivi animada estática; a troca automática do launcher e do pequeno ícone de notificação ainda não está implementada. Os alertas locais usam expressões no título e cores por humor, com cancelamento após completar o dia. Não há execução de animação dentro das notificações.

Validação: `node checks.cjs` e `node mascot-checks.cjs`. Opcionalmente passe um PNG gerado como argumento ao segundo comando para verificar suas dimensões. Os assets de ícone podem ser regenerados com `node scripts/generate-mascot-assets.cjs`.
