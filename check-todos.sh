#!/bin/sh
# CI rule: no TODO comments in source files, except the requested NaN note.
if grep -n "TODO" ./*.js | grep -v '^./stats.js:[0-9]*:// TODO: handle NaN inputs'; then
  echo "ERROR: TODO comments are not allowed on main — resolve them before merging"
  exit 1
fi
