export default function ExtractedData({ data, onSync, onReset, syncStatus }) {
  const { contact, company, deal, metadata } = data;

  const getConfidenceBadge = (confidence) => {
    const colors = {
      high: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-red-100 text-red-800'
    };
    return colors[confidence] || colors.low;
  };

  return (
    <div className="space-y-6">
      {/* Header with confidence */}
      <div className="flex items-center justify-between pb-4 border-b">
        <div className="flex items-center space-x-3">
          <div className="bg-green-100 p-2 rounded-full">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Data Extracted Successfully</h3>
            <p className="text-sm text-gray-600">
              Confidence: <span className={`px-2 py-1 rounded text-xs font-semibold ${getConfidenceBadge(metadata.confidence)}`}>
                {metadata.confidence.toUpperCase()}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          Contact Information
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DataField label="Name" value={contact.name} />
          <DataField label="Title" value={contact.title} />
          <DataField label="Email" value={contact.email} />
          <DataField label="Phone" value={contact.phone} />
          <DataField label="Department" value={contact.department} />
          <DataField label="Decision Maker" value={contact.decisionMaker ? 'Yes' : 'No'} />
        </div>
      </div>

      {/* Company Information */}
      <div className="bg-purple-50 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-purple-900 mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          Company Information
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DataField label="Company Name" value={company.name} />
          <DataField label="Industry" value={company.industry} />
          <DataField label="Size" value={company.size} />
          <DataField label="Website" value={company.website} />
          <DataField label="Budget" value={company.budget} fullWidth />
          {company.painPoints && company.painPoints.length > 0 && (
            <div className="col-span-2">
              <span className="text-sm font-medium text-gray-700">Pain Points:</span>
              <ul className="mt-1 list-disc list-inside text-sm text-gray-600">
                {company.painPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Deal Information */}
      <div className="bg-green-50 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-green-900 mb-4 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Deal Information
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DataField label="Deal Title" value={deal.title} fullWidth />
          <DataField label="Value" value={deal.value} />
          <DataField label="Stage" value={deal.stage} />
          <DataField label="Timeline" value={deal.timeline} fullWidth />
          {deal.nextSteps && deal.nextSteps.length > 0 && (
            <div className="col-span-2">
              <span className="text-sm font-medium text-gray-700">Next Steps:</span>
              <ul className="mt-1 list-disc list-inside text-sm text-gray-600">
                {deal.nextSteps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ul>
            </div>
          )}
          {deal.competitors && deal.competitors.length > 0 && (
            <div className="col-span-2">
              <span className="text-sm font-medium text-gray-700">Competitors:</span>
              <p className="mt-1 text-sm text-gray-600">{deal.competitors.join(', ')}</p>
            </div>
          )}
        </div>
      </div>

      {/* Sync Status */}
      {syncStatus && (
        <div className="bg-green-100 border border-green-400 rounded-lg p-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-green-800 font-medium">{syncStatus.message}</span>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <button
          onClick={onSync}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Sync to CRM</span>
        </button>
        <button
          onClick={onReset}
          className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Start Over</span>
        </button>
      </div>
    </div>
  );
}

function DataField({ label, value, fullWidth = false }) {
  return (
    <div className={fullWidth ? 'col-span-2' : ''}>
      <span className="text-sm font-medium text-gray-700">{label}:</span>
      <p className="mt-1 text-sm text-gray-900">
        {value || <span className="text-gray-400 italic">Not provided</span>}
      </p>
    </div>
  );
}