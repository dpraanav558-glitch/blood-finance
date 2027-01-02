#!/bin/sh
# Tries the program on the system where it stands: sh tool/try.sh ./blood-finance
set -eu
program=$1
same() { if [ "$1" != "$2" ]; then echo "wrong: \"$1\" and not \"$2\""; exit 1; fi; }
one() { "$program" "$@" | tr -d '\r'; }
same "$(one emi 10,00,000 9 12 --value)" "87451.48"
same "$(one xirr "2026-04-10=-50000 2027-04-10=60000" --value)" "20"
same "$(one both_regimes --json 2026 1425000 1450000 | grep -c '"ok":true')" "1"
one list | grep -q "What do I pay every month?"
one help emi | grep -q "required"
# A reason in words, and a code that is not 0.
if "$program" emi 1000 9 0 > /dev/null 2> reason.txt; then echo "wrong: a loan of no months was worked out"; exit 1; fi
grep -q "at least one month" reason.txt
if "$program" nothing 2> reason.txt; then echo "wrong: an unknown function was accepted"; exit 1; fi
rm reason.txt
# Files, and standard input.
same "$(one check_report page/tea.xml page/tea_cal.xml | head -n 1)" "3 sums checked: 1 adds up, 1 differs by rounding only, 1 does not add up."
same "$(one check_report - page/tea_cal.xml < page/tea.xml | head -n 1)" "3 sums checked: 1 adds up, 1 differs by rounding only, 1 does not add up."
# One message on each line, for an assistant that speaks MCP.
printf '%s\n' '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"try","version":"1"}}}' '{"jsonrpc":"2.0","method":"notifications/initialized"}' '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"finance_calculate","arguments":{"function":"emi","inputs":{"loan":"1000000","percent":"9","months":"12"}}}}' | one mcp > answers.txt
same "$(wc -l < answers.txt | tr -d ' ')" "2"
grep -q "87,451.48" answers.txt
rm answers.txt
echo "good: $program"
