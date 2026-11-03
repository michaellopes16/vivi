# Material para a Google Play — 03/11/2026

Conta Play: pessoal, michaellb17@gmail.com. Público principal informado: adultos de 20 a 45 anos; selecionar a opção adulta exibida no Play Console (18 anos ou mais). Não adicionar grupos infantis sem adaptar o produto às regras aplicáveis. A classificação IARC é independente do público-alvo. O responsável confirmou que a conta já existia antes de 13/11/2023; o requisito específico de 12 testadores por 14 dias para contas pessoais novas não se aplica. Conferir eventuais pendências próprias no Play Console.

## Dados da ficha

Nome: Vivi. Idioma: português do Brasil. Tipo: aplicativo.
Categoria proposta: Produtividade. Distribuição: gratuito, contém anúncios.
Pacote: com.viva.rotina. Responsável: Michael Lopes Bastos.
Suporte: onerdnordestino@gmail.com.
Site: https://vivi-rotina.netlify.app/.
Privacidade: https://vivi-rotina.netlify.app/privacidade.html.
Exclusão: https://vivi-rotina.netlify.app/excluir-conta.html.

Copiar os textos dos arquivos descricao-curta.txt e descricao-completa.txt.
Ícone: assets/play/icon-512.png. Destaque: assets/play/feature-1024x500.png.
Capturas reais ainda pendentes: atividades, conclusão, editor, ranking,
desafios e recompensas. Não usar pranchas de aprovação como screenshots.

## Acesso dos avaliadores

Conta dedicada criada e login validado: michaellb17+vivi-review@gmail.com,
sem acesso administrativo e sem dados de outros usuários. A introdução inicial
continua disponível para avaliação. Senha guardada fora do Git; informá-la
somente em App content → App access no Play Console.

Instruções propostas: entrar por e-mail/senha na primeira tela; concluir a
introdução se exibida; usar Atividades para adicionar e marcar atividades;
abrir o perfil pelo avatar; usar Mais para Amigos e Desafios. A câmera é
opcional e anúncios não são necessários para acessar as funções principais.
Não declarar acesso irrestrito: há funções que exigem conta.

## Segurança dos dados: mapa para revisão, não respostas finais

| Dados | Tratamento existente | Finalidade a avaliar no formulário |
|---|---|---|
| E-mail, nome e UID | Firebase Auth, perfil privado e nome público | Conta, autenticação e funções do app |
| Perfil, avatar e preferências | Firestore, com partes públicas no ranking | Personalização e funções do app |
| Atividades, horários e histórico | Sincronização privada no Firestore | Funções do app; avaliar informação de saúde/condicionamento quando presente nas atividades |
| Amigos, cutucadas, desafios e rankings | Firebase e servidor Netlify | Interação social e funções do app |
| Token de push | Coleção privada; envio FCM | Notificações e funções do app |
| Sessões e transações de anúncios | Registro privado de recompensa | Antifraude e crédito de itens virtuais |
| IP, identificadores, interações e diagnósticos do SDK | Google Mobile Ads | Publicidade, análise e prevenção de fraude conforme documentação Google |
| Fotos das atividades | Mantidas localmente pelo Vivi; compartilhadas por escolha do usuário | Não declarar upload pelo Vivi sem mudança de implementação |

Anúncios não personalizados também podem tratar dados técnicos.
Não selecionar "nenhum dado coletado" ou "nenhum dado compartilhado".
Mapear os tipos, finalidades, obrigatoriedade, exclusão e exceções pelas
definições oficiais. Não declarar auditoria independente ou selo de segurança.
O usuário pode excluir a conta no Perfil; a página web explica a solicitação.
Existe tombstone técnico para impedir recriação de conta removida: descrevê-lo
na retenção em vez de prometer exclusão sem qualquer registro residual.

Fontes:
https://support.google.com/googleplay/android-developer/answer/10787469
https://developers.google.com/admob/android/privacy/play-data-disclosure

## Outras declarações

- Contém anúncios: sim, AdMob no Android.
- Advertising ID: revisar o manifesto final e declarar o uso pelo SDK AdMob.
- Classificação indicativa: responder ao questionário IARC pelo comportamento
  real; não atribuir classificação final antes do resultado.
