# Dos turnos en la misma conversación: corre2.sh <sistema> <prompt 1> <salida 1> <prompt 2> <salida 2>
S=$(cat $1); A=$PWD; cd "$(mktemp -d)"; o="--tools= --strict-mcp-config --setting-sources="
claude -p --tools "" --strict-mcp-config --setting-sources "" --system-prompt "$S" < $A/$2 > $A/$3
claude -p -c --tools "" --strict-mcp-config --setting-sources "" --system-prompt "$S" < $A/$4 > $A/$5
