param(
  [string]$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'
$OutDir = Join-Path $ProjectRoot 'deploy_vps_pacote'
$StageDir = Join-Path $OutDir '_stage'
$ZipPath = Join-Path $OutDir 'Portfolio_VPS.zip'

Write-Host '[1/4] Preparando pasta temporaria do pacote...' -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
if (Test-Path $StageDir) { Remove-Item -Recurse -Force $StageDir -ErrorAction SilentlyContinue }
New-Item -ItemType Directory -Force -Path $StageDir | Out-Null

# 1. Garante build atualizado do Vite (dist/)
Write-Host '[2/4] Compilando build de producao (npm run build)...' -ForegroundColor Cyan
Push-Location $ProjectRoot
try {
  $npmCmd = if (Get-Command npm.cmd -ErrorAction SilentlyContinue) { 'npm.cmd' } else { 'npm' }
  & $npmCmd run build
  if ($LASTEXITCODE -ne 0) {
    throw "Falha no npm run build (exit code $LASTEXITCODE)."
  }
} finally {
  Pop-Location
}

$DistIndex = Join-Path $ProjectRoot 'dist\index.html'
if (-not (Test-Path $DistIndex)) {
  throw 'dist/index.html nao encontrado apos o build.'
}

# 2. Copia arquivos necessarios para rodar na VPS (sem node_modules/.git)
Write-Host '[3/4] Copiando build (dist/), servidor Node.js e scripts de deploy...' -ForegroundColor Cyan
$DistDest = Join-Path $StageDir 'dist'
$DeployDest = Join-Path $StageDir 'deploy'
New-Item -ItemType Directory -Force -Path $DistDest | Out-Null
New-Item -ItemType Directory -Force -Path $DeployDest | Out-Null

& robocopy (Join-Path $ProjectRoot 'dist') $DistDest /E /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) {
  throw "Falha ao copiar dist/ com robocopy (exit code $LASTEXITCODE)."
}

Copy-Item -Path (Join-Path $ProjectRoot 'server.mjs') -Destination (Join-Path $StageDir 'server.mjs') -Force
Copy-Item -Path (Join-Path $ProjectRoot 'package.json') -Destination (Join-Path $StageDir 'package.json') -Force
Copy-Item -Path (Join-Path $PSScriptRoot 'INSTALAR_NA_VPS.bat') -Destination (Join-Path $DeployDest 'INSTALAR_NA_VPS.bat') -Force
Copy-Item -Path (Join-Path $PSScriptRoot 'instalar_vps_interno.ps1') -Destination (Join-Path $DeployDest 'instalar_vps_interno.ps1') -Force

# 3. Captura automaticamente o Token do Cloudflare Tunnel local (caso a VPS ainda nao tenha)
$CfTokenValue = ''
try {
  $svc = Get-ItemProperty -Path 'HKLM:\SYSTEM\CurrentControlSet\Services\Cloudflared' -ErrorAction SilentlyContinue
  if ($svc -and $svc.ImagePath) {
    if ($svc.ImagePath -match '--token-file\s+"?([^"\r\n]+)"?') {
      $tokFile = $Matches[1].Trim()
      if (Test-Path $tokFile) { $CfTokenValue = (Get-Content -Raw $tokFile).Trim() }
    } elseif ($svc.ImagePath -match '--token\s+(\S+)') {
      $CfTokenValue = $Matches[1].Trim()
    }
  }
} catch {}
if (-not $CfTokenValue -and (Test-Path 'C:\ProgramData\cloudflared\token')) {
  $CfTokenValue = (Get-Content -Raw 'C:\ProgramData\cloudflared\token').Trim()
}
if ($CfTokenValue) {
  Set-Content -Path (Join-Path $StageDir 'cloudflare_tunnel.token') -Value $CfTokenValue -NoNewline -Encoding ASCII
  Write-Host '  Token do Cloudflare Tunnel incluido no pacote (sera ignorado se a VPS ja tiver Cloudflared rodando).' -ForegroundColor Green
}

# 4. Compacta em Portfolio_VPS.zip e copia o instalador 1-clique ao lado
Write-Host '[4/4] Gerando Portfolio_VPS.zip e copiando INSTALAR_NA_VPS.bat...' -ForegroundColor Cyan
Compress-Archive -Path (Join-Path $StageDir '*') -DestinationPath $ZipPath -Force
Copy-Item -Path (Join-Path $PSScriptRoot 'INSTALAR_NA_VPS.bat') -Destination (Join-Path $OutDir 'INSTALAR_NA_VPS.bat') -Force
Copy-Item -Path (Join-Path $PSScriptRoot 'instalar_vps_interno.ps1') -Destination (Join-Path $OutDir 'instalar_vps_interno.ps1') -Force
Remove-Item -Recurse -Force $StageDir

$ZipSizeKb = [math]::Round((Get-Item $ZipPath).Length / 1KB, 1)
Write-Host "Pacote pronto em: $OutDir ($ZipSizeKb KB)" -ForegroundColor Green
