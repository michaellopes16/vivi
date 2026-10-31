# Viva

Aplicativo de hábitos em React Native + Expo, com exportação web para Sites e Vercel. Vivi, a raposinha feita com componentes React Native, é a mascote original.

## Executar

`npm ci`, depois `npm run web` ou `npm start`. Para gerar Android localmente: `npm run android` (requer Android Studio, SDK e Java). `npm run build` exporta o web em `dist`. O Android não foi compilado nem testado em dispositivo nesta entrega.

## Funcionalidades

- Atividades com quantidade, horário, check, remoção e compartilhamento.
- Histórico local, ofensiva diária e virada de dia pelo fuso do dispositivo.
- 30 cristais por dia completo e mais 100 a cada sete dias de ofensiva.
- Gelo custa 100 cristais. Um gelo protege um dia incompleto automaticamente; sem gelo a ofensiva reinicia. Dias protegidos não aumentam o contador.
- Criação e participação em desafios locais; convites por compartilhamento de texto.
- Ranking semanal com perfis fictícios explicitamente identificados. XP do usuário baseado na semana atual.
- Lembretes locais no Android mediante permissão. Na web requer permissão e app aberto; não há Web Push em segundo plano.

## Limites desta primeira versão

Dados são persistidos via AsyncStorage no dispositivo/navegador. Não há servidor, autenticação, sincronização entre pessoas/dispositivos, validação de resultados nem ranking competitivo real. Os perfis demonstrativos não são contas externas. Compartilhar abre a interface do sistema ou copia texto, sem publicar automaticamente em redes sociais. Desafios compartilhados não sincronizam os participantes. Editar horários existentes e rotinas específicas por dia da semana ainda não foi implementado.

Próxima etapa: backend com autenticação e grupos, convites com links, ranking semanal calculado no servidor, push web e build Android em dispositivo. A base Expo permite futura versão iOS, ainda não validada.

## Versionamento e publicação

Git gerenciado com repositório de origem do Sites. Manifesto em `.openai/hosting.json`. Configuração Vercel em `vercel.json`; a versão web é uma exportação estática.

O audit do npm identifica avisos na árvore de ferramentas Expo/Metro. Atualizações compatíveis foram aplicadas; mudanças de SDK precisam de nova validação Android.
