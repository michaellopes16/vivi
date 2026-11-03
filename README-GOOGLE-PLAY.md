# Publicar o Vivi na Google Play

Guia revisado em 03/11/2026. A publicação web na Netlify não gera o aplicativo Android: para a loja, gere um **Android App Bundle assinado (`.aab`)**. O perfil `preview` gera um `.apk` apenas para instalar e testar. Este guia não afirma que um AAB já foi compilado ou aprovado pela Google Play.

## 1. Arquivos do projeto

| Arquivo | Finalidade |
| --- | --- |
| `app.json` e `app.config.js` | Nome, pacote Android, ícone e plugins nativos |
| `eas.json` | Perfis APK de teste e AAB de produção |
| `firebase.public.json` | Configuração pública do app Firebase; não é uma chave administrativa |
| `firebase.json`, `firestore.rules`, `firestore.indexes.json` | Provedores de acesso e banco privado por UID |
| `google-services.json` | Configuração Android baixada do Firebase; arquivo ignorado pelo Git |
| `assets/vivi-face-icon.png` | Ícone fonte de 1024 × 1024 |
| `assets/play/icon-512.png` | Ícone da ficha da loja, 512 × 512 |
| `assets/play/feature-1024x500.png` | Arte de destaque, 1024 × 500 |
| `assets/vivi-actions-sheet.png` e `sprite-config.js` | Sprite sheet de 32 poses e sequências de animação |

Os assets de marca podem ser gerados novamente com `node scripts/generate-brand-assets.cjs`. O sprite sheet original foi gerado com o ImageGen a partir da Vivi, com quatro linhas de oito poses e fundo transparente. Não substitua o sprite sheet por um ícone estático.

## 2. Preparar as contas e o ambiente

Você precisa de uma conta Expo e uma conta de desenvolvedor Google Play Console habilitada. A conta Google Play e eventuais condições/custos da loja são separados do plano gratuito Firebase.

Na pasta do aplicativo:

```powershell
npm ci
npx expo-doctor
npx eas-cli@latest login
npx eas-cli@latest init
```

O `eas init` associa o projeto à sua conta Expo e preenche o `extra.eas.projectId`. Revise o proprietário e mantenha esse identificador para as próximas versões. Não invente um projectId.

O pacote atual é `com.viva.rotina`. Verifique sua disponibilidade antes da primeira publicação. Depois que o app estiver na loja, mantenha o mesmo pacote para publicar atualizações.

