# Confirmation Letter Generator

A Next.js 15 application that generates professional confirmation letters from Excel data for transaction and balance confirmation purposes.

## Features

- 📊 **Excel Upload**: Upload `.xlsx` or `.csv` files with company and client data
- 👀 **Data Preview**: Review uploaded data in a clean table format
- 📄 **Letter Generation**: Auto-generate formatted confirmation letters
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 📥 **Export Options**: 
  - Single letter export (PDF/DOCX)
  - Bulk export all letters as ZIP file
- 🎨 **Professional Styling**: Clean, business-appropriate letter format

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Excel Parsing**: xlsx library
- **PDF Generation**: jsPDF + html2canvas
- **DOCX Generation**: docx library
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd confirmation-letter-generator
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Excel File Structure

Your Excel file should have the following columns in order:

| Column | Field Name | Description |
|--------|------------|-------------|
| A | Company Name | Name of your company |
| B | Company Address | Your company's address |
| C | Company PAN | Your company's PAN number |
| D | Client Name | Client/Customer name |
| E | Client Address | Client's address |
| F | Client PAN | Client's PAN number |
| G | Fiscal Year | Fiscal year (e.g., 2023-24) |
| H | Opening Balance | Opening balance amount |
| I | Purchases | Total purchases |
| J | Purchase Return | Purchase returns |
| K | Sales | Total sales |
| L | Sales Return | Sales returns |
| M | Closing Balance | Closing balance amount |

### Sample Data

A sample CSV file (`sample-data.csv`) is included in the project root for testing.

## Usage

1. **Upload Excel File**: 
   - Drag and drop your Excel file or click to browse
   - Supported formats: `.xlsx`, `.xls`, `.csv`

2. **Preview Data**: 
   - Review the parsed data in table format
   - Verify all information is correct

3. **Generate Letters**: 
   - Click "Preview Letters" to see formatted confirmation letters
   - Navigate between letters using arrow buttons

4. **Export Options**:
   - **Single Export**: Export current letter as PDF or DOCX
   - **Bulk Export**: Download all letters as a ZIP file

## Letter Format

The generated letters follow this professional format:

```
[Company Name]
[Company Address]
PAN No: [Company PAN]

To: [Client Name]
Address: [Client Address]
PAN No: [Client PAN]

Subject: Transaction & Balance Confirmation For F.Y. [Fiscal Year]

Dear Sir/Madam,

With reference to above, we are sending you the following information 
regarding sales, purchase & balance at the end of [Fiscal Year] for 
your confirmation.

Opening Balance: [Amount]
Purchases: [Amount]
Purchase Return: [Amount]
Net Purchase Turnover: [Calculated]
Sales: [Amount]
Sales Return: [Amount]
Net Sales Turnover: [Calculated]

Closing Balance: [Amount]

Kindly confirm by signing and stamping below within 15 days of receipt.

Thank You!

_____________________          _____________________
[Company Name]                 Receiver Signature & Stamp
```

## Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ConfirmationLetter.tsx
│   ├── DataPreview.tsx
│   ├── FileUpload.tsx
│   └── LetterPreview.tsx
├── types/
│   └── index.ts
├── utils/
│   ├── bulkExport.ts
│   ├── docxExport.ts
│   ├── excelParser.ts
│   └── pdfExport.ts
├── package.json
├── tailwind.config.js
└── README.md
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues or have questions, please create an issue in the repository.
