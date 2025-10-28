import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-purple-600" />
              <span className="text-xl font-bold text-purple-600">
                Perfume Collection
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="/"
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Home
            </a>
            <a
              href="/login"
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Login
            </a>
            <a
              href="/register"
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Register
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
