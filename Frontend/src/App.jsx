import { useState } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ExtractedData from './components/ExtractedData';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { extractCRMData, syncToCRM } from './services/api';

function App() {
  const [extractedData, setExtractedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [syncStatus, setSyncStatus] = useState(null);

  const handleExtract = async (summary) => {
    setLoading(true);
    setError(null);
    setExtractedData(null);
    setSyncStatus(null);

    try {
      const result = await extractCRMData(summary);
      setExtractedData(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSyncToCRM = async () => {
    if (!extractedData) return;

    setLoading(true);
    setError(null);

    try {
      const result = await syncToCRM(extractedData);
      setSyncStatus(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setExtractedData(null);
    setError(null);
    setSyncStatus(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Automated CRM Data Filler
            </h2>
            <p className="text-gray-600">
              Paste your sales meeting summary below, and our AI will automatically extract
              structured CRM data for you.
            </p>
          </div>

          {error && <ErrorMessage message={error} onClose={() => setError(null)} />}

          {!extractedData && (
            <InputForm onSubmit={handleExtract} loading={loading} />
          )}

          {loading && <LoadingSpinner />}

          {extractedData && !loading && (
            <ExtractedData 
              data={extractedData} 
              onSync={handleSyncToCRM}
              onReset={handleReset}
              syncStatus={syncStatus}
            />
          )}
        </div>

        {/* Sample data section */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            📝 Try with Sample Meeting Summary
          </h3>
          <div className="bg-gray-50 p-4 rounded border border-gray-200 text-sm text-gray-700">
            <p className="italic">
              "Had a call with Sarah Johnson, Marketing Director at GrowthTech Solutions. 
              They're a 50-person marketing agency looking for marketing automation software. 
              Current pain points: manual email campaigns and poor lead tracking. 
              They're evaluating HubSpot vs our solution. Budget is around $30,000 annually. 
              Sarah mentioned they need to make a decision by end of Q1. 
              Next step: Schedule product demo for next Friday at 2 PM. 
              Key decision criteria: ease of use, integration with Salesforce, and ROI timeline. 
              Contact: sarah.johnson@growthtech.com, +1-555-0123."
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;