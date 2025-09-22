@echo off
rem Portfolio Server Starter for Windows (double-clickable)

echo ========================================
echo    Portfolio Server Starter
echo ========================================
echo.

rem --- Check Node.js ---
echo Checking Node.js installation...
node -v >nul 2>&1
if %ERRORLEVEL% neq 0 (
	echo [ERROR] Node.js was not found in PATH.
	echo Please install Node.js from https://nodejs.org/ and try again.
	echo.
	pause
	exit /b 1
)

echo [OK] Node.js found: 
node -v

rem --- Install dependencies if needed ---
if not exist "node_modules" (
	echo.
	echo [INFO] node_modules not found. Installing dependencies...
	echo This may take a few minutes...
	echo.
	npm install
	if %ERRORLEVEL% neq 0 (
		echo.
		echo [ERROR] npm install failed. Please check the output above.
		echo Make sure you have a stable internet connection.
		echo.
		pause
		exit /b 1
	)
	echo [OK] Dependencies installed successfully!
	echo.
) else (
	echo [OK] Dependencies already installed.
	echo.
)

echo.
echo ========================================
echo    Starting Portfolio Dev Server
echo ========================================
echo.

echo Starting the portfolio dev server with Vite...
echo Expected URL: http://localhost:5173
echo A new window will open with the running dev server.
echo.

rem Start Vite dev server in a new window so output is visible
start "Vite Dev Server" cmd /k npm run dev
if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Failed to start the Vite dev server.
    echo Please check the error messages above.
    echo.
    pause
    exit /b 1
)

rem Wait a moment for server to start
echo Waiting for server to start...
timeout /t 3 /nobreak >nul

rem Open browser automatically
echo Opening browser...
start http://localhost:5173

rem Keep the batch window open and show server output
echo.
echo Dev server started in a separate window.
echo Browser should open automatically at http://localhost:5173
echo You can close this window; the server will keep running.
echo.
pause

rem If we reach here, the server has stopped
echo.
echo Server stopped.
pause