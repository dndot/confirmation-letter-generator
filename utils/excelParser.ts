import * as XLSX from 'xlsx';
import { ConfirmationData, ParsedExcelData } from '@/types';

export const parseExcelFile = (file: File): Promise<ParsedExcelData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Get the first worksheet
        const worksheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[worksheetName];
        
        // Convert to JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        if (jsonData.length < 2) {
          throw new Error('Excel file must have at least a header row and one data row');
        }
        
        const headers = jsonData[0] as string[];
        const rows = jsonData.slice(1) as any[][];
        
        // Map the data to our ConfirmationData structure
        const parsedData: ConfirmationData[] = rows.map((row, index) => {
          try {
            return {
              companyName: String(row[0] || '').trim(),
              companyAddress: String(row[1] || '').trim(),
              companyPAN: String(row[2] || '').trim(),
              clientName: String(row[3] || '').trim(),
              clientAddress: String(row[4] || '').trim(),
              clientPAN: String(row[5] || '').trim(),
              fiscalYear: String(row[6] || '').trim(),
              openingBalance: parseFloat(row[7]) || 0,
              purchaseVatable: parseFloat(row[8]) || 0,
              purchaseVAT: parseFloat(row[9]) || 0,
              purchaseVATExempted: parseFloat(row[10]) || 0,
              purchaseTotal: parseFloat(row[11]) || 0,
              purchaseReturnVatable: parseFloat(row[12]) || 0,
              purchaseReturnVAT: parseFloat(row[13]) || 0,
              purchaseReturnVATExempted: parseFloat(row[14]) || 0,
              purchaseReturnTotal: parseFloat(row[15]) || 0,
              salesVatable: parseFloat(row[16]) || 0,
              salesVAT: parseFloat(row[17]) || 0,
              salesVATExempted: parseFloat(row[18]) || 0,
              salesTotal: parseFloat(row[19]) || 0,
              salesReturnVatable: parseFloat(row[20]) || 0,
              salesReturnVAT: parseFloat(row[21]) || 0,
              salesReturnVATExempted: parseFloat(row[22]) || 0,
              salesReturnTotal: parseFloat(row[23]) || 0,
              closingBalance: parseFloat(row[24]) || 0,
            };
          } catch (error) {
            console.error(`Error parsing row ${index + 2}:`, error);
            throw new Error(`Error parsing row ${index + 2}: Invalid data format`);
          }
        }).filter(item => item.companyName && item.clientName); // Filter out empty rows
        
        resolve({
          data: parsedData,
          headers
        });
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read the Excel file'));
    };
    
    reader.readAsArrayBuffer(file);
  });
};

export const validateExcelStructure = (headers: string[]): boolean => {
  const requiredHeaders = [
    'Company Name',
    'Company Address', 
    'Company PAN',
    'Client Name',
    'Client Address',
    'Client PAN',
    'Fiscal Year',
    'Opening Balance',
    'Purchase Vatable',
    'Purchase VAT',
    'Purchase VAT Exempted',
    'Purchase Total',
    'Purchase Return Vatable',
    'Purchase Return VAT',
    'Purchase Return VAT Exempted',
    'Purchase Return Total',
    'Sales Vatable',
    'Sales VAT',
    'Sales VAT Exempted',
    'Sales Total',
    'Sales Return Vatable',
    'Sales Return VAT',
    'Sales Return VAT Exempted',
    'Sales Return Total',
    'Closing Balance'
  ];
  
  return requiredHeaders.every((header, index) => 
    headers[index]?.toLowerCase().includes(header.toLowerCase())
  );
};
