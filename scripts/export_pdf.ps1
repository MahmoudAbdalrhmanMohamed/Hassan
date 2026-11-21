try {
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    $word.DisplayAlerts = 0
    $docxPath = "G:\hassan_cv\el-hassan-resux-portfolio\public\El_Hassan_Mohamed_Arabic_CV.docx"
    $pdfPath = "G:\hassan_cv\el-hassan-resux-portfolio\public\El_Hassan_Mohamed_Arabic_CV.pdf"
    $parentPdf = "G:\hassan_cv\El_Hassan_Mohamed_Arabic_CV.pdf"

    $doc = $word.Documents.Open($docxPath)
    $doc.ExportAsFixedFormat($pdfPath, 17) # 17 = wdExportFormatPDF
    Copy-Item -Path $pdfPath -Destination $parentPdf -Force
    $doc.Close([ref]$false)
    Write-Host "PDF export succeeded!"
}
catch {
    Write-Error $_
}
finally {
    if ($word) {
        $word.Quit()
        [System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
    }
}
