# Automated script to sync and push the GitHub Profile README to https://github.com/nittasamith1/nittasamith1
param (
    [string]$CommitMessage = "feat: revamp GitHub profile with professional AI/ML engineer portfolio details"
)

$ErrorActionPreference = "Stop"

$sourceReadme = "$PSScriptRoot\GITHUB_PROFILE_README.md"
if (-not (Test-Path $sourceReadme)) {
    Write-Error "Source README not found at $sourceReadme"
}

$repoUrl = "https://github.com/nittasamith1/nittasamith1.git"
$tempDir = Join-Path $env:TEMP "nittasamith1-profile-repo"

Write-Host "`n========================================================" -ForegroundColor Cyan
Write-Host "   GITHUB PROFILE README SYNC & PUSH UTILITY" -ForegroundColor Cyan
Write-Host "========================================================`n" -ForegroundColor Cyan

if (Test-Path $tempDir) {
    Remove-Item -Recurse -Force $tempDir -ErrorAction SilentlyContinue
}

Write-Host "[1/3] Checking & cloning remote repository: $repoUrl" -ForegroundColor Yellow
$cloneSuccess = $false
try {
    git clone $repoUrl $tempDir
    $cloneSuccess = $true
} catch {
    Write-Host "`n[!] Could not clone https://github.com/nittasamith1/nittasamith1.git" -ForegroundColor Red
    Write-Host "If you have not created this repository yet, please follow these simple steps:" -ForegroundColor Yellow
    Write-Host "  1. Go to: https://github.com/new" -ForegroundColor White
    Write-Host "  2. Repository name: nittasamith1 (must match your username exactly)" -ForegroundColor White
    Write-Host "  3. Set visibility: Public" -ForegroundColor White
    Write-Host "  4. Check: 'Add a README file'" -ForegroundColor White
    Write-Host "  5. Click 'Create repository'" -ForegroundColor White
    Write-Host "`nOnce created, re-run this script to automatically push the updated README!`n" -ForegroundColor Green
    return
}

if ($cloneSuccess) {
    Write-Host "`n[2/3] Updating README.md with executive AI/ML portfolio content..." -ForegroundColor Yellow
    $destReadme = Join-Path $tempDir "README.md"
    Copy-Item -Path $sourceReadme -Destination $destReadme -Force

    Push-Location $tempDir
    try {
        git add README.md
        $changes = git status --porcelain
        if ($changes) {
            Write-Host "`n[3/3] Committing and pushing changes to GitHub..." -ForegroundColor Yellow
            git commit -m $CommitMessage
            git push origin HEAD
            Write-Host "`n>>> SUCCESS! Your GitHub profile has been updated!" -ForegroundColor Green
            Write-Host ">>> Visit your live profile: https://github.com/nittasamith1`n" -ForegroundColor Cyan
        } else {
            Write-Host "`n[=] Profile README on GitHub is already identical to GITHUB_PROFILE_README.md." -ForegroundColor Green
            Write-Host ">>> Visit your live profile: https://github.com/nittasamith1`n" -ForegroundColor Cyan
        }
    } finally {
        Pop-Location
    }
}
