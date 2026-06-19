@echo off
REM CarWash Database Setup - SIMPLE VERSION
REM Cara: Double-click file ini, atau jalankan di CMD/PowerShell

cls
color 0A
echo.
echo ==========================================
echo   CarWash Database Auto-Setup
echo ==========================================
echo.

REM Cek MySQL
echo [1/3] Checking MySQL...
where mysql >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: MySQL command NOT FOUND
    echo.
    echo SOLUTION:
    echo 1. Install MySQL: https://dev.mysql.com/downloads/installer/
    echo 2. Add to PATH: C:\Program Files\MySQL\MySQL Server 8.0\bin
    echo.
    pause
    exit /b 1
)
echo OK: MySQL found
echo.

REM Setup database
echo [2/3] Creating database & tables...
echo.

REM Jalankan SQL
mysql -u root < database.sql
if %errorlevel% neq 0 (
    echo.
    echo ERROR: Failed to setup database
    echo.
    echo Possible issues:
    echo 1. MySQL root user has password - add: -p "password"
    echo 2. MySQL service not running
    echo 3. database.sql file not found
    echo.
    pause
    exit /b 1
)

echo Database setup SUCCESS!
echo.

REM Verifikasi
echo [3/3] Verification...
mysql -u root -D carwash_db -e "SELECT COUNT(*) as 'Total Tables' FROM information_schema.TABLES WHERE TABLE_SCHEMA='carwash_db';"
if %errorlevel% equ 0 (
    echo.
    echo ==========================================
    echo   SUCCESS! Database ready to use
    echo ==========================================
    echo.
    echo Next Steps:
    echo.
    echo 1. Terminal 1 - Backend:
    echo    cd backend ^&^& npm run dev
    echo.
    echo 2. Terminal 2 - Frontend:
    echo    cd frontend ^&^& npm run dev
    echo.
    echo 3. Browser: http://localhost:5173
    echo.
    echo Admin: admin@carwash.com / password123
    echo.
) else (
    echo ERROR: Database verification failed
)

echo.
pause
