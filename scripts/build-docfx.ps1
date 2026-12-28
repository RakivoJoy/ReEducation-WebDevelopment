# Requires the .NET 10 SDK, Node 24 and the dependencies in practice/.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

Push-Location -LiteralPath $root
try {
    if (!(Test-Path -LiteralPath 'practice/node_modules/vitest/package.json')) {
        throw 'Install the link checker first with npm ci --prefix practice from the repository root.'
    }

    dotnet tool restore
    if ($LASTEXITCODE -ne 0) { throw 'DocFX tool restore failed.' }

    dotnet docfx docfx.json
    if ($LASTEXITCODE -ne 0) { throw 'DocFX build failed.' }

    npm run test:links --prefix practice
    if ($LASTEXITCODE -ne 0) { throw 'Documentation link checks failed.' }

    Write-Host "Documentation ready in $root/docs/_site"
}
finally {
    Pop-Location
}
