import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";

export const downloadPdf = async (element, fileName) => {
  const pdf = new jsPDF("p", "mm", "a4");
  const margin = 8;
  const width = 210 - margin * 2;
  const pageHeight = element.offsetWidth * ((297 - margin * 2) / width);

  // Places where a page can end without cutting text
  const top = element.getBoundingClientRect().top;
  const breaks = [...element.querySelectorAll("h1,h2,h3,p,li,tr,section")]
    .map((el) => el.getBoundingClientRect().bottom - top)
    .sort((a, b) => a - b);

  let start = 0;
  while (start < element.scrollHeight - 1) {
    let end = Math.min(start + pageHeight, element.scrollHeight);
    if (end < element.scrollHeight) {
      end = breaks.findLast((b) => b > start + pageHeight / 2 && b <= end) ?? end;
    }

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      y: start,
      height: end - start,
    });

    if (start > 0) pdf.addPage();
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", margin, margin, width, height);
    start = end;
  }

  pdf.save(`${fileName}.pdf`);
};