@echo off
rem Double-click to run the site on this PC. Installs the packages the first time.
cd /d "%~dp0.."

node -v >nul 2>&1
if errorlevel 1 (
  echo Node.js was not found. Install it from https://nodejs.org and try again.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing packages. This takes a few minutes the first time...
  call npm install
  if errorlevel 1 (
    echo npm install failed. Check the messages above.
    pause
    exit /b 1
  )
)

call npm run dev -- --open
pause
