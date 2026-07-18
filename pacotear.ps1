# Script de Empacotamento do Resume Builder em um arquivo único JAR e Batch executável

Write-Host "======================================================================" -ForegroundColor Green
Write-Host "Iniciando o empacotamento completo do Resume Builder..." -ForegroundColor Green
Write-Host "======================================================================" -ForegroundColor Green

# 1. Compilar o Front-end
Write-Host "Passo 1/5: Compilando o front-end React com Vite..." -ForegroundColor Cyan
Set-Location -Path "$PSScriptRoot\ats-frontend"
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Erro ao compilar o front-end!" -ForegroundColor Red
    Exit
}

# 2. Criar pasta static no Back-end e limpar conteúdo antigo
Write-Host "`nPasso 2/5: Preparando pasta de recursos estáticos no back-end..." -ForegroundColor Cyan
$staticPath = "$PSScriptRoot\ats-backend\src\main\resources\static"
if (Test-Path $staticPath) {
    Remove-Item -Path "$staticPath\*" -Recurse -Force
} else {
    New-Item -ItemType Directory -Path $staticPath -Force | Out-Null
}

# 3. Copiar arquivos compilados do front-end para o back-end
Write-Host "Passo 3/5: Copiando os arquivos compilados do front-end..." -ForegroundColor Cyan
Copy-Item -Path "$PSScriptRoot\ats-frontend\dist\*" -Destination $staticPath -Recurse -Force

# 4. Compilar o Back-end (Gera o JAR único)
Write-Host "`nPasso 4/5: Compilando o back-end Java e gerando o JAR executável..." -ForegroundColor Cyan
Set-Location -Path "$PSScriptRoot\ats-backend"
.\mvnw clean package
if ($LASTEXITCODE -ne 0) {
    Write-Host "Erro ao compilar o back-end!" -ForegroundColor Red
    Exit
}

# 5. Copiar JAR para a raiz do projeto e criar script de execução
Write-Host "`nPasso 5/5: Criando executáveis e atalhos na raiz..." -ForegroundColor Cyan
$targetJar = Get-ChildItem -Path "$PSScriptRoot\ats-backend\target\*.jar" | Select-Object -First 1
if ($targetJar) {
    Copy-Item -Path $targetJar.FullName -Destination "$PSScriptRoot\ResumeBuilder.jar" -Force
    Write-Host "Sucesso: ResumeBuilder.jar copiado para a raiz." -ForegroundColor Green
} else {
    Write-Host "Erro: Arquivo JAR não encontrado na pasta target!" -ForegroundColor Red
    Exit
}

# Criar arquivo Iniciar.bat para execução com duplo clique
$batContent = @"
@echo off
title Iniciando Resume Builder
echo Iniciando o servidor de currículos local...
start "" http://localhost:8085
java -jar "%~dp0ResumeBuilder.jar"
pause
"@

$batContent | Out-File -FilePath "$PSScriptRoot\Iniciar.bat" -Encoding Ascii -Force
Write-Host "Sucesso: Arquivo 'Iniciar.bat' gerado na raiz." -ForegroundColor Green

Write-Host "`n======================================================================" -ForegroundColor Green
Write-Host "Empacotamento Concluído com Sucesso!" -ForegroundColor Green
Write-Host "Agora você pode executar o projeto clicando duas vezes em 'Iniciar.bat'." -ForegroundColor Green
Write-Host "======================================================================" -ForegroundColor Green

Set-Location -Path $PSScriptRoot
