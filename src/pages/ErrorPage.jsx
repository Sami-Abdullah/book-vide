import React from 'react';

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-white px-4">
      
      <div className="text-center max-w-lg">
        
        {/* Error Code */}
        <h1 className="text-7xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
          404
        </h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold mt-4">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-400 mt-2">
          Oops! The page you're looking for doesn’t exist or has been moved.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex justify-center gap-4">
          
          <button
            onClick={() => window.history.back()}
            className="px-5 py-2 rounded-xl bg-gray-700 hover:bg-gray-600 transition"
          >
            Go Back
          </button>

          <a
            href="/"
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition"
          >
            Go Home
          </a>

        </div>

      </div>
    </div>
  );
};

export default ErrorPage;