import { jsPDF } from 'jspdf';
import { tags } from './core.mjs';

export function downloadPdf(report) {
  const document = new jsPDF();
  let y = 22;
  function header() {
    document.setTextColor('#163d30');
    document.setFont('helvetica', 'bold');
    document.setFontSize(19);
    document.text(report.title, 17, y);
    document.setTextColor('#33463f');
    document.setFont('helvetica', 'normal');
    document.setFontSize(10);
    document.text(report.purpose, 17, y + 7);
    document.text(`Created ${report.createdAt} | ${report.source}`, 17, y + 13);
    document.text('Metadata only. Severity labels are automated and may be inaccurate.', 17, y + 19);
    y += 31;
  }
  header();
  for (const incident of report.incidents) {
    if (y > 253) {
      document.addPage();
      y = 22;
      header();
    }
    document.setDrawColor('#d1e0d6');
    document.line(17, y - 4, 193, y - 4);
    document.setFont('helvetica', 'bold');
    document.text(`${incident.id} | ${incident.severity} | ${incident.tags.map(tag => tags[tag]).join(', ')}`, 17, y + 2, { maxWidth: 175 });
    document.setFont('helvetica', 'normal');
    document.text(`Comment time: ${incident.timestamp || 'Not supplied'}`, 17, y + 16);
    document.text(`Captured by ShieldInbox: ${incident.capturedAt}`, 17, y + 22);
    y += 33;
  }
  for (let page = 1; page <= document.getNumberOfPages(); page += 1) {
    document.setPage(page);
    document.text(`Page ${page} of ${document.getNumberOfPages()}`, 17, 282);
  }
  document.save('shieldinbox-incident-record.pdf');
}
