const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType
} = require('docx');

const repoDir = path.resolve(__dirname, '..');
const publicDir = path.join(repoDir, 'public');
const parentDir = 'G:\\hassan_cv';

const docxOutPublic = path.join(publicDir, 'El_Hassan_Mohamed_Arabic_CV.docx');
const docxOutParent = path.join(parentDir, 'El_Hassan_Mohamed_Arabic_CV.docx');

const cellBorders = {
  top: { style: BorderStyle.SINGLE, size: 4, color: '111111' },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: '111111' },
  left: { style: BorderStyle.SINGLE, size: 4, color: '111111' },
  right: { style: BorderStyle.SINGLE, size: 4, color: '111111' }
};

const cellMargins = {
  top: 140,
  bottom: 140,
  left: 200,
  right: 200
};

function createCell(paragraphs) {
  return new TableCell({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: cellBorders,
    margins: cellMargins,
    children: paragraphs
  });
}

function heading(text) {
  return new Paragraph({
    alignment: AlignmentType.RIGHT,
    bidirectional: true,
    spacing: { before: 80, after: 80 },
    children: [
      new TextRun({
        text,
        font: 'Calibri',
        size: 22, // 11pt
        bold: true,
        underline: {}
      })
    ]
  });
}

function bodyPara(text, boldPrefix = '') {
  const children = [];
  if (boldPrefix) {
    children.push(
      new TextRun({
        text: boldPrefix + ' ',
        font: 'Calibri',
        size: 20, // 10pt
        bold: true
      })
    );
  }
  children.push(
    new TextRun({
      text,
      font: 'Calibri',
      size: 20 // 10pt
    })
  );
  return new Paragraph({
    alignment: AlignmentType.RIGHT,
    bidirectional: true,
    spacing: { after: 60 },
    children
  });
}

function bullet(text) {
  return new Paragraph({
    alignment: AlignmentType.RIGHT,
    bidirectional: true,
    bullet: { level: 0 },
    spacing: { after: 40 },
    children: [
      new TextRun({
        text,
        font: 'Calibri',
        size: 19 // 9.5pt
      })
    ]
  });
}

