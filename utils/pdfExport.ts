import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ConfirmationData } from '@/types';

export const generatePDF = async (letterElement: HTMLElement, filename: string): Promise<void> => {
  try {
    const canvas = await html2canvas(letterElement, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 295; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    
    let position = 0;
    
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
    
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }
    
    pdf.save(filename);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF');
  }
};

export const generateTextPDF = (data: ConfirmationData, filename: string): void => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const margin = 20;
  let yPosition = 30;
  
  // Helper function to add text with word wrap
  const addText = (text: string, fontSize: number = 12, isBold: boolean = false) => {
    pdf.setFontSize(fontSize);
    if (isBold) {
      pdf.setFont('helvetica', 'bold');
    } else {
      pdf.setFont('helvetica', 'normal');
    }
    
    const lines = pdf.splitTextToSize(text, pageWidth - 2 * margin);
    pdf.text(lines, margin, yPosition);
    yPosition += lines.length * (fontSize * 0.4) + 5;
  };
  
  // Company header
  addText(data.companyName, 16, true);
  addText(data.companyAddress);
  addText(`PAN No: ${data.companyPAN}`);
  yPosition += 10;
  
  // Client details
  addText(`To: ${data.clientName}`, 12, true);
  addText(`Address: ${data.clientAddress}`);
  addText(`PAN No: ${data.clientPAN}`);
  yPosition += 10;
  
  // Subject
  addText(`Subject: Transaction & Balance Confirmation For F.Y. ${data.fiscalYear}`, 12, true);
  yPosition += 5;
  
  // Body
  addText('Dear Sir/Madam,');
  yPosition += 5;
  
  addText(`With reference to above, we are sending you the following information regarding sales, purchase & balance at the end of ${data.fiscalYear} for your confirmation.`);
  yPosition += 10;
  
  // Financial details
  const netPurchase = data.purchaseTotal - data.purchaseReturnTotal;
  const netSales = data.salesTotal - data.salesReturnTotal;
  
  addText(`Opening Balance: ${data.openingBalance.toLocaleString()}`);
  addText(`Purchases: ${data.purchaseTotal.toLocaleString()}`);
  addText(`Purchase Return: ${data.purchaseReturnTotal.toLocaleString()}`);
  addText(`Net Purchase Turnover: ${netPurchase.toLocaleString()}`);
  addText(`Sales: ${data.salesTotal.toLocaleString()}`);
  addText(`Sales Return: ${data.salesReturnTotal.toLocaleString()}`);
  addText(`Net Sales Turnover: ${netSales.toLocaleString()}`);
  yPosition += 5;
  addText(`Closing Balance: ${data.closingBalance.toLocaleString()}`, 12, true);
  yPosition += 15;
  
  // Footer
  addText('Kindly confirm by signing and stamping below within 15 days of receipt.');
  yPosition += 10;
  addText('Thank You!');
  yPosition += 30;
  
  // Signature lines
  addText('_____________________          _____________________');
  addText(`${data.companyName}                 Receiver Signature & Stamp`);
  
  pdf.save(filename);
};
