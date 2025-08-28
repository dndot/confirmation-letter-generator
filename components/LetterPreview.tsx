'use client';

import { useState, useRef } from 'react';
import { ConfirmationData } from '@/types';
import ConfirmationLetter from './ConfirmationLetter';
import { ChevronLeft, ChevronRight, Download, FileText, ArrowLeft, Printer } from 'lucide-react';
import { generatePDF } from '@/utils/pdfExport';
import { generateDOCX } from '@/utils/docxExport';

interface LetterPreviewProps {
  data: ConfirmationData[];
  onBack: () => void;
}

export default function LetterPreview({ data, onBack }: LetterPreviewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);
  
  const currentLetter = data[currentIndex];
  
  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : data.length - 1));
  };
  
  const handleNext = () => {
    setCurrentIndex((prev) => (prev < data.length - 1 ? prev + 1 : 0));
  };
  
  const handleExportPDF = async () => {
    if (!letterRef.current) return;
    
    setIsExporting(true);
    try {
      const filename = `${currentLetter.companyName}_${currentLetter.clientName}_${currentLetter.fiscalYear}.pdf`.replace(/[^a-zA-Z0-9._-]/g, '_');
      await generatePDF(letterRef.current, filename);
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };
  
  const handleExportDOCX = async () => {
    setIsExporting(true);
    try {
      const filename = `${currentLetter.companyName}_${currentLetter.clientName}_${currentLetter.fiscalYear}.docx`.replace(/[^a-zA-Z0-9._-]/g, '_');
      await generateDOCX(currentLetter, filename);
    } catch (error) {
      console.error('Error exporting DOCX:', error);
      alert('Failed to export DOCX. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };
  
  const handlePrint = () => {
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    if (!printWindow || !letterRef.current) return;
    
    // Get the letter content
    const letterContent = letterRef.current.innerHTML;
    
    // Create the print document
    const printDocument = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Confirmation Letter - ${currentLetter.companyName} - ${currentLetter.clientName}</title>
          <style>
            * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
            }
            
            body {
              font-family: Arial, sans-serif;
              line-height: 1.5;
              color: #374151;
              background: white;
              font-size: 14px;
            }
            
            .letter-content {
              max-width: 8.5in;
              margin: 0 auto;
              padding: 0.6in;
              background: white;
              box-shadow: none;
            }
            
            /* Match preview styles exactly */
            .text-center {
              text-align: center;
            }
            
            .text-right {
              text-align: right;
            }
            
            .font-bold {
              font-weight: bold;
            }
            
            .font-semibold {
              font-weight: 600;
            }
            
            .font-medium {
              font-weight: 500;
            }
            
            .text-2xl {
              font-size: 1.5rem;
              line-height: 2rem;
            }
            
            .text-lg {
              font-size: 1.125rem;
              line-height: 1.75rem;
            }
            
            .text-sm {
              font-size: 0.875rem;
              line-height: 1.25rem;
            }
            
            .text-gray-900 {
              color: #111827;
            }
            
            .text-gray-700 {
              color: #374151;
            }
            
            .mb-8 {
              margin-bottom: 1.5rem;
            }
            
            .mb-6 {
              margin-bottom: 1rem;
            }
            
            .mb-4 {
              margin-bottom: 0.75rem;
            }
            
            .mb-2 {
              margin-bottom: 0.5rem;
            }
            
            .mb-1 {
              margin-bottom: 0.25rem;
            }
            
            .mb-20 {
              margin-bottom: 5rem;
            }
            
            .pt-20 {
              padding-top: 5rem;
            }
            
            .w-52 {
              width: 13rem;
            }
            
            .mb-3 {
              margin-bottom: 0.75rem;
            }
            
            .leading-relaxed {
              line-height: 1.625;
            }
            
            /* Table styles matching preview */
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 1rem 0;
              font-size: 14px;
            }
            
            th, td {
              border: 1px solid #9ca3af;
              padding: 0.5rem 1rem;
              text-align: left;
            }
            
            th {
              background-color: #f3f4f6;
              font-weight: 600;
              color: #111827;
            }
            
            /* Right align all amount columns */
            th:nth-child(2), th:nth-child(3), th:nth-child(4), th:nth-child(5),
            td:nth-child(2), td:nth-child(3), td:nth-child(4), td:nth-child(5) {
              text-align: right;
            }
            
            .bg-gray-50 td {
              background-color: #f9fafb;
            }
            
            .bg-blue-50 td {
              background-color: #eff6ff;
            }
            
            /* Signature section */
            .flex {
              display: flex;
            }
            
            .justify-between {
              justify-content: space-between;
            }
            
            .items-end {
              align-items: flex-end;
            }
            
            .border-b {
              border-bottom: 1px solid #9ca3af;
              width: 12rem;
              margin-bottom: 0.5rem;
            }
            
            /* Print specific optimizations */
            @media print {
              @page {
                size: A4;
                margin: 0.4in;
              }
              
              body {
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
                font-size: 13px;
              }
              
              .letter-content {
                padding: 0.3in;
                box-shadow: none;
                page-break-inside: avoid;
              }
              
              table {
                page-break-inside: avoid;
                font-size: 12px;
              }
              
              th, td {
                padding: 0.4rem 0.8rem;
              }
              
              .mb-8 {
                margin-bottom: 1rem;
              }
              
              .mb-6 {
                margin-bottom: 0.75rem;
              }
              
              .mb-4 {
                margin-bottom: 0.5rem;
              }
              
              .mb-20 {
                margin-bottom: 3.5rem;
              }
              
              .pt-20 {
                padding-top: 3.5rem;
              }
              
              .text-2xl {
                font-size: 1.3rem;
              }
              
              .leading-relaxed {
                line-height: 1.4;
              }
            }
          </style>
        </head>
        <body>
          ${letterContent}
        </body>
      </html>
    `;
    
    // Write the document and print
    printWindow.document.write(printDocument);
    printWindow.document.close();
    
    // Wait for content to load then print
    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    };
  };
  
  if (data.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No letters to preview</p>
        <button
          onClick={onBack}
          className="mt-4 inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </button>
      </div>
    );
  }
  
  return (
    <div className="w-full">
      {/* Header Controls */}
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow-sm border no-print">
        <button
          onClick={onBack}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Data
        </button>
        
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">
            Letter {currentIndex + 1} of {data.length}
          </span>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrevious}
              disabled={data.length <= 1}
              className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            
            <button
              onClick={handleNext}
              disabled={data.length <= 1}
              className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            <Printer className="h-4 w-4 mr-2" />
            Print
          </button>
          
          <button
            onClick={handleExportPDF}
            disabled={isExporting}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
          >
            <Download className="h-4 w-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export PDF'}
          </button>
          
          <button
            onClick={handleExportDOCX}
            disabled={isExporting}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            <FileText className="h-4 w-4 mr-2" />
            {isExporting ? 'Exporting...' : 'Export DOCX'}
          </button>
        </div>
      </div>
      
      {/* Letter Preview */}
      <div className="bg-gray-100 p-8 rounded-lg">
        <ConfirmationLetter
          ref={letterRef}
          data={currentLetter}
          className="mx-auto"
        />
      </div>
      
      {/* Navigation Dots */}
      {data.length > 1 && (
        <div className="flex justify-center mt-6 space-x-2 no-print">
          {data.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex
                  ? 'bg-blue-600'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
