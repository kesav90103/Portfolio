@echo off
setlocal
title Kesav Portfolio - Dev Server
cd /d "%~dp0"

echo.
echo   ==========================================
echo     Kesav Portfolio - Starting Server
echo   ==========================================
echo.

python --version >nul 2>nul
if %errorlevel%==0 (
    python server.py
    goto :end
)

py --version >nul 2>nul
if %errorlevel%==0 (
    py server.py
    goto :end
)

if exist "C:\Python314\python.exe" (
    "C:\Python314\python.exe" server.py
    goto :end
)

echo   [!] Python was not found.
echo   [i] Opening index.html directly in your default browser...
echo.
start "" "%~dp0index.html"
goto :eof

:end
if %errorlevel% neq 0 (
    echo.
    echo   [!] Server exited with code %errorlevel%.
    echo.
    pause
)
