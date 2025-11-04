import React, { useState, useEffect } from "react";
import {
  Calculator,
  Copy,
  Download,
  ChevronDown,
  ChevronUp,
  Binary,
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
import { BaseConverter, ConversionUtils } from "../../../utils/conversions";

export default function BaseConverterPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSteps, setShowSteps] = useState(true);

  // Input states
  const [inputValue, setInputValue] = useState("42");
  const [fromBase, setFromBase] = useState(10);
  const [toBases, setToBases] = useState([2, 8, 16]);
  const [precision, setPrecision] = useState(10);

  // Output states
  const [results, setResults] = useState([]);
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
      icon: Binary,
      active: true,
    },
    { name: "IEEE 754", href: "/converters/ieee754", icon: Zap },
    { name: "Bitwise Tools", href: "/bitwise", icon: Settings },
    { name: "Concepts & Theory", href: "/theory", icon: BookOpen },
    { name: "Quiz & Practice", href: "/quiz", icon: BookOpen },
  ];

  // Perform conversion
  const performConversion = () => {
    if (!inputValue.trim()) {
      setResults([]);
      setError("");
      return;
    }

    try {
      setError("");
      const newResults = [];

      // Validate input
      if (!ConversionUtils.validateInput(inputValue, fromBase)) {
        throw new Error(`Invalid input "${inputValue}" for base ${fromBase}`);
      }

      // Convert to each target base
      for (const toBase of toBases) {
        try {
          const result = BaseConverter.convert(
            inputValue,
            fromBase,
            toBase,
            precision,
          );
          newResults.push({
            toBase,
            baseName: ConversionUtils.getBaseName(toBase),
            result: result.result,
            steps: result.steps,
            formatted:
              toBase === 2
                ? ConversionUtils.formatBinary(result.result)
                : toBase === 16
                  ? ConversionUtils.formatHex(result.result)
                  : result.result,
          });
        } catch (conversionError) {
          newResults.push({
            toBase,
            baseName: ConversionUtils.getBaseName(toBase),
            error: conversionError.message,
          });
        }
      }

      setResults(newResults);
    } catch (err) {
      setError(err.message);
      setResults([]);
    }
  };

  // Auto-convert when inputs change
  useEffect(() => {
    const timeoutId = setTimeout(performConversion, 300);
    return () => clearTimeout(timeoutId);
  }, [inputValue, fromBase, toBases, precision]);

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

  // Add/remove target bases
  const toggleBase = (base) => {
    if (toBases.includes(base)) {
      setToBases(toBases.filter((b) => b !== base));
    } else {
      setToBases([...toBases, base].sort((a, b) => a - b));
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? "dark" : ""}`}>
      <div className="min-h-screen bg-[#FBFBFB] dark:bg-[#0B1220] font-inter transition-colors duration-300">
        {/* Google Fonts */}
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
            BASE CONVERTER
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
                  Number Systems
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
                Computer Architecture Learning Platform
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
                Built for Computer Architecture Students
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col lg:flex-row">
            {/* Input Panel */}
            <div className="lg:w-1/2 bg-white dark:bg-gray-800 p-6 border-b lg:border-b-0 lg:border-r border-[#E8E8E8] dark:border-gray-700">
              <div className="max-w-lg mx-auto">
                <div className="mb-6">
                  <h2 className="font-playfair font-semibold text-2xl text-black dark:text-white mb-2">
                    Base Converter
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Convert numbers between different bases with step-by-step
                    explanations
                  </p>
                </div>

                {/* Input Value */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Input Value
                  </label>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter number to convert..."
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1E5AA7] dark:focus:ring-[#5EA1FF] focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white"
                  />
                </div>

                {/* From Base */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    From Base
                  </label>
                  <select
                    value={fromBase}
                    onChange={(e) => setFromBase(parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1E5AA7] dark:focus:ring-[#5EA1FF] focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white"
                  >
                    <option value={2}>Binary (Base 2)</option>
                    <option value={8}>Octal (Base 8)</option>
                    <option value={10}>Decimal (Base 10)</option>
                    <option value={16}>Hexadecimal (Base 16)</option>
                    <option value={3}>Base 3</option>
                    <option value={4}>Base 4</option>
                    <option value={5}>Base 5</option>
                    <option value={6}>Base 6</option>
                    <option value={7}>Base 7</option>
                    <option value={12}>Base 12</option>
                    <option value={20}>Base 20</option>
                    <option value={36}>Base 36</option>
                  </select>
                </div>

                {/* Target Bases */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Convert To
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[2, 8, 10, 16].map((base) => (
                      <label
                        key={base}
                        className="flex items-center space-x-2 p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        <input
                          type="checkbox"
                          checked={toBases.includes(base)}
                          onChange={() => toggleBase(base)}
                          className="rounded border-gray-300 text-[#1E5AA7] focus:ring-[#1E5AA7]"
                        />
                        <span className="text-sm text-black dark:text-white">
                          {ConversionUtils.getBaseName(base)}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Precision */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Decimal Precision
                  </label>
                  <input
                    type="number"
                    value={precision}
                    onChange={(e) =>
                      setPrecision(Math.max(1, parseInt(e.target.value) || 10))
                    }
                    min="1"
                    max="20"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1E5AA7] dark:focus:ring-[#5EA1FF] focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white"
                  />
                </div>

                {/* Options */}
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setShowSteps(!showSteps)}
                    className="flex items-center space-x-2 text-[#1E5AA7] dark:text-[#5EA1FF] hover:text-[#2B6CB0] dark:hover:text-[#4A90E2]"
                  >
                    {showSteps ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                    <span className="text-sm font-medium">
                      {showSteps ? "Hide" : "Show"} Steps
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Results Panel */}
            <div className="lg:w-1/2 bg-[#FBFBFB] dark:bg-[#0B1220] p-6 overflow-y-auto">
              <div className="max-w-lg mx-auto">
                <div className="mb-6">
                  <h3 className="font-playfair font-semibold text-xl text-black dark:text-white mb-2">
                    Conversion Results
                  </h3>
                  {inputValue && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Converting "{inputValue}" from{" "}
                      {ConversionUtils.getBaseName(fromBase)}
                    </p>
                  )}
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

                {/* Results */}
                <div className="space-y-4">
                  {results.map((result, index) => (
                    <div
                      key={`${result.toBase}-${index}`}
                      className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-[#E8E8E8] dark:border-gray-700"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-black dark:text-white">
                          {result.baseName}
                        </h4>
                        {result.result && (
                          <button
                            onClick={() =>
                              copyToClipboard(result.result, result.baseName)
                            }
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                            title="Copy result"
                          >
                            {copied === result.baseName ? (
                              <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                            ) : (
                              <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                            )}
                          </button>
                        )}
                      </div>

                      {result.error ? (
                        <p className="text-sm text-red-600 dark:text-red-400">
                          {result.error}
                        </p>
                      ) : (
                        <>
                          <div className="mb-3">
                            <p className="font-mono text-lg bg-gray-50 dark:bg-gray-700 p-3 rounded border break-all text-black dark:text-white">
                              {result.formatted || result.result}
                            </p>
                          </div>

                          {showSteps && result.steps && (
                            <div className="border-t border-gray-200 dark:border-gray-600 pt-3">
                              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Step-by-step conversion:
                              </p>
                              <div className="space-y-1 max-h-40 overflow-y-auto">
                                {result.steps.map((step, stepIndex) => (
                                  <p
                                    key={stepIndex}
                                    className="text-xs font-mono text-gray-600 dark:text-gray-400 leading-relaxed"
                                  >
                                    {step}
                                  </p>
                                ))}
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ))}

                  {results.length === 0 && !error && inputValue && (
                    <div className="text-center py-8">
                      <Calculator className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 dark:text-gray-400">
                        Select target bases to see conversions
                      </p>
                    </div>
                  )}

                  {!inputValue && (
                    <div className="text-center py-8">
                      <Binary className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 dark:text-gray-400">
                        Enter a number to start converting
                      </p>
                    </div>
                  )}
                </div>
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
