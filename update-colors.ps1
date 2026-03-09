# PowerShell script to update colors from blue to green theme

$files = @(
    "src\components\Navbar.jsx",
    "src\components\Footer.jsx",
    "src\components\DoctorCard.jsx",
    "src\pages\LandingPage.jsx",
    "src\pages\DoctorsPage.jsx",
    "src\pages\DoctorProfilePage.jsx",
    "src\pages\BookingPage.jsx",
    "src\pages\ConfirmationPage.jsx",
    "src\pages\Dashboard.jsx",
    "src\pages\ServicesPage.jsx",
    "src\pages\ContactPage.jsx",
    "src\pages\LoginPage.jsx",
    "src\index.css"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content -Path $file -Raw
        
        # Replace blue colors with green
        $content = $content -replace '#2A7DE1', '#10B981'  # Primary blue to emerald green
        $content = $content -replace '#1e5fc1', '#059669'  # Dark blue to dark green
        $content = $content -replace '#2563C8', '#059669'  # Medium blue to dark green
        $content = $content -replace 'bg-blue-50', 'bg-green-50'
        $content = $content -replace 'bg-blue-100', 'bg-green-100'
        $content = $content -replace 'text-blue-50', 'text-green-50'
        $content = $content -replace 'text-blue-100', 'text-green-100'
        $content = $content -replace 'border-blue-', 'border-green-'
        $content = $content -replace 'hover:bg-blue-', 'hover:bg-green-'
        
        Set-Content -Path $file -Value $content
        Write-Host "Updated: $file"
    }
}

Write-Host "Color update complete! All blue colors changed to green."
