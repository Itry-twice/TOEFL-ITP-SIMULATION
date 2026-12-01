@echo off
chcp 65001 >nul
title TOEFL ITP Simulator
cd /d "%~dp0"
echo Iniciando servidor TOEFL ITP Simulator...
start "" http://localhost:3000
node server.js
pause
