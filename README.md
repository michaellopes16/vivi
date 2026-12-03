# Vivi — um dia de cada vez

React Native + Expo para hábitos e ofensivas. Web e servidor na Netlify Free; Firebase Authentication e Firestore Standard em São Paulo para contas e dados privados.

## Executar

`npm ci`, depois `npm run web`. `npm run build` exporta a web em `dist`. `npm run android` requer Android Studio, SDK e Java. O Google Sign-In nativo exige um build próprio; não funciona dentro do Expo Go.

## Contas e nuvem

Cadastro mínimo por e-mail/senha, login Google e recuperação de senha. Senhas e tokens Google não ficam no documento de hábitos. Cada UID tem documento privado em `users/{uid}/app/state` e cache separado. Listeners sincronizam dispositivos; revisões transacionais detectam conflitos para evitar sobrescrita silenciosa. A interface distingue salvamento na nuvem, alterações pendentes e modo local.

A primeira tela é de entrar. O cadastro por e-mail pede senha e confirmação; a introdução pergunta nome e objetivos uma vez por conta. Contas novas começam sem saldo ou desafios fictícios. Ao concluir a introdução, recebem atividades iniciais baseadas nos objetivos escolhidos; Escolher depois mantém a rotina vazia. Rotinas já existentes são preservadas. A rotina anterior só é importada se o usuário escolher essa opção. O perfil guarda nome, nome público, descrição, avatar e preferências na nuvem.

Atividades é a tela principal. No celular, a barra inferior usa react-native-safe-area-context para respeitar a barra de navegação do sistema e oferece Atividades, Ranking e Recompensas; Mais reúne Amigos, Desafios e Meu progresso. O perfil abre somente pelos avatares do cabeçalho ou da barra lateral, sem ocupar uma aba. O editor usa os **16 personagens exatos da prancha fornecida pelo usuário**, com PNGs transparentes e composição SVG com máscaras regionais. Não são personagens redesenhados nem vetorizações. Seleção, cores, fundo, aleatório, restaurar, cancelar e salvar estão disponíveis. O editor integra 14 roupas, 18 acessórios e quatro expressões opcionais, com itens filtrados por espécie. A cor é salva separadamente por peça. A arte original do personagem é preservada como camada base. Veja [README-AVATAR.md](README-AVATAR.md).

Os temas claro/escuro são preservados. A saída da conta fica somente no perfil.

`firebase.public.json` contém configuração pública cliente e OAuth Web, não uma chave administrativa. Nunca adicione credenciais de serviço, tokens administrativos ou keystores ao cliente ou ao Git.

## Atividades e Vivi

Atividades com horários, quantidades, 16 ícones e checks. Metas múltiplas mostram contador, barra e confirmação temporária de cada check. O indicador de sincronização bem-sucedida saiu do cabeçalho; erros e conflitos continuam visíveis. A saída da conta fica somente no perfil. Dia completo rende 30 cristais e, a cada sete dias de ofensiva, mais 100. Um bloqueio custa 100 e protege um dia incompleto sem aumentar o contador. Sem bloqueio, a sequência reinicia. O saldo antigo foi preservado.

A Vivi usa um **sprite sheet real de 32 poses**, com recortes específicos nas oito poses da comemoração e margem de segurança para não cortar a personagem, movimentos nos membros, orelhas, cauda e rosto. O player troca quadros em vez de transformar um único desenho. Veja [SPRITES.md](SPRITES.md). Comemoração central e confetes aparecem ao concluir o dia. O cartão para compartilhar é PNG 1080 × 1350 com contador real. As animações respeitam redução de movimento.

Na web, favicon e imagens de notificação acompanham o humor. O módulo local `modules/vivi-native` implementa quatro aliases de launcher Android, lembrete contínuo com botão Fechar e alarmes locais para atualizar horário, próxima atividade e humor mesmo com a interface fechada. O plugin `plugins/with-vivi-android.js` registra os aliases e imagens. Para evitar fechamento da tela por launchers Android, mudanças do ícone ficam adiadas enquanto a atividade Android existir, inclusive quando uma câmera ou galeria externa estiver aberta; o humor dentro do app e nas notificações muda imediatamente. Atraso de 30 minutos deixa a Vivi preocupada; de duas horas, determinada; dia completo, satisfeita. O relógio usa o fuso salvo no perfil.

