@echo off
title JOHN TAMO — local preview
echo Starting the John Tamo site at http://localhost:8765 ...
cd /d "%~dp0"
npx -y http-server -p 8765 -s -c-1 -o
