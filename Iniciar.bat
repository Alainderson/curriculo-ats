@echo off
title Iniciando Resume Builder
echo Iniciando o servidor de curr??culos local...
start "" http://localhost:8085
java -jar "%~dp0ResumeBuilder.jar"
pause
