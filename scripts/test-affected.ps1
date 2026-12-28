# Run tests selected from staged, unstaged and untracked changes.
$ErrorActionPreference = 'Stop'
Push-Location -LiteralPath (Split-Path -Parent $PSScriptRoot)
try {
    npm run test:affected
    exit $LASTEXITCODE
}
finally {
    Pop-Location
}