Alarmes são inexatos e podem ser atrasados pelo modo de economia de bateria. Android 14+ permite dispensar notificações contínuas com um gesto. O botão Fechar respeita a escolha até o próximo dia. No navegador, o lembrete depende do app aberto e do suporte a `requireInteraction`; há também um lembrete dentro da tela. Google nativo precisa dos certificados SHA-1 da assinatura do APK cadastrados.

Checks completos ficam desativados até a virada do dia. No dia seguinte, as mesmas atividades reaparecem desmarcadas e habilitadas; abrir, atualizar ou trocar de tela não reinicia a rotina.

## Amigos e desafios

Perfis públicos contêm apenas nome público, avatar, descrição e progresso; não incluem e-mail, hábitos ou fotos. É possível seguir e deixar de seguir pessoas reais. Cutucadas exigem seguimento mútuo, permissão do destinatário e intervalo mínimo de seis horas por par, imposto nas regras do banco. O destinatário vê as cutucadas na aba Amigos ao abrir o app; não há serviço de push remoto para cutucadas com o app fechado nesta versão.

Desafios compartilhados têm código de convite, duração e ranking dos participantes. A leitura do ranking exige participação. O ranking semanal geral/amigos usa até 100 perfis visíveis reais e reinicia na segunda-feira. As pontuações são autorrelatadas: não são adequadas para premiação financeira ou competição com prevenção de fraude.

## Fotos e compartilhamento local

Após concluir uma atividade, botões grandes e separados permitem tirar uma foto, escolher da galeria ou compartilhar. O fluxo registra localmente a tarefa/data antes de abrir a câmera e tenta recuperar o resultado se o Android recriar a tela. No Android, evita recompressão do bitmap na captura e mantém o limite de 15 MB. Trocas de atalho são bloqueadas durante a captura. Ainda é necessário validar o comportamento no aparelho real. Compartilhar gera um card PNG 1080 × 1350 com o texto da conquista e a raposinha no canto inferior esquerdo. Ao completar o dia, é possível escolher o card da Vivi ou um mosaico das fotos daquele dia.

Fotos e exportações não entram no Firestore nem em um serviço de armazenamento remoto. Web usa IndexedDB por UID/data/atividade; Android usa o diretório privado do app e desativa backup automático do Android. Exportações ficam locais e o compartilhamento só ocorre ao acionar o sistema de compartilhamento. Limpar dados do navegador ou desinstalar o app remove esses arquivos; use Baixar/Compartilhar para guardá-los fora do app.

## Anúncios

O AdMob ainda não foi cadastrado pelo responsável, portanto anúncios e recompensas por vídeo não estão ativos. Nenhum temporizador ou callback cliente concede cristais por um vídeo fictício. Para monetizar, ainda é necessário integrar e validar o SDK/consentimento e um backend de verificação SSV com App ID e unidade recompensada reais. Os cristais por hábitos continuam sendo parte do estado privado, sem valor monetário.

## Firebase e regras

Projeto `viva-rotina-31out26`, banco Standard `(default)`, região `southamerica-east1`, free tier confirmado. E-mail/senha e Google ativados. Ao adicionar um domínio, atualize a lista real de domínios autorizados do Firebase Auth; a CLI usada não aplicou essa lista a partir de `firebase.json`. Use o alias estável Vercel, não o endereço aleatório de cada deploy, para Google Sign-In.

Passaram 24 verificações reais com contas fictícias descartáveis: cadastro, leitura/gravação, bloqueio de acesso anônimo, isolamento entre contas e rejeição de proprietários, revisões, campos, tipos, tamanhos e timestamps inválidos. Isso não é uma auditoria completa.

I've set up prototype Security Rules to keep the data in Firestore safe. They are designed to be secure for private, UID-scoped app data with bounded payloads, immutable ownership, server timestamps, and revision checks. However, you should review and verify them before broadly sharing your app. If you'd like, I can help you harden these rules.

Os hábitos ficam em JSON privado limitado a 262144 caracteres. As regras protegem a propriedade e a estrutura do documento; não verificam se a pessoa realmente realizou as atividades. Novas regras validam avatares, perfis, conexões recíprocas, cutucadas e desafios, com validação em criação e atualização e bloqueio padrão dos demais caminhos. Passaram também 27 verificações sociais, 17 verificações de desafios e 20 verificações de exclusão/isolamento com contas descartáveis. O índice de grupo usado na limpeza de cutucadas precisa estar READY antes de disponibilizar a exclusão.

