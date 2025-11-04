import React, { useState } from "react";
import {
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
  Grid3x3,
} from "lucide-react";
import { BitwiseOperations } from "../../utils/bitwise";

export default function BitwisePage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSteps, setShowSteps] = useState(true);

  // Input states
  const [num1, setNum1] = useState("12");
  const [num2, setNum2] = useState("10");
  const [bitWidth, setBitWidth] = useState(8);
  const [selectedOperation, setSelectedOperation] = useState("AND");
  const [result, setResult] = useState(null);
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
    { name: "IEEE 754", href: "/converters/ieee754", icon: Zap },
    { name: "Bitwise Tools", href: "/bitwise", icon: Settings, active: true },
    { name: "Concepts & Theory", href: "/theory", icon: BookOpen },
    { name: "Quiz & Practice", href: "/quiz", icon: BookOpen },
  ];

  const operations = [
    { name: "AND", desc: "Bitwise AND", icon: "∧" },
    { name: "OR", desc: "Bitwise OR", icon: "∨" },
    { name: "XOR", desc: "Bitwise XOR", icon: "⊕" },
    { name: "NOT", desc: "Bitwise NOT", icon: "¬" },
    { name: "NAND", desc: "NAND (NOT AND)", icon: "⊼" },
    { name: "NOR", desc: "NOR (NOT OR)", icon: "⊽" },
    { name: "XNOR", desc: "XNOR (Equivalence)", icon: "≡" },
  ];

  // Perform operation
  const performOperation = () => {
    try {
      setError("");
      let res;

      if (selectedOperation === "NOT") {
        res = BitwiseOperations.NOT(num1, bitWidth);
      } else {
        res = BitwiseOperations[selectedOperation](num1, num2, bitWidth);
      }

      setResult(res);
    } catch (err) {
      setError(err.message);
      setResult(null);
    }
  };

  // Handle input change
  React.useEffect(() => {
    const timeoutId = setTimeout(performOperation, 300);
    return () => clearTimeout(timeoutId);
  }, [num1, num2, selectedOperation, bitWidth]);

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
            BITWISE TOOLS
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
                    Bitwise Operations
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Perform bitwise logic operations on two numbers and see
                    results in binary and decimal format
                  </p>
                </div>

                {/* Bit Width */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-black dark:text-white mb-2">
                    Bit Width (bytes)
                  </label>
                  <select
                    value={bitWidth}
                    onChange={(e) => setBitWidth(parseInt(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1E5AA7] dark:focus:ring-[#5EA1FF] focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white"
                  >
                    <option value={4}>4 bits (0-15)</option>
                    <option value={8}>8 bits (0-255)</option>
                    <option value={16}>16 bits (0-65535)</option>
                    <option value={32}>32 bits (0-4294967295)</option>
                  </select>
                </div>

                {/* Input Values */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-black dark:text-white mb-2">
                      Number 1
                    </label>
                    <input
                      type="number"
                      value={num1}
                      onChange={(e) => setNum1(e.target.value)}
                      placeholder="Enter first number"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1E5AA7] dark:focus:ring-[#5EA1FF] focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white"
                    />
                  </div>
                  {selectedOperation !== "NOT" && (
                    <div>
                      <label className="block text-sm font-medium text-black dark:text-white mb-2">
                        Number 2
                      </label>
                      <input
                        type="number"
                        value={num2}
                        onChange={(e) => setNum2(e.target.value)}
                        placeholder="Enter second number"
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#1E5AA7] dark:focus:ring-[#5EA1FF] focus:border-transparent bg-white dark:bg-gray-700 text-black dark:text-white"
                      />
                    </div>
                  )}
                </div>

                {/* Operations */}
                <div>
                  <label className="block text-sm font-medium text-black dark:text-white mb-3">
                    Select Operation
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {operations.map((op) => (
                      <button
                        key={op.name}
                        onClick={() => setSelectedOperation(op.name)}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          selectedOperation === op.name
                            ? "border-[#1E5AA7] bg-[#1E5AA7] text-white dark:bg-[#5EA1FF] dark:border-[#5EA1FF]"
                            : "border-gray-300 dark:border-gray-600 hover:border-[#1E5AA7] text-black dark:text-white bg-white dark:bg-gray-700"
                        }`}
                      >
                        <div className="text-sm font-semibold">{op.icon}</div>
                        <div className="text-xs font-medium">{op.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Error Display */}
                {error && (
                  <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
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
                {result && !error && (
                  <>
                    <h3 className="font-playfair font-semibold text-2xl text-black dark:text-white mb-6">
                      Results
                    </h3>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-[#E8E8E8] dark:border-gray-700 mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-lg text-black dark:text-white">
                          {result.operation} Operation
                        </h4>
                        <button
                          onClick={() =>
                            copyToClipboard(result.binaryResult, "result")
                          }
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          {copied === "result" ? (
                            <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                          ) : (
                            <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          )}
                        </button>
                      </div>

                      {/* Input Display */}
                      <div className="mb-6 space-y-3">
                        <div>
                          <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                            Number 1 (Binary):
                          </p>
                          <p className="font-mono text-sm bg-gray-50 dark:bg-gray-700 p-3 rounded break-all text-black dark:text-white">
                            {formatBinary(result.binary1)}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Decimal: {result.operand1}
                          </p>
                        </div>

                        {result.operand2 !== undefined && (
                          <div>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
                              Number 2 (Binary):
                            </p>
                            <p className="font-mono text-sm bg-gray-50 dark:bg-gray-700 p-3 rounded break-all text-black dark:text-white">
                              {formatBinary(result.binary2)}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                              Decimal: {result.operand2}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Result Display */}
                      <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 mb-6">
                        <p className="text-xs font-semibold text-blue-900 dark:text-blue-300 mb-2">
                          RESULT
                        </p>
                        <p className="font-mono text-lg text-blue-700 dark:text-blue-400 mb-2">
                          {formatBinary(result.binaryResult)}
                        </p>
                        <p className="text-sm text-blue-700 dark:text-blue-400">
                          Decimal:{" "}
                          <span className="font-semibold">{result.result}</span>
                        </p>
                      </div>

                      {/* Truth Table */}
                      {result.truthTable && (
                        <div className="mb-6">
                          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                            Truth Table:
                          </p>
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse">
                              <thead>
                                <tr>
                                  <th className="border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 p-2 text-left text-xs font-semibold text-black dark:text-white">
                                    A
                                  </th>
                                  {result.truthTable[0].b !== undefined && (
                                    <th className="border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 p-2 text-left text-xs font-semibold text-black dark:text-white">
                                      B
                                    </th>
                                  )}
                                  <th className="border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 p-2 text-left text-xs font-semibold text-black dark:text-white">
                                    Result
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {result.truthTable.map((row, idx) => (
                                  <tr key={idx}>
                                    <td className="border border-gray-300 dark:border-gray-600 p-2 text-xs font-mono text-black dark:text-white">
                                      {row.a}
                                    </td>
                                    {row.b !== undefined && (
                                      <td className="border border-gray-300 dark:border-gray-600 p-2 text-xs font-mono text-black dark:text-white">
                                        {row.b}
                                      </td>
                                    )}
                                    <td className="border border-gray-300 dark:border-gray-600 p-2 text-xs font-mono font-semibold text-black dark:text-white">
                                      {row.result}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* Steps */}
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

                      {showSteps && (
                        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                            Step-by-step process:
                          </p>
                          <div className="space-y-2">
                            {result.steps.map((step, idx) => (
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
                  </>
                )}

                {!result && !error && (
                  <div className="text-center py-12">
                    <Grid3x3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      Select an operation to see results
                    </p>
                  </div>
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
