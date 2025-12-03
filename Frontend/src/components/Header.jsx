export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-white p-2 rounded-lg">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold">CRM Data Filler</h1>
              <p className="text-blue-100 text-sm">AI-Powered Sales Automation</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <span className="bg-blue-500 px-3 py-1 rounded-full text-sm">
              ✨ Powered by Claude AI
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}