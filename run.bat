@echo off
setlocal enabledelayedexpansion

title StyleSense AI
cd /d "%~dp0"

set "NODE_DIR=C:\Users\sama\node_bin\node-v20.18.0-win-x64"
if exist "%NODE_DIR%" (
    set "PATH=%NODE_DIR%;%PATH%"
)

python run.py

pause
