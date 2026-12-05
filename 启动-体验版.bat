@echo off
chcp 65001 >nul 2>nul
setlocal
cd /d "%~dp0"
title 工位专注小助手 · 体验通道 B（本地服务模式）

echo.
echo  ============================================================
echo    工位专注小助手 · 体验通道 B
echo  ------------------------------------------------------------
echo    本通道让浏览器把应用当作"本地网站"打开，从而启用：
echo      - 系统桌面通知（番茄结束、久坐到点）
echo      - 一键安装为桌面独立应用（PWA）
echo      - 离线缓存
echo.
echo    提示：核心功能无需本通道，直接双击
echo          「工位专注小助手.html」即可全部使用。
echo  ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 goto :nonode

echo  [1/2] 已检测到 Node.js，正在启动本地服务 ...
echo  [2/2] 浏览器将自动打开，如未打开请手动访问：
echo        http://127.0.0.1:8848
echo.
node "%~dp0serve.cjs"
goto :done

:nonode
echo  [!] 未检测到 Node.js，无法启动本地服务。
echo      这不影响使用：正在以文件模式直接打开应用。
echo.
start "" "%~dp0index.html"
echo      说明：文件模式下核心功能全部可用，
echo            仅系统通知 / PWA 安装会被浏览器禁用（应用内有降级提示）。
pause
goto :done

:done
endlocal