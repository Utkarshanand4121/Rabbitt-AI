import { useState } from 'react';

export default function InputForm({ onSubmit, loading }) {
  const [summary, setSummary] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (summary.trim().length < 20) {
      alert('Please enter a meeting summary with at least 20 characters');
      return;
    }
    onSubmit(summary);
  };

  const handleSampleData = () => {
    const sampleText = `Had a call with Sarah Johnson, Marketing Director at GrowthTech Solutions. They're a 50-person marketing agency looking for marketing automation software. Current pain points: manual email campaigns and poor lead tracking. They're evaluating HubSpot vs our solution. Budget is around $30,000 annually. Sarah mentioned they need to make a decision by end of Q1. Next step: Schedule product demo for next Friday at 2 PM. Key decision criteria: ease of use, integration with Salesforce, and ROI timeline. Contact: sarah.johnson@growthtech.com, +1-555-0123.`;
    setSummary(sampleText);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="summary" className="block text-sm font-medium text-gray-700 mb-2">
          Meeting Summary
        </label>
        <textarea
          id="summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Paste your sales meeting summary here... Include contact details, company information, deal value, next steps, etc."
          className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          disabled={loading}
        />
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm text-gray-500">
            {summary.length} characters (minimum 20)
          </span>
          <button
            type="button"
            onClick={handleSampleData}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Use Sample Data
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading || summary.trim().length < 20}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Processing...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Extract CRM Data</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}