## Validar e publicar

`npm test` executa regras de domínio, sanitização do avatar/arte, integridade do sprite sheet, variações visuais do editor, persistência de tema e contraste dos textos e botões principais. `npm run build` exporta a web. Os testes de domínio cobrem fuso/meia-noite, bloqueios, recuperação, repetição de checks, bônus, XP semanal, próxima atividade e exclusão de fotos do estado remoto. O Metro usa dois workers para limitar o consumo de memória durante builds.

Os scripts de validação usados no desenvolvimento criam contas descartáveis e não fazem parte do aplicativo publicado. A compilação JavaScript Android sem bytecode é apenas análise; um APK exige prebuild e Gradle/EAS. Não confunda exportação de bundle com validação do launcher, câmera ou permissões em aparelho.

Siga [README-GOOGLE-PLAY.md](README-GOOGLE-PLAY.md) para gerar APK/AAB, configurar assinatura/SHA-1 e preparar a ficha da loja. A publicação web não comprova geração de AAB nem testes em aparelho. iOS ainda não foi validado.


## Privacidade e exclusão

Responsável: Michael Lopes Bastos · suporte público: onerdnordestino@gmail.com. As páginas `public/privacidade.html` e `public/excluir-conta.html` acompanham o build web. O Perfil oferece exclusão autenticada por senha/Google; um tombstone mínimo bloqueia gravações de dispositivos antigos enquanto dados da nuvem, arquivos locais deste aparelho e identidade são removidos. O fluxo pode ser retomado após falha de conexão. Não limpa fotos exportadas ou guardadas em outro aparelho.


## Atualização 1.3.0

O editor publicado originalmente com Personagem, Cores, Rosto e Fundo foi ampliado nesta branch com Roupas e Acessórios. Miniaturas, prévia, ranking e perfil usam o mesmo compositor. A configuração mantém IDs por peça e cores em `outfitColors`; opções indisponíveis (coelho R04 e capivara R12) não são oferecidas. Trocar de personagem mantém itens compatíveis. Sete expressões e fundos ilustrados Colinas, Ondas e Noite continuam disponíveis.

As bordas raster receberam descontaminação de cor para reduzir halos brancos em fundo escuro; os arquivos originais permanecem separados e intactos. Os corpos **não são vetores nem ganharam detalhes de alta resolução**: o SVG composto contém a base raster e acessórios vetoriais. A logo em `assets/vivi-logo-transparent.svg` é vetorial e o PNG 1024 é gerado com transparência. A geração de assets preserva essa separação do ícone opaco da ficha Play.

Esta integração deve ser validada no build web e Android antes de publicação. O preview de revisão é local e não equivale a um deploy do app.

## Versão 1.4.0 — editor e competições

O editor inclui os 16 personagens originais, cores, sete expressões, roupas, acessórios e fundos. Bases raster continuam com a resolução original; ampliar o canvas não cria detalhes novos. Coelho R04 e capivara R12 permanecem indisponíveis. As 444 imagens de roupa/máscara são assets externos ao JavaScript (bundle web reduzido de aproximadamente 32 MB para 5,41 MB).

Desafios oficiais são opcionais, com seis temas em rotação toda segunda-feira, à meia-noite de São Paulo. Cada dia de rotina completa vale 100 XP; bloqueios não somam XP. Só contam dias completos a partir da adesão. Para o pódio oficial é necessário atingir a meta mínima da edição. Empates são resolvidos pelo UID em ordem alfabética. Liga semanal: 100/60/30 diamantes. Desafio oficial: 180/110/60. Desafios de usuários: 100/60/30. Pódios recebem uma insígnia identificada por edição e posição, além de incrementar os contadores do perfil. Créditos são resgatados na galeria após sincronização; transações impedem recebimento duplicado. Atividades são autodeclaradas: isto não constitui um sistema antitrapaça.

