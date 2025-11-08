#!/bin/bash

# --- CONFIG ---
REPO="LiaMajaca/Authentix"   # 👈 change this to your actual GitHub repo path (username/repo)
LABEL="Sprint 1"       # Label to apply to all issues
ISSUE_FILE="sprint1_issues.txt"

# --- MAIN ---
echo "📋 Creating all issues under label '$LABEL'..."
echo

while IFS="|" read -r title body labels; do
  # Trim whitespace
  title=$(echo "$title" | xargs)
  body=$(echo "$body" | xargs)

  echo "📝 Creating issue: $title"
  gh issue create \
    --repo "$REPO" \
    --title "$title" \
    --body "$body" \
    --label "$LABEL" >/dev/null

  echo "✅ Created: $title (label: $LABEL)"
  echo
done < "$ISSUE_FILE"

echo "🎉 All issues created successfully with label '$LABEL'!"
