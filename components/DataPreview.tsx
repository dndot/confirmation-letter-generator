'use client';

import { useState } from 'react';
import { ConfirmationData } from '@/types';
import { Eye, FileText, Download, Edit, Save, X, Printer } from 'lucide-react';
import ConfirmationLetter from './ConfirmationLetter';

interface DataPreviewProps {
  data: ConfirmationData[];
  onGenerateLetters: () => void;
  onBulkExport: (format: 'pdf' | 'docx') => void;
  onDataUpdate: (updatedData: ConfirmationData[]) => void;
}

export default function DataPreview({ data, onGenerateLetters, onBulkExport, onDataUpdate }: DataPreviewProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editData, setEditData] = useState<ConfirmationData | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const handlePrint = (index: number) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const letterData = data[index];
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Confirmation Letter - ${letterData.companyName} - ${letterData.clientName}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
              .letter-content { max-width: 800px; margin: 0 auto; }
              table { width: 100%; border-collapse: collapse; margin: 20px 0; }
              th, td { border: 1px solid #000; padding: 8px; text-align: left; }
              th { background-color: #f5f5f5; font-weight: bold; }
              .text-center { text-align: center; }
              .text-right { text-align: right; }
              .font-bold { font-weight: bold; }
              .mb-4 { margin-bottom: 16px; }
              .mb-6 { margin-bottom: 24px; }
              .signature-section { display: flex; justify-content: space-between; margin-top: 80px; }
              .signature-line { border-bottom: 1px solid #000; width: 200px; margin-bottom: 10px; }
            </style>
          </head>
          <body>
            <div class="letter-content">
              <div class="text-center mb-6">
                <h1 class="font-bold">${letterData.companyName}</h1>
                <p>${letterData.companyAddress}</p>
                <p>PAN No: ${letterData.companyPAN}</p>
              </div>
              
              <div class="mb-4">
                <p><strong>To: ${letterData.clientName}</strong></p>
                <p>Address: ${letterData.clientAddress}</p>
                <p>PAN No: ${letterData.clientPAN}</p>
              </div>
              
              <div class="mb-4">
                <p><strong>Subject: Transaction & Balance Confirmation For F.Y. ${letterData.fiscalYear}</strong></p>
              </div>
              
              <div class="mb-4">
                <p>Dear Sir/Madam,</p>
              </div>
              
              <div class="mb-6">
                <p>With reference to above, we are sending you the following information regarding sales, purchase & balance at the end of ${letterData.fiscalYear} for your confirmation.</p>
              </div>
              
              <div class="mb-4">
                <p><strong>Opening Balance: ${letterData.openingBalance.toLocaleString()}</strong></p>
              </div>
              
              <table>
                <thead>
                  <tr>
                    <th>Particulars</th>
                    <th class="text-right">Vatable</th>
                    <th class="text-right">VAT (13%)</th>
                    <th class="text-right">VAT Exempted</th>
                    <th class="text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Purchase</td>
                    <td class="text-right">${letterData.purchaseVatable?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.purchaseVAT?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.purchaseVATExempted?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.purchaseTotal.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>Purchase Return</td>
                    <td class="text-right">${letterData.purchaseReturnVatable?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.purchaseReturnVAT?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.purchaseReturnVATExempted?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.purchaseReturnTotal?.toLocaleString() || '0'}</td>
                  </tr>
                  <tr style="background-color: #f5f5f5;">
                    <td><strong>Net Purchase Turnover</strong></td>
                    <td class="text-right"><strong>${((letterData.purchaseVatable || 0) - (letterData.purchaseReturnVatable || 0)).toLocaleString()}</strong></td>
                    <td class="text-right"><strong>${((letterData.purchaseVAT || 0) - (letterData.purchaseReturnVAT || 0)).toLocaleString()}</strong></td>
                    <td class="text-right"><strong>${((letterData.purchaseVATExempted || 0) - (letterData.purchaseReturnVATExempted || 0)).toLocaleString()}</strong></td>
                    <td class="text-right"><strong>${(letterData.purchaseTotal - (letterData.purchaseReturnTotal || 0)).toLocaleString()}</strong></td>
                  </tr>
                  <tr>
                    <td>Sales</td>
                    <td class="text-right">${letterData.salesVatable?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.salesVAT?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.salesVATExempted?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.salesTotal.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td>Sales Return</td>
                    <td class="text-right">${letterData.salesReturnVatable?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.salesReturnVAT?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.salesReturnVATExempted?.toLocaleString() || '0'}</td>
                    <td class="text-right">${letterData.salesReturnTotal?.toLocaleString() || '0'}</td>
                  </tr>
                  <tr style="background-color: #f5f5f5;">
                    <td><strong>Net Sales Turnover</strong></td>
                    <td class="text-right"><strong>${((letterData.salesVatable || 0) - (letterData.salesReturnVatable || 0)).toLocaleString()}</strong></td>
                    <td class="text-right"><strong>${((letterData.salesVAT || 0) - (letterData.salesReturnVAT || 0)).toLocaleString()}</strong></td>
                    <td class="text-right"><strong>${((letterData.salesVATExempted || 0) - (letterData.salesReturnVATExempted || 0)).toLocaleString()}</strong></td>
                    <td class="text-right"><strong>${(letterData.salesTotal - (letterData.salesReturnTotal || 0)).toLocaleString()}</strong></td>
                  </tr>
                </tbody>
              </table>
              
              <div class="mb-6">
                <p><strong style="font-size: 18px;">Closing Balance: ${letterData.closingBalance.toLocaleString()}</strong></p>
              </div>
              
              <div class="mb-4">
                <p>Kindly confirm by signing and stamping below within 15 days of receipt.</p>
              </div>
              
              <div class="mb-4">
                <p>Failing to which the details provided by us will be treated as final confirmed at your end.</p>
              </div>
              
              <div class="mb-4">
                <p><strong>Thank You!</strong></p>
              </div>
              <br>
              
              <div class="signature-section">
                <div class="text-center">
                  <div class="signature-line"></div>
                  <p>${letterData.companyName}</p>
                </div>
                <div class="text-center">
                  <div class="signature-line"></div>
                  <p>Receiver Signature & Stamp</p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
      printWindow.focus();
      printWindow.close();
    }
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No data to preview</p>
      </div>
    );
  }

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setEditData({ ...data[index] });
  };

  const handleSave = () => {
    if (editingIndex !== null && editData) {
      const updatedData = [...data];
      updatedData[editingIndex] = editData;
      onDataUpdate(updatedData);
      setEditingIndex(null);
      setEditData(null);
    }
  };

  const handleCancel = () => {
    setEditingIndex(null);
    setEditData(null);
  };

  const handleFieldChange = (field: keyof ConfirmationData, value: string | number) => {
    if (editData) {
      setEditData({
        ...editData,
        [field]: typeof value === 'string' ? value : parseFloat(value.toString()) || 0
      });
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          Data Preview ({data.length} records)
        </h2>
        
        <div className="flex space-x-3">
          <button
            onClick={onGenerateLetters}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <Eye className="h-4 w-4 mr-2" />
            Preview Letters
          </button>
          
          <button
            onClick={() => onBulkExport('pdf')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <Download className="h-4 w-4 mr-2" />
            Bulk PDF
          </button>
          
          <button
            onClick={() => onBulkExport('docx')}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <FileText className="h-4 w-4 mr-2" />
            Bulk DOCX
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto bg-white shadow-sm rounded-lg border">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Company
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Client
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fiscal Year
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Opening Balance
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Purchase Total
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sales Total
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Closing Balance
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setPreviewIndex(index)}
                      className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md text-green-600 bg-green-100 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Preview
                    </button>
                    <button
                      onClick={() => handleEdit(index)}
                      className="inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md text-blue-600 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{item.companyName}</div>
                  <div className="text-sm text-gray-500">{item.companyPAN}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{item.clientName}</div>
                  <div className="text-sm text-gray-500">{item.clientPAN}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.fiscalYear}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.openingBalance.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.purchaseTotal.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.salesTotal.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {item.closingBalance.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editingIndex !== null && editData && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium text-gray-900">
                Edit Record #{editingIndex + 1}
              </h3>
              <button
                onClick={handleCancel}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Company Information */}
              <div className="space-y-4">
                <h4 className="text-md font-medium text-gray-900 border-b pb-2">Company Information</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input
                    type="text"
                    value={editData.companyName}
                    onChange={(e) => handleFieldChange('companyName', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Address</label>
                  <textarea
                    value={editData.companyAddress}
                    onChange={(e) => handleFieldChange('companyAddress', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company PAN</label>
                  <input
                    type="text"
                    value={editData.companyPAN}
                    onChange={(e) => handleFieldChange('companyPAN', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Client Information */}
              <div className="space-y-4">
                <h4 className="text-md font-medium text-gray-900 border-b pb-2">Client Information</h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Name</label>
                  <input
                    type="text"
                    value={editData.clientName}
                    onChange={(e) => handleFieldChange('clientName', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Address</label>
                  <textarea
                    value={editData.clientAddress}
                    onChange={(e) => handleFieldChange('clientAddress', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client PAN</label>
                  <input
                    type="text"
                    value={editData.clientPAN}
                    onChange={(e) => handleFieldChange('clientPAN', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Financial Information */}
              <div className="space-y-4 md:col-span-2">
                <h4 className="text-md font-medium text-gray-900 border-b pb-2">Financial Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fiscal Year</label>
                    <input
                      type="text"
                      value={editData.fiscalYear}
                      onChange={(e) => handleFieldChange('fiscalYear', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Opening Balance</label>
                    <input
                      type="number"
                      value={editData.openingBalance}
                      onChange={(e) => handleFieldChange('openingBalance', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Total</label>
                    <input
                      type="number"
                      value={editData.purchaseTotal}
                      onChange={(e) => handleFieldChange('purchaseTotal', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sales Total</label>
                    <input
                      type="number"
                      value={editData.salesTotal}
                      onChange={(e) => handleFieldChange('salesTotal', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Closing Balance</label>
                    <input
                      type="number"
                      value={editData.closingBalance}
                      onChange={(e) => handleFieldChange('closingBalance', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end space-x-3 mt-8 pt-6 border-t">
              <button
                onClick={handleCancel}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Letter Preview Modal */}
      {previewIndex !== null && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-4 mx-auto p-5 border w-11/12 max-w-5xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                Letter Preview - {data[previewIndex].clientName}
              </h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handlePrint(previewIndex)}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                >
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </button>
                <button
                  onClick={() => setPreviewIndex(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="max-h-[80vh] overflow-y-auto">
              <ConfirmationLetter data={data[previewIndex]} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