O handler `api/game.js`, publicado pela função Netlify `game`, verifica o token Firebase e usa Firebase Admin. Configure `FIREBASE_SERVER_CREDENTIAL` e `CRON_SECRET` como variáveis criptografadas do servidor, nunca `EXPO_PUBLIC_*`. A conta de serviço necessita Datastore User e Firebase Cloud Messaging Admin; habilite a API FCM. O cron diário de 06:10 UTC apura edições encerradas; abrir a galeria também solicita apuração. Novos temas não dependem de manutenção manual. Regras Firestore bloqueiam escrita direta em competições, prêmios e tokens. Exclusão de conta remove os registros privados de prêmios, push e participações.

Android: compile e reinstale o APK para receber os novos receivers, ícone de notificação e ações. Ative as notificações no perfil e permita a autorização do Android 13+. A notificação fixa mostra a próxima atividade, permite +1/Concluir e fica disponível após a conclusão até fechar. Checks feitos com o app fechado ficam em uma fila local e são reconciliados ao abrir, sem duplicação. Android 14+ permite ao usuário dispensar inclusive algumas notificações contínuas. Restrições de bateria e encerramento forçado podem atrasar lembretes. Cutucadas exigem seguidores mútuos, permissão do destinatário e intervalo de seis horas; o envio FCM usa tokens privados e exibe a animação no app.

Validação: suíte `npm test`, exportação web e integração real com duas contas temporárias (removidas) para autenticação, adesão, cutucada/intervalo, pódio e crédito idempotente. Entrega push, câmera e comportamento da notificação precisam de teste no aparelho; uma compilação não comprova esses comportamentos.

## Versão 1.4.1 — compartilhamento sobre a foto

Fotos e mosaicos ocupam todo o card 1080 × 1350. Vivi, marca e mensagem ficam sobre a imagem, com degradê transparente para contraste, sem faixa branca. Fotos ímpares usam a última linha inteira. As mensagens são “Concluí a atividade [nome] no Vivi! 🔥” e “Tenho X dias de Ofensiva no Vivi! 🔥”. Os arquivos continuam locais. Validados os limites de mosaicos de 1 a 100 fotos, sintaxe JSX e testes de mascote/compartilhamento. O navegador automatizado está indisponível; a exportação precisa de conferência visual no aparelho.

## Anúncios — versão 1.5.0

AdMob Android integrado com SDK 15.7.0 e IDs públicos em `lib/ad-config.cjs` conforme a imagem aprovada: Recompensas 3489017890, pós-ofensiva 5927031864, bloqueio 8535837155, ranking/banner 8257681735; App ID 8914896334093891~1902503867. Web não carrega SDK nem exibe esses anúncios. iOS não está configurado.

Os vídeos são voluntários: Recompensas, após a comemoração (oferta aparece depois de 3,2 s) e quando faltam diamantes para um bloqueio. Continuar, concluir atividades, compartilhar e usar o app não exigem anúncio. Banner identificado no fim do ranking, separado dos participantes. Falta de inventário ou consentimento não bloqueia as demais funções.

Configuração de produção:

1. Em cada um dos três blocos premiados no AdMob, configure recompensa **10**, item **Diamantes** (exatamente assim).
2. Configure e verifique SSV nos três blocos: `https://vivi-rotina.netlify.app/api/admob-ssv`. O SDK envia `user_id` e `custom_data` com uma sessão aleatória emitida pelo servidor. Não preencher esses valores manualmente.
3. Configure mensagens de privacidade no painel AdMob. O app usa UMP antes de inicializar anúncios, pede anúncios não personalizados e oferece Perfil → Privacidade dos anúncios. `delayAppMeasurementInit` está habilitado.
4. O APK padrão usa **anúncios de teste oficiais e não credita diamantes**. Para ativar depois de validar no aparelho, gere outro build com `EXPO_PUBLIC_ADMOB_LIVE=true` e habilite `ADMOB_REWARDS_ENABLED=true` apenas no servidor Netlify. O binário não muda de modo remotamente.
5. Complete a revisão/vinculação à Play e os requisitos app-ads.txt/privacidade da sua conta AdMob. A hospedagem atual usa o plano Free da Netlify, permitido para uso comercial e sujeito às cotas do provedor.

Recompensas reais: 10 diamantes, até 3 por dia por conta, somando as três telas, com virada de São Paulo. Callback SSV verifica ECDSA/SHA256 nas chaves públicas do Google (cache 1h), unidade/valor/item, sessão com validade de 1h, conta ativa, transação inédita e contador transacional. Crédito é feito no estado privado com nova revisão, sem XP ou dia de ofensiva. Repetições não geram crédito. O app aguarda sincronização antes de oferecer vídeo; callback pode chegar após fechar o vídeo. A galeria de pódios é independente de anúncios.

