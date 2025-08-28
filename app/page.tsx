'use client';

import { useState } from 'react';
import { ConfirmationData } from '@/types';
import { parseExcelFile } from '@/utils/excelParser';
import { bulkExportPDF, bulkExportDOCX } from '@/utils/bulkExport';
import FileUpload from '@/components/FileUpload';
import DataPreview from '@/components/DataPreview';
import DataEntryForm from '@/components/DataEntryForm';
import LetterPreview from '@/components/LetterPreview';
import { FileSpreadsheet, Edit } from 'lucide-react';

type ViewState = 'upload' | 'preview' | 'letters';

export default function Home() {
  const [viewState, setViewState] = useState<ViewState>('upload');
  const [inputMethod, setInputMethod] = useState<'upload' | 'form'>('upload');
  const [confirmationData, setConfirmationData] = useState<ConfirmationData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const handleFormData = (data: ConfirmationData[]) => {
    setConfirmationData(data);
    setViewState('preview');
  };

  const handleFileSelect = async (file: File) => {
    setIsLoading(true);
    setError('');
    
    try {
      const result = await parseExcelFile(file);
      
      if (result.data.length === 0) {
        throw new Error('No valid data found in the Excel file');
      }
      
      setConfirmationData(result.data);
      setViewState('preview');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse Excel file');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateLetters = () => {
    setViewState('letters');
  };

  const handleBulkExport = async (format: 'pdf' | 'docx') => {
    setIsLoading(true);
    try {
      if (format === 'pdf') {
        await bulkExportPDF(confirmationData);
      } else {
        await bulkExportDOCX(confirmationData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to export ${format.toUpperCase()} files`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToUpload = () => {
    setViewState('upload');
    setConfirmationData([]);
    setError('');
  };

  const handleBackToPreview = () => {
    setViewState('preview');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileSpreadsheet className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">
                Confirmation Letter Generator
              </h1>
            </div>
            
            {viewState !== 'upload' && (
              <button
                onClick={handleBackToUpload}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                New Upload
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {viewState === 'upload' && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Generate Confirmation Letters
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Upload Excel file or enter data directly to generate professional confirmation letters 
                for transaction and balance confirmation.
              </p>
            </div>
            
            {/* Input Method Tabs */}
            <div className="flex justify-center">
              <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setInputMethod('upload')}
                  className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    inputMethod === 'upload'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Upload Excel
                </button>
                <button
                  onClick={() => setInputMethod('form')}
                  className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    inputMethod === 'form'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  Enter Data
                </button>
              </div>
            </div>

            {/* Input Method Content */}
            {inputMethod === 'upload' ? (
              <FileUpload
                onFileSelect={handleFileSelect}
                isLoading={isLoading}
                error={error}
              />
            ) : (
              <DataEntryForm onDataGenerated={handleFormData} />
            )}
          </div>
        )}

        {viewState === 'preview' && (
          <DataPreview
            data={confirmationData}
            onGenerateLetters={handleGenerateLetters}
            onBulkExport={handleBulkExport}
            onDataUpdate={setConfirmationData}
          />
        )}

        {viewState === 'letters' && (
          <LetterPreview
            data={confirmationData}
            onBack={handleBackToPreview}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>&copy; 2025 Confirmation Letter Generator.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
