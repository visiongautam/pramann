@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Node.js is not installed. Install the LTS version from nodejs.org then open START again. & pause & exit /b 1)
echo Installing libraries. The first time needs internet and a few minutes.
call npm install || (pause & exit /b 1)
start "Blockchain - keep this open" cmd /k npm run chain
echo Starting the blockchain...
timeout /t 10 /nobreak >nul
start "" cmd /c "timeout /t 4 /nobreak >nul & start http://localhost:3000"
call npm start
pause