Testes `ad-checks.cjs`: assinatura válida/adulterada, chave desconhecida, parâmetros duplicados, transações repetidas/concorrentes, limite compartilhado, unidade incorreta, valor incorreto, conta excluída e XP preservado. `npm test` inclui esses casos. Não confundir esses testes com exibição de um anúncio em aparelho real.

## Correção 1.5.1 — consentimento e comemoração

O retorno “Publisher misconfiguration / no form(s) configured” indica falta da mensagem de privacidade associada ao App ID no AdMob. Publicar em Privacidade e mensagens → Regulamentos europeus/GDPR → Criar mensagem → selecionar Vivi → política https://vivi-rotina.netlify.app/privacidade.html → publicar. Esse formulário é independente do SSV. O app não contorna consentimento: se a atualização falhar, só inicializa anúncios quando UMP ainda informa canRequestAds=true; caso contrário, informa indisponibilidade em português. Testes cobrem as quatro combinações de falha/estado de permissão anterior.

A comemoração respeita insets superior/inferior, tem altura máxima e rolagem interna, com mascote menor para evitar corte em telas baixas. O modo de anúncios permanece de teste, sem diamantes. Exibição de banner/vídeo ainda depende do formulário e da validação em aparelho.

## Diagnóstico 1.5.2

Após publicar a mensagem UMP, o usuário recebeu “Nenhum anúncio disponível agora”. Isso indica falha posterior no carregamento; ainda não identifica a causa, pois o APK usa unidades oficiais de teste. O app agora preserva o código e a mensagem do SDK em “Detalhes do teste”, apenas nos builds de teste, sem envio automático de logs. A causa do carregamento continua pendente de retorno do aparelho; não declarar que é apenas falta de inventário. Esta versão inclui também as correções de consentimento e da comemoração da 1.5.1.

## Sons aprovados — 1.6.0

Aplicados os quatro WAVs originais, sem usar as propostas “Vi-vi” posteriores: Passinho em avisos principais/risco e confirmação de lembretes; Boa hora nos horários de atividades; Cutucada no push dos amigos; Chama acesa ao concluir a rotina no app. A notificação fixa permanece de baixa importância e não toca a cada check/atualização.

Os sons de notificação estão em assets/sounds e são empacotados pelo plugin expo-notifications em res/raw. Android 8+ usa novos canais estáveis terminados em sound-v1 porque o som de um canal existente não pode ser trocado por código. A migração preserva importância, silêncio e escolha explícita de som dos canais antigos de horários/amigos quando disponíveis. Os canais novos não são recriados a cada atualização; controles do Android prevalecem. A reprodução da conquista respeita modo silencioso/vibrar, Não Perturbe, notificações desativadas e o canal de conquistas. Na web a conquista tenta reproduzir áudio local e respeita as restrições de reprodução do navegador.

O servidor escolhe o canal com som apenas para tokens registrados com soundVersion=1; versões antigas continuam recebendo o canal anterior. Fotos e informações da rotina não são enviadas ao serviço de áudio. Testes verificam os quatro WAVs, formato, duração, amplitude e finais sem corte.

Diagnóstico anterior: o retorno JavascriptEngine persistiu também nos dados móveis, mas depois foi isolado ao DNS privado personalizado do aparelho. O usuário confirmou a exibição do anúncio após mudar esse DNS. O manifesto não usa sharedUserId nem processo privilegiado e tem INTERNET/ACCESS_NETWORK_STATE. O diagnóstico de teste agora inclui Android/API e provedor/versão WebView, consultados localmente sem upload automático. Motor Hermes do React Native permanece inalterado. O teste de anúncio passou no aparelho após o ajuste de DNS; não foi necessário trocar o motor JavaScript do app.


## Versão 1.6.1 — migração gratuita

Web e servidor em https://vivi-rotina.netlify.app, com Auth/Firestore/FCM no Firebase existente. O APK usa essa API por padrão, mantendo override EXPO_PUBLIC_GAME_API_URL. Perfil, convites e política apontam para o novo endereço. Contas e dados não foram migrados para outro banco.

