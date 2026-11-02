# Hospedagem gratuita na Netlify

Migração preparada, ainda não publicada. O endereço atual e os APKs existentes
continuam usando a Vercel até a validação do novo servidor.

## Estrutura

- Expo exporta a web para `dist`; `netlify.toml` configura o build e as rotas.
- `/api/game` e `/api/admob-ssv` executam os mesmos handlers usados atualmente.
- O adaptador preserva a query original assinada pelo Google, sem reconstruí-la.
- Firebase Authentication, Firestore e FCM continuam no projeto existente.
- `settle-weekly` executa diariamente às 06:10 UTC (03:10 em São Paulo).
  A plataforma limita funções agendadas a 30 segundos. A apuração é idempotente;
  acompanhar duração e falhas antes de ampliar a base de participantes.

## Configuração privada no painel

Selecionar o plano **Free**, sem contratar recargas ou complementos pagos.
Cadastrar apenas no ambiente das funções:

- `FIREBASE_SERVER_CREDENTIAL`: credencial JSON da conta de serviço dedicada.
  Nunca colocar em Git, `public`, `dist` ou variável `EXPO_PUBLIC_*`.
- `ADMOB_REWARDS_ENABLED=false` durante a validação inicial.
- `CRON_SECRET`: segredo para proteger a rota legada de apuração HTTP.

A função agendada não recebe esse segredo por URL: chama a rotina internamente.
Usar dependências Node 22 e o arquivo de lock do projeto.

## Validação e troca de endereço

1. Publicar primeiro como preview e conferir web, arquivos de privacidade,
   `app-ads.txt`, autenticação e respostas das duas APIs.
2. Autorizar o domínio definitivo em Firebase Authentication.
3. Validar login, contas isoladas, sincronização, ranking, cutucadas e prêmios.
4. Alterar e verificar a URL SSV nos três blocos premiados do AdMob para
   `https://DOMINIO-NETLIFY/api/admob-ssv`.
5. Configurar `EXPO_PUBLIC_GAME_API_URL=https://DOMINIO-NETLIFY` ao gerar o APK.
   A web usa rotas relativas. APKs antigos precisam ser atualizados.
6. Habilitar recompensas reais somente depois de validar callbacks assinados,
   consentimento e o aparelho. Builds de teste não creditam diamantes.
7. Desativar a tarefa agendada antiga só após confirmar a nova publicação.

## Limites

O plano Free atual tem 300 créditos por mês compartilhados entre publicações,
tráfego e processamento. Ao esgotar, os projetos pausam até a renovação.
Isso também interrompe APIs usadas pelo Android: monitorar o consumo no painel.
O Firebase continua sujeito às próprias cotas gratuitas.

Referências: https://www.netlify.com/pricing/ e
https://docs.netlify.com/build/functions/scheduled-functions/.

Teste local da adaptação: `node netlify-checks.cjs`, com dependências instaladas.
