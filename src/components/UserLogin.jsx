import React, { useState } from 'react';

// This MUST receive onContinue from App.js
const UserLogin = ({ onContinue }) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing

    if (!isChecked) {
      alert("Please check the box to agree to the Terms and Conditions.");
      return;
    }

    // If the box is checked, this triggers App.js to show the Homepage!
    onContinue();
  };

  const openTerms = () => {
    // TODO: open a Terms modal, or navigate to /terms once that route exists.
    // e.g. window.open('/terms', '_blank', 'noopener,noreferrer');
    console.log('Terms and Conditions clicked');
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-white font-sans">

      {/* LEFT SIDE: Image */}
      <div className="hidden lg:block lg:w-1/2 relative bg-black">
        <img
          src="https://zandoshops.com/images/collections/grand-prix-collection.jpg"
          alt="Fashion models"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* RIGHT SIDE: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Country and Language
          </h1>

          {/* The form MUST use onSubmit={handleSubmit} */}
          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Country Select */}
            <div>
              <label htmlFor="country" className="block text-sm text-gray-500 mb-2">
                Country
              </label>
              <div className="relative">
                <select
                  id="country"
                  required
                  className="w-full appearance-none bg-white border border-gray-300 text-gray-900 py-3 px-4 pr-10 rounded-md focus:outline-none focus:ring-1 focus:ring-black focus:border-black cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled>Select a country</option>
                  <option value="kh">Cambodia</option>
                  <option value="th">Thailand</option>
                  <option value="vn">Vietnam</option>
                  <option value="us">United States</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Language Select */}
            <div>
              <label htmlFor="language" className="block text-sm text-gray-500 mb-2">
                Language
              </label>
              <div className="relative">
                <select
                  id="language"
                  required
                  className="w-full appearance-none bg-white border border-gray-300 text-gray-900 py-3 px-4 pr-10 rounded-md focus:outline-none focus:ring-1 focus:ring-black focus:border-black cursor-pointer"
                  defaultValue=""
                >
                  <option value="" disabled>Select a language</option>
                  <option value="en">English</option>
                  <option value="km">ភាសាខ្មែរ (Khmer)</option>
                  <option value="th">ไทย (Thai)</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Checkbox - MUST BE CHECKED.
                Text is a <label htmlFor>, the link is a sibling <button>,
                so clicking the button does NOT toggle the checkbox. */}
            <div className="flex items-start gap-3 pt-2">
              <input
                type="checkbox"
                id="terms"
                checked={isChecked}
                onChange={(e) => setIsChecked(e.target.checked)}
                className="mt-1 w-4 h-4 border-gray-300 rounded text-black focus:ring-black cursor-pointer"
              />
              <div className="text-sm text-gray-700">
                <label htmlFor="terms" className="cursor-pointer">
                  I have read and agree to the{' '}
                </label>
                <button
                  type="button"
                  onClick={openTerms}
                  className="text-blue-600 hover:underline"
                >
                  Terms and Conditions
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`w-full font-bold py-3.5 px-4 mt-4 transition-colors focus:outline-none ${
                isChecked
                  ? 'bg-[#1a1c23] text-white hover:bg-black cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Continue
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;