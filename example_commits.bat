@echo off
REM Example script showing how to commit with different authors
REM EDIT THE NAMES AND EMAILS BELOW BEFORE RUNNING

REM ============================================
REM EDIT THESE VALUES:
REM ============================================
set PERSON1_NAME=Person One
set PERSON1_EMAIL=person1@example.com

set PERSON2_NAME=Person Two
set PERSON2_EMAIL=person2@example.com
REM ============================================

echo ========================================
echo Example: Committing with Different Authors
echo ========================================
echo.
echo This script demonstrates how to commit different parts
echo of your project with different authors.
echo.
echo Make sure to edit the names and emails at the top of this file!
echo.
pause

echo.
echo Step 1: Committing backend as %PERSON1_NAME%
echo ----------------------------------------
git add backend/
git commit --author="%PERSON1_NAME% <%PERSON1_EMAIL%>" -m "Backend: FastAPI implementation with authentication, contracts, and projects"
if %errorlevel% equ 0 (
    echo ✓ Backend committed successfully
) else (
    echo ✗ Error committing backend
)
echo.

echo Step 2: Committing frontend as %PERSON2_NAME%
echo ----------------------------------------
git add frontend/
git commit --author="%PERSON2_NAME% <%PERSON2_EMAIL%>" -m "Frontend: React application with dashboard, projects, and contracts"
if %errorlevel% equ 0 (
    echo ✓ Frontend committed successfully
) else (
    echo ✗ Error committing frontend
)
echo.

echo Step 3: Committing documentation as %PERSON1_NAME%
echo ----------------------------------------
git add *.md
git commit --author="%PERSON1_NAME% <%PERSON1_EMAIL%>" -m "Documentation: Setup guides and troubleshooting"
if %errorlevel% equ 0 (
    echo ✓ Documentation committed successfully
) else (
    echo ✗ Error committing documentation
)
echo.

echo Step 4: Committing git helper scripts as %PERSON2_NAME%
echo ----------------------------------------
git add *.bat
git commit --author="%PERSON2_NAME% <%PERSON2_EMAIL%>" -m "Git: Helper scripts for multi-author commits"
if %errorlevel% equ 0 (
    echo ✓ Helper scripts committed successfully
) else (
    echo ✗ Error committing helper scripts
)
echo.

echo ========================================
echo Commit History:
echo ========================================
git log --format="%h - %an <%ae> - %s" --all
echo.

pause

