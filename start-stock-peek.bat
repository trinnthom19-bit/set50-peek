@echo off
title SET50 Stealth Peek Server
cd /d "%~dp0"
netstat -ano | findstr ":8787 " | findstr "LISTENING" >nul
if %errorlevel%==0 (
    echo Server is already running on http://127.0.0.1:8787/
    start "" "http://127.0.0.1:8787/"
    exit /b 0
)
start "SET50 Stealth Peek Server" powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 8787
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8787/"
