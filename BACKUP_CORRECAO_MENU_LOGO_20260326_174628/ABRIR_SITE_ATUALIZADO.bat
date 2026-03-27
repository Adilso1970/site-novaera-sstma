@echo off
setlocal
cd /d "%~dp0"
set "PORT=8090"

where py >nul 2>nul
if %errorlevel%==0 (
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$proj=(Get-Location).Path; $port=$env:PORT; $proc=Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match ('http\.server\s+' + $port) -and $_.CommandLine -match [regex]::Escape($proj) }; if(-not $proc){ Start-Process -FilePath 'py' -ArgumentList '-3','-m','http.server',$port,'--bind','127.0.0.1' -WorkingDirectory $proj -WindowStyle Hidden }; Start-Sleep -Seconds 2; Start-Process ('http://127.0.0.1:' + $port + '/index.html?v=' + [DateTimeOffset]::UtcNow.ToUnixTimeSeconds())"
  exit /b
)

where python >nul 2>nul
if %errorlevel%==0 (
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$proj=(Get-Location).Path; $port=$env:PORT; $proc=Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match ('http\.server\s+' + $port) -and $_.CommandLine -match [regex]::Escape($proj) }; if(-not $proc){ Start-Process -FilePath 'python' -ArgumentList '-m','http.server',$port,'--bind','127.0.0.1' -WorkingDirectory $proj -WindowStyle Hidden }; Start-Sleep -Seconds 2; Start-Process ('http://127.0.0.1:' + $port + '/index.html?v=' + [DateTimeOffset]::UtcNow.ToUnixTimeSeconds())"
  exit /b
)

start "" "%~dp0index.html"