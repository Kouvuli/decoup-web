#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
message=$(mktemp)
trap 'rm -f "$message"' EXIT HUP INT TERM
for subject in 'feat: DU-123 add booking' 'fix(api): DU-09901 handle empty requests' 'feat(api)!: DU-7 change contract' 'docs: DU-42 update guide' 'revert: DU-88 undo booking'; do
    printf '%s\n' "$subject" > "$message"
    sh .githooks/commit-msg "$message"
done
for subject in '' 'update stuff' 'unknown: DU-123 message' 'feat: ' 'feat(): DU-123 message' 'feat: add booking' 'feat: du-123 wrong case' 'feat: DE-123 old prefix' 'feat: DU-ABC wrong id' 'feat: DU-123  double space'; do
    printf '%s\n' "$subject" > "$message"
    if sh .githooks/commit-msg "$message" 2>/dev/null; then
        echo "Invalid subject accepted: $subject" >&2
        exit 1
    fi
done
echo 'Commit convention checks passed.'
