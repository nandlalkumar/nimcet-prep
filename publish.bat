@echo off
setlocal
cd /d "%~dp0"

set "MSG=%~1"
if "%MSG%"=="" set "MSG=Update site"

git add -A

git diff --cached --quiet
if not errorlevel 1 (
    echo Nothing to publish - no changes since the last commit.
    goto :end
)

git commit -m "%MSG%"
if errorlevel 1 goto :end

git push
if errorlevel 1 (
    echo.
    echo Push failed. Check your GitHub sign-in and try again.
    goto :end
)

echo.
echo Published. GitHub Pages redeploys in about a minute.
echo https://nandlalkumar.github.io/nimcet-prep/

:end
echo.
pause
