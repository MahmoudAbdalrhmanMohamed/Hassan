$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$repoDir = Split-Path -Parent $scriptDir
$publicDir = Join-Path $repoDir "public"
$parentDir = "G:\hassan_cv"

$docxPath = Join-Path $publicDir "El_Hassan_Mohamed_Arabic_CV.docx"
$pdfPath = Join-Path $publicDir "El_Hassan_Mohamed_Arabic_CV.pdf"

Write-Host "Initializing Word Application..."
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0

try {
    $doc = $word.Documents.Add()
    $doc.PageSetup.TopMargin = 36      # 0.5 inch
    $doc.PageSetup.BottomMargin = 36
    $doc.PageSetup.LeftMargin = 36
    $doc.PageSetup.RightMargin = 36

    # Insert single-column table with 7 rows (one per section)
    $range = $doc.Range(0, 0)
    $table = $doc.Tables.Add($range, 7, 1)
    $table.Borders.Enable = 1
    $table.Borders.OutsideLineStyle = 1 # wdLineStyleSingle
    $table.Borders.InsideLineStyle = 1
    $table.Borders.OutsideLineWidth = 4 # wdLineWidth050pt
    $table.Borders.InsideLineWidth = 4

    # Row 1: Header / Contact Info
    $cell1 = $table.Cell(1, 1).Range
    $cell1.ParagraphFormat.ReadingOrder = 0 # wdReadingOrderRtl
    $cell1.ParagraphFormat.Alignment = 0    # wdAlignParagraphLeft/Right depending on RTL
    $cell1.Font.Name = "Calibri"
    
    $p1 = $cell1.Paragraphs.Add()
    $p1.Range.Text = "الحسن محمد عبد اللاه عبد الغني"
    $p1.Range.Font.Size = 14
    $p1.Range.Font.Bold = $true
    
    $p2 = $cell1.Paragraphs.Add()
    $p2.Range.Text = "الجيزة، مصر   +201143125143"
    $p2.Range.Font.Size = 11
    $p2.Range.Font.Bold = $true

    $p3 = $cell1.Paragraphs.Add()
    $p3.Range.Text = "hm6574062@gmail.com | https://www.linkedin.com/in/alhassan-mohamed-184a8a286/"
    $p3.Range.Font.Size = 10
    $p3.Range.Font.Bold = $false

    # Row 2: Summary
    $cell2 = $table.Cell(2, 1).Range
    $cell2.ParagraphFormat.ReadingOrder = 0
    $cell2.Font.Name = "Calibri"
    
    $h2 = $cell2.Paragraphs.Add()
    $h2.Range.Text = "الملخص المهني"
    $h2.Range.Font.Size = 11
    $h2.Range.Font.Bold = $true
    $h2.Range.Font.Underline = 1 # wdUnderlineSingle

    $t2 = $cell2.Paragraphs.Add()
    $t2.Range.Text = "خريج كلية الزراعة (بكالوريوس 2024) متدرب في مجالات توكيد ومراقبة جودة وسلامة الأغذية (QA/QC) وفق 3 معايير أيزو رئيسية (ISO 22000:2018 و ISO 50001:2018 و ISO 14001)، وأطر نظام تحليل المخاطر ونقاط التحكم الحرجة (HACCP) والممارسات التصنيعية والصحية الجيدة (GMP/GHP). يمتلك خبرة في إجراء تحليلات المخاطر البيولوجية والكيميائية، وتصميم 6+ مخططات تدفق تصنيعية، وصياغة إجراءات التشغيل القياسية (SOPs)، وتدقيق برامج المتطلبات المسبقة (PRPs) في نماذج التصنيع الغذائي وعمليات الإنتاج الداجني التجاري."
    $t2.Range.Font.Size = 10
    $t2.Range.Font.Bold = $false

    # Row 3: Education
    $cell3 = $table.Cell(3, 1).Range
    $cell3.ParagraphFormat.ReadingOrder = 0
    $cell3.Font.Name = "Calibri"
    
    $h3 = $cell3.Paragraphs.Add()
    $h3.Range.Text = "المؤهل الدراسي"
    $h3.Range.Font.Size = 11
    $h3.Range.Font.Bold = $true
    $h3.Range.Font.Underline = 1

    $t3 = $cell3.Paragraphs.Add()
    $t3.Range.Text = "الدرجة العلمية: بكالوريوس العلوم الزراعية`nالجامعة: جامعة عين شمس – جمهورية مصر العربية`nسنة التخرج: 2024"
    $t3.Range.Font.Size = 10
    $t3.Range.Font.Bold = $false

    # Row 4: Work Experience
    $cell4 = $table.Cell(4, 1).Range
    $cell4.ParagraphFormat.ReadingOrder = 0
    $cell4.Font.Name = "Calibri"
    
    $h4 = $cell4.Paragraphs.Add()
    $h4.Range.Text = "الخبرة العملية والتدريب الميداني"
    $h4.Range.Font.Size = 11
    $h4.Range.Font.Bold = $true
    $h4.Range.Font.Underline = 1

    $expText = @"
المسمى الوظيفي: متدرب جودة وسلامة الغذاء (برنامج تدريب نظم جودة وسلامة الأغذية)
الجهة: معهد الجودة وسلامة الغذاء
المسؤوليات والإنجازات:
• تدقيق أطر الامتثال للجودة وإجراءات النظافة والتطهير وفق 3 معايير دولية (ISO 22000:2018 و ISO 50001:2018 و ISO 14001) والـ PRPs والممارسات التصنيعية الجيدة (GMP/GHP).
• قيادة تقييم المخاطر عبر 5+ خطوط إنتاج محاكاة، وتحديد ما يزيد عن 12 خطراً ميكروبيولوجياً وكيميائياً، ووضع الضوابط الوقائية لتحقيق امتثال كامل لاشتراطات النظافة الغذائية.

المسمى الوظيفي: متدرب إنتاج دواجن
الشركة: مزارع الصد لإنتاج الدواجن – مصر
المسؤوليات والإنجازات:
• الإشراف على دورات التشغيل اليومية وفحوصات سلامة القطيع وضبط بيئة العنابر لعنابر تجارية تضم أكثر من 10,000 طائر في منشأة دواجن نشطة.
• تطبيق بروتوكولات الأمان الحيوي وبرامج التطهير ثلاثية المراحل وتدابير الوقاية من الأمراض عبر 4+ عنابر، ومنع التلوث التبادلي والحفاظ على معدل بقاء يتجاوز 98%.

المسمى الوظيفي: ممثل مبيعات – محادثات رقمية
الشركة: أكاديمية لانس (LANS Academy)
الفترة: 2022 – 2023
المسؤوليات والإنجازات:
• تقديم الاستشارات لأكثر من 40 طالباً أسبوعياً عبر المحادثة المباشرة بشأن دورات التحاليل الطبية، وتحويل 20% من الاستفسارات إلى اشتراكات مدفوعة.
• تنسيق حملات التواصل الرقمي لأكثر من 5 برامج تدريبية بالتعاون مع فريق المبيعات، مما أسهم في زيادة تسجيل الطلاب بنسبة 25%.

المسمى الوظيفي: مسؤول دعم عمليات وتوصيل
الشركة: طلبات (Talabat)
الفترة: 2021 – 2022
المسؤوليات والإنجازات:
• معالجة أكثر من 80 استفساراً تشغيلياً يومياً للعملاء ومناديب التوصيل في بيئة عالية الكثافة، وخفض متوسط زمن الحل إلى أقل من 3 دقائق بنسبة رضا تفوق 95%.
• تنسيق المتابعة الحية لأكثر من 50 شريكاً من المطاعم ومناديب التوصيل لكل وردية، وتقليص حالات تأخير التوصيل بنسبة 15%.
"@
    $t4 = $cell4.Paragraphs.Add()
    $t4.Range.Text = $expText
    $t4.Range.Font.Size = 10
    $t4.Range.Font.Bold = $false

    # Row 5: Projects
    $cell5 = $table.Cell(5, 1).Range
    $cell5.ParagraphFormat.ReadingOrder = 0
    $cell5.Font.Name = "Calibri"
    
    $h5 = $cell5.Paragraphs.Add()
    $h5.Range.Text = "المشاريع التطبيقية والأكاديمية"
    $h5.Range.Font.Size = 11
    $h5.Range.Font.Bold = $true
    $h5.Range.Font.Underline = 1

    $projText = @"
المشروع: مشروع تصميم نظام سلامة الغذاء – مشروع تدريبي
• تصميم وتطوير خطة سلامة غذاء متكاملة (HACCP/FSMS) لخطوط تصنيع متعددة المراحل، وتطوير 6 مخططات تدفق تشغيلية، وبرامج متطلبات مسبقة (PRPs)، ومصفوفات تحليل المخاطر.
• تحديد 4 نقاط تحكم حرجة (CCPs) تشمل المحددات البيولوجية والكيميائية والفيزيائية، وتحديد الحدود الحرجة القياسية ونماذج المراقبة المستمرة بنسبة 100%.
• تصميم مسارات تحليل الأسباب الجذرية (RCA) وصياغة 8 بروتوكولات للإجراءات التصحيحية والوقائية (CAPA) لمنع تكرار حالات عدم المطابقة التصنيعية.
"@
    $t5 = $cell5.Paragraphs.Add()
    $t5.Range.Text = $projText
    $t5.Range.Font.Size = 10
    $t5.Range.Font.Bold = $false

    # Row 6: Certifications
    $cell6 = $table.Cell(6, 1).Range
    $cell6.ParagraphFormat.ReadingOrder = 0
    $cell6.Font.Name = "Calibri"
    
    $h6 = $cell6.Paragraphs.Add()
    $h6.Range.Text = "الشهادات المعتمدة"
    $h6.Range.Font.Size = 11
    $h6.Range.Font.Bold = $true
    $h6.Range.Font.Underline = 1

    $certText = @"
• ISO 22000:2018 – نظم إدارة سلامة الغذاء (FSMS)
• ISO 50001:2018 – نظم إدارة الطاقة (EnMS)
• ISO 14001 – نظم الإدارة البيئية (EMS)
• HACCP – نظام تحليل المخاطر ونقاط التحكم الحرجة
• PRPs – برامج المتطلبات المسبقة للمنشآت الغذائية
• GMP – الممارسات التصنيعية الجيدة
• GHP – ممارسات النظافة الصحية الجيدة
• برنامج تدريب جودة وسلامة الأغذية – معهد الجودة وسلامة الغذاء
• ICDL – الرخصة الدولية لقيادة الحاسب الآلي (تطبيقات Microsoft Office)
"@
    $t6 = $cell6.Paragraphs.Add()
    $t6.Range.Text = $certText
    $t6.Range.Font.Size = 10
    $t6.Range.Font.Bold = $false

    # Row 7: Technical & Computer Skills
    $cell7 = $table.Cell(7, 1).Range
    $cell7.ParagraphFormat.ReadingOrder = 0
    $cell7.Font.Name = "Calibri"
    
    $h7 = $cell7.Paragraphs.Add()
    $h7.Range.Text = "المهارات الفنية"
    $h7.Range.Font.Size = 11
    $h7.Range.Font.Bold = $true
    $h7.Range.Font.Underline = 1

    $skillsText = @"
• مبادئ الهاسب وتحليل المخاطر (HACCP)
• تقييم المخاطر البيولوجية والكيميائية
• نظم إدارة سلامة الغذاء (ISO 22000:2018)
• برامج المتطلبات المسبقة (PRPs)
• الممارسات التصنيعية الجيدة (GMP)
• ممارسات النظافة الصحية الجيدة (GHP)
• إدارة البيئة والطاقة (ISO 14001 & ISO 50001)
• تحليل الأسباب الجذرية (RCA) وإجراءات CAPA
• إجراءات التشغيل القياسية (SOPs) والتدقيق النوعي
• ضبط حالات عدم المطابقة والتفتيش الدوري

مهارات الحاسب الآلي
• شهادة ICDL المعتمدة
• برامج مايكروسوفت إكسل و وورد و باوربوينت

اللغات
• اللغة العربية: اللغة الأم (إتقان تام)
• اللغة الإنجليزية: مستوى متقدم
"@
    $t7 = $cell7.Paragraphs.Add()
    $t7.Range.Text = $skillsText
    $t7.Range.Font.Size = 10
    $t7.Range.Font.Bold = $false

    # Save DOCX (16 = wdFormatXMLDocument)
    Write-Host "Saving DOCX to $docxPath..."
    $doc.SaveAs2($docxPath, 16)

    # Save PDF (17 = wdFormatPDF)
    Write-Host "Exporting PDF to $pdfPath..."
    $doc.SaveAs2($pdfPath, 17)

    # Copy to G:\hassan_cv as well
    $parentDocx = Join-Path $parentDir "El_Hassan_Mohamed_Arabic_CV.docx"
    $parentPdf = Join-Path $parentDir "El_Hassan_Mohamed_Arabic_CV.pdf"
    Copy-Item -Path $docxPath -Destination $parentDocx -Force
    Copy-Item -Path $pdfPath -Destination $parentPdf -Force

    Write-Host "Successfully generated Arabic CV DOCX and PDF in public/ and G:\hassan_cv!"
}
finally {
    $doc.Close([ref]$false)
    $word.Quit()
    [System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
}
