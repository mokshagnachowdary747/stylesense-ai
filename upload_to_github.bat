@echo off
title Upload StyleSense AI to GitHub
set "PATH=C:\Users\sama\AppData\Local\Programs\Git\cmd;%PATH%"
cd /d "%~dp0"

echo =================================================================
echo        StyleSense AI - 1-Click GitHub Repository Uploader
echo =================================================================
echo.
echo [Step 1/2] Connecting to GitHub...
gh auth login --web -p https

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [!] Login was cancelled or failed.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [Step 2/2] Creating GitHub repository and pushing all project files...
gh repo create stylesense-ai --public --source=. --remote=origin --push

if %ERRORLEVEL% EQU 0 (
    echo.
    echo =================================================================
    echo   [SUCCESS] Your project has been uploaded to GitHub!
    echo =================================================================
) else (
    echo.
    echo If repository already exists, pushing directly...
    git push -u origin main
)

echo.
pause
