# Builds dist/yt-video-age-badge.zip for a GitHub release.
# The ZIP contains one folder, yt-video-age-badge/, with only the files the
# extension needs (no docs, screenshots or editor files).
#
# Usage (from the repository root):  powershell -File tools/build-release.ps1

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem

$root    = Split-Path -Parent $PSScriptRoot
$name    = 'yt-video-age-badge'
$version = (Get-Content (Join-Path $root 'manifest.json') -Raw | ConvertFrom-Json).version
$files   = @(
  'manifest.json', 'content.js', 'content.css', 'i18n.js',
  'options.html', 'options.js', 'LICENSE', 'README.md',
  'icons/icon16.png', 'icons/icon48.png', 'icons/icon128.png'
)

$dist = Join-Path $root 'dist'
New-Item -ItemType Directory -Force $dist | Out-Null
$zipPath = Join-Path $dist "$name.zip"
if (Test-Path $zipPath) { Remove-Item $zipPath }

$zip = [IO.Compression.ZipFile]::Open($zipPath, 'Create')
try {
  foreach ($f in $files) {
    $src = Join-Path $root $f
    if (-not (Test-Path $src)) { throw "Missing file: $f" }
    # forward slashes so the ZIP unpacks correctly on every OS
    [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $src, "$name/$f", 'Optimal')
  }
} finally { $zip.Dispose() }

Write-Host "Built $zipPath (version $version)"
