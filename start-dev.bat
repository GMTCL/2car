@echo off
echo Starting 2carrent development servers...

start cmd /k "cd 2carrent_api && npm start"
echo Backend server starting on port 7200...

timeout /t 3

start cmd /k "cd 2carrent-client && npm run dev"
echo Frontend server starting...

timeout /t 3

start cmd /k "cd 2carrent-backoffice && npm run dev"
echo Backoffice server starting...

echo All 3 servers are now running!