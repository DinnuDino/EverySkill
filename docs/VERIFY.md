# Verify what you run

EverySkill includes an installer that edits your agent configuration. You should not have
to trust it blindly. This page explains what the installer touches, what the manifest
covers, and how to check a clone before running anything.

## What the installer is allowed to write

| Path | What happens |
|---|---|
| Host instruction file (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/…`, `.windsurf/rules/…`) | Backed up once, then only the text between `<!-- BEGIN EVERYSKILL INSTRUCTIONS -->` and `<!-- END EVERYSKILL INSTRUCTIONS -->` is replaced. |
| Host content directories (`skills/`, `agents/`, `commands/`, `rules/`) | Files are copied from this repository. Nothing is downloaded. |
| Host MCP configuration | Entries are translated from `mcp/servers.json`. Values are placeholders or environment-variable references, never live credentials. |

The repository does not contain API keys, tokens, cookies, or session data. If you find
one, treat it as a security report and open an issue.

## Manifest coverage

`MANIFEST.sha256` lists the SHA-256 hash of every tracked file in the repository, in
`sha256sum` format:

```
<hash>  <relative/path>
```

`MANIFEST.sha256` does not hash itself, and generated build output is excluded from
version control. Everything the installer reads is covered.

## Check a clone

Linux, macOS, or WSL:

```bash
sha256sum -c MANIFEST.sha256
```

Windows PowerShell:

```powershell
$bad = 0
Get-Content MANIFEST.sha256 | ForEach-Object {
  if ($_ -match '^([0-9a-f]{64})  (.+)$') {
    $expected = $Matches[1]
    $file = $Matches[2]
    $actual = (Get-FileHash -Algorithm SHA256 -LiteralPath $file).Hash.ToLower()
    if ($actual -ne $expected) { Write-Host "MISMATCH $file"; $bad++ }
  }
}
if ($bad -eq 0) { "OK: all files match" } else { "FAILED: $bad file(s)" }
```

A clean result means the files you are about to install match the published manifest.

## Read these before installing

| File | Why it matters |
|---|---|
| `mcp/servers.json` | Server commands, URLs, and placeholders. Confirm there are no live keys. |
| `agents/everyskill-installer.md` | The installer's write scope, backup step, and merge procedure. |
| `system-instructions.json` | Host detection and target paths. |
| `cli/` | Skill manager and helper scripts. |

## Regenerate the manifest

After an intentional change, rebuild the manifest from the repository root.

PowerShell:

```powershell
$lines = git ls-files | Where-Object { $_ -ne 'MANIFEST.sha256' } | ForEach-Object {
  $hash = (Get-FileHash -Algorithm SHA256 -LiteralPath $_).Hash.ToLower()
  "$hash  $_"
}
$utf8 = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText("$PWD/MANIFEST.sha256", (($lines -join "`n") + "`n"), $utf8)
```

The manifest is written as UTF-8 without BOM and LF line endings so `sha256sum -c`
works identically on every platform. `.gitattributes` keeps tracked text at LF on
checkout for the same reason.

Then verify the result with the check command above before committing.
