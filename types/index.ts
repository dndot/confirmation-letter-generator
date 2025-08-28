export interface ConfirmationData {
  companyName: string;
  companyAddress: string;
  companyPAN: string;
  clientName: string;
  clientAddress: string;
  clientPAN: string;
  fiscalYear: string;
  openingBalance: number;
  purchaseVatable: number;
  purchaseVAT: number;
  purchaseVATExempted: number;
  purchaseTotal: number;
  purchaseReturnVatable: number;
  purchaseReturnVAT: number;
  purchaseReturnVATExempted: number;
  purchaseReturnTotal: number;
  salesVatable: number;
  salesVAT: number;
  salesVATExempted: number;
  salesTotal: number;
  salesReturnVatable: number;
  salesReturnVAT: number;
  salesReturnVATExempted: number;
  salesReturnTotal: number;
  closingBalance: number;
}

export interface ExcelRow {
  [key: string]: any;
}

export interface ParsedExcelData {
  data: ConfirmationData[];
  headers: string[];
}
