import React, { useState } from 'react';
import { parsePhoneNumber } from 'libphonenumber-js';

function App() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleLookup = () => {
    setError('');
    setResult(null);

    if (!phoneNumber.trim()) {
      setError('Please enter a phone number');
      return;
    }

    try {
      const parsed = parsePhoneNumber(phoneNumber);
      
      if (!parsed) {
        setError('Invalid phone number format');
        return;
      }

      const countryCode = parsed.country;
      const callingCode = parsed.countryCallingCode;
      const nationalNumber = parsed.nationalNumber;
      const numberType = parsed.getType();
      const isValid = parsed.isValid();

      // Get country name
      const countryNames = {
        'US': 'United States',
        'GB': 'United Kingdom',
        'IN': 'India',
        'CA': 'Canada',
        'AU': 'Australia',
        'DE': 'Germany',
        'FR': 'France',
        'IT': 'Italy',
        'ES': 'Spain',
        'BR': 'Brazil',
        'MX': 'Mexico',
        'JP': 'Japan',
        'CN': 'China',
        'RU': 'Russia',
        'ZA': 'South Africa',
        'NG': 'Nigeria',
        'EG': 'Egypt',
        'PK': 'Pakistan',
        'BD': 'Bangladesh',
        'ID': 'Indonesia',
        'TR': 'Turkey',
        'SA': 'Saudi Arabia',
        'AE': 'United Arab Emirates',
        'NL': 'Netherlands',
        'BE': 'Belgium',
        'SE': 'Sweden',
        'NO': 'Norway',
        'DK': 'Denmark',
        'FI': 'Finland',
        'PL': 'Poland',
        'UA': 'Ukraine',
        'AR': 'Argentina',
        'CL': 'Chile',
        'CO': 'Colombia',
        'PE': 'Peru',
        'VE': 'Venezuela',
        'TH': 'Thailand',
        'VN': 'Vietnam',
        'PH': 'Philippines',
        'MY': 'Malaysia',
        'SG': 'Singapore',
        'NZ': 'New Zealand',
        'KR': 'South Korea',
        'IL': 'Israel',
        'GR': 'Greece',
        'PT': 'Portugal',
        'CH': 'Switzerland',
        'AT': 'Austria',
        'IE': 'Ireland',
        'CZ': 'Czech Republic',
        'HU': 'Hungary',
        'RO': 'Romania'
      };

      const typeNames = {
        'FIXED_LINE': 'Fixed Line',
        'MOBILE': 'Mobile',
        'FIXED_LINE_OR_MOBILE': 'Fixed Line or Mobile',
        'TOLL_FREE': 'Toll Free',
        'PREMIUM_RATE': 'Premium Rate',
        'SHARED_COST': 'Shared Cost',
        'VOIP': 'VoIP',
        'PERSONAL_NUMBER': 'Personal Number',
        'PAGER': 'Pager',
        'UAN': 'Universal Access Number',
        'VOICEMAIL': 'Voicemail'
      };

      setResult({
        isValid,
        country: countryNames[countryCode] || countryCode,
        countryCode,
        callingCode: `+${callingCode}`,
        nationalNumber,
        internationalFormat: parsed.formatInternational(),
        nationalFormat: parsed.formatNational(),
        numberType: typeNames[numberType] || numberType || 'Unknown',
        uri: parsed.getURI()
      });

    } catch (err) {
      setError('Invalid phone number. Please include country code (e.g., +1 for US, +91 for India)');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLookup();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-indigo-900 dark:to-purple-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 pt-8">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            📱 Phone Number Lookup
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Get detailed information about any phone number worldwide
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Enter Phone Number (with country code)
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="e.g., +1 234 567 8900, +91 98765 43210"
                className="flex-1 px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-lg"
              />
              <button
                onClick={handleLookup}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Lookup
              </button>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              💡 Tip: Always include the country code (e.g., +1, +44, +91)
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 rounded-lg">
              <div className="flex items-center">
                <span className="text-red-500 text-xl mr-3">⚠️</span>
                <p className="text-red-700 dark:text-red-300 font-medium">{error}</p>
              </div>
            </div>
          )}
        </div>

        {/* Results Card */}
        {result && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                Phone Number Details
              </h2>
              {result.isValid ? (
                <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-sm font-semibold">
                  ✓ Valid Number
                </span>
              ) : (
                <span className="px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-full text-sm font-semibold">
                  ⚠ Possibly Invalid
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Country Information */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl">
                <div className="flex items-center mb-3">
                  <span className="text-3xl mr-3">🌍</span>
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Location</h3>
                </div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {result.country}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Country Code: <span className="font-semibold">{result.countryCode}</span>
                </p>
              </div>

              {/* Calling Code */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-xl">
                <div className="flex items-center mb-3">
                  <span className="text-3xl mr-3">📞</span>
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Calling Code</h3>
                </div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {result.callingCode}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  International Dialing Prefix
                </p>
              </div>

              {/* Number Type */}
              <div className="bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 p-6 rounded-xl">
                <div className="flex items-center mb-3">
                  <span className="text-3xl mr-3">📱</span>
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Number Type</h3>
                </div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {result.numberType}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Line Type Classification
                </p>
              </div>

              {/* National Number */}
              <div className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 p-6 rounded-xl">
                <div className="flex items-center mb-3">
                  <span className="text-3xl mr-3">🔢</span>
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">National Number</h3>
                </div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {result.nationalNumber}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Without Country Code
                </p>
              </div>
            </div>

            {/* Formatted Numbers */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                Formatted Numbers
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">International Format:</span>
                  <span className="text-gray-800 dark:text-white font-semibold">{result.internationalFormat}</span>
                </div>
                <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">National Format:</span>
                  <span className="text-gray-800 dark:text-white font-semibold">{result.nationalFormat}</span>
                </div>
                <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">Tel URI:</span>
                  <a href={result.uri} className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                    {result.uri}
                  </a>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                ℹ️ Note: Owner name information requires access to telecom databases and is not publicly available. 
                This tool provides technical details about the phone number format, location, and carrier type based on the number structure.
              </p>
            </div>
          </div>
        )}

        {/* Examples Section */}
        {!result && !error && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
              Example Phone Numbers
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">United States</p>
                <p className="text-lg font-semibold text-gray-800 dark:text-white">+1 234 567 8900</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">India</p>
                <p className="text-lg font-semibold text-gray-800 dark:text-white">+91 98765 43210</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">United Kingdom</p>
                <p className="text-lg font-semibold text-gray-800 dark:text-white">+44 20 7946 0958</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Australia</p>
                <p className="text-lg font-semibold text-gray-800 dark:text-white">+61 2 1234 5678</p>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            Built with React & Tailwind CSS | Powered by libphonenumber-js
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