Testes reais do endpoint passaram com duas contas temporárias removidas ao final: autenticação, participação idempotente, cutucada/intervalo, pódio e resgate sem crédito duplicado. O endpoint SSV rejeita requisições sem assinatura; abrir a URL no navegador retorna 400 por esse motivo. Os três blocos premiados precisam ser reverificados no painel AdMob com o novo endereço. Anúncios reais permanecem desativados até essa verificação. APKs antigos e links externos precisam ser atualizados antes de remover a Vercel.

APK de teste 1.6.1: Android arm64, versionCode 16, anúncios oficiais de teste. Empacotamento Gradle `:app:packageRelease -x :app:lintVitalRelease` com as dependências em cache. O relatório final de lint não foi executado nesta geração devido à limitação de escrita já identificada no Windows; não equivale à validação completa exigida para a loja. Assinatura e versão do APK devem ser verificadas antes da instalação.

## Versão 1.6.2 — AdMob no novo servidor

Usuário confirmou os três SSVs e a política no domínio definitivo em 02/11/2026. Produção habilita sessões de anúncios reais; previews e desenvolvimento permanecem desativados. Perfil EAS production define EXPO_PUBLIC_ADMOB_LIVE=true e a API Netlify; preview usa anúncios de teste. Limite: 3 vídeos recompensados por dia/conta, 10 diamantes cada, somente após assinatura Google e transação idempotente. Banner fica no final do ranking.

APK arm64 1.6.2 (versionCode 17) compilado com as unidades reais; o arquivo local 1.6.1 permanece para testes oficiais sem créditos. A instalação e a entrega de push dependem do aparelho conectado. Verificar assinatura e manifesto após a geração; esta geração também omite o relatório final lintVitalRelease, conforme a limitação de Windows descrita acima.

## Versão 1.7.0 — programação semanal e anúncios

Atividades aceitam `weekdays` (0 domingo a 6 sábado). Cadastros antigos continuam diários. O seletor permite, por exemplo, academia segunda/quarta/sexta. Apenas atividades previstas contam para a missão, XP parcial, humor e lembretes. Os outros dias podem ser consultados e editados em “Ver atividades de outros dias”. Um dia sem atividades previstas preserva a ofensiva e não consome bloqueio, mas não concede dia concluído, XP ou cristais. Dias previstos não cumpridos continuam usando a regra de bloqueios. Alterações de dias após a conclusão ficam bloqueadas até amanhã. As versões antigas não conhecem `weekdays`; atualize os dispositivos usados na mesma conta para evitar remover a programação ao sincronizar.

Os vídeos premiados são preparados ao entrar na oferta, após consentimento e consulta de disponibilidade. O cache mantém a sessão SSV e o usuário associados ao vídeo; carregar nunca exibe automaticamente. Falha de preparo encerra em 15 segundos, sem abrir um vídeo atrasado. O crédito continua exclusivamente no servidor. Rede, DNS e disponibilidade do AdMob ainda influenciam o carregamento.

Novos intersticiais: missão `…/5755648616`, após tocar “Continuar minha jornada” na comemoração de uma conclusão nova; pausa `…/8190240260`, ao sair de Atividades para Ranking após pelo menos 65 segundos de uso com oportunidade de pré-carregar. Não há intersticial no login, na câmera, na abertura ou a cada check. Sem anúncio pronto, a navegação continua. Limite local por conta/aparelho: no máximo 2 intersticiais/dia, um por ponto, com intervalo mínimo de 3 minutos e exclusão mútua com vídeos premiados. Compartilhar a conquista pula o intersticial dessa comemoração. Revisitar a comemoração não dispara outro. O modo de desenvolvimento usa IDs oficiais de teste. Overrides de unidades podem ser definidos pelas variáveis EXPO_PUBLIC_ADMOB_MISSION_INTERSTITIAL e EXPO_PUBLIC_ADMOB_PAUSE_INTERSTITIAL.

Testes adicionais: programação por dia/fuso, migração, dias de descanso, checks fora da agenda, recompensa única, frequência dos intersticiais e cache de anúncios com SDK simulado. A entrega real e as ações de notificação exigem validação no Android físico com o novo APK.
O seletor de atividades também inclui 68 ícones, seis categorias e busca. Ao tocar para assistir, a espera adicional de preparação é limitada a 8 segundos; um carregamento concluído depois disso só pode abrir após novo toque.
