#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILL_SRC="$REPO_ROOT/skill/human-nature"

# Ensure internal relative symlinks exist so the skill can reach catalog/ and myths/
# cleanly even when accessed through global symlinks from any workspace.
ln -sfn "../../catalog" "$SKILL_SRC/kb-catalog"
ln -sfn "../../myths" "$SKILL_SRC/kb-myths"

link_target() {
  local parent_dir="$1"
  local link_path="$parent_dir/human-nature"
  if [[ -d "$parent_dir" || -L "$parent_dir" ]]; then
    ln -sfn "$SKILL_SRC" "$link_path"
    echo "Linked: $link_path -> $SKILL_SRC"
  fi
}

# Link into ~/.agents/skills first (shared hub), then tool-specific skill dirs
link_target "$HOME/.agents/skills"

if [[ -d "$HOME/.gemini/config/skills" ]]; then
  if [[ -L "$HOME/.agents/skills/human-nature" ]]; then
    ln -sfn "$HOME/.agents/skills/human-nature" "$HOME/.gemini/config/skills/human-nature"
    echo "Linked: $HOME/.gemini/config/skills/human-nature -> $HOME/.agents/skills/human-nature"
  else
    link_target "$HOME/.gemini/config/skills"
  fi
fi

link_target "$HOME/.claude/skills"
link_target "$HOME/.codex/skills"

echo "Done. The 'human-nature' skill is now available globally."
