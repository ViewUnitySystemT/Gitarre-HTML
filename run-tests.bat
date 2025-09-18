@echo off
echo ========================================
echo   GUITAR APP E2E TEST RUNNER
echo ========================================
echo.

echo Installing Playwright dependencies...
call npm install

echo.
echo Installing Playwright browsers...
call npx playwright install

echo.
echo Running comprehensive E2E tests...
call npx playwright test --reporter=html

echo.
echo Opening test report...
call npx playwright show-report

echo.
echo ========================================
echo   TESTS COMPLETED
echo ========================================
pause

