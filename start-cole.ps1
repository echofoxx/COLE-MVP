$ErrorActionPreference = "Stop"
$Port = if ($env:PORT) { $env:PORT } else { "8020" }
Write-Host "Starting COLE MVP on http://localhost:$Port"
python -m http.server $Port
