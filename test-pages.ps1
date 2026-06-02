$base = "http://localhost:3005"
$pages = @("/", "/listings", "/breeds", "/pricing", "/auth/login", "/auth/register", "/wydarzenia", "/matching", "/kontakt", "/pomoc", "/regulamin", "/polityka-prywatnosci", "/not-found")

foreach ($page in $pages) {
    try {
        $r = Invoke-WebRequest -Uri "$base$page" -UseBasicParsing -TimeoutSec 15
        Write-Host "$page => $($r.StatusCode)" -ForegroundColor Green
    } catch {
        Write-Host "$page => ERROR: $($_.Exception.Message)" -ForegroundColor Red
    }
}
