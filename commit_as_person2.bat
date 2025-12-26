@echo off
REM Script to commit as Person 2
REM Edit the name and email below with Person 2's details

set PERSON2_NAME=Person Two
set PERSON2_EMAIL=person2@example.com

echo Committing as %PERSON2_NAME% ^<%PERSON2_EMAIL%^>
echo.
echo Enter the files/paths to add (e.g., backend/ or frontend/):
set /p FILES_TO_ADD=

echo.
echo Enter commit message:
set /p COMMIT_MSG=

git add %FILES_TO_ADD%
git commit --author="%PERSON2_NAME% <%PERSON2_EMAIL%>" -m "%COMMIT_MSG%"

echo.
echo Commit completed!
git log -1 --format="Commit: %h - Author: %an <%ae> - Message: %s"

pause

