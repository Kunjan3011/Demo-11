@echo off
REM Quick setup script for git with multiple authors
REM This will help you set up and make your first commits

echo ========================================
echo Git Multi-Author Setup
echo ========================================
echo.

REM Check if git is initialized
if not exist .git (
    echo Initializing git repository...
    git init
    echo.
)

echo Please enter Person 1 details:
set /p PERSON1_NAME="Person 1 Name: "
set /p PERSON1_EMAIL="Person 1 Email: "

echo.
echo Please enter Person 2 details:
set /p PERSON2_NAME="Person 2 Name: "
set /p PERSON2_EMAIL="Person 2 Email: "

echo.
echo ========================================
echo Author Information Saved
echo ========================================
echo Person 1: %PERSON1_NAME% ^<%PERSON1_EMAIL%^>
echo Person 2: %PERSON2_NAME% ^<%PERSON2_EMAIL%^>
echo.

echo Now you can commit files:
echo.
echo For Person 1 (Backend):
echo   git add backend/
echo   git commit --author="%PERSON1_NAME% <%PERSON1_EMAIL%>" -m "Backend implementation"
echo.
echo For Person 2 (Frontend):
echo   git add frontend/
echo   git commit --author="%PERSON2_NAME% <%PERSON2_EMAIL%>" -m "Frontend implementation"
echo.

pause

