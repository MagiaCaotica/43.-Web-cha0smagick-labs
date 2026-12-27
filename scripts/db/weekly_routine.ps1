# Rutina semanal de datos: ingesta principal + datos de docs/precios/canal.
# Ejecutada por la tarea programada "Cha0smagick Weekly DB Ingest" (lunes 09:00).
$ErrorActionPreference = "Continue"
$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
Set-Location $root
$log = Join-Path $root "logs\weekly-ingest.log"
New-Item -ItemType Directory -Force -Path (Split-Path $log) | Out-Null
$env:PYTHONIOENCODING = "utf-8"
$started = Get-Date -Format "yyyy-MM-ddTHH:mm:ss"
"[$started] weekly routine start" | Out-File -FilePath $log -Append -Encoding utf8
$out1 = & python scripts\db\ingest.py --summary 2>&1
$code1 = $LASTEXITCODE
$out1 | Out-File -FilePath $log -Append -Encoding utf8
$out2 = & python scripts\db\ingest_docs_data.py 2>&1
$code2 = $LASTEXITCODE
$out2 | Out-File -FilePath $log -Append -Encoding utf8
$finished = Get-Date -Format "yyyy-MM-ddTHH:mm:ss"
"[$finished] weekly routine done ingest=$code1 docs=$code2" | Out-File -FilePath $log -Append -Encoding utf8
if ($code1 -ne 0) { exit $code1 }
exit $code2
