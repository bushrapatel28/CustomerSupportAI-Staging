function Home() {
  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center space-y-6 max-w-2xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to Customer Support
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Get instant help with our AI-powered chat assistant
        </p>
        <div className="bg-white rounded-lg shadow-lg p-8 border">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            How can we help you today?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-medium text-blue-900 mb-2">Quick Support</h3>
              <p className="text-blue-700 text-sm">
                Chat with our AI assistant for instant answers
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-medium text-green-900 mb-2">
                24/7 Available
              </h3>
              <p className="text-green-700 text-sm">
                Get help anytime, day or night
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
