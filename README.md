# Viva — um dia de cada vez

React Native + Expo para hábitos e ofensivas. Web em Vercel e Sites; Firebase Authentication e Firestore Standard em São Paulo para contas e dados privados.

## Executar

`npm ci`, depois `npm run web`. `npm run build` exporta a web em `dist`. `npm run android` requer Android Studio, SDK e Java. O Google Sign-In nativo exige um build próprio; não funciona dentro do Expo Go.

## Contas e nuvem

Cadastro mínimo por e-mail/senha, login Google e recuperação de senha. Senhas e tokens Google não ficam no documento de hábitos. Cada UID tem documento privado em `users/{uid}/app/state` e cache separado. Listeners sincronizam dispositivos; revisões transacionais detectam conflitos para evitar sobrescrita silenciosa. A interface distingue salvamento na nuvem, alterações pendentes e modo local.

A introdução de objetivos aparece uma vez por conta e personaliza a rotina inicial. O modo “Conhecer o Viva neste dispositivo” continua local. A rotina anterior só é importada para uma conta se o usuário marcar essa opção na introdução.

`firebase.public.json` contém configuração pública cliente e OAuth Web, não uma chave administrativa. Nunca adicione credenciais de serviço, tokens administrativos ou keystores ao cliente ou ao Git.

## Atividades e Vivi

Atividades com horários, quantidades, 16 ícones e checks. Dia completo rende 30 cristais e, a cada sete dias de ofensiva, mais 100. Um bloqueio custa 100 e protege um dia incompleto sem aumentar o contador. Sem bloqueio, a sequência reinicia. O saldo antigo foi preservado.

A Vivi usa um **sprite sheet real de 32 poses**, com movimentos nos membros, orelhas, cauda e rosto. O player troca quadros em vez de transformar um único desenho. Veja [SPRITES.md](SPRITES.md). Comemoração central e confetes aparecem ao concluir o dia. O cartão para compartilhar é PNG 1080 × 1350 com contador real. As animações respeitam redução de movimento.

Na web, favicon e imagens de notificação acompanham o humor. No Android, o launcher continua com ícone fixo; alertas usam expressões e cores. Google nativo precisa dos certificados SHA-1 de assinatura cadastrados.

## Firebase e regras

Projeto `viva-rotina-31out26`, banco Standard `(default)`, região `southamerica-east1`, free tier confirmado. E-mail/senha e Google ativados. Ao adicionar um domínio, atualize a lista real de domínios autorizados do Firebase Auth; a CLI usada não aplicou essa lista a partir de `firebase.json`. Use o alias estável Vercel, não o endereço aleatório de cada deploy, para Google Sign-In.

Passaram 24 verificações reais com contas fictícias descartáveis: cadastro, leitura/gravação, bloqueio de acesso anônimo, isolamento entre contas e rejeição de proprietários, revisões, campos, tipos, tamanhos e timestamps inválidos. Isso não é uma auditoria completa.

I've set up prototype Security Rules to keep the data in Firestore safe. They are designed to be secure for private, UID-scoped app data with bounded payloads, immutable ownership, server timestamps, and revision checks. However, you should review and verify them before broadly sharing your app. If you'd like, I can help you harden these rules.

Os hábitos ficam em JSON privado limitado a 262144 caracteres. As regras protegem a propriedade e a estrutura do documento; não verificam se a pessoa realmente realizou as atividades. Rankings e participantes continuam demonstrativos.

## Validar e publicar

`node checks.cjs`, `node mascot-checks.cjs` e `npm run build`.

Siga [README-GOOGLE-PLAY.md](README-GOOGLE-PLAY.md) para gerar APK/AAB, configurar assinatura/SHA-1 e preparar a ficha da loja. A publicação web não comprova geração de AAB nem testes em aparelho. iOS ainda não foi validado.

