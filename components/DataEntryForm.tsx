'use client';

import { useState } from 'react';
import { ConfirmationData } from '@/types';
import { Plus, Download, Trash2 } from 'lucide-react';
import * as XLSX from 'xlsx';

interface DataEntryFormProps {
  onDataGenerated: (data: ConfirmationData[]) => void;
}

export default function DataEntryForm({ onDataGenerated }: DataEntryFormProps) {
  const [entries, setEntries] = useState<ConfirmationData[]>([]);
  const [currentEntry, setCurrentEntry] = useState<ConfirmationData>({
    companyName: '',
    companyAddress: '',
    companyPAN: '',
    clientName: '',
    clientAddress: '',
    clientPAN: '',
    fiscalYear: '',
    openingBalance: 0,
    purchaseVatable: 0,
    purchaseVAT: 0,
    purchaseVATExempted: 0,
    purchaseTotal: 0,
    purchaseReturnVatable: 0,
    purchaseReturnVAT: 0,
    purchaseReturnVATExempted: 0,
    purchaseReturnTotal: 0,
    salesVatable: 0,
    salesVAT: 0,
    salesVATExempted: 0,
    salesTotal: 0,
    salesReturnVatable: 0,
    salesReturnVAT: 0,
    salesReturnVATExempted: 0,
    salesReturnTotal: 0,
    closingBalance: 0,
  });

  const handleFieldChange = (field: keyof ConfirmationData, value: string | number) => {
    let processedValue = value;
    
    // PAN validation - only allow 9 digits
    if ((field === 'companyPAN' || field === 'clientPAN') && typeof value === 'string') {
      processedValue = value.replace(/\D/g, '').slice(0, 9);
    }
    
    const updatedEntry = {
      ...currentEntry,
      [field]: typeof processedValue === 'string' ? processedValue : parseFloat(processedValue.toString()) || 0
    };

    // Auto-calculate VAT and totals
    if (field === 'purchaseVatable') {
      const vatable = parseFloat(processedValue.toString()) || 0;
      updatedEntry.purchaseVAT = vatable * 0.13;
    }
    
    if (field === 'purchaseReturnVatable') {
      const vatable = parseFloat(processedValue.toString()) || 0;
      updatedEntry.purchaseReturnVAT = vatable * 0.13;
    }
    
    if (field === 'salesVatable') {
      const vatable = parseFloat(processedValue.toString()) || 0;
      updatedEntry.salesVAT = vatable * 0.13;
    }
    
    if (field === 'salesReturnVatable') {
      const vatable = parseFloat(processedValue.toString()) || 0;
      updatedEntry.salesReturnVAT = vatable * 0.13;
    }

    // Calculate totals: Vatable + VAT + Exempted (ensure all are numbers)
    const sum = (...values: number[]) => values.reduce((acc, val) => acc + (Number(val) || 0), 0);

    updatedEntry.purchaseTotal = sum(updatedEntry.purchaseVatable, updatedEntry.purchaseVAT, updatedEntry.purchaseVATExempted);
    updatedEntry.purchaseReturnTotal = sum(updatedEntry.purchaseReturnVatable, updatedEntry.purchaseReturnVAT, updatedEntry.purchaseReturnVATExempted);
    updatedEntry.salesTotal = sum(updatedEntry.salesVatable, updatedEntry.salesVAT, updatedEntry.salesVATExempted);
    updatedEntry.salesReturnTotal = sum(updatedEntry.salesReturnVatable, updatedEntry.salesReturnVAT, updatedEntry.salesReturnVATExempted);

    setCurrentEntry(updatedEntry);
  };

  const addEntry = () => {
    if (currentEntry.companyName && currentEntry.clientName) {
      setEntries([...entries, currentEntry]);
      setCurrentEntry({
        companyName: currentEntry.companyName, // Keep company info for next entry
        companyAddress: currentEntry.companyAddress,
        companyPAN: currentEntry.companyPAN,
        clientName: '',
        clientAddress: '',
        clientPAN: '',
        fiscalYear: currentEntry.fiscalYear,
        openingBalance: 0,
        purchaseVatable: 0,
        purchaseVAT: 0,
        purchaseVATExempted: 0,
        purchaseTotal: 0,
        purchaseReturnVatable: 0,
        purchaseReturnVAT: 0,
        purchaseReturnVATExempted: 0,
        purchaseReturnTotal: 0,
        salesVatable: 0,
        salesVAT: 0,
        salesVATExempted: 0,
        salesTotal: 0,
        salesReturnVatable: 0,
        salesReturnVAT: 0,
        salesReturnVATExempted: 0,
        salesReturnTotal: 0,
        closingBalance: 0,
      });
    }
  };

  const removeEntry = (index: number) => {
    setEntries(entries.filter((_, i) => i !== index));
  };

  const downloadExcel = () => {
    if (entries.length === 0) return;

    const data = [
      [
        'Company Name', 'Company Address', 'Company PAN', 'Client Name', 'Client Address', 'Client PAN',
        'Fiscal Year', 'Opening Balance', 'Purchase Vatable', 'Purchase VAT', 'Purchase VAT Exempted',
        'Purchase Total', 'Purchase Return Vatable', 'Purchase Return VAT', 'Purchase Return VAT Exempted',
        'Purchase Return Total', 'Sales Vatable', 'Sales VAT', 'Sales VAT Exempted', 'Sales Total',
        'Sales Return Vatable', 'Sales Return VAT', 'Sales Return VAT Exempted', 'Sales Return Total',
        'Closing Balance'
      ],
      ...entries.map(entry => [
        entry.companyName, entry.companyAddress, entry.companyPAN, entry.clientName, entry.clientAddress,
        entry.clientPAN, entry.fiscalYear, entry.openingBalance, entry.purchaseVatable, entry.purchaseVAT,
        entry.purchaseVATExempted, entry.purchaseTotal, entry.purchaseReturnVatable, entry.purchaseReturnVAT,
        entry.purchaseReturnVATExempted, entry.purchaseReturnTotal, entry.salesVatable, entry.salesVAT,
        entry.salesVATExempted, entry.salesTotal, entry.salesReturnVatable, entry.salesReturnVAT,
        entry.salesReturnVATExempted, entry.salesReturnTotal, entry.closingBalance
      ])
    ];

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(data);
    XLSX.utils.book_append_sheet(wb, ws, 'Confirmation Data');
    XLSX.writeFile(wb, 'confirmation-data.xlsx');
  };

  const useData = () => {
    if (entries.length > 0) {
      onDataGenerated(entries);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-lg font-medium text-gray-900 mb-6">Direct Data Entry</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Company Information */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-900 border-b pb-2">Company Information</h4>
          <input
            type="text"
            placeholder="Company Name"
            value={currentEntry.companyName}
            onChange={(e) => handleFieldChange('companyName', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Company Address"
            value={currentEntry.companyAddress}
            onChange={(e) => handleFieldChange('companyAddress', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={2}
          />
          <input
            type="text"
            placeholder="Company PAN (9 digits)"
            value={currentEntry.companyPAN}
            onChange={(e) => handleFieldChange('companyPAN', e.target.value)}
            className={`w-full border rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              currentEntry.companyPAN && currentEntry.companyPAN.length !== 9 
                ? 'border-red-300 focus:border-red-500' 
                : 'border-gray-300'
            }`}
            maxLength={9}
          />
          {currentEntry.companyPAN && currentEntry.companyPAN.length !== 9 && (
            <p className="text-red-500 text-xs mt-1">PAN must be exactly 9 digits</p>
          )}
        </div>

        {/* Client Information */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-900 border-b pb-2">Client Information</h4>
          <input
            type="text"
            placeholder="Client Name"
            value={currentEntry.clientName}
            onChange={(e) => handleFieldChange('clientName', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Client Address"
            value={currentEntry.clientAddress}
            onChange={(e) => handleFieldChange('clientAddress', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={2}
          />
          <input
            type="text"
            placeholder="Client PAN (9 digits)"
            value={currentEntry.clientPAN}
            onChange={(e) => handleFieldChange('clientPAN', e.target.value)}
            className={`w-full border rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              currentEntry.clientPAN && currentEntry.clientPAN.length !== 9 
                ? 'border-red-300 focus:border-red-500' 
                : 'border-gray-300'
            }`}
            maxLength={9}
          />
          {currentEntry.clientPAN && currentEntry.clientPAN.length !== 9 && (
            <p className="text-red-500 text-xs mt-1">PAN must be exactly 9 digits</p>
          )}
        </div>

        {/* Financial Information */}
        <div className="space-y-4 md:col-span-2">
          <h4 className="text-md font-medium text-gray-900 border-b pb-2">Financial Information</h4>
          
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Fiscal Year"
              value={currentEntry.fiscalYear}
              onChange={(e) => handleFieldChange('fiscalYear', e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Opening Balance"
              value={currentEntry.openingBalance || ''}
              onChange={(e) => handleFieldChange('openingBalance', e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Closing Balance"
              value={currentEntry.closingBalance || ''}
              onChange={(e) => handleFieldChange('closingBalance', e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Purchase Section */}
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">Purchase Details</h5>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="number"
                placeholder="Purchase Vatable"
                value={currentEntry.purchaseVatable || ''}
                onChange={(e) => handleFieldChange('purchaseVatable', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Purchase VAT (13%)"
                value={currentEntry.purchaseVAT || ''}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-gray-100"
                readOnly
                title="Auto-calculated as 13% of vatable amount"
              />
              <input
                type="number"
                placeholder="Purchase VAT Exempted"
                value={currentEntry.purchaseVATExempted || ''}
                onChange={(e) => handleFieldChange('purchaseVATExempted', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Purchase Total"
                value={currentEntry.purchaseTotal || ''}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-gray-100 font-medium"
                readOnly
                title="Auto-calculated total"
              />
            </div>
          </div>

          {/* Purchase Return Section */}
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">Purchase Return Details</h5>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="number"
                placeholder="Return Vatable"
                value={currentEntry.purchaseReturnVatable || ''}
                onChange={(e) => handleFieldChange('purchaseReturnVatable', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Return VAT (13%)"
                value={currentEntry.purchaseReturnVAT || ''}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-gray-100"
                readOnly
                title="Auto-calculated as 13% of vatable amount"
              />
              <input
                type="number"
                placeholder="Return VAT Exempted"
                value={currentEntry.purchaseReturnVATExempted || ''}
                onChange={(e) => handleFieldChange('purchaseReturnVATExempted', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Return Total"
                value={currentEntry.purchaseReturnTotal || ''}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-gray-100 font-medium"
                readOnly
                title="Auto-calculated total"
              />
            </div>
          </div>

          {/* Sales Section */}
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">Sales Details</h5>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="number"
                placeholder="Sales Vatable"
                value={currentEntry.salesVatable || ''}
                onChange={(e) => handleFieldChange('salesVatable', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Sales VAT (13%)"
                value={currentEntry.salesVAT || ''}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-gray-100"
                readOnly
                title="Auto-calculated as 13% of vatable amount"
              />
              <input
                type="number"
                placeholder="Sales VAT Exempted"
                value={currentEntry.salesVATExempted || ''}
                onChange={(e) => handleFieldChange('salesVATExempted', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Sales Total"
                value={currentEntry.salesTotal || ''}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-gray-100 font-medium"
                readOnly
                title="Auto-calculated total"
              />
            </div>
          </div>

          {/* Sales Return Section */}
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">Sales Return Details</h5>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="number"
                placeholder="Return Vatable"
                value={currentEntry.salesReturnVatable || ''}
                onChange={(e) => handleFieldChange('salesReturnVatable', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Return VAT (13%)"
                value={currentEntry.salesReturnVAT || ''}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-gray-100"
                readOnly
                title="Auto-calculated as 13% of vatable amount"
              />
              <input
                type="number"
                placeholder="Return VAT Exempted"
                value={currentEntry.salesReturnVATExempted || ''}
                onChange={(e) => handleFieldChange('salesReturnVATExempted', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Return Total"
                value={currentEntry.salesReturnTotal || ''}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-gray-900 bg-gray-100 font-medium"
                readOnly
                title="Auto-calculated total"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-between items-center mt-6 pt-4 border-t">
        <button
          onClick={addEntry}
          disabled={!currentEntry.companyName || !currentEntry.clientName}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Entry ({entries.length})
        </button>

        <div className="flex space-x-3">
          {entries.length > 0 && (
            <>
              <button
                onClick={downloadExcel}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Excel
              </button>
              <button
                onClick={useData}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              >
                Use Data ({entries.length})
              </button>
            </>
          )}
        </div>
      </div>

      {/* Entries List */}
      {entries.length > 0 && (
        <div className="mt-6">
          <h4 className="text-md font-medium text-gray-900 mb-3">Added Entries</h4>
          <div className="space-y-2">
            {entries.map((entry, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                <div>
                  <span className="font-medium">{entry.clientName}</span>
                  <span className="text-gray-500 ml-2">({entry.fiscalYear})</span>
                </div>
                <button
                  onClick={() => removeEntry(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
