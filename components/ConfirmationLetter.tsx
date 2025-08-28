'use client';

import { forwardRef } from 'react';
import { ConfirmationData } from '@/types';

interface ConfirmationLetterProps {
  data: ConfirmationData;
  className?: string;
}

const ConfirmationLetter = forwardRef<HTMLDivElement, ConfirmationLetterProps>(
  ({ data, className = '' }, ref) => {
    const netPurchaseVatable = data.purchaseVatable - data.purchaseReturnVatable;
    const netPurchaseVAT = data.purchaseVAT - data.purchaseReturnVAT;
    const netPurchaseVATExempted = data.purchaseVATExempted - data.purchaseReturnVATExempted;
    const netPurchaseTotal = data.purchaseTotal - data.purchaseReturnTotal;
    
    const netSalesVatable = data.salesVatable - data.salesReturnVatable;
    const netSalesVAT = data.salesVAT - data.salesReturnVAT;
    const netSalesVATExempted = data.salesVATExempted - data.salesReturnVATExempted;
    const netSalesTotal = data.salesTotal - data.salesReturnTotal;
    
    return (
      <div
        ref={ref}
        className={`letter-content bg-white p-8 max-w-4xl mx-auto shadow-lg ${className}`}
        style={{ minHeight: '11in', fontFamily: 'Arial, sans-serif' }}
      >
        {/* Company Header - Centered */}
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {data.companyName}
          </h1>
          <p className="text-gray-700 mb-1">{data.companyAddress}</p>
          <p className="text-gray-700">PAN No: {data.companyPAN}</p>
        </div>
        
        {/* Client Details */}
        <div className="mb-6">
          <p className="text-gray-900 font-semibold mb-1">
            To: {data.clientName}
          </p>
          <p className="text-gray-700 mb-1">Address: {data.clientAddress}</p>
          <p className="text-gray-700">PAN No: {data.clientPAN}</p>
        </div>
        
        {/* Subject */}
        <div className="mb-4">
          <p className="text-gray-900 font-semibold">
            Subject: Transaction & Balance Confirmation For F.Y. {data.fiscalYear}
          </p>
        </div>
        
        {/* Greeting */}
        <div className="mb-4">
          <p className="text-gray-900">Dear Sir/Madam,</p>
        </div>
        
        {/* Body */}
        <div className="mb-6">
          <p className="text-gray-900 leading-relaxed">
            With reference to above, we are sending you the following information 
            regarding sales, purchase & balance at the end of {data.fiscalYear} for 
            your confirmation.
          </p>
        </div>
        
        {/* Opening Balance */}
        <div className="mb-4">
          <p className="text-gray-900 font-semibold">
            Opening Balance: {data.openingBalance.toLocaleString()}
          </p>
        </div>
        
        {/* Financial Details Table - 4 Columns */}
        <div className="mb-6">
          <table className="w-full border-collapse border border-gray-400">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-400 px-4 py-2 text-left font-semibold text-gray-900">
                  Particulars
                </th>
                <th className="border border-gray-400 px-4 py-2 text-right font-semibold text-gray-900">
                  Vatable
                </th>
                <th className="border border-gray-400 px-4 py-2 text-right font-semibold text-gray-900">
                  VAT (13%)
                </th>
                <th className="border border-gray-400 px-4 py-2 text-right font-semibold text-gray-900">
                  VAT Exempted
                </th>
                <th className="border border-gray-400 px-4 py-2 text-right font-semibold text-gray-900">
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-gray-900">
                  Purchase
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.purchaseVatable.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.purchaseVAT.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.purchaseVATExempted.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.purchaseTotal.toLocaleString()}
                </td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-gray-900">
                  Purchase Return
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.purchaseReturnVatable.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.purchaseReturnVAT.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.purchaseReturnVATExempted.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.purchaseReturnTotal.toLocaleString()}
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-400 px-4 py-2 text-gray-900 font-medium">
                  Net Purchase Turnover
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900 font-medium">
                  {netPurchaseVatable.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900 font-medium">
                  {netPurchaseVAT.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900 font-medium">
                  {netPurchaseVATExempted.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900 font-medium">
                  {netPurchaseTotal.toLocaleString()}
                </td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-gray-900">
                  Sales
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.salesVatable.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.salesVAT.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.salesVATExempted.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.salesTotal.toLocaleString()}
                </td>
              </tr>
              <tr>
                <td className="border border-gray-400 px-4 py-2 text-gray-900">
                  Sales Return
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.salesReturnVatable.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.salesReturnVAT.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.salesReturnVATExempted.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900">
                  {data.salesReturnTotal.toLocaleString()}
                </td>
              </tr>
              <tr className="bg-gray-50">
                <td className="border border-gray-400 px-4 py-2 text-gray-900 font-medium">
                  Net Sales Turnover
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900 font-medium">
                  {netSalesVatable.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900 font-medium">
                  {netSalesVAT.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900 font-medium">
                  {netSalesVATExempted.toLocaleString()}
                </td>
                <td className="border border-gray-400 px-4 py-2 text-right text-gray-900 font-medium">
                  {netSalesTotal.toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        {/* Closing Balance */}
        <div className="mb-6">
          <p className="text-gray-900 font-bold text-lg">
            Closing Balance: {data.closingBalance.toLocaleString()}
          </p>
        </div>
        
        {/* Footer */}
        <div className="mb-4">
          <p className="text-gray-900 leading-relaxed">
            Kindly confirm by signing and stamping below within 15 days of receipt.
          </p>
        </div>
        
        <div className="mb-4">
          <p className="text-gray-900 leading-relaxed">
            Failing to which the details provided by us will be treated as final confirmed at your end.
          </p>
        </div>
        
        <div className="mb-20">
          <p className="text-gray-900 font-medium">Thank You!</p>
        </div>
        
        {/* Signature Lines */}
        <div className="flex justify-between items-end pt-20">
          <div className="text-center">
            <div className="border-b border-gray-400 w-52 mb-3"></div>
            <p className="text-gray-900 text-sm">{data.companyName}</p>
          </div>
          
          <div className="text-center">
            <div className="border-b border-gray-400 w-52 mb-3"></div>
            <p className="text-gray-900 text-sm">Receiver Signature & Stamp</p>
          </div>
        </div>
      </div>
    );
  }
);

ConfirmationLetter.displayName = 'ConfirmationLetter';

export default ConfirmationLetter;
