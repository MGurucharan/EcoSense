import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function Reports() {
  const [downloading, setDownloading] = useState(false);
  const [fileType, setFileType] = useState('pdf');
  const [reportType, setReportType] = useState('daily');

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/reports/download?format=${fileType}&type=${reportType}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      const extension = fileType === 'csv' ? 'csv' : 'json'; // PDF fallbacks to JSON
      link.setAttribute('download', `ecosense_report_${reportType}.${extension}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert('Failed to generate report.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-2">Export Data Reports</h2>
        <p className="text-gray-400">Download formatted reports of environmental metrics and predictions.</p>
      </div>

      <div className="bg-card p-8 rounded-2xl border border-gray-800 shadow-xl space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Report Type</label>
          <div className="grid grid-cols-3 gap-4">
            {['daily', 'weekly', 'monthly'].map(type => (
              <button
                key={type}
                onClick={() => setReportType(type)}
                className={`py-3 rounded-xl border font-medium capitalize transition-all ${
                  reportType === type 
                    ? 'bg-primary/20 border-primary text-primary' 
                    : 'border-gray-700 hover:bg-gray-800 text-gray-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Export Format</label>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setFileType('pdf')}
              className={`flex items-center justify-center gap-2 py-4 rounded-xl border transition-all ${
                fileType === 'pdf' 
                  ? 'bg-red-500/10 border-red-500 text-red-400' 
                  : 'border-gray-700 hover:bg-gray-800 text-gray-300'
              }`}
            >
              <FileText className="w-5 h-5" /> PDF Document
            </button>
            <button
              onClick={() => setFileType('csv')}
              className={`flex items-center justify-center gap-2 py-4 rounded-xl border transition-all ${
                fileType === 'csv' 
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                  : 'border-gray-700 hover:bg-gray-800 text-gray-300'
              }`}
            >
              <FileSpreadsheet className="w-5 h-5" /> CSV Spreadsheet
            </button>
          </div>
        </div>

        <button
          onClick={handleDownload}
          disabled={downloading}
          className="w-full py-4 mt-4 bg-primary hover:bg-blue-600 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
        >
          {downloading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Download className="w-6 h-6" />}
          {downloading ? 'Generating Report...' : 'Download Report'}
        </button>
      </div>
    </div>
  );
}
