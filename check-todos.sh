#!/bin/sh
# CI rule: no TODO comments in source files
if grep -n "TODO" ./*.js; then
  echo "ERROR: TODO comments are not allowed on main — resolve them before merging"
  exit 1
fi
