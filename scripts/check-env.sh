#!/usr/bin/env bash
set -euo pipefail

has_command() {
  command -v "$1" >/dev/null 2>&1
}

print_check() {
  local label="$1"
  local status="$2"
  local detail="${3:-}"

  if [[ -n "$detail" ]]; then
    printf '%s %s - %s\n' "$status" "$label" "$detail"
  else
    printf '%s %s\n' "$status" "$label"
  fi
}

check_version() {
  local command_name="$1"
  local version_command="$2"

  if has_command "$command_name"; then
    local version
    version="$(eval "$version_command" 2>/dev/null | head -n 1 || true)"
    print_check "$command_name" "[OK]" "$version"
  else
    print_check "$command_name" "[NG]" "not found"
  fi
}

check_macos_app() {
  local label="$1"
  shift

  for candidate in "$@"; do
    if [[ -e "$candidate" ]]; then
      print_check "$label" "[OK]" "$candidate"
      return
    fi
  done

  print_check "$label" "[WARNING]" "not found in common /Applications paths"
}

check_windows_path() {
  local label="$1"
  shift

  for candidate in "$@"; do
    if [[ -e "$candidate" ]]; then
      print_check "$label" "[OK]" "$candidate"
      return
    fi
  done

  print_check "$label" "[WARNING]" "not found in common Program Files paths"
}

check_version "node" "node --version"
check_version "npm" "npm --version"
check_version "git" "git --version"
check_version "claude" "claude --version"

if has_command claude; then
  if claude mcp list >/tmp/claude-adobe-mcp-list.txt 2>/tmp/claude-adobe-mcp-list.err; then
    print_check "claude mcp list" "[OK]" "command succeeded"
  else
    print_check "claude mcp list" "[WARNING]" "command failed; check Claude Code login and MCP config"
  fi
fi

case "$(uname -s)" in
  Darwin)
    check_macos_app "Illustrator Beta" \
      "/Applications/Adobe Illustrator (Beta)/Adobe Illustrator (Beta).app" \
      "/Applications/Adobe Illustrator.app"
    check_macos_app "After Effects" \
      "/Applications/Adobe After Effects 2026/Adobe After Effects 2026.app" \
      "/Applications/Adobe After Effects 2025/Adobe After Effects 2025.app" \
      "/Applications/Adobe After Effects 2024/Adobe After Effects 2024.app"
    ;;
  MINGW* | MSYS* | CYGWIN*)
    check_windows_path "Illustrator Beta" \
      "/c/Program Files/Adobe/Adobe Illustrator (Beta)/Support Files/Contents/Windows/Illustrator.exe" \
      "/c/Program Files/Adobe/Adobe Illustrator/Support Files/Contents/Windows/Illustrator.exe"
    check_windows_path "After Effects" \
      "/c/Program Files/Adobe/Adobe After Effects 2026/Support Files/AfterFX.exe" \
      "/c/Program Files/Adobe/Adobe After Effects 2025/Support Files/AfterFX.exe" \
      "/c/Program Files/Adobe/Adobe After Effects 2024/Support Files/AfterFX.exe"
    ;;
  *)
    print_check "Adobe app path check" "[WARNING]" "unsupported OS for automatic app detection"
    ;;
esac
