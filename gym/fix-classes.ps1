$folder = "c:\xampp\htdocs\gymness\gym"
Get-ChildItem -Path $folder -Recurse -Include *.js,*.html | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $new = $content
    $new = $new -replace "'pagecontainer'", "'page-container'"
    $new = $new -replace "'pageheader'", "'page-header'"
    $new = $new -replace "'contentcard'", "'content-card'"
    $new = $new -replace "'formcard'", "'form-card'"
    $new = $new -replace "'detailcard'", "'detail-card'"
    $new = $new -replace "'detailrow'", "'detail-row'"
    $new = $new -replace "'detaillabel'", "'detail-label'"
    $new = $new -replace "'detailvalue'", "'detail-value'"
    $new = $new -replace "'searchform'", "'search-form'"
    $new = $new -replace "'paginationcustom'", "'pagination-custom'"
    $new = $new -replace "'navbarcustom'", "'navbar-custom'"
    $new = $new -replace "'statcard'", "'stat-card'"
    $new = $new -replace "'staticon'", "'stat-icon'"
    $new = $new -replace "'statinfo'", "'stat-info'"
    $new = $new -replace "'flexrow'", "'flex-row'"
    $new = $new -replace "'flexbetween'", "'flex-between'"
    $new = $new -replace "'loginpage'", "'login-page'"
    $new = $new -replace "'logincontainer'", "'login-container'"
    $new = $new -replace "'loginicon'", "'login-icon'"
    $new = $new -replace "'btnlogin'", "'btn-login'"
    $new = $new -replace "'tablecustom'", "'table-custom'"
    $new = $new -replace "'fontdark'", "'fontDark'"
    if ($new -ne $content) {
        Set-Content -Path $_.FullName -Value $new -NoNewline
        Write-Host "Fixed: $($_.FullName)"
    }
}
Write-Host "Done"