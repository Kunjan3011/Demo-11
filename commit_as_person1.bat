@echo off
REM Script to commit as Person 1
REM Edit the name and email below with Person 1's details

set PERSON1_NAME=Person One
set PERSON1_EMAIL=person1@example.com

echo Committing as %PERSON1_NAME% ^<%PERSON1_EMAIL%^>
echo.
echo Enter the files/paths to add (e.g., backend/ or frontend/):
set /p FILES_TO_ADD=

echo.
echo Enter commit message:
set /p COMMIT_MSG=

git add %FILES_TO_ADD%
git commit --author="%PERSON1_NAME% <%PERSON1_EMAIL%>" -m "%COMMIT_MSG%"

echo.
echo Commit completed!
git log -1 --format="Commit: %h - Author: %an <%ae> - Message: %s"

pause

