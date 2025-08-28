import { Document, Packer, Paragraph, TextRun, AlignmentType, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';
import { ConfirmationData } from '@/types';

export const generateDOCX = async (data: ConfirmationData, filename: string): Promise<void> => {
  try {
    const netPurchaseVatable = data.purchaseVatable - data.purchaseReturnVatable;
    const netPurchaseVAT = data.purchaseVAT - data.purchaseReturnVAT;
    const netPurchaseVATExempted = data.purchaseVATExempted - data.purchaseReturnVATExempted;
    const netPurchaseTotal = data.purchaseTotal - data.purchaseReturnTotal;
    
    const netSalesVatable = data.salesVatable - data.salesReturnVatable;
    const netSalesVAT = data.salesVAT - data.salesReturnVAT;
    const netSalesVATExempted = data.salesVATExempted - data.salesReturnVATExempted;
    const netSalesTotal = data.salesTotal - data.salesReturnTotal;
    
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          // Company Header - Centered
          new Paragraph({
            children: [
              new TextRun({
                text: data.companyName,
                bold: true,
                size: 32, // 16pt
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: data.companyAddress,
                size: 24,
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: `PAN No: ${data.companyPAN}`,
                size: 24,
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
          }),
          
          // Client Details
          new Paragraph({
            children: [
              new TextRun({
                text: `To: ${data.clientName}`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 100 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: `Address: ${data.clientAddress}`,
                size: 24,
              }),
            ],
            spacing: { after: 100 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: `PAN No: ${data.clientPAN}`,
                size: 24,
              }),
            ],
            spacing: { after: 300 },
          }),
          
          // Subject
          new Paragraph({
            children: [
              new TextRun({
                text: `Subject: Transaction & Balance Confirmation For F.Y. ${data.fiscalYear}`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 300 },
          }),
          
          // Greeting
          new Paragraph({
            children: [
              new TextRun({
                text: 'Dear Sir/Madam,',
                size: 24,
              }),
            ],
            spacing: { after: 300 },
          }),
          
          // Body
          new Paragraph({
            children: [
              new TextRun({
                text: `With reference to above, we are sending you the following information regarding sales, purchase & balance at the end of ${data.fiscalYear} for your confirmation.`,
                size: 24,
              }),
            ],
            spacing: { after: 300 },
          }),
          
          // Opening Balance
          new Paragraph({
            children: [
              new TextRun({
                text: `Opening Balance: ${data.openingBalance.toLocaleString()}`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 300 },
          }),
          
          // Financial Details (simplified for DOCX)
          new Paragraph({
            children: [
              new TextRun({
                text: 'FINANCIAL DETAILS:',
                bold: true,
                underline: {},
                size: 24,
              }),
            ],
            spacing: { after: 200 },
          }),
          
          // Purchase Details
          new Paragraph({
            children: [
              new TextRun({
                text: `Purchase Total: ${data.purchaseTotal.toLocaleString()}`,
                size: 24,
              }),
            ],
            spacing: { after: 100 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: `Purchase Return Total: ${data.purchaseReturnTotal.toLocaleString()}`,
                size: 24,
              }),
            ],
            spacing: { after: 100 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: `Net Purchase Turnover: ${netPurchaseTotal.toLocaleString()}`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 200 },
          }),
          
          // Sales Details
          new Paragraph({
            children: [
              new TextRun({
                text: `Sales Total: ${data.salesTotal.toLocaleString()}`,
                size: 24,
              }),
            ],
            spacing: { after: 100 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: `Sales Return Total: ${data.salesReturnTotal.toLocaleString()}`,
                size: 24,
              }),
            ],
            spacing: { after: 100 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: `Net Sales Turnover: ${netSalesTotal.toLocaleString()}`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 300 },
          }),
          
          // Closing Balance
          new Paragraph({
            children: [
              new TextRun({
                text: `Closing Balance: ${data.closingBalance.toLocaleString()}`,
                bold: true,
                size: 28,
              }),
            ],
            spacing: { after: 400 },
          }),
          
          // Footer
          new Paragraph({
            children: [
              new TextRun({
                text: 'Kindly confirm by signing and stamping below within 15 days of receipt.',
                size: 24,
              }),
            ],
            spacing: { after: 200 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: 'Failing to which the details provided by us will be treated as final confirmed at your end.',
                size: 24,
              }),
            ],
            spacing: { after: 300 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: 'Thank You!',
                bold: true,
                size: 24,
              }),
            ],
            spacing: { after: 1000 },
          }),
          
          // Signature Lines
          new Paragraph({
            children: [
              new TextRun({
                text: '_________________________                    _________________________',
                size: 24,
              }),
            ],
            spacing: { after: 150 },
          }),
          
          new Paragraph({
            children: [
              new TextRun({
                text: `${data.companyName}                    Receiver Signature & Stamp`,
                size: 20,
              }),
            ],
          }),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, filename);
  } catch (error) {
    console.error('Error generating DOCX:', error);
    throw error;
  }
};
