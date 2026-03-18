$ErrorActionPreference = "Stop"

function Decode-UnicodeEscapes {
  param([string]$Value)
  return [System.Text.RegularExpressions.Regex]::Unescape($Value)
}

$outputDir = Join-Path $PSScriptRoot "..\\public\\narration"
New-Item -ItemType Directory -Force $outputDir | Out-Null

$segments = @(
  @{
    File = "scene-01-hero.wav"
    Text = "\u5357\u6975\u6761\u7d04\u306f\u3001\u5357\u6975\u3092\u5e73\u548c\u3068\u79d1\u5b66\u306e\u305f\u3081\u306b\u4f7f\u3046\u3068\u5b9a\u3081\u305f\u56fd\u969b\u6761\u7d04\u3067\u3059\u3002"
  },
  @{
    File = "scene-02-timeline.wav"
    Text = "\u0031\u0039\u0035\u0039\u5e74\u306b\u7f72\u540d\u3055\u308c\u3001\u0031\u0039\u0036\u0031\u5e74\u306b\u767a\u52b9\u3057\u307e\u3057\u305f\u3002\u51b7\u6226\u306e\u6642\u4ee3\u306b\u3001\u5bfe\u7acb\u3088\u308a\u5171\u540c\u7814\u7a76\u3092\u9078\u3093\u3060\u70b9\u304c\u7279\u5fb4\u3067\u3059\u3002"
  },
  @{
    File = "scene-03-principles.wav"
    Text = "\u6761\u7d04\u306e\u67f1\u306f\u56db\u3064\u3067\u3059\u3002\u5e73\u548c\u5229\u7528\u3001\u79d1\u5b66\u306e\u81ea\u7531\u3001\u60c5\u5831\u5171\u6709\u3001\u305d\u3057\u3066\u9818\u6709\u6a29\u554f\u984c\u306e\u51cd\u7d50\u3067\u3059\u3002"
  },
  @{
    File = "scene-04-governance.wav"
    Text = "\u5bfe\u8c61\u306f\u5357\u7def\u0036\u0030\u5ea6\u4ee5\u5357\u3002\u6838\u5b9f\u9a13\u3084\u653e\u5c04\u6027\u5ec3\u68c4\u7269\u306e\u51e6\u5206\u306f\u7981\u6b62\u3055\u308c\u3001\u67fb\u5bdf\u3067\u900f\u660e\u6027\u3082\u78ba\u4fdd\u3055\u308c\u307e\u3059\u3002"
  },
  @{
    File = "scene-05-environment.wav"
    Text = "\u305d\u306e\u5f8c\u306f\u74b0\u5883\u4fdd\u8b77\u3082\u5f37\u5316\u3055\u308c\u307e\u3057\u305f\u3002\u0031\u0039\u0039\u0031\u5e74\u306e\u8b70\u5b9a\u66f8\u3067\u3001\u9271\u7269\u8cc7\u6e90\u6d3b\u52d5\u306f\u539f\u5247\u3068\u3057\u3066\u7981\u6b62\u3055\u308c\u307e\u3059\u3002"
  },
  @{
    File = "scene-06-outro.wav"
    Text = "\u5357\u6975\u6761\u7d04\u306f\u3001\u56fd\u969b\u5354\u8abf\u3067\u5730\u7403\u898f\u6a21\u306e\u8ab2\u984c\u306b\u5411\u304d\u5408\u3046\u305f\u3081\u306e\u3001\u91cd\u8981\u306a\u30e2\u30c7\u30eb\u306b\u306a\u3063\u3066\u3044\u307e\u3059\u3002"
  }
)

foreach ($segment in $segments) {
  $path = Join-Path $outputDir $segment.File
  $voice = New-Object -ComObject SAPI.SpVoice
  $token = $voice.GetVoices() | Where-Object {
    $_.GetDescription() -eq "Microsoft Haruka Desktop - Japanese"
  } | Select-Object -First 1

  if ($null -eq $token) {
    throw "Microsoft Haruka Desktop - Japanese voice is not installed."
  }

  $voice.Voice = $token
  $voice.Rate = 1

  $stream = New-Object -ComObject SAPI.SpFileStream
  $stream.Open($path, 3, $false)
  $voice.AudioOutputStream = $stream
  $voice.Speak((Decode-UnicodeEscapes $segment.Text)) | Out-Null
  $stream.Close()

  [pscustomobject]@{
    File = $segment.File
    Path = (Resolve-Path $path).Path
  }
}
