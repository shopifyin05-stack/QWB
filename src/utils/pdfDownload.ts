/**
 * Generates a lightweight, standards-compliant PDF 1.4 binary in pure TypeScript
 * so clicking "Download PDF" delivers a real openable .pdf file (no external libs).
 */
export function buildRealSamplePdfBlob(options: {
  title: string;
  subtitle: string;
  examLabel: string;
  questionsCount: number;
  buyerEmail?: string;
  questions: {
    prompt: string;
    options: { key: string; text: string }[];
    correctKey: string;
    explanation: string;
  }[];
}): Blob {
  const esc = (s: string) =>
    s
      .replace(/[^\x20-\x7E]/g, (ch) => {
        const map: Record<string, string> = {
          '—': '-',
          '–': '-',
          '’': "'",
          '‘': "'",
          '“': '"',
          '”': '"',
          '·': '-',
          '×': 'x',
          'Ω': 'ohm',
          'θ': 'theta',
          'λ': 'lambda',
          'α': 'alpha',
          'β': 'beta',
          'μ': 'mu',
          '√': 'sqrt',
          '⇒': '=>',
          '→': '->',
          '₁': '1',
          '₂': '2',
          '₃': '3',
          '⁴': '^4',
          '⁻': '-',
          '°': ' deg',
          '₹': 'Rs. ',
        };
        return map[ch] ?? ' ';
      })
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');

  const wrap = (text: string, maxLen: number): string[] => {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let current = '';
    for (const w of words) {
      if ((current + ' ' + w).trim().length > maxLen) {
        if (current) lines.push(current);
        current = w;
      } else {
        current = (current + ' ' + w).trim();
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  const cmds: string[] = [];
  let y = 785;
  const line = (text: string, size = 11, font: 'F1' | 'F2' = 'F1', gap = 16, x = 48) => {
    cmds.push(`BT /${font} ${size} Tf ${x} ${y} Td (${esc(text)}) Tj ET`);
    y -= gap;
  };

  // Blue brand bar
  cmds.push('0.043 0.251 0.945 rg 0 742 612 50 re f');
  cmds.push('1 1 1 rg');
  cmds.push(`BT /F2 18 Tf 48 762 Td (QWB  -  Question Wala Banks) Tj ET`);
  cmds.push('0.027 0.078 0.208 rg');

  y = 708;
  line(options.title, 22, 'F2', 26);
  line(`${options.subtitle}  |  ${options.questionsCount} questions  |  English PDF`, 11, 'F1', 18);
  if (options.buyerEmail) {
    line(`Licensed for: ${options.buyerEmail} (Personal study & print copy)`, 9, 'F1', 20);
  }
  cmds.push('0.8 0.84 0.91 RG 1 w 48 ' + (y + 6) + ' m 564 ' + (y + 6) + ' l S');
  y -= 10;

  line(`${options.examLabel} - Sample Practice Questions & Worked Solutions`, 13, 'F2', 22);

  options.questions.forEach((q, idx) => {
    if (y < 140) return;
    wrap(`${idx + 1}. ${q.prompt}`, 78).forEach((ln) => line(ln, 11, 'F2', 15));
    q.options.forEach((o) => {
      line(`   (${o.key}) ${o.text}`, 10, 'F1', 13, 56);
    });
    wrap(`Answer: (${q.correctKey}) - ${q.explanation}`, 82).forEach((ln) =>
      line(ln, 9.5, 'F1', 13, 56)
    );
    y -= 10;
  });

  cmds.push('0.45 0.5 0.6 rg');
  cmds.push(`BT /F1 7.6 Tf 48 40 Td (AI-assisted independent practice material. Not affiliated with NTA. Verify formulas with official NCERT.) Tj ET`);
  cmds.push(`BT /F1 7.6 Tf 48 28 Td (Personal study license only - no redistribution/resale. Digital sale: final, no returns or refunds.) Tj ET`);

  const content = cmds.join('\n');
  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj',
    `6 0 obj << /Length ${content.length} >> stream\n${content}\nendstream endobj`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + '\n';
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function triggerDownloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
