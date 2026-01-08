Write-Host "🔧 Fixing React Icon Error..." -ForegroundColor Cyan

Write-Host "`n1. Updating dashboard page..." -ForegroundColor Yellow

# Backup original
Copy-Item -Path "src/app/dashboard/page.tsx" -Destination "src/app/dashboard/page.tsx.backup" -Force

# Update the icon import
$content = Get-Content -Path "src/app/dashboard/page.tsx" -Raw
$content = $content -replace "import \{[^}]*FiRocket[^}]*\}", "import { 
  FiUsers, 
  FiActivity, 
  FiAlertCircle, 
  FiCheckCircle,
  FiTrendingUp,
  FiPocket
}"
$content = $content -replace "FiRocket className=", "FiPocket className="
$content | Set-Content -Path "src/app/dashboard/page.tsx" -Encoding UTF8

Write-Host "✅ Dashboard page updated" -ForegroundColor Green

Write-Host "`n2. Restarting server..." -ForegroundColor Yellow
Write-Host "🚀 Run: npm run dev" -ForegroundColor Cyan