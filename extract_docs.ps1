Add-Type -AssemblyName System.IO.Compression.FileSystem

$files = @("PSI PORTAL Documentation.docx", "PSI PORTAL v2.0.docx")

foreach ($file in $files) {
    $fullPath = Join-Path $PSScriptRoot $file
    if (Test-Path $fullPath) {
        Write-Output "========== $file =========="
        $zip = [System.IO.Compression.ZipFile]::OpenRead($fullPath)
        $entry = $zip.GetEntry("word/document.xml")
        $stream = $entry.Open()
        $reader = New-Object System.IO.StreamReader($stream)
        $content = $reader.ReadToEnd()
        $reader.Close()
        $stream.Close()
        $zip.Dispose()

        $xml = [xml]$content
        $ns = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
        $ns.AddNamespace("w", "http://schemas.openxmlformats.org/wordprocessingml/2006/main")
        
        $paragraphs = $xml.SelectNodes("//w:p", $ns)
        foreach ($p in $paragraphs) {
            $texts = $p.SelectNodes(".//w:t", $ns)
            $line = ($texts | ForEach-Object { $_.'#text' }) -join ""
            if ($line.Trim()) {
                Write-Output $line
            }
        }
        Write-Output ""
    }
}
