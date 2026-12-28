$ErrorActionPreference = 'Continue'
$SrcDir = $PSScriptRoot
$ZipFile = Join-Path $SrcDir 'Portfolio_VPS.zip'
$TargetDir = 'C:\Portfolio'
$Port = 3060

Write-Host '========================================================================' -ForegroundColor Cyan
Write-Host '      INSTALADOR 1-CLIQUE PORTFOLIO (VPS WINDOWS SERVER)' -ForegroundColor Cyan
Write-Host '      (Idempotente: pula tudo que ja estiver instalado!)' -ForegroundColor Cyan
Write-Host '========================================================================' -ForegroundColor Cyan
Write-Host ''

if (Test-Path $ZipFile) {
  # [1/5] Extrair pacote para C:\Portfolio
  Write-Host "[1/5] Extraindo portfolio para $TargetDir..." -ForegroundColor Cyan
  try {
    if (-not (Test-Path $TargetDir)) { New-Item -ItemType Directory -Force -Path $TargetDir | Out-Null }
    $OldDist = Join-Path $TargetDir 'dist'
    if (Test-Path $OldDist) { Remove-Item -Recurse -Force $OldDist -ErrorAction SilentlyContinue }
    Expand-Archive -Path $ZipFile -DestinationPath $TargetDir -Force
    Write-Host "  Arquivos extraidos com sucesso em $TargetDir!" -ForegroundColor Green
    Set-Location $TargetDir
  } catch {
    Write-Host "ERRO ao extrair Portfolio_VPS.zip: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
  }
} elseif (Test-Path (Join-Path $TargetDir 'server.mjs')) {
  Write-Host "[1/5] Projeto ja extraido em $TargetDir (pulando extracao do ZIP)." -ForegroundColor Green
  Set-Location $TargetDir
} else {
  Write-Host "ERRO: Arquivo Portfolio_VPS.zip nao encontrado em $SrcDir" -ForegroundColor Red
  Write-Host 'Execute o INSTALAR_NA_VPS.bat a partir da pasta mapeada deploy_vps_pacote.' -ForegroundColor Yellow
  exit 1
}

# Ler token Cloudflare incluido automaticamente (se houver)
$CfToken = ''
$TokFile = Join-Path $TargetDir 'cloudflare_tunnel.token'
if (Test-Path $TokFile) {
  $CfToken = (Get-Content -Raw $TokFile).Trim()
}

# [2/5] Node.js 20 LTS (so instala se nao existir)
Write-Host ''
Write-Host '[2/5] Verificando Node.js 20 LTS...' -ForegroundColor Cyan
$NodeExe = $null
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if ($nodeCmd) { $NodeExe = $nodeCmd.Source }
if (-not $NodeExe -and (Test-Path "$env:ProgramFiles\nodejs\node.exe")) { $NodeExe = "$env:ProgramFiles\nodejs\node.exe" }

