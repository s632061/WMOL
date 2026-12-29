@echo off
setlocal EnableExtensions DisableDelayedExpansion
title WMOL HSK 1-6 policy update
set "WMOL_HSK_UPDATE=%~dp0HSK-POLICIES.cjs"
set "WMOL_HSK_LAUNCHER="
set "WMOL_HSK_ACTION=update"
if /i "%~1"=="restore" set "WMOL_HSK_ACTION=restore"
if not exist "%WMOL_HSK_UPDATE%" (
  echo Extract both files from the ZIP first.
  pause
  exit /b 1
)
where.exe node.exe >nul 2>&1
if errorlevel 1 (
  echo Use this on the HSK setup PC with Node.js installed.
  pause
  exit /b 1
)
if exist "%~dp0WIRE-HSK.cmd" set "WMOL_HSK_LAUNCHER=%~dp0WIRE-HSK.cmd"
if exist "%~dp0HSK\WIRE-HSK.cmd" set "WMOL_HSK_LAUNCHER=%~dp0HSK\WIRE-HSK.cmd"
echo Use the WIRE-HSK.cmd in your current extracted HSK folder. It will not run.
echo Your source files stay on this PC. This checks only the three public HSK pages online.
powershell.exe -NoLogo -NoProfile -STA -Command "$ErrorActionPreference='Stop'; $f=$env:WMOL_HSK_LAUNCHER; if(-not $f){ Add-Type -AssemblyName System.Windows.Forms; $d=New-Object System.Windows.Forms.OpenFileDialog; $d.Title='Select WIRE-HSK.cmd in your current HSK folder'; $d.Filter='WMOL HSK launcher (WIRE-HSK.cmd)|WIRE-HSK.cmd'; $d.FileName='WIRE-HSK.cmd'; if($d.ShowDialog() -ne 'OK'){Write-Host 'Canceled'; exit 0}; $f=$d.FileName }; & node.exe $env:WMOL_HSK_UPDATE $f $env:WMOL_HSK_ACTION; exit $LASTEXITCODE"
set "WMOL_RC=%ERRORLEVEL%"
echo.
echo Keep the backup. Share only HSK-POLICY-STATUS.txt if needed.
pause
exit /b %WMOL_RC%