const table = new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  borders: cellBorders,
  rows: [
    // 1. Header / Contact
    new TableRow({
      children: [
        createCell([
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            bidirectional: true,
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: 'الحسن محمد عبد اللاه عبد الغني',
                font: 'Calibri',
                size: 27, // 13.5pt
                bold: true
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            bidirectional: true,
            spacing: { after: 40 },
            children: [
              new TextRun({
                text: 'الجيزة، مصر   +201143125143',
                font: 'Calibri',
                size: 21,
                bold: true
              })
            ]
          }),
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            bidirectional: true,
            children: [
              new TextRun({
                text: 'hm6574062@gmail.com | https://www.linkedin.com/in/alhassan-mohamed-184a8a286/',
                font: 'Calibri',
                size: 19
              })
            ]
          })
        ])
      ]
    }),

    // 2. Summary
    new TableRow({
      children: [
        createCell([
          heading('الملخص المهني'),
          bodyPara('خريج كلية الزراعة (بكالوريوس 2024) متدرب في مجالات توكيد ومراقبة جودة وسلامة الأغذية (QA/QC) وفق 3 معايير أيزو رئيسية (ISO 22000:2018 و ISO 50001:2018 و ISO 14001)، وأطر نظام تحليل المخاطر ونقاط التحكم الحرجة (HACCP) والممارسات التصنيعية والصحية الجيدة (GMP/GHP). يمتلك خبرة في إجراء تحليلات المخاطر البيولوجية والكيميائية، وتصميم 6+ مخططات تدفق تصنيعية، وصياغة إجراءات التشغيل القياسية (SOPs)، وتدقيق برامج المتطلبات المسبقة (PRPs) في نماذج التصنيع الغذائي وعمليات الإنتاج الداجني التجاري.')
        ])
      ]
    }),

    // 3. Education
    new TableRow({
      children: [
        createCell([
          heading('المؤهل الدراسي'),
          bodyPara('بكالوريوس العلوم الزراعية', 'الدرجة العلمية:'),
          bodyPara('جامعة عين شمس – جمهورية مصر العربية', 'الجامعة:'),
          bodyPara('2024', 'سنة التخرج:')
        ])
      ]
    }),

    // 4. Experience
    new TableRow({
      children: [
        createCell([
          heading('الخبرة العملية والتدريب الميداني'),
          bodyPara('متدرب جودة وسلامة الغذاء (برنامج تدريب نظم جودة وسلامة الأغذية)', 'المسمى الوظيفي:'),
          bodyPara('معهد الجودة وسلامة الغذاء', 'الجهة:'),
          bodyPara('', 'المسؤوليات والإنجازات:'),
          bullet('تدقيق أطر الامتثال للجودة وإجراءات النظافة والتطهير وفق 3 معايير دولية (ISO 22000:2018 و ISO 50001:2018 و ISO 14001) والـ PRPs والممارسات التصنيعية الجيدة (GMP/GHP).'),
          bullet('قيادة تقييم المخاطر عبر 5+ خطوط إنتاج محاكاة، وتحديد ما يزيد عن 12 خطراً ميكروبيولوجياً وكيميائياً، ووضع الضوابط الوقائية لتحقيق امتثال كامل لاشتراطات النظافة الغذائية.'),

          new Paragraph({ spacing: { before: 120 } }),
          bodyPara('متدرب إنتاج دواجن', 'المسمى الوظيفي:'),
          bodyPara('مزارع الصد لإنتاج الدواجن – مصر', 'الشركة:'),
          bodyPara('', 'المسؤوليات والإنجازات:'),
          bullet('الإشراف على دورات التشغيل اليومية وفحوصات سلامة القطيع وضبط بيئة العنابر لعنابر تجارية تضم أكثر من 10,000 طائر في منشأة دواجن نشطة.'),
          bullet('تطبيق بروتوكولات الأمان الحيوي وبرامج التطهير ثلاثية المراحل وتدابير الوقاية من الأمراض عبر 4+ عنابر، ومنع التلوث التبادلي والحفاظ على معدل بقاء يتجاوز 98%.'),

          new Paragraph({ spacing: { before: 120 } }),
          bodyPara('ممثل مبيعات – محادثات رقمية', 'المسمى الوظيفي:'),
          bodyPara('أكاديمية لانس (LANS Academy)', 'الشركة:'),
          bodyPara('2022 – 2023', 'الفترة:'),
          bodyPara('', 'المسؤوليات والإنجازات:'),
          bullet('تقديم الاستشارات لأكثر من 40 طالباً أسبوعياً عبر المحادثة المباشرة بشأن دورات التحاليل الطبية، وتحويل 20% من الاستفسارات إلى اشتراكات مدفوعة.'),
          bullet('تنسيق حملات التواصل الرقمي لأكثر من 5 برامج تدريبية بالتعاون مع فريق المبيعات، مما أسهم في زيادة تسجيل الطلاب بنسبة 25%.'),

          new Paragraph({ spacing: { before: 120 } }),
          bodyPara('مسؤول دعم عمليات وتوصيل', 'المسمى الوظيفي:'),
          bodyPara('طلبات (Talabat)', 'الشركة:'),
          bodyPara('2021 – 2022', 'الفترة:'),
          bodyPara('', 'المسؤوليات والإنجازات:'),
          bullet('معالجة أكثر من 80 استفساراً تشغيلياً يومياً للعملاء ومناديب التوصيل في بيئة عالية الكثافة، وخفض متوسط زمن الحل إلى أقل من 3 دقائق بنسبة رضا تفوق 95%.'),
          bullet('تنسيق المتابعة الحية لأكثر من 50 شريكاً من المطاعم ومناديب التوصيل لكل وردية، وتقليص حالات تأخير التوصيل بنسبة 15%.')
        ])
      ]
    }),

    // 5. Projects
    new TableRow({
      children: [
        createCell([
          heading('المشاريع التطبيقية والأكاديمية'),
          bodyPara('مشروع تصميم نظام سلامة الغذاء – مشروع تدريبي', 'المشروع:'),
          bullet('تصميم وتطوير خطة سلامة غذاء متكاملة (HACCP/FSMS) لخطوط تصنيع متعددة المراحل، وتطوير 6 مخططات تدفق تشغيلية، وبرامج متطلبات مسبقة (PRPs)، ومصفوفات تحليل المخاطر.'),
          bullet('تحديد 4 نقاط تحكم حرجة (CCPs) تشمل المحددات البيولوجية والكيميائية والفيزيائية، وتحديد الحدود الحرجة القياسية ونماذج المراقبة المستمرة بنسبة 100%.'),
          bullet('تصميم مسارات تحليل الأسباب الجذرية (RCA) وصياغة 8 بروتوكولات للإجراءات التصحيحية والوقائية (CAPA) لمنع تكرار حالات عدم المطابقة التصنيعية.')
        ])
      ]
    }),

    // 6. Certifications
    new TableRow({
      children: [
        createCell([
          heading('الشهادات المعتمدة'),
          bullet('ISO 22000:2018 – نظم إدارة سلامة الغذاء (FSMS)'),
          bullet('ISO 50001:2018 – نظم إدارة الطاقة (EnMS)'),
          bullet('ISO 14001 – نظم الإدارة البيئية (EMS)'),
          bullet('HACCP – نظام تحليل المخاطر ونقاط التحكم الحرجة'),
          bullet('PRPs – برامج المتطلبات المسبقة للمنشآت الغذائية'),
          bullet('GMP – الممارسات التصنيعية الجيدة'),
          bullet('GHP – ممارسات النظافة الصحية الجيدة'),
          bullet('برنامج تدريب جودة وسلامة الأغذية – معهد الجودة وسلامة الغذاء'),
          bullet('ICDL – الرخصة الدولية لقيادة الحاسب الآلي (تطبيقات Microsoft Office)')
        ])
      ]
    }),

    // 7. Technical, Computer & Languages
    new TableRow({
      children: [
        createCell([
          heading('المهارات الفنية'),
          bullet('مبادئ الهاسب وتحليل المخاطر (HACCP)'),
          bullet('تقييم المخاطر البيولوجية والكيميائية'),
          bullet('نظم إدارة سلامة الغذاء (ISO 22000:2018)'),
          bullet('برامج المتطلبات المسبقة (PRPs)'),
          bullet('الممارسات التصنيعية الجيدة (GMP)'),
          bullet('ممارسات النظافة الصحية الجيدة (GHP)'),
          bullet('إدارة البيئة والطاقة (ISO 14001 & ISO 50001)'),
          bullet('تحليل الأسباب الجذرية (RCA) وإجراءات CAPA'),
          bullet('إجراءات التشغيل القياسية (SOPs) والتدقيق النوعي'),
          bullet('ضبط حالات عدم المطابقة والتفتيش الدوري'),

          heading('مهارات الحاسب الآلي'),
          bullet('شهادة ICDL المعتمدة'),
          bullet('برامج مايكروسوفت إكسل و وورد و باوربوينت'),

          heading('اللغات'),
          bullet('اللغة العربية: اللغة الأم (إتقان تام)'),
          bullet('اللغة الإنجليزية: مستوى متقدم')
        ])
      ]
    })
  ]
});

const doc = new Document({
  sections: [
    {
      properties: {
        page: {
          margin: {
            top: 720,    // 0.5 in
            bottom: 720,
            left: 720,
            right: 720
          }
        }
      },
      children: [table]
    }
  ]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(docxOutPublic, buffer);
  fs.writeFileSync(docxOutParent, buffer);
  console.log('Successfully generated Arabic CV DOCX at:', docxOutPublic, 'and', docxOutParent);
}).catch(err => {
  console.error('Error generating DOCX:', err);
  process.exit(1);
});
