$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)

$pastaProjeto = Split-Path -Parent $MyInvocation.MyCommand.Path

function Escrever-Titulo($texto) {
    Write-Host ''
    Write-Host ('=' * 72) -ForegroundColor DarkGray
    Write-Host $texto -ForegroundColor Cyan
    Write-Host ('=' * 72) -ForegroundColor DarkGray
}

try {
    Escrever-Titulo 'PUBLICAÇÃO AUTOMÁTICA DO SITE'

    if (-not (Test-Path $pastaProjeto)) {
        throw "Pasta do projeto não encontrada: $pastaProjeto"
    }

    $gitCmd = Get-Command git -ErrorAction SilentlyContinue
    if (-not $gitCmd) {
        throw 'Git não encontrado. Instale o Git e tente novamente.'
    }

    Set-Location $pastaProjeto

    if (-not (Test-Path (Join-Path $pastaProjeto '.git'))) {
        throw 'Este projeto não está inicializado como repositório Git.'
    }

    Write-Host "Pasta do projeto: $pastaProjeto" -ForegroundColor Yellow

    $branchAtual = (git branch --show-current 2>$null).Trim()
    if ([string]::IsNullOrWhiteSpace($branchAtual)) {
        $branchAtual = 'main'
    }

    Write-Host "Branch atual: $branchAtual" -ForegroundColor Yellow

    Escrever-Titulo 'VERIFICANDO ALTERAÇÕES'

    git add .

    $mudancas = git status --porcelain

    if ([string]::IsNullOrWhiteSpace(($mudancas | Out-String))) {
        Write-Host 'Nenhuma alteração nova para publicar.' -ForegroundColor Green
        Write-Host 'O site no Netlify já está alinhado com o GitHub.' -ForegroundColor Green
        Read-Host 'Pressione ENTER para finalizar'
        exit 0
    }

    Write-Host 'Alterações encontradas. Preparando commit...' -ForegroundColor Green

    $dataHora = Get-Date -Format 'dd/MM/yyyy HH:mm:ss'
    $mensagemCommit = "Atualizacao automatica do site - $dataHora"

    Escrever-Titulo 'CRIANDO COMMIT'
    git commit -m $mensagemCommit

    Escrever-Titulo 'ENVIANDO PARA O GITHUB'
    git push origin $branchAtual

    Escrever-Titulo 'PUBLICAÇÃO CONCLUÍDA'
    Write-Host 'GitHub atualizado com sucesso.' -ForegroundColor Green
    Write-Host 'O Netlify agora fará o deploy automático do site.' -ForegroundColor Green
    Write-Host ''
    Write-Host 'Dica: aguarde alguns instantes e atualize o domínio no navegador.' -ForegroundColor Cyan
}
catch {
    Write-Host ''
    Write-Host 'ERRO NA PUBLICAÇÃO:' -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
}
finally {
    Write-Host ''
    Read-Host 'Pressione ENTER para finalizar'
}