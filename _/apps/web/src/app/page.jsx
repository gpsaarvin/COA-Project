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
  ChevronRight,
  Binary,
  Zap,
  Grid3x3,
  Code,
} from "lucide-react";

export default function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const navigationItems = [
    { name: "Home", href: "/", icon: Home, active: true },
    {
      name: "Base Converter",
      href: "/converters/base",
      icon: Hash,
    },
    { name: "IEEE 754", href: "/converters/ieee754", icon: Zap },
    { name: "Bitwise Tools", href: "/bitwise", icon: Settings },
    { name: "Concepts & Theory", href: "/theory", icon: BookOpen },
    { name: "Quiz & Practice", href: "/quiz", icon: BookOpen },
  ];

  const features = [
    {
      title: "Universal Base Converter",
      description:
        "Convert numbers between binary, octal, decimal, hexadecimal, and custom bases with step-by-step explanations",
      icon: Binary,
      href: "/converters/base",
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "IEEE 754 Converter",
      description:
        "Convert decimal numbers to IEEE 754 single and double precision floating-point formats with detailed bit breakdowns",
      icon: Zap,
      href: "/converters/ieee754",
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Bitwise Operations",
      description:
        "Perform AND, OR, XOR, NOT, NAND, NOR, XNOR operations with truth tables and binary visualization",
      icon: Grid3x3,
      href: "/bitwise",
      color: "from-orange-500 to-orange-600",
    },
    {
      title: "Concepts & Theory",
      description:
        "Learn comprehensive theory on number systems, Gray code, IEEE 754, and bitwise operations with examples",
      icon: BookOpen,
      href: "/theory",
      color: "from-green-500 to-green-600",
    },
    {
      title: "Quiz & Practice",
      description:
        "Test your knowledge with interactive quizzes on number systems, conversions, and computer architecture concepts",
      icon: Code,
      href: "/quiz",
      color: "from-red-500 to-red-600",
    },
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? "dark" : ""}`}>
      <div className="min-h-screen bg-[#FBFBFB] dark:bg-[#0B1220] font-inter transition-colors duration-300">
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Top Navigation Bar */}
        <nav className="bg-white dark:bg-gray-800 border-b border-[#E8E8E8] dark:border-gray-700 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#1E5AA7] to-[#0F3B6B] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">CA</span>
                </div>
                <h1 className="font-playfair font-semibold text-lg text-[#1E5AA7] dark:text-[#5EA1FF] hidden sm:block">
                  Computer Architecture
                </h1>
              </div>

              <div className="hidden md:flex items-center space-x-1">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                      item.active
                        ? "bg-[#1E5AA7] text-white"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    {item.name}
                  </a>
                ))}
              </div>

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

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-black dark:text-white" />
                ) : (
                  <Menu className="w-5 h-5 text-black dark:text-white" />
                )}
              </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="md:hidden pb-4 space-y-2">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`block px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                      item.active
                        ? "bg-[#1E5AA7] text-white"
                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-[#1E5AA7] to-[#0F3B6B] text-white py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-playfair font-bold text-5xl md:text-6xl mb-6">
              Computer Architecture Toolkit
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Master number systems, IEEE 754 floating-point, and bitwise
              operations with interactive tools and comprehensive education
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/converters/base"
                className="bg-white text-[#1E5AA7] px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center space-x-2"
              >
                <span>Get Started</span>
                <ChevronRight className="w-5 h-5" />
              </a>
              <a
                href="/theory"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-playfair font-bold text-4xl text-center mb-12 text-black dark:text-white">
              Powerful Educational Tools
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.slice(0, 3).map((feature, idx) => (
                <a
                  key={idx}
                  href={feature.href}
                  className="group bg-white dark:bg-gray-800 rounded-lg p-6 border border-[#E8E8E8] dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-[#1E5AA7] dark:hover:border-[#5EA1FF]"
                >
                  <div
                    className={`bg-gradient-to-br ${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-black dark:text-white mb-2 group-hover:text-[#1E5AA7] dark:group-hover:text-[#5EA1FF] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-4 flex items-center text-[#1E5AA7] dark:text-[#5EA1FF] font-semibold text-sm group-hover:space-x-2 transition-all">
                    <span>Explore</span>
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              {features.slice(3).map((feature, idx) => (
                <a
                  key={idx}
                  href={feature.href}
                  className="group bg-white dark:bg-gray-800 rounded-lg p-6 border border-[#E8E8E8] dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-[#1E5AA7] dark:hover:border-[#5EA1FF]"
                >
                  <div
                    className={`bg-gradient-to-br ${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-black dark:text-white mb-2 group-hover:text-[#1E5AA7] dark:group-hover:text-[#5EA1FF] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  <div className="mt-4 flex items-center text-[#1E5AA7] dark:text-[#5EA1FF] font-semibold text-sm group-hover:space-x-2 transition-all">
                    <span>Explore</span>
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-playfair font-bold text-3xl md:text-4xl text-black dark:text-white mb-6">
              Ready to Master Computer Architecture?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
              Start with the Base Converter to understand number systems, then
              progress through IEEE 754 floating-point representation and
              bitwise operations.
            </p>
            <a
              href="/converters/base"
              className="inline-block bg-[#1E5AA7] hover:bg-[#2B6CB0] text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Start Learning Now
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-white font-semibold mb-4">About</h3>
                <p className="text-sm">
                  A comprehensive educational platform for learning Computer
                  Architecture concepts through interactive tools and
                  visualizations.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Tools</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="/converters/base"
                      className="hover:text-white transition-colors"
                    >
                      Base Converter
                    </a>
                  </li>
                  <li>
                    <a
                      href="/converters/ieee754"
                      className="hover:text-white transition-colors"
                    >
                      IEEE 754 Converter
                    </a>
                  </li>
                  <li>
                    <a
                      href="/bitwise"
                      className="hover:text-white transition-colors"
                    >
                      Bitwise Operations
                    </a>
                  </li>
                  <li>
                    <a
                      href="/theory"
                      className="hover:text-white transition-colors"
                    >
                      Theory & Concepts
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-4">Learning</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="/theory"
                      className="hover:text-white transition-colors"
                    >
                      Number Systems
                    </a>
                  </li>
                  <li>
                    <a
                      href="/theory"
                      className="hover:text-white transition-colors"
                    >
                      Gray Code
                    </a>
                  </li>
                  <li>
                    <a
                      href="/theory"
                      className="hover:text-white transition-colors"
                    >
                      IEEE 754
                    </a>
                  </li>
                  <li>
                    <a
                      href="/theory"
                      className="hover:text-white transition-colors"
                    >
                      Bitwise Operations
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-8 text-center text-sm">
              <p>Computer Architecture – Base Conversion & Bitwise Toolkit</p>
              <p className="mt-2">
                Made for students. Built with passion. © 2024
              </p>
            </div>
          </div>
        </footer>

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
