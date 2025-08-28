import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { ConfirmationData } from '@/types';
import { generateTextPDF } from './pdfExport';
import { generateDOCX } from './docxExport';

export const bulkExportPDF = async (data: ConfirmationData[]): Promise<void> => {
  try {
    const zip = new JSZip();
    
    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      const filename = `${item.companyName}_${item.clientName}_${item.fiscalYear}.pdf`.replace(/[^a-zA-Z0-9._-]/g, '_');
      
      // Create a temporary canvas for PDF generation
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        // Set canvas size
        canvas.width = 595; // A4 width in pixels at 72 DPI
        canvas.height = 842; // A4 height in pixels at 72 DPI
        
        // Fill white background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Set text properties
        ctx.fillStyle = '#000000';
        ctx.font = '16px Arial';
        
        let yPos = 50;
        const lineHeight = 20;
        const margin = 40;
        
        // Helper function to add text
        const addText = (text: string, fontSize: number = 12, isBold: boolean = false) => {
          ctx.font = `${isBold ? 'bold' : 'normal'} ${fontSize}px Arial`;
          const lines = text.match(/.{1,80}/g) || [text];
          lines.forEach(line => {
            ctx.fillText(line, margin, yPos);
            yPos += lineHeight;
          });
          yPos += 5;
        };
        
        // Generate letter content
        addText(item.companyName, 16, true);
        addText(item.companyAddress);
        addText(`PAN No: ${item.companyPAN}`);
        yPos += 20;
        
        addText(`To: ${item.clientName}`, 12, true);
        addText(`Address: ${item.clientAddress}`);
        addText(`PAN No: ${item.clientPAN}`);
        yPos += 20;
        
        addText(`Subject: Transaction & Balance Confirmation For F.Y. ${item.fiscalYear}`, 12, true);
        yPos += 10;
        
        addText('Dear Sir/Madam,');
        yPos += 10;
        
        addText(`With reference to above, we are sending you the following information regarding sales, purchase & balance at the end of ${item.fiscalYear} for your confirmation.`);
        yPos += 20;
        
        const netPurchaseTotal = item.purchaseTotal - item.purchaseReturnTotal;
        const netSalesTotal = item.salesTotal - item.salesReturnTotal;
        
        addText(`Opening Balance: ${item.openingBalance.toLocaleString()}`);
        addText(`Purchase Total: ${item.purchaseTotal.toLocaleString()}`);
        addText(`Purchase Return Total: ${item.purchaseReturnTotal.toLocaleString()}`);
        addText(`Net Purchase Turnover: ${netPurchaseTotal.toLocaleString()}`);
        addText(`Sales Total: ${item.salesTotal.toLocaleString()}`);
        addText(`Sales Return Total: ${item.salesReturnTotal.toLocaleString()}`);
        addText(`Net Sales Turnover: ${netSalesTotal.toLocaleString()}`);
        addText(`Closing Balance: ${item.closingBalance.toLocaleString()}`, 12, true);
        yPos += 30;
        
        addText('Kindly confirm by signing and stamping below within 15 days of receipt.');
        addText('Failing to which the details provided by us will be treated as final confirmed at your end.');
        yPos += 20;
        addText('Thank You!');
        yPos += 60;
        
        addText('_____________________          _____________________');
        addText(`${item.companyName}                 Receiver Signature & Stamp`);
        
        // Convert canvas to blob and add to zip
        canvas.toBlob((blob) => {
          if (blob) {
            zip.file(filename, blob);
          }
        }, 'image/png');
      }
    }
    
    // Generate and download zip
    setTimeout(async () => {
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, 'confirmation_letters.zip');
    }, 1000);
    
  } catch (error) {
    console.error('Error in bulk PDF export:', error);
    throw new Error('Failed to generate bulk PDF export');
  }
};

export const bulkExportDOCX = async (data: ConfirmationData[]): Promise<void> => {
  try {
    const zip = new JSZip();
    
    for (const item of data) {
      const filename = `${item.companyName}_${item.clientName}_${item.fiscalYear}.docx`.replace(/[^a-zA-Z0-9._-]/g, '_');
      
      // This is a simplified approach - in a real implementation, you'd generate actual DOCX files
      const letterContent = generateLetterText(item);
      zip.file(filename.replace('.docx', '.txt'), letterContent);
    }
    
    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, 'confirmation_letters_docx.zip');
    
  } catch (error) {
    console.error('Error in bulk DOCX export:', error);
    throw new Error('Failed to generate bulk DOCX export');
  }
};

const generateLetterText = (data: ConfirmationData): string => {
  const netPurchaseTotal = data.purchaseTotal - data.purchaseReturnTotal;
  const netSalesTotal = data.salesTotal - data.salesReturnTotal;
  
  return `${data.companyName}
${data.companyAddress}
PAN No: ${data.companyPAN}

To: ${data.clientName}
Address: ${data.clientAddress}
PAN No: ${data.clientPAN}

Subject: Transaction & Balance Confirmation For F.Y. ${data.fiscalYear}

Dear Sir/Madam,

With reference to above, we are sending you the following information regarding sales, purchase & balance at the end of ${data.fiscalYear} for your confirmation.

Opening Balance: ${data.openingBalance.toLocaleString()}
Purchase Total: ${data.purchaseTotal.toLocaleString()}
Purchase Return Total: ${data.purchaseReturnTotal.toLocaleString()}
Net Purchase Turnover: ${netPurchaseTotal.toLocaleString()}
Sales Total: ${data.salesTotal.toLocaleString()}
Sales Return Total: ${data.salesReturnTotal.toLocaleString()}
Net Sales Turnover: ${netSalesTotal.toLocaleString()}

Closing Balance: ${data.closingBalance.toLocaleString()}

Kindly confirm by signing and stamping below within 15 days of receipt.
Failing to which the details provided by us will be treated as final confirmed at your end.

Thank You!

_____________________          _____________________
${data.companyName}                 Receiver Signature & Stamp`;
};