- Público-alvo: adultos, com foco de 20 a 45 anos. Não marcar crianças por
  conveniência; a direção artística com animais não decide sozinha o público.
- Saúde: preencher a declaração considerando as funções reais de hábitos,
  sono, água e exercício. Não selecionar ausência de funções de saúde sem
  revisar a abrangência do formulário. Não há Health Connect nem diagnóstico.
- Recursos financeiros, governo e notícias: conferir as perguntas pelo escopo
  real. Diamantes virtuais não são prêmio em dinheiro nem investimento.

## Assinatura de upload

Chave dedicada criada em 03/11/2026 e mantida fora do repositório. Certificado público SHA-1: 80:49:40:83:4D:BF:E2:62:CF:F2:C3:8F:20:D5:49:84:B9:72:6E:9A. Não é o certificado final de Play App Signing. Guardar a chave e a senha em backup seguro antes do primeiro envio; não anexar a keystore ao Git nem à ficha pública. O plugin with-vivi-release-signing lê VIVI_RELEASE_STORE_FILE, VIVI_RELEASE_STORE_PASSWORD, VIVI_RELEASE_KEY_ALIAS e VIVI_RELEASE_KEY_PASSWORD; sem essas variáveis o build local padrão não ganha assinatura de produção. EAS pode gerenciar a chave, mas deve importar a mesma chave de upload após a primeira publicação.

## Release e testes

O APK 1.6.2 é de teste local e usa chave de desenvolvimento. Falta gerar e
validar AAB com chave de upload dedicada, Play App Signing, SHA-1/SHA-256
da assinatura Play no Firebase e login Google no app instalado pela loja.
O relatório final de lint foi omitido nos APKs locais: resolver antes do AAB.
Verificar arquiteturas e bibliotecas nativas, incluindo páginas de 16 KB.

Emuladores servem para testes técnicos. Existe um AVD local pixel_7_-_api_35;
sua existência não comprova execução nem compatibilidade do bundle final.
Teste automatizado/Test Lab não substitui o teste fechado exigido para novas
contas pessoais: pelo menos 12 pessoas inscritas continuamente por 14 dias,
com uso e feedback reais. Acesso à produção depende da análise Google.

Roteiro para participantes: cadastro/Google, atividades contáveis, virada do
dia, notificações, câmera, compartilhar, avatar, tema, seguir/cutucar, desafios,
sincronizar offline/online e exclusão da conta. Usar anúncios de teste nos
testes automatizados. Não automatizar visualizações de anúncios reais.

Fonte: https://support.google.com/googleplay/android-developer/answer/14151465

## Validação técnica desta preparação

As 15 bibliotecas arm64 compiladas passaram na inspeção ELF de alinhamento mínimo 16 KB. Certificados de upload SHA-1 e SHA-256 cadastrados no Firebase. Login da conta de avaliação testado pela API. A chave e a senha estão fora do repositório.

O lintVitalAnalyzeRelease executou, mas lintVitalReportRelease falhou na consulta de escrita do Java no Windows. A pasta foi liberada explicitamente e a gravação direta foi testada; Java ainda retorna canWrite=false. O AAB candidato omite somente a emissão final desse relatório. Não declarar lint completo aprovado. Antes de produção, executar o fluxo completo em ambiente que permita a escrita, validar o AAB instalado pela Play e obter capturas reais. O bundle desta preparação é arm64-v8a; não cobre aparelhos somente 32 bits nem emuladores x86.

## AAB candidato gerado

Arquivo: vivi-1.6.2-candidato.aab. Pacote com.viva.rotina, versionName 1.6.2, versionCode 17, minSdk 24 e targetSdk 36; ABI arm64-v8a. SHA-256 do arquivo: 746F0605BA2157FC1038FF82025465B1E31B151EF9DCD002768F89839E962FE5. bundletool validate passou; config declara PAGE_ALIGNMENT_16K; jarsigner verificou a assinatura. A emissão do relatório lintVitalReportRelease foi omitida pela restrição documentada; a análise executou. Não houve submissão ao Play Console nem instalação dessa assinatura pela loja.
