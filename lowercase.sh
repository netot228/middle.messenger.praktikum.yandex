
#!/usr/bin/env bash
set -euo pipefail

git ls-files -z | while IFS= read -r -d '' f; do
  lower=$(printf '%s' "$f" | tr '[:upper:]' '[:lower:]')

  if [ "$f" != "$lower" ]; then
    # на регистронечувствительной ФС src/login уже указывает на тот же физический каталог
    mkdir -p "$(dirname "$lower")"
    git mv "$f" "$lower.tmp-gitmove"
    git mv "$lower.tmp-gitmove" "$lower"
    echo "renamed: $f -> $lower"
  fi
done
