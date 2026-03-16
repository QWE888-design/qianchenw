@echo off
chcp 65001 >nul
echo ========================================
echo 清理项目，只保留最终方案
echo ========================================
echo.

REM 备份原有的 index.html
if exist index.html (
    echo 备份原 index.html 为 index_old.html
    move /Y index.html index_old.html
)

REM 将三栏布局版本设为主入口
echo 设置三栏布局版本为主入口...
copy /Y qimen_three_column.html index.html

REM 删除不需要的HTML文件
echo 删除旧版本文件...
del /Q qimen_pro.html 2>nul
del /Q qimen_centered.html 2>nul
del /Q qimen_complete.html 2>nul
del /Q qimen_dark_test.html 2>nul
del /Q qimen_standard.html 2>nul
del /Q qimen.html 2>nul
del /Q 测试页面.html 2>nul
del /Q xuanxue_calculator.html 2>nul
del /Q main.html 2>nul

REM 删除不需要的CSS文件
echo 删除旧版本样式文件...
del /Q qimen_pro_style.css 2>nul
del /Q qimen_centered_style.css 2>nul
del /Q qimen_standard_style.css 2>nul
del /Q qimen_style.css 2>nul

REM 删除不需要的JS文件
echo 删除旧版本脚本文件...
del /Q qimen_script.js 2>nul
del /Q qimen_data_structure.js 2>nul
del /Q qimen_test.js 2>nul
del /Q qimen_pro_patch.js 2>nul

echo.
echo ========================================
echo 清理完成！
echo ========================================
echo.
echo 保留的核心文件：
echo   - index.html (主入口)
echo   - qimen_three_column.html (备份)
echo   - qimen_three_column.css (样式)
echo   - qimen_three_column.js (交互)
echo   - qimen_pro_script.js (排盘计算)
echo   - qimen_datetime.js (日期时间)
echo.
echo 按任意键退出...
pause >nul











