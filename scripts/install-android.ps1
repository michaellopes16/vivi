param(
  [Parameter(Mandatory=$true)][string]$Apk,
  [string]$Serial,
  [switch]$Launch
)
$ErrorActionPreference = 'Stop'
$apkPath = (Resolve-Path -LiteralPath $Apk).Path
if ([IO.Path]::GetExtension($apkPath) -ne '.apk') { throw 'Informe um arquivo .apk.' }
$adbCommand = Get-Command adb -ErrorAction SilentlyContinue
$adbPath = if ($adbCommand) { $adbCommand.Source } else { Join-Path $env:LOCALAPPDATA 'Android/Sdk/platform-tools/adb.exe' }
if (-not (Test-Path -LiteralPath $adbPath)) { throw 'ADB não encontrado. Instale Android SDK Platform Tools.' }
$deviceLines = & $adbPath devices
if ($LASTEXITCODE -ne 0) { throw 'Não foi possível consultar o ADB.' }
$devices = @($deviceLines | ForEach-Object { if ($_ -match '^(\S+)\s+(device|unauthorized|offline)\s*$') { [PSCustomObject]@{Serial=$Matches[1]; State=$Matches[2]} } })
if ($Serial) {
  $selected = @($devices | Where-Object { $_.Serial -eq $Serial })
} else {
  $selected = @($devices | Where-Object { $_.State -eq 'device' -and $_.Serial -notmatch '^emulator-' })
  if ($selected.Count -eq 0 -and ($devices | Where-Object State -eq 'unauthorized')) { throw 'Aceite Permitir depuração USB no celular e execute novamente.' }
}
if ($selected.Count -ne 1) { throw 'Conecte um celular por USB ou informe -Serial para selecionar exatamente um aparelho.' }
$device = $selected[0]
if ($device.State -ne 'device') { throw "Aparelho indisponível: $($device.State). Confira a autorização USB." }
Write-Output "Instalando no aparelho $($device.Serial)..."
& $adbPath -s $device.Serial install -r $apkPath
if ($LASTEXITCODE -ne 0) { throw 'A instalação falhou. Nenhum app foi desinstalado; os dados existentes foram preservados.' }
& $adbPath -s $device.Serial shell pm path com.viva.rotina
if ($LASTEXITCODE -ne 0) { throw 'Não foi possível confirmar o pacote instalado.' }
if ($Launch) {
  & $adbPath -s $device.Serial shell monkey -p com.viva.rotina -c android.intent.category.LAUNCHER 1
  if ($LASTEXITCODE -ne 0) { throw 'APK instalado, mas a abertura automática falhou.' }
}
Write-Output 'APK instalado. Valide login Google, permissões, notificações e fotos neste aparelho.'
