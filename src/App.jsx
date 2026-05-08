import { useState } from 'react';
import './App.css'; // Optional if kept, but index.css covers the base

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!name || !email) return;

    setLoading(true);

    const n8nWebhookUrl = 'https://gamesat.app.n8n.cloud/webhook-test/7d7b1fdb-e37a-4fcd-8efb-cf4de5bd98c4';

    try {
      // Trigger n8n webhook
      await fetch(n8nWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name,
          email: email,
          event: 'user_login',
          timestamp: new Date().toISOString(),
        }),
      });

      setSuccess(true);
      // Optional: Redirect or clear form after successful login
      // setTimeout(() => setSuccess(false), 5000);
      setName('');
      setEmail('');
    } catch (error) {
      console.error('n8n Webhook failed:', error);
      alert('Failed to trigger the webhook. Please ensure the URL is correct and CORS is enabled in n8n.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-800">
      <div className="w-full max-w-md p-10 bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-white/50 text-center relative overflow-hidden">

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>

        <div className="relative z-10">
          <div className="mx-auto w-16 h-16 bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">Welcome to Demo</h1>
          <p className="text-gray-500 mb-8 px-2 text-sm leading-relaxed">
            Enter your details to simulate a login and trigger the n8n workflow.
          </p>

          {success ? (
            <div className="bg-green-50 border border-green-100 text-green-700 px-4 py-4 rounded-2xl mb-6 flex items-center justify-center gap-3 animate-fade-in">
              <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span className="font-medium">Webhook triggered successfully!</span>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4 mb-6">
              <div className="text-left">
                <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">Name</label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-5 py-3.5 bg-white rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-gray-800 placeholder-gray-400 shadow-sm"
                  required
                />
              </div>
              <div className="text-left">
                <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">Email</label>
                <input
                  type="email"
                  placeholder="e.g. john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-3.5 bg-white rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-gray-800 placeholder-gray-400 shadow-sm"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-2xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-[0_8px_20px_-6px_rgba(79,70,229,0.4)] hover:shadow-[0_12px_24px_-8px_rgba(79,70,229,0.5)] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2 transform active:scale-[0.98]"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Triggering n8n...
                  </>
                ) : (
                  'Simulate Login & Trigger Webhook'
                )}
              </button>
            </form>
          )}

          <p className="text-xs text-gray-400 font-medium tracking-wide">
            POWERED BY N8N & REACT
          </p>
        </div>
      </div>
    </main>
  );
}

export default App;
