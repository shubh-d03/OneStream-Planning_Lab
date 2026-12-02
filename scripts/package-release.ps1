param(
  [string]$Destination
)

$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$releaseName = 'BISP_OneStream_Fundamentals_Financial_Planning_Lab_v1.0'
if (-not $Destination) {
  $Destination = Join-Path $projectRoot 'dist'
}
New-Item -ItemType Directory -Path $Destination -Force | Out-Null
$outputRoot = (Resolve-Path -LiteralPath $Destination).Path
$releaseRoot = Join-Path $outputRoot $releaseName
$archive = Join-Path $outputRoot ($releaseName + '.zip')
if ((Test-Path -LiteralPath $releaseRoot) -or (Test-Path -LiteralPath $archive)) {
  throw "The target already contains the release. Choose an empty destination or archive the existing copy."
}

# The service worker's manifest is the allowlist for learner-facing web files.
$worker = Get-Content -LiteralPath (Join-Path $projectRoot 'sw.js') -Raw
$webFiles = [regex]::Matches($worker, "(?m)^  '([A-Za-z0-9/_.-]+)',\r?$") |
  ForEach-Object { $_.Groups[1].Value }
$releaseFiles = @($webFiles) + @('sw.js', 'scripts/serve.mjs', 'START_LAB.cmd', 'START_HERE.txt')
if ($webFiles -notcontains 'index.html' -or @($releaseFiles | Sort-Object -Unique).Count -ne $releaseFiles.Count) {
  throw 'The release allowlist is incomplete or contains duplicate files.'
}
foreach ($file in $releaseFiles) {
  if ($file.Split('/') -contains '..' -or -not (Test-Path -LiteralPath (Join-Path $projectRoot $file) -PathType Leaf)) {
    throw "Invalid release entry $file"
  }
}
New-Item -ItemType Directory -Path $releaseRoot | Out-Null
foreach ($file in $releaseFiles) {
  $source = Join-Path $projectRoot $file
  $target = Join-Path $releaseRoot $file
  New-Item -ItemType Directory -Path (Split-Path -Parent $target) -Force | Out-Null
  Copy-Item -LiteralPath $source -Destination $target
}

Add-Type -AssemblyName System.IO.Compression.FileSystem
[IO.Compression.ZipFile]::CreateFromDirectory($releaseRoot, $archive, [IO.Compression.CompressionLevel]::Optimal, $true)
$digest = (Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash.ToLowerInvariant()
"$digest  $releaseName.zip" | Set-Content -LiteralPath (Join-Path $outputRoot ($releaseName + '.zip.sha256')) -Encoding ascii
Write-Output "Packaged $($releaseFiles.Count) files in $releaseRoot"
Write-Output "$archive"
