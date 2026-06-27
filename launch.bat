@echo off
REM 《智能体的行为 · Agent Action》— 本地预览
REM 请勿直接双击 index.html：章节是用 fetch 按需加载 markdown 的，需要本地服务器。
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo   Agent Action - 智能体的行为  ^-^>  http://localhost:8778/
echo   关闭本窗口即停止。若浏览器先报错，刷新一下即可。
echo.
start "" http://localhost:8778/
python -m http.server 8778