O SDK Expo 54 usa Android API 36. Em 31/10/2026, a regra de envio de apps novos/atualizações é API 36 ou superior. Confira o nível efetivo no AAB e as exigências da loja na data do envio. Fontes: [Expo SDK 54](https://expo.dev/blog/expo-sdk-upgrade-guide), [requisitos de API da Google Play](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en).

## 3. Firebase e login Google no Android

O projeto Firebase do Vivi é `viva-rotina-31out26`. O banco Standard `(default)` fica em `southamerica-east1` (São Paulo). Nunca configure o banco em modo de teste com leitura pública.

Faça login e obtenha a configuração do aplicativo Android:

```powershell
npx -y firebase-tools@latest login
npx -y firebase-tools@latest apps:list --project viva-rotina-31out26
```

Se ainda não houver um app Android com o pacote correto:

```powershell
npx -y firebase-tools@latest apps:create ANDROID "Vivi Android" --package-name com.viva.rotina --project viva-rotina-31out26
```

Copie o **appId Android retornado** e baixe sua configuração:

```powershell
npx -y firebase-tools@latest apps:sdkconfig ANDROID 1:887075617190:android:60cb6f2c9dc15e2b3b3767 --project viva-rotina-31out26 --out google-services.json
```

`1:887075617190:android:60cb6f2c9dc15e2b3b3767` é o appId real do Android neste projeto, não o nome do pacote. `app.config.js` inclui o arquivo no build quando ele está presente. Não coloque uma chave de conta de serviço neste arquivo.

### Certificados SHA-1

Login Google em Android precisa do pacote e dos certificados de assinatura corretos. Consulte a assinatura do EAS:

```powershell
npx eas-cli@latest credentials --platform android
```

Cadastre o SHA-1 da assinatura de teste/upload no app Android Firebase:

```powershell
npx -y firebase-tools@latest apps:android:sha:create 1:887075617190:android:60cb6f2c9dc15e2b3b3767 SEU_SHA1 --project viva-rotina-31out26
```

Ao habilitar **Play App Signing**, cadastre também o SHA-1 do certificado de assinatura da Google Play, disponível no Play Console. Essa assinatura pode ser diferente da chave de upload. Depois baixe novamente `google-services.json` e refaça o build.

O login nativo usa `@react-native-google-signin/google-signin`. O `googleWebClientId` em `firebase.public.json` ou `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` deve ser o cliente OAuth **Web** do mesmo projeto. Não use o clientId Android como webClientId. Não inclua o client secret no aplicativo. Esse módulo exige um build nativo e não funciona dentro do Expo Go.

Fonte: [Google authentication no Expo](https://docs.expo.dev/guides/google-authentication/).

## 4. Gerar APK para testar em aparelho

```powershell
npx eas-cli@latest build --platform android --profile preview
```

Permita que o EAS gerencie a keystore se você ainda não tiver uma chave. Guarde cópia segura da chave e das informações de recuperação; não as adicione ao Git. Baixe o APK pelo link retornado pelo EAS e instale no aparelho.

Teste cadastro, login/sair/trocar usuário, Google, recuperação de senha, objetivos aparecendo uma vez por conta, sincronização entre dois aparelhos, uso offline e retorno da conexão, notificações e animações com a opção de reduzir movimento do Android.

### Instalar o APK por USB no Windows

Ative a depuração USB, conecte com um cabo de dados e aceite a autorização do computador na tela do celular. Confira `adb devices -l`: o estado deve ser `device`, e não `unauthorized` ou `offline`.

Depois de baixar o APK gerado pelo perfil `preview`, execute na pasta do projeto:

```powershell
.\scripts\install-android.ps1 -Apk 'C:\caminho\vivi-preview.apk' -Launch
```

Se houver vários aparelhos, acrescente `-Serial 'SERIAL_DO_APARELHO'`. O script usa atualização com `adb install -r` e não desinstala uma versão existente. Em caso de assinatura incompatível, a instalação falha: preserve os dados e resolva a assinatura antes de substituir o app. Um bundle JavaScript exportado pelo Expo não é um APK instalável.

## 5. Gerar o AAB da loja

```powershell
npx eas-cli@latest build --platform android --profile production
```

Baixe o `.aab` no link do build. O perfil de produção usa `app-bundle` e incrementa o versionCode remotamente. Não tente enviar um APK de preview como o bundle de publicação. Confira a versão e o pacote antes de cada envio.

Fontes: [build Android de produção](https://docs.expo.dev/tutorial/eas/android-production-build/), [EAS Submit Android](https://docs.expo.dev/submit/android/).

## 6. Preparar a ficha da Google Play

No Play Console, crie o app e configure:

- Nome “Vivi”, idioma, categoria e endereço de suporte do responsável.
- Ícone 512 × 512, arte 1024 × 500 e capturas **reais do Android**. Os arquivos de marca estão em `assets/play/`; as capturas precisam ser obtidas no aparelho ou emulador testado.
- Política de privacidade pública e formulário Segurança dos dados coerentes com Firebase Auth, e-mail/Google e histórico de hábitos.
- Classificação indicativa, público-alvo, declaração de anúncios e instruções de acesso para revisão quando solicitadas.
- Caminho de exclusão de conta dentro do app e um endereço web para solicitar exclusão. A existência de login implica essa exigência da loja; não declare uma funcionalidade que ainda não tiver sido validada.
- Descrição fiel: hábitos, ofensivas, bloqueios, cristais e sincronização. Rankings usam perfis reais e pontuação autorrelatada; não anuncie competição com prevenção de fraude ou premiação em dinheiro.

Fontes: [exclusão de conta](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en-EN), [Segurança dos dados](https://support.google.com/googleplay/android-developer/answer/10787469).

## 7. Enviar primeiro para testes

O primeiro AAB normalmente deve ser enviado manualmente pelo Play Console, na faixa de teste interno. Depois você pode configurar uma conta de serviço com as permissões necessárias para o EAS Submit. Armazene a chave dessa conta fora do repositório e configure-a no EAS; ela não faz parte do app cliente.

```powershell
npx eas-cli@latest submit --platform android --profile production --latest
```

O perfil fornecido usa teste **interno** e release **rascunho**, para revisão antes de liberar. Não muda automaticamente para produção. Fonte: [primeiro envio manual](https://docs.expo.dev/submit/android-manual/).

Contas pessoais Google Play criadas após 13/11/2023 precisam, conforme a regra consultada em 31/10/2026, de teste fechado com pelo menos 12 testadores inscritos continuamente por 14 dias antes de solicitar acesso à produção. Consulte as condições aplicáveis à sua conta: [requisitos de testes](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en).

## 8. Estado desta entrega

O código, os perfis de build e este procedimento estão preparados. A geração de um AAB, a validação em aparelho, o cadastro dos certificados finais de assinatura e a aprovação da loja são etapas próprias; não são comprovadas pela publicação web. Não habilite cobrança/Blaze apenas para usar Auth e o banco deste projeto: acompanhe os limites gratuitos e avalie qualquer mudança de plano antes de aceitá-la.

O arquivo `.easignore` inclui o `google-services.json` no upload nativo, embora o Git o ignore. Ele é configuração pública cliente; mantenha chaves administrativas e arquivos de assinatura fora desse upload. Os provedores e domínios web já foram configurados; a assinatura Android final ainda precisa ser cadastrada e testada.

## Responsável, política e exclusão

Responsável: Michael Lopes Bastos. Suporte público: onerdnordestino@gmail.com. Política web: https://vivi-rotina.netlify.app/privacidade.html. Exclusão de conta: https://vivi-rotina.netlify.app/excluir-conta.html. O fluxo autenticado está no Perfil; exige confirmação de acesso e bloqueia recriação por outro dispositivo. Declare esses comportamentos na ficha e valide novamente o formulário Segurança dos dados antes de enviar.

## Validação específica do APK

O pacote Android permanece `com.viva.rotina` para conservar a identidade no Firebase. O nome visível agora é Vivi. O certificado do APK local de teste usa a keystore de desenvolvimento; não o use como assinatura de publicação. O SHA-1 de teste foi cadastrado no Firebase. Os certificados finais de upload e Play App Signing precisam ser cadastrados separadamente.

Teste no Android: quatro humores no launcher, apenas um ícone visível, próximo hábito na barra, fechamento manual, economia de bateria e reinicialização, permissão de câmera/galeria/notificações, foto local persistente, compartilhamento individual e mosaico, sincronização entre contas, recuperação de ofensiva, seguir/deixar de seguir e cutucadas. Fotos de outros aparelhos não são apagadas remotamente.

## Atualização nativa 1.4.0

`versionCode` 10. Reinstale o APK para disponibilizar o receiver corrigido, a ação +1/Concluir e o ícone monocromático de notificações. Ative as notificações no perfil; o Android 13+ precisa autorizar `POST_NOTIFICATIONS`. Configure `google-services.json` para o pacote `com.viva.rotina`; notificações de amigos usam FCM direto pelo servidor Netlify. As credenciais administrativas nunca entram no APK. Entrega push e ações com o app fechado precisam de verificação física antes da loja. O Android pode permitir dispensa de notificações contínuas e atrasar alarmes sob restrição de bateria.

A versão web 1.4.0 está publicada. Isso não publica o APK na Google Play nem valida assinatura de produção. Continue usando AAB assinado e execute os testes fechados exigidos pela sua conta Play.

### Limite desta compilação Android

A compilação Kotlin/Java e a análise `lintVitalAnalyzeRelease` concluíram. O fluxo `assembleRelease` falhou ao gravar o relatório `lintVitalReportRelease` no Windows. O pacote de teste pode ser gerado a partir dos artefatos compilados com `:app:packageRelease -x :app:lintVitalRelease`, omitindo a etapa final de lint bloqueada pelo relatório; isto não significa que o relatório final de lint tenha passado. Corrigir esse impedimento e executar o fluxo completo antes da submissão à Play. O APK local usa a assinatura de desenvolvimento configurada no estágio, sem representar uma assinatura final da loja.


APK de teste 1.4.1 gerado em 01/11/2026, pacote com.viva.rotina, versionCode 11, arm64-v8a. Empacotamento concluído; instalação tentada, mas o ADB retornou no devices/emulators found. SHA-256: 770F4C47272C85F70DC13E68156BD766124DA2437FE6CD1E5C36BA42CFCA0D24. Não representa aprovação funcional em aparelho nem release final da Play.


## Anúncios Android (1.5.0, versionCode 12)

Novo SDK nativo requer reinstalar o APK. O modo padrão usa blocos oficiais de teste e não credita diamantes. Os quatro IDs reais estão preparados, mas sua utilização requer gerar outro build com EXPO_PUBLIC_ADMOB_LIVE=true, após verificar SSV, mensagens de consentimento e o fluxo em aparelho. No servidor, habilitar ADMOB_REWARDS_ENABLED=true somente após configurar os três blocos premiados com quantidade 10 e item Diamantes. Callback: https://vivi-rotina.netlify.app/api/admob-ssv . No teste de verificação do painel, deixar custom_data vazio: assinatura válida é confirmada sem crédito, enquanto o app real envia sessão autenticada.

Atualizar a declaração “Contém anúncios” e a seção Segurança dos dados da Google Play conforme os dados tratados pelo SDK AdMob. Configure app-ads.txt no site de desenvolvedor informado na ficha da loja, com a linha fornecida pelo AdMob. A privacidade foi atualizada e há controle UMP no perfil. iOS requer App ID próprio antes de qualquer build; não reutilizar o Android. A web não utiliza o SDK Android.

O empacotamento de teste mantém a limitação do relatório final de lint documentada acima; testes em aparelho e aprovação da Play/AdMob não foram substituídos por compilação.

Arquivo app-ads.txt preparado em https://vivi-rotina.netlify.app/app-ads.txt com o publisher ID informado. Use https://vivi-rotina.netlify.app como site do desenvolvedor na ficha da loja (ou publique a mesma linha no domínio escolhido). O Google precisa rastrear e reconhecer o vínculo; apenas hospedar o arquivo não significa verificação concluída.

## APK de diagnóstico 1.5.2

Pacote Android gerado com sucesso, versionCode 14, mantendo anúncios de teste. Exibe “Detalhes do teste” após erro do SDK de anúncio, preservando código/mensagem no próprio aparelho. Nenhum diagnóstico é enviado automaticamente. Correções de consentimento e limites/rolagem da comemoração incluídas. A causa do carregamento ainda depende do código retornado pelo aparelho. O relato do usuário confirmou publicação UMP e falha subsequente no carregamento; não há exibição confirmada de anúncios ainda. Relatório final de lint permanece com limitação Windows já documentada.

## Sons aprovados 1.6.0 (versionCode 15)

Os quatro WAVs iniciais foram empacotados em res/raw por expo-notifications. Reinstalar o APK para habilitar sons e canais novos. Mantenha o volume de notificações audível e os canais permitidos no Android para testar; o lembrete fixo continua silencioso. Na versão atual, ative lembretes no perfil para ouvir a confirmação Passinho, programe uma atividade para ouvir Boa hora e receba uma cutucada de uma conta amiga para ouvir Cutucada. Complete uma rotina para ouvir Chama acesa. Silencioso, vibrar, Não Perturbe e as escolhas dos canais prevalecem.

Diagnóstico de anúncios: o aparelho reportou internal-error / Unable to obtain a JavascriptEngine mesmo em outra conexão. O próximo diagnóstico adiciona a versão do Android e o provedor/versão WebView, sem envio automático. A entrega de anúncios permanece em validação e o modo de teste não concede diamantes. O manifesto não usa sharedUserId nem processo privilegiado. Não foi feita troca de Hermes ou atualização sem evidência de bibliotecas para tentar mascarar o erro.

## Preparação da primeira submissão — 03/11/2026

Textos de ficha e roteiro em docs/google-play. O APK 1.6.2 local usa assinatura de desenvolvimento e não deve ser enviado à loja. Gerar AAB com chave de upload dedicada, concluir lint e validar compatibilidade antes do envio. Nunca enviar a keystore debug. AAB final ainda não gerado. Definição de público etário e tipo de conta Play pendentes. Não preencher formulários declarando ausência de coleta/compartilhamento: há Firebase e AdMob.

Conta de desenvolvedor confirmada: pessoal (michaellb17@gmail.com). Público principal: adultos de 20 a 45 anos; usar a faixa adulta oferecida pelo formulário. Não confundir com a classificação indicativa IARC. A data de abertura da conta define a exigência de teste fechado.
