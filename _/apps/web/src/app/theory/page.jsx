import React, { useState } from "react";
import {
  Home,
  BookOpen,
  Hash,
  Settings,
  Moon,
  Sun,
  Menu,
  X,
  ChevronDown,
  ChevronUp,
  Zap,
  Code,
} from "lucide-react";

export default function TheoryPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    numbersystems: true,
    binary: false,
    octal: false,
    decimal: false,
    hexadecimal: false,
    graycode: false,
    ieee754: false,
    bitwise: false,
  });

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const navigationItems = [
    { name: "Home", href: "/", icon: Home },
    {
      name: "Base Converter",
      href: "/converters/base",
      icon: Hash,
    },
    { name: "IEEE 754", href: "/converters/ieee754", icon: Zap },
    { name: "Bitwise Tools", href: "/bitwise", icon: Settings },
    {
      name: "Concepts & Theory",
      href: "/theory",
      icon: BookOpen,
      active: true,
    },
    { name: "Quiz & Practice", href: "/quiz", icon: BookOpen },
  ];

  const sections = [
    {
      id: "numbersystems",
      title: "Number Systems Fundamentals",
      icon: "🔢",
      content: (
        <div className="space-y-4">
          <p>
            A number system is a set of rules and symbols used to represent
            numbers. Different number systems are used in computing,
            mathematics, and engineering for various purposes.
          </p>
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
              Common Number Systems in Computing:
            </h4>
            <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-400">
              <li>
                • <strong>Binary (Base 2)</strong>: Uses only 0 and 1.
                Foundation of digital electronics.
              </li>
              <li>
                • <strong>Octal (Base 8)</strong>: Uses digits 0-7. Historically
                used in computing.
              </li>
              <li>
                • <strong>Decimal (Base 10)</strong>: Uses digits 0-9. Natural
                number system for humans.
              </li>
              <li>
                • <strong>Hexadecimal (Base 16)</strong>: Uses digits 0-9 and
                letters A-F. Popular in programming.
              </li>
            </ul>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Why do we need multiple systems?</strong> Hexadecimal is
            compact for representing large binary values, octal was historically
            important for character encoding, and decimal is human-friendly for
            understanding magnitudes.
          </p>
        </div>
      ),
    },
    {
      id: "binary",
      title: "Binary (Base 2) System",
      icon: "0️⃣",
      content: (
        <div className="space-y-4">
          <p>
            Binary is the fundamental number system in computing. Every piece of
            information in a computer is ultimately stored as binary digits
            (bits).
          </p>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
            <h4 className="font-semibold text-green-900 dark:text-green-300 mb-3">
              Binary Conversion Example:
            </h4>
            <code className="text-xs block text-green-800 dark:text-green-400 font-mono bg-white dark:bg-gray-700 p-3 rounded">
              42 (decimal) = 32 + 8 + 2
              <br />= 2^5 + 2^3 + 2^1
              <br />= 101010 (binary)
            </code>
          </div>
          <p className="text-sm">
            <strong>Position values:</strong> Each bit position represents a
            power of 2, starting from 2^0 on the right. The rightmost bit is the
            Least Significant Bit (LSB), and the leftmost is the Most
            Significant Bit (MSB).
          </p>
          <div className="grid grid-cols-4 gap-2 text-xs">
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded text-center font-mono">
              2^3 = 8
            </div>
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded text-center font-mono">
              2^2 = 4
            </div>
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded text-center font-mono">
              2^1 = 2
            </div>
            <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded text-center font-mono">
              2^0 = 1
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "octal",
      title: "Octal (Base 8) System",
      icon: "8️⃣",
      content: (
        <div className="space-y-4">
          <p>
            Octal (base 8) uses digits 0 through 7. It's a convenient shorthand
            for binary since 8 = 2^3, meaning each octal digit represents
            exactly 3 binary bits.
          </p>
          <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
            <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-3">
              Octal to Binary Mapping:
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-purple-800 dark:text-purple-400">
              <div>0 → 000</div>
              <div>1 → 001</div>
              <div>2 → 010</div>
              <div>3 → 011</div>
              <div>4 → 100</div>
              <div>5 → 101</div>
              <div>6 → 110</div>
              <div>7 → 111</div>
            </div>
          </div>
          <p className="text-sm">
            <strong>Conversion Example:</strong> Octal 123 = 1×8² + 2×8¹ + 3×8⁰
            = 64 + 16 + 3 = 83 (decimal)
          </p>
        </div>
      ),
    },
    {
      id: "hexadecimal",
      title: "Hexadecimal (Base 16) System",
      icon: "1️⃣",
      content: (
        <div className="space-y-4">
          <p>
            Hexadecimal uses 16 digits: 0-9 and A-F (where A=10, B=11, C=12,
            D=13, E=14, F=15). It's widely used in programming because each hex
            digit represents 4 binary bits.
          </p>
          <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
            <h4 className="font-semibold text-orange-900 dark:text-orange-300 mb-3">
              Hex Digit to Binary Mapping:
            </h4>
            <div className="grid grid-cols-2 gap-1 text-xs text-orange-800 dark:text-orange-400 font-mono">
              <div>0→0000 1→0001 2→0010 3→0011</div>
              <div>4→0100 5→0101 6→0110 7→0111</div>
              <div>8→1000 9→1001 A→1010 B→1011</div>
              <div>C→1100 D→1101 E→1110 F→1111</div>
            </div>
          </div>
          <p className="text-sm">
            <strong>Conversion Example:</strong> Hex 2AF = 2×16² + 10×16¹ +
            15×16⁰ = 512 + 160 + 15 = 687 (decimal)
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Hexadecimal is commonly used for: memory addresses, color codes
            (#FF5733), IP addresses, and assembly language programming.
          </p>
        </div>
      ),
    },
    {
      id: "graycode",
      title: "Gray Code (Reflected Binary Code)",
      icon: "🔄",
      content: (
        <div className="space-y-4">
          <p>
            Gray code is a binary numeral system where consecutive values differ
            in only one bit. This property makes it useful in error detection
            and rotary encoders.
          </p>
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
            <h4 className="font-semibold text-red-900 dark:text-red-300 mb-3">
              Conversion Algorithm (Binary to Gray):
            </h4>
            <code className="text-xs block text-red-800 dark:text-red-400 font-mono bg-white dark:bg-gray-700 p-3 rounded">
              Gray[0] = Binary[0]
              <br />
              For i = 1 to n:
              <br />
              &nbsp;&nbsp;Gray[i] = Binary[i] XOR Binary[i-1]
            </code>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr>
                  <th className="border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 p-2 text-left">
                    Decimal
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 p-2 text-left">
                    Binary
                  </th>
                  <th className="border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 p-2 text-left">
                    Gray Code
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  [0, "0000", "0000"],
                  [1, "0001", "0001"],
                  [2, "0010", "0011"],
                  [3, "0011", "0010"],
                  [4, "0100", "0110"],
                  [5, "0101", "0111"],
                ].map(([dec, bin, gray], idx) => (
                  <tr key={idx}>
                    <td className="border border-gray-300 dark:border-gray-600 p-2 font-mono">
                      {dec}
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2 font-mono">
                      {bin}
                    </td>
                    <td className="border border-gray-300 dark:border-gray-600 p-2 font-mono">
                      {gray}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm">
            <strong>Key Property:</strong> Only one bit changes between
            consecutive Gray code values. This prevents errors during
            transitions in digital systems.
          </p>
        </div>
      ),
    },
    {
      id: "ieee754",
      title: "IEEE 754 Floating-Point Representation",
      icon: "🔬",
      content: (
        <div className="space-y-4">
          <p>
            IEEE 754 is the international standard for floating-point arithmetic
            in computers. It specifies how to represent fractional and very
            large or very small numbers.
          </p>
          <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg border border-indigo-200 dark:border-indigo-800">
            <h4 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-3">
              Single Precision (32-bit) Format:
            </h4>
            <div className="text-xs text-indigo-800 dark:text-indigo-400 space-y-2">
              <div>
                <strong>Sign bit:</strong> 1 bit (0 = positive, 1 = negative)
              </div>
              <div>
                <strong>Exponent:</strong> 8 bits (bias of 127)
              </div>
              <div>
                <strong>Mantissa:</strong> 23 bits (fractional part with
                implicit leading 1)
              </div>
              <div className="mt-2 p-2 bg-white dark:bg-gray-700 rounded font-mono text-xs">
                [Sign: 1 bit] [Exponent: 8 bits] [Mantissa: 23 bits]
              </div>
            </div>
          </div>
          <p className="text-sm">
            <strong>Formula:</strong> Value = (-1)^sign × 2^(exponent - 127) ×
            (1 + mantissa)
          </p>
          <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg border border-indigo-200 dark:border-indigo-800 text-sm">
            <p className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">
              Double Precision (64-bit):
            </p>
            <ul className="text-indigo-800 dark:text-indigo-400 space-y-1 text-xs">
              <li>• Sign: 1 bit</li>
              <li>• Exponent: 11 bits (bias of 1023)</li>
              <li>• Mantissa: 52 bits</li>
              <li>
                • Provides higher precision and larger range than single
                precision
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: "bitwise",
      title: "Bitwise Operations Overview",
      icon: "⚙️",
      content: (
        <div className="space-y-4">
          <p>
            Bitwise operations work directly on individual bits of integer
            values. They're fundamental in low-level programming and digital
            logic design.
          </p>
          <div className="space-y-3">
            <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded">
              <p className="font-semibold text-sm mb-2">
                AND (∧): Both bits must be 1
              </p>
              <code className="text-xs block font-mono">
                1 AND 1 = 1 | 1 AND 0 = 0 | 0 AND 0 = 0
              </code>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded">
              <p className="font-semibold text-sm mb-2">
                OR (∨): At least one bit must be 1
              </p>
              <code className="text-xs block font-mono">
                1 OR 1 = 1 | 1 OR 0 = 1 | 0 OR 0 = 0
              </code>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded">
              <p className="font-semibold text-sm mb-2">
                XOR (⊕): Bits must be different
              </p>
              <code className="text-xs block font-mono">
                1 XOR 1 = 0 | 1 XOR 0 = 1 | 0 XOR 0 = 0
              </code>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded">
              <p className="font-semibold text-sm mb-2">
                NOT (¬): Inverts all bits
              </p>
              <code className="text-xs block font-mono">
                NOT 1 = 0 | NOT 0 = 1
              </code>
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Common Uses:</strong> Flag management, bit masking,
            cryptography, compression, and low-level hardware control.
          </p>
        </div>
      ),
    },
  ];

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
            THEORY & CONCEPTS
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
          <div className="flex-1 overflow-y-auto">
            <div className="bg-white dark:bg-gray-800 p-6 border-b border-[#E8E8E8] dark:border-gray-700">
              <div className="max-w-4xl mx-auto">
                <h1 className="font-playfair font-semibold text-4xl text-black dark:text-white mb-3">
                  Theory & Concepts
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Learn the fundamental concepts behind number systems, IEEE 754
                  floating-point representation, and bitwise operations
                </p>
              </div>
            </div>

            <div className="bg-[#FBFBFB] dark:bg-[#0B1220] p-6">
              <div className="max-w-4xl mx-auto space-y-4">
                {sections.map((section) => (
                  <div
                    key={section.id}
                    className="bg-white dark:bg-gray-800 rounded-lg border border-[#E8E8E8] dark:border-gray-700 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <div className="flex items-center space-x-4 text-left">
                        <span className="text-3xl">{section.icon}</span>
                        <h2 className="font-semibold text-lg text-black dark:text-white">
                          {section.title}
                        </h2>
                      </div>
                      {expandedSections[section.id] ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </button>

                    {expandedSections[section.id] && (
                      <div className="px-6 pb-6 pt-0 border-t border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">
                        {section.content}
                      </div>
                    )}
                  </div>
                ))}

                {/* Additional Resources */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg border border-blue-200 dark:border-blue-800 p-6 mt-8">
                  <h3 className="font-semibold text-lg text-blue-900 dark:text-blue-300 mb-4 flex items-center space-x-2">
                    <Code className="w-5 h-5" />
                    <span>Pro Tips for Mastery</span>
                  </h3>
                  <ul className="space-y-3 text-sm text-blue-800 dark:text-blue-400">
                    <li>
                      <strong>Practice conversions:</strong> Try converting the
                      same number between different bases to build intuition.
                    </li>
                    <li>
                      <strong>Understand place values:</strong> Every position
                      in a number system represents a power of the base.
                    </li>
                    <li>
                      <strong>Use the tools:</strong> Use our converters to
                      verify your manual calculations and learn from
                      differences.
                    </li>
                    <li>
                      <strong>Study bit patterns:</strong> Gray code is powerful
                      because only one bit changes between consecutive values.
                    </li>
                    <li>
                      <strong>Bitwise operations:</strong> Think of them as
                      operations on flags or bits - very useful in systems
                      programming.
                    </li>
                  </ul>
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
