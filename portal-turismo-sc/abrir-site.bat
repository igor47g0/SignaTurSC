@echo off
title Descubra SC - Servidor Local
cd /d "%~dp0"
echo Iniciando servidor local para carregar os videos do YouTube...
echo Mantenha esta janela aberta enquanto navega no site.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$root = (Get-Location).Path; " ^
  "$port = 8085; " ^
  "$listener = New-Object System.Net.HttpListener; " ^
  "$listener.Prefixes.Add(('http://localhost:{0}/' -f $port)); " ^
  "$listener.Start(); " ^
  "Start-Process ('http://localhost:{0}/index.html' -f $port); " ^
  "Write-Host ('Site aberto em http://localhost:{0}/index.html (Ctrl+C para encerrar)' -f $port) -ForegroundColor Cyan; " ^
  "$mime = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.js'='application/javascript; charset=utf-8'; '.md'='text/markdown; charset=utf-8'; '.jpg'='image/jpeg'; '.png'='image/png'; '.svg'='image/svg+xml' }; " ^
  "try { while ($listener.IsListening) { " ^
  "  $ctx = $listener.GetContext(); " ^
  "  $rel = $ctx.Request.Url.AbsolutePath.TrimStart('/'); " ^
  "  if ([string]::IsNullOrWhiteSpace($rel)) { $rel = 'index.html' }; " ^
  "  $file = Join-Path $root $rel; " ^
  "  if ((Test-Path $file) -and -not (Get-Item $file).PSIsContainer) { " ^
  "    $ext = [System.IO.Path]::GetExtension($file).ToLower(); " ^
  "    $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' }; " ^
  "    $bytes = [System.IO.File]::ReadAllBytes($file); " ^
  "    $ctx.Response.ContentLength64 = $bytes.Length; " ^
  "    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length); " ^
  "  } else { $ctx.Response.StatusCode = 404 }; " ^
  "  $ctx.Response.OutputStream.Close(); " ^
  "} } finally { $listener.Stop() }"
