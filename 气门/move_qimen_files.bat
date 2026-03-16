@echo off
chcp 65001 >nul
echo 正在移动奇门遁甲相关文件到"奇门"文件夹...
echo.

REM 移动主文件
move /Y index.html 奇门\ 2>nul
move /Y qimen*.html 奇门\ 2>nul
move /Y qimen*.js 奇门\ 2>nul
move /Y qimen*.css 奇门\ 2>nul
move /Y qimen*.bat 奇门\ 2>nul

REM 移动文档文件
move /Y QIMEN*.md 奇门\ 2>nul
move /Y DATETIME*.md 奇门\ 2>nul
move /Y DEVELOPMENT_GUIDE.md 奇门\ 2>nul
move /Y QUICKSTART.md 奇门\ 2>nul

REM 移动测试文件
move /Y test_datetime.html 奇门\ 2>nul
move /Y test_integration.html 奇门\ 2>nul

REM 移动README
move /Y README.md 奇门\ 2>nul

echo.
echo ✓ 所有奇门遁甲文件已移动到"奇门"文件夹
echo.
echo 启动地址: 奇门\index.html
echo.
pause

