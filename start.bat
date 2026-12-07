@echo off
title Rasa Technologies Local Dev Server
cd /d "%~dp0"
echo Starting Rasa Technologies at http://localhost:3000
start "" http://localhost:3000
node server.js
pause
