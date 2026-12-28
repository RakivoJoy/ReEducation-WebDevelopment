# Run every Vitest project without reinstalling dependencies.
$ErrorActionPreference = 'Stop'
Push-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
try {
    npm test
    exit $LASTEXITCODE
}
finally {
    Pop-Location
}