if ($NodeExe) {
  Write-Host "  Ja instalado: $(& $NodeExe -v) (pulando instalacao)." -ForegroundColor Green
} else {
  Write-Host '  Nao encontrado. Baixando e instalando Node.js 20.18.0 LTS...' -ForegroundColor Yellow
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  $msi = Join-Path $env:TEMP 'nodejs-lts.msi'
  Invoke-WebRequest -Uri 'https://nodejs.org/dist/v20.18.0/node-v20.18.0-x64.msi' -OutFile $msi -UseBasicParsing
  Start-Process msiexec.exe -ArgumentList "/i `"$msi`" /qn /norestart" -Wait
  Remove-Item $msi -Force -ErrorAction SilentlyContinue
  if (Test-Path "$env:ProgramFiles\nodejs\node.exe") {
    $env:Path = "$env:ProgramFiles\nodejs;$env:Path"
    $NodeExe = "$env:ProgramFiles\nodejs\node.exe"
    Write-Host "  Node.js instalado: $(& $NodeExe -v)" -ForegroundColor Green
  } else {
    Write-Host 'ERRO: Falha ao instalar Node.js. Execute como Administrador.' -ForegroundColor Red
    exit 1
  }
}
$NpmCmd = if (Test-Path "$env:ProgramFiles\nodejs\npm.cmd") { "$env:ProgramFiles\nodejs\npm.cmd" } else { 'npm' }

# [3/5] PM2 global (so instala se nao existir)
Write-Host ''
Write-Host '[3/5] Verificando PM2...' -ForegroundColor Cyan
$Pm2Exe = (Get-Command pm2.cmd -ErrorAction SilentlyContinue).Source
if (-not $Pm2Exe -and (Test-Path "$env:APPDATA\npm\pm2.cmd")) { $Pm2Exe = "$env:APPDATA\npm\pm2.cmd" }
if ($Pm2Exe) {
  Write-Host "  PM2 ja instalado: $Pm2Exe (pulando instalacao)." -ForegroundColor Green
} else {
  Write-Host '  Instalando PM2 globalmente...' -ForegroundColor Yellow
  & $NpmCmd install -g pm2 --no-audit --no-fund
  $env:Path = "$env:APPDATA\npm;$env:ProgramFiles\nodejs;$env:Path"
  $Pm2Exe = if (Test-Path "$env:APPDATA\npm\pm2.cmd") { "$env:APPDATA\npm\pm2.cmd" } else { 'pm2' }
  Write-Host "  PM2 instalado: $Pm2Exe" -ForegroundColor Green
}

# [4/5] Iniciar / reiniciar portfolio no PM2 + Firewall + Auto-Start
Write-Host ''
Write-Host "[4/5] Iniciando / reiniciando Portfolio no PM2 (porta $Port), Firewall e Auto-Start..." -ForegroundColor Cyan
$env:PORT = "$Port"
& $Pm2Exe delete portfolio 2>$null | Out-Null
& $Pm2Exe start server.mjs --name portfolio --cwd $TargetDir --update-env
& $Pm2Exe save | Out-Null
$fwExists = & netsh advfirewall firewall show rule name="Portfolio_HTTP_$Port" 2>$null
if ($LASTEXITCODE -ne 0) {
  & netsh advfirewall firewall add rule name="Portfolio_HTTP_$Port" dir=in action=allow protocol=TCP localport=$Port | Out-Null
}
& schtasks /create /tn "Portfolio_AutoStart" /tr "cmd /c cd /d $TargetDir && `"$Pm2Exe`" resurrect" /sc onstart /ru SYSTEM /rl HIGHEST /f 2>$null | Out-Null
Write-Host "  Portfolio rodando na porta $Port!" -ForegroundColor Green

# [5/5] Cloudflare Tunnel (so instala se o servico Cloudflared ainda nao existir/rodar)
Write-Host ''
Write-Host '[5/5] Verificando Cloudflare Tunnel (cloudflared)...' -ForegroundColor Cyan
$existingCfSvc = Get-Service -Name 'Cloudflared' -ErrorAction SilentlyContinue
if ($existingCfSvc -and $existingCfSvc.Status -eq 'Running') {
  Write-Host '  Servico Cloudflared ja esta instalado e RODANDO (pulando reinstalacao).' -ForegroundColor Green
  if (Test-Path $TokFile) { Remove-Item $TokFile -Force -ErrorAction SilentlyContinue }
} elseif ($existingCfSvc) {
  Write-Host '  Servico Cloudflared ja instalado (iniciando servico)...' -ForegroundColor Yellow
  Start-Service -Name 'Cloudflared' -ErrorAction SilentlyContinue
  if (Test-Path $TokFile) { Remove-Item $TokFile -Force -ErrorAction SilentlyContinue }
} else {
  if (-not $CfToken) {
    $CfToken = (Read-Host 'Cole o Token do Cloudflare Tunnel (ou aperte Enter para pular)').Trim()
  }
  if ($CfToken) {
    $CfDir = 'C:\Cloudflared'
    $CfExe = Join-Path $CfDir 'cloudflared.exe'
    if (-not (Test-Path $CfDir)) { New-Item -ItemType Directory -Force -Path $CfDir | Out-Null }
    if (-not (Test-Path $CfExe)) {
      Write-Host '  Baixando cloudflared-windows-amd64.exe...' -ForegroundColor Yellow
      [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
      Invoke-WebRequest -Uri 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe' -OutFile $CfExe -UseBasicParsing
    }
    & $CfExe service install $CfToken
    Start-Service -Name Cloudflared -ErrorAction SilentlyContinue
    if (Test-Path $TokFile) { Remove-Item $TokFile -Force -ErrorAction SilentlyContinue }
    $cfSvc = Get-Service -Name Cloudflared -ErrorAction SilentlyContinue
    Write-Host "  Cloudflare Tunnel status: $($cfSvc.Status)" -ForegroundColor Green
  } else {
    Write-Host '  Cloudflare Tunnel pulado (nenhum token informado).' -ForegroundColor Yellow
  }
}

Write-Host ''
Write-Host '========================================================================' -ForegroundColor Green
Write-Host '  INSTALACAO / ATUALIZACAO CONCLUIDA COM SUCESSO NA VPS!' -ForegroundColor Green
Write-Host "  Pasta: $TargetDir" -ForegroundColor White
Write-Host "  Teste local: http://localhost:$Port" -ForegroundColor White
Write-Host '========================================================================' -ForegroundColor Green
& $Pm2Exe status
