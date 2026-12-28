$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

Push-Location -LiteralPath $root
try {
    if (!(Test-Path -LiteralPath 'docs/_site/index.html')) {
        & "$PSScriptRoot/build-docfx.ps1"
    }

    $busyPorts = [System.Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners().Port
    $port = 8080
    while ($port -in $busyPorts) { $port++ }

    Write-Host "Open http://localhost:$port/ in your browser. Press Ctrl+C to stop."
    dotnet docfx serve docs/_site --hostname localhost --port $port
    if ($LASTEXITCODE -ne 0) { throw 'DocFX preview server failed.' }
}
finally {
    Pop-Location
}
