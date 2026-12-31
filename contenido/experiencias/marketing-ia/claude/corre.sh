# corre.sh <salida> <archivo de sistema> <archivo de prompt>
cd "$(mktemp -d)" && claude -p --tools "" --strict-mcp-config --setting-sources "" --no-session-persistence --system-prompt "$(cat $2)" < $3 > $1 2>$1.err
