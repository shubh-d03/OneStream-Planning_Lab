@echo off
setlocal
cd /d "%~dp0" || exit /b 1
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 22 or later from https://nodejs.org/en/download/ and reopen this launcher.
  pause
  exit /b 1
)
node scripts/serve.mjs
if errorlevel 1 pause
