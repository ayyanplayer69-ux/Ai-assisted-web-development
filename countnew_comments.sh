#!/bin/bash

OUTPUT_FILE="MuhammadAyyan_bash_report.txt"

> "$OUTPUT_FILE"

log() {
    echo "$1" | tee -a "$OUTPUT_FILE"
}

log "New Comment Block Report"
log "Generated: $(date)"
log ""

TOTAL=0

log "HTML Files"
for file in *.html; do
    if [ -f "$file" ]; then
        COUNT=$(grep -c -i "<!--.*new" "$file")
        log "$file: $COUNT new comment(s)"
        TOTAL=$((TOTAL + COUNT))
    fi
done
log ""

log "CSS Files"
for file in *.css; do
    if [ -f "$file" ]; then
        COUNT=$(grep -c -i "/\*.*new" "$file")
        log "$file: $COUNT new comment(s)"
        TOTAL=$((TOTAL + COUNT))
    fi
done
log ""

log "JavaScript Files"
for file in *.js; do
    if [ -f "$file" ]; then
        COUNT=$(grep -c -i "//.*new" "$file")
        log "$file: $COUNT new comment(s)"
        TOTAL=$((TOTAL + COUNT))
    fi
done
log ""

log "TOTAL new comments across all files: $TOTAL"

echo ""
echo "Report saved to $OUTPUT_FILE"
