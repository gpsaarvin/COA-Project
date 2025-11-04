import React, { useState } from "react";
import {
  Calculator,
  Copy,
  ChevronDown,
  ChevronUp,
  Home,
  BookOpen,
  Hash,
  Settings,
  Moon,
  Sun,
  Menu,
  X,
  AlertCircle,
  CheckCircle,
  Zap,
} from "lucide-react";
import { IEEE754Converter } from "../../../utils/ieee754";

export default function IEEE754Page() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSingleSteps, setShowSingleSteps] = useState(true);
  const [showDoubleSteps, setShowDoubleSteps] = useState(true);

  // Input states
  const [inputValue, setInputValue] = useState("3.14");
  const [singleResult, setSingleResult] = useState(null);
  const [doubleResult, setDoubleResult] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const navigationItems = [
    { name: "Home", href: "/", icon: Home },
    {
      name: "Base Converter",
      href: "/converters/base",
      icon: Hash,
    },
    { name: "IEEE 754", href: "/converters/ieee754", icon: Zap, active: true },
    { name: "Bitwise Tools", href: "/bitwise", icon: Settings },
    { name: "Concepts & Theory", href: "/theory", icon: BookOpen },
    { name: "Quiz & Practice", href: "/quiz", icon: BookOpen },
  ];

  // Perform conversion
  const performConversion = () => {
    if (!inputValue.trim()) {
      setSingleResult(null);
      setDoubleResult(null);
      setError("");
      return;
    }

    try {
      setError("");
      const single = IEEE754Converter.decimalToSingle(inputValue);
      const double = IEEE754Converter.decimalToDouble(inputValue);
      setSingleResult(single);
      setDoubleResult(double);
    } catch (err) {
      setError(err.message);
      setSingleResult(null);
      setDoubleResult(null);
    }
  };

  // Handle input change with auto-conversion
  React.useEffect(() => {
    const timeoutId = setTimeout(performConversion, 300);
    return () => clearTimeout(timeoutId);
  }, [inputValue]);

  // Copy to clipboard
  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  // Format binary string with spaces every 4 bits
  const formatBinary = (binary) => {
    return binary.match(/.{1,4}/g)?.join(" ") || binary;
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? "dark" : ""}`}>
      <div className="min-h-screen bg-[#FBFBFB] dark:bg-[#0B1220] font-inter transition-colors duration-300">
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Mobile Navigation Bar */}
        <div className="md:hidden w-full bg-white dark:bg-gray-800 flex items-center justify-between px-4 py-3 border-b border-[#E8E8E8] dark:border-gray-700 relative z-20">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-black dark:text-white" />
            ) : (
              <Menu className="w-5 h-5 text-black dark:text-white" />
            )}
          </button>
          <span className="font-inter font-semibold text-sm tracking-wider text-black dark:text-white">
            IEEE 754 CONVERTER
          </span>
          <button onClick={toggleTheme} className="p-2">
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-white" />
            ) : (
              <Moon className="w-5 h-5 text-black" />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="absolute left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 shadow-lg">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="font-semibold text-lg text-black dark:text-white">
                  Navigation
                </h2>
              </div>
              <nav className="p-4 space-y-2">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                      item.active
                        ? "bg-[#1E5AA7] text-white"
                        : "hover:bg-gray-100 dark:hover:bg-gray-700 text-black dark:text-white"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.name}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>
        )}

        <div className="flex min-h-screen">
          {/* Desktop Sidebar Navigation */}
          <div className="hidden md:flex w-64 bg-white dark:bg-gray-800 flex-col relative z-10 border-r border-[#E8E8E8] dark:border-gray-700">
            {/* Header */}
            <div className="p-6 border-b border-[#E8E8E8] dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h1 className="font-playfair font-semibold text-lg text-[#1E5AA7] dark:text-[#5EA1FF]">
                  Computer Arch.
                </h1>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  {isDarkMode ? (
                    <Sun className="w-5 h-5 text-white" />
                  ) : (
                    <Moon className="w-5 h-5 text-black" />
                  )}
                </button>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Educational Toolkit
              </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
              <div className="space-y-2">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-colors group ${
                      item.active
                        ? "bg-[#1E5AA7] text-white"
                        : "hover:bg-[#F3F4F6] dark:hover:bg-gray-700 text-black dark:text-white"
                    }`}
                  >
                    <item.icon
                      className={`w-5 h-5 ${
                        item.active
                          ? "text-white"
                          : "text-[#1E5AA7] dark:text-[#5EA1FF] group-hover:text-[#2B6CB0] dark:group-hover:text-[#5EA1FF]"
                      }`}
                    />
                    <span className="font-medium">{item.name}</span>
                  </a>
                ))}
              </div>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-[#E8E8E8] dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Made for learning
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Input Panel */}
            <div className="bg-white dark:bg-gray-800 p-6 border-b border-[#E8E8E8] dark:border-gray-700">
              <div className="max-w-2xl mx-auto">
                <div className="mb-6">
                  <h2 className="font-playfair font-semibold text-3xl text-black dark:text-white mb-2">
                    IEEE 754 Converter
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Convert decimal numbers to IEEE 754 single precision
                    (32-bit) and double precision (64-bit) floating-point
                    formats
                  </p>
                </div>

                {/* Input Value */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Enter Decimal Number
                  </label>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="e.g., 3.14, 42, -27.5"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1E5AA7] dark:focus:ring-[#5EA1FF] focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                    Supports positive, negative, and decimal numbers
                  </p>
                </div>

                {/* Error Display */}
                {error && (
                  <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                      <p className="text-sm font-medium text-red-800 dark:text-red-200">
                        Error
                      </p>
                    </div>
                    <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                      {error}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Results Panel */}
            <div className="bg-[#FBFBFB] dark:bg-[#0B1220] p-6 overflow-y-auto">
              <div className="max-w-4xl mx-auto">
                <h3 className="font-playfair font-semibold text-2xl text-black dark:text-white mb-6">
                  Conversion Results
                </h3>

                {!error && (
                  <>
                    {/* Single Precision Result */}
                    {singleResult && (
                      <div className="mb-8 bg-white dark:bg-gray-800 p-6 rounded-lg border border-[#E8E8E8] dark:border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-semibold text-lg text-black dark:text-white">
                            IEEE 754 Single Precision (32-bit)
                          </h4>
                          <button
                            onClick={() =>
                              copyToClipboard(singleResult.binary, "single")
                            }
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                          >
                            {copied === "single" ? (
                              <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                            )}
                          </button>
                        </div>

                        {/* Bit Breakdown */}
                        <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                            BINARY REPRESENTATION (grouped by 4):
                          </p>
                          <p className="font-mono text-sm text-black dark:text-white break-all">
                            {formatBinary(singleResult.binary)}
                          </p>
                        </div>

                        {/* Bit Fields */}
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                            <p className="text-xs font-semibold text-blue-900 dark:text-blue-300">
                              Sign Bit
                            </p>
                            <p className="font-mono text-lg text-blue-700 dark:text-blue-400 mt-1">
                              {singleResult.sign}
                            </p>
                          </div>
                          <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                            <p className="text-xs font-semibold text-purple-900 dark:text-purple-300">
                              Exponent (8 bits)
                            </p>
                            <p className="font-mono text-lg text-purple-700 dark:text-purple-400 mt-1">
                              {singleResult.exponent}
                            </p>
                          </div>
                          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                            <p className="text-xs font-semibold text-green-900 dark:text-green-300">
                              Mantissa (23 bits)
                            </p>
                            <p className="font-mono text-xs text-green-700 dark:text-green-400 mt-1 break-all">
                              {singleResult.mantissa}
                            </p>
                          </div>
                        </div>

                        {/* Hex Representation */}
                        <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg mb-4">
                          <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                            HEXADECIMAL:
                          </p>
                          <p className="font-mono text-sm text-black dark:text-white mt-1">
                            0x{singleResult.hex}
                          </p>
                        </div>

                        {/* Classification */}
                        <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg mb-4 border border-indigo-200 dark:border-indigo-800">
                          <p className="text-xs font-semibold text-indigo-900 dark:text-indigo-300">
                            Classification
                          </p>
                          <p className="text-sm text-indigo-700 dark:text-indigo-400 mt-1">
                            {singleResult.classification}
                          </p>
                        </div>

                        {/* Steps */}
                        <button
                          onClick={() => setShowSingleSteps(!showSingleSteps)}
                          className="flex items-center space-x-2 text-[#1E5AA7] dark:text-[#5EA1FF] hover:text-[#2B6CB0] dark:hover:text-[#4A90E2]"
                        >
                          {showSingleSteps ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                          <span className="text-sm font-medium">
                            {showSingleSteps ? "Hide" : "Show"} Conversion Steps
                          </span>
                        </button>

                        {showSingleSteps && (
                          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                              Step-by-step conversion:
                            </p>
                            <div className="space-y-2 max-h-64 overflow-y-auto">
                              {singleResult.steps.map((step, idx) => (
                                <p
                                  key={idx}
                                  className="text-xs font-mono text-gray-600 dark:text-gray-400 leading-relaxed"
                                >
                                  {idx + 1}. {step}
                                </p>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Double Precision Result */}
                    {doubleResult && (
                      <div className="mb-8 bg-white dark:bg-gray-800 p-6 rounded-lg border border-[#E8E8E8] dark:border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-semibold text-lg text-black dark:text-white">
                            IEEE 754 Double Precision (64-bit)
                          </h4>
                          <button
                            onClick={() =>
                              copyToClipboard(doubleResult.binary, "double")
                            }
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                          >
                            {copied === "double" ? (
                              <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                            )}
                          </button>
                        </div>

                        {/* Bit Breakdown */}
                        <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                            BINARY REPRESENTATION (grouped by 4):
                          </p>
                          <p className="font-mono text-sm text-black dark:text-white break-all">
                            {formatBinary(doubleResult.binary)}
                          </p>
                        </div>

                        {/* Bit Fields */}
                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                            <p className="text-xs font-semibold text-blue-900 dark:text-blue-300">
                              Sign Bit
                            </p>
                            <p className="font-mono text-lg text-blue-700 dark:text-blue-400 mt-1">
                              {doubleResult.sign}
                            </p>
                          </div>
                          <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                            <p className="text-xs font-semibold text-purple-900 dark:text-purple-300">
                              Exponent (11 bits)
                            </p>
                            <p className="font-mono text-lg text-purple-700 dark:text-purple-400 mt-1">
                              {doubleResult.exponent}
                            </p>
                          </div>
                          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                            <p className="text-xs font-semibold text-green-900 dark:text-green-300">
                              Mantissa (52 bits)
                            </p>
                            <p className="font-mono text-xs text-green-700 dark:text-green-400 mt-1 break-all">
                              {doubleResult.mantissa.slice(0, 52)}...
                            </p>
                          </div>
                        </div>

                        {/* Hex Representation */}
                        <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg mb-4">
                          <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                            HEXADECIMAL:
                          </p>
                          <p className="font-mono text-sm text-black dark:text-white mt-1">
                            0x{doubleResult.hex}
                          </p>
                        </div>

                        {/* Classification */}
                        <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg mb-4 border border-indigo-200 dark:border-indigo-800">
                          <p className="text-xs font-semibold text-indigo-900 dark:text-indigo-300">
                            Classification
                          </p>
                          <p className="text-sm text-indigo-700 dark:text-indigo-400 mt-1">
                            {doubleResult.classification}
                          </p>
                        </div>

                        {/* Steps */}
                        <button
                          onClick={() => setShowDoubleSteps(!showDoubleSteps)}
                          className="flex items-center space-x-2 text-[#1E5AA7] dark:text-[#5EA1FF] hover:text-[#2B6CB0] dark:hover:text-[#4A90E2]"
                        >
                          {showDoubleSteps ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                          <span className="text-sm font-medium">
                            {showDoubleSteps ? "Hide" : "Show"} Conversion Steps
                          </span>
                        </button>

                        {showDoubleSteps && (
                          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                              Step-by-step conversion:
                            </p>
                            <div className="space-y-2 max-h-64 overflow-y-auto">
                              {doubleResult.steps.map((step, idx) => (
                                <p
                                  key={idx}
                                  className="text-xs font-mono text-gray-600 dark:text-gray-400 leading-relaxed"
                                >
                                  {idx + 1}. {step}
                                </p>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {!inputValue && (
                      <div className="text-center py-12">
                        <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 dark:text-gray-400">
                          Enter a decimal number to see IEEE 754 conversion
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <style jsx global>{`
          .font-inter {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          }
          .font-playfair {
            font-family: 'Playfair Display', Georgia, serif;
          }
        `}</style>
      </div>
    </div>
  );
}
