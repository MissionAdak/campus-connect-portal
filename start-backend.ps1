Write-Host "Starting Campus Connect Portal Backend..." -ForegroundColor Green
Write-Host ""
Write-Host "Make sure MongoDB is running on your system" -ForegroundColor Yellow
Write-Host "If you haven't set up MongoDB, install it from: https://www.mongodb.com/try/download/community" -ForegroundColor Yellow
Write-Host ""
Write-Host "Starting server on port 5000..." -ForegroundColor Cyan
Write-Host ""

try {
    npm run server
} catch {
    Write-Host "Error starting server: $_" -ForegroundColor Red
    Read-Host "Press Enter to continue..."
}
