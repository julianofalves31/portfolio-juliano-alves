@echo off
setlocal EnableExtensions EnableDelayedExpansion
title Transferir Portfolio para VPS (1 Clique)
cd /d "%~dp0"

echo ========================================================================
echo         TRANSFERIR PORTFOLIO PARA VPS WINDOWS (1 CLIQUE)
echo ========================================================================
echo.

if not exist ".env.vps" (
  echo [!] Arquivo .env.vps nao encontrado.
  if exist ".env.vps.example" (
    copy /y ".env.vps.example" ".env.vps" >nul
    echo     Criei o arquivo .env.vps a partir de .env.vps.example.
    echo     Edite .env.vps com o IP, porta RDP, usuario e senha da sua VPS e rode novamente!
  )
  pause
  exit /b 1
)

for /f "usebackq tokens=1,* delims==" %%A in (".env.vps") do (
  set "K=%%~A"
  set "V=%%~B"
  if not "!K!"=="" if not "!K:~0,1!"=="#" (
    set "!K!=!V!"
  )
)

if "%VPS_HOST%"=="" (
  echo ERRO: VPS_HOST nao definido em .env.vps.
  pause
  exit /b 1
)
if "%VPS_RDP_PORT%"=="" set "VPS_RDP_PORT=3389"
if "%VPS_USER%"=="" set "VPS_USER=Administrator"

echo [1/3] Compilando e empacotando portfolio para a VPS...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0deploy\empacotar_vps.ps1" -ProjectRoot "%CD%"
if errorlevel 1 (
  echo ERRO ao gerar pacote da VPS.
  pause
  exit /b 1
)

set "PKG_DIR=%CD%\deploy_vps_pacote"
set "TS_PATH=\\tsclient\C%PKG_DIR:~2%"

echo.
echo [2/3] Preparando conexao RDP automatica para %VPS_HOST%:%VPS_RDP_PORT% (%VPS_USER%)...
if not "%VPS_PASSWORD%"=="" (
  cmdkey /generic:TERMSRV/%VPS_HOST% /user:%VPS_USER% /pass:%VPS_PASSWORD% >nul 2>&1
)

set "RDP_FILE=%TEMP%\portfolio_vps.rdp"
(
  echo full address:s:%VPS_HOST%:%VPS_RDP_PORT%
  echo username:s:%VPS_USER%
  echo prompt for credentials:i:0
  echo drivestoredirect:s:C:\;
  echo redirectclipboard:i:1
  echo desktopwidth:i:1366
  echo desktopheight:i:768
  echo session bpp:i:24
  echo authentication level:i:0
) > "%RDP_FILE%"

REM Copia o caminho da pasta mapeada para a area de transferencia
echo %TS_PATH%| clip

echo.
echo [3/3] Abrindo Area de Trabalho Remota (RDP) com seu pacote ja mapeado!
echo.
echo ========================================================================
echo   COMO INSTALAR DENTRO DA VPS (10 SEGUNDOS):
echo   1. Assim que a janela da VPS abrir, aperte:  Win + R
echo   2. Aperte:  Ctrl + V   e depois   Enter
echo      (o caminho ja esta copiado: %TS_PATH%)
echo   3. De duplo clique em:  INSTALAR_NA_VPS.bat
echo ========================================================================
echo.

start "" mstsc "%RDP_FILE%"
pause
