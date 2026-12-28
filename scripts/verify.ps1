param(
    [ValidateSet('Build', 'Test')]
    [string] $Mode = 'Test'
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$manifests = Get-Item -Path "$root/package.json", "$root/apps/*/package.json", "$root/exercises/*/package.json" -ErrorAction SilentlyContinue
$ran = 0

foreach ($manifest in $manifests) {
    $project = Get-Content -LiteralPath $manifest.FullName -Raw -Encoding UTF8 | ConvertFrom-Json
    $scripts = if ($Mode -eq 'Test') { 'test' } else { 'lint', 'format:check', 'typecheck', 'build' }
    $available = @($scripts | Where-Object { $project.scripts.$_ })
    if ($available.Count -eq 0) {
        Write-Host "Skipping $($manifest.DirectoryName) without $Mode scripts."
        continue
    }

    Push-Location -LiteralPath $manifest.DirectoryName
    try {
        if (!(Test-Path -LiteralPath 'package-lock.json')) {
            throw "Commit package-lock.json for $($manifest.DirectoryName) before running npm ci."
        }
        npm ci --no-audit --no-fund
        if ($LASTEXITCODE -ne 0) { throw "npm ci failed in $PWD" }
        foreach ($script in $available) {
            Write-Host "Running $script in $PWD"
            npm run $script
            if ($LASTEXITCODE -ne 0) { throw "$script failed in $PWD" }
            $ran++
        }
    }
    finally {
        Pop-Location
    }
}

if ($ran -eq 0) {
    $message = "No $Mode scripts found at the root, apps/* or exercises/*. No checks ran."
    Write-Host $message
    if ($env:GITHUB_STEP_SUMMARY) { Add-Content -LiteralPath $env:GITHUB_STEP_SUMMARY -Value $message }
}
