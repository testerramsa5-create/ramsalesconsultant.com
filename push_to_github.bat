@echo off
echo Pushing website to GitHub...
echo.

echo Removing old remote...
git remote remove origin

echo.
echo Adding remote...
git remote add origin https://github.com/testerramsa5/ramsalesconsultant.com.git

echo.
echo Current status:
git status

echo.
echo Attempting to push...
git push -u origin main

echo.
echo Done! If this failed, check the manual instructions in manual_push_instructions.md
pause