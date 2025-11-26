import { Button } from "@/components/ui/button";
import { Menu, Search, User, LogOut, Settings, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const Header = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const userMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const searchFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    // Initialize dark mode from localStorage (defaults to light mode)
    document.documentElement.classList.remove('dark');
    localStorage.removeItem('theme');
  }, []);

  useEffect(() => {
    // Close menus when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setShowMobileMenu(false);
      }
      if (searchFormRef.current && !searchFormRef.current.contains(event.target as Node)) {
        setShowSearch(false);
        setQuery("");
      }
    };

    if (showUserMenu || showMobileMenu || showSearch) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu, showMobileMenu, showSearch]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setShowSearch(false);
      setQuery("");
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#fdf7eb] border-b border-border/50 shadow-sm">
      <div className="container px-6 sm:px-8 lg:px-12 flex h-20 items-center justify-between relative">
        <div className="flex items-center space-x-6">
          <Button 
            variant="ghost" 
            size="icon" 
            className={`${showSearch ? 'hidden' : 'md:hidden'} hover:bg-accent/10`}
            onClick={(e) => {
              e.stopPropagation();
              setShowMobileMenu(!showMobileMenu);
            }}
          >
            {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <Link to="/" className={`flex items-center space-x-3 group ${showSearch ? 'hidden md:flex' : ''}`}>
            <div className="w-16 h-16 flex items-center justify-center">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-wide">ANURAG MISHRA</span>
            </div>
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-1">
          <Link to="/" className="text-xs font-medium tracking-[0.15em] uppercase px-5 py-2 transition-all duration-300 border border-border/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 rounded">
            HOME
          </Link>
          <Link to="/blog" className="text-xs font-medium tracking-[0.15em] uppercase px-5 py-2 transition-all duration-300 border border-border/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 rounded">
            BLOG
          </Link>
          <Link to="/videos" className="text-xs font-medium tracking-[0.15em] uppercase px-5 py-2 transition-all duration-300 border border-border/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 rounded">
            VIDEOS
          </Link>
          <Link to="/about" className="text-xs font-medium tracking-[0.15em] uppercase px-5 py-2 transition-all duration-300 border border-border/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 rounded">
            ABOUT
          </Link>
        </nav>

        <div className="flex items-center space-x-1 sm:space-x-2">
          {showSearch && (
            <form ref={searchFormRef} onSubmit={onSubmit} className="fixed left-16 right-16 sm:left-auto sm:right-4 top-5 flex items-center bg-card shadow-2xl border border-border z-[100] px-4 py-3 max-w-md sm:w-80">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border-none outline-none text-sm flex-1 bg-transparent text-foreground placeholder:text-muted-foreground font-light tracking-wide"
                placeholder="SEARCH COLLECTION"
                autoFocus
              />
              <Button type="submit" variant="ghost" size="icon" className="shrink-0 h-8 w-8 hover:bg-accent/10 hover:text-accent">
                <Search className="h-4 w-4" />
              </Button>
              <Button 
                type="button" 
                variant="ghost" 
                size="icon"
                onClick={() => {
                  setShowSearch(false);
                  setQuery("");
                }}
                className="shrink-0 h-8 w-8 hover:bg-accent/10 hover:text-accent"
              >
                <X className="h-4 w-4" />
              </Button>
            </form>
          )}
          
          {!showSearch && (
            <>
              <Button variant="ghost" size="icon" onClick={() => setShowSearch(true)} className="hover:bg-accent/10 hover:text-accent">
                <Search className="h-4 w-4" />
              </Button>
            </>
          )}
          
          {!showSearch && user ? (
            <div className="relative" ref={userMenuRef}>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="relative hover:bg-accent/10 hover:text-accent"
              >
                <User className="h-4 w-4" />
              </Button>
              
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-md shadow-lg border border-gray-200 dark:border-slate-700 z-50">
                  <div className="py-1">
                    <div className="px-4 py-3 text-sm border-b border-gray-200 dark:border-slate-700">
                      <div className="font-medium text-gray-900 dark:text-white">{user.name}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400 truncate" title={user.email}>{user.email}</div>
                      <div className="text-xs">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                          user.role === 'Admin' 
                            ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' 
                            : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        }`}>
                          {user.role}
                        </span>
                      </div>
                    </div>
                    <Link
                      to="/dashboard"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </Link>
                    {user.role === 'Admin' && (
                      <Link
                        to="/admin/dashboard"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <Settings className="h-4 w-4 mr-2" />
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : !showSearch ? (
            <Link to="/login">
              <Button 
                variant="signin" 
                size="sm"
                className="font-medium tracking-tight uppercase text-[9px] sm:text-xs border border-accent hover:bg-accent hover:text-primary-foreground transition-all px-1.5 py-1 sm:px-4 sm:py-2"
              >
                SIGN IN
              </Button>
            </Link>
          ) : null}
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div 
          ref={mobileMenuRef}
          className="md:hidden bg-background border-b shadow-lg"
        >
          <div className="container px-4 py-4 space-y-4">
            <nav className="flex flex-col space-y-3">
              <Link 
                to="/" 
                className="text-sm font-medium px-3 py-2 rounded-md transition-all duration-300 border border-border/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
                onClick={() => setShowMobileMenu(false)}
              >
                HOME
              </Link>
              <Link 
                to="/blog" 
                className="text-sm font-medium px-3 py-2 rounded-md transition-all duration-300 border border-border/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
                onClick={() => setShowMobileMenu(false)}
              >
                BLOG
              </Link>
              <Link 
                to="/videos" 
                className="text-sm font-medium px-3 py-2 rounded-md transition-all duration-300 border border-border/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
                onClick={() => setShowMobileMenu(false)}
              >
                VIDEOS
              </Link>
              <Link 
                to="/about" 
                className="text-sm font-medium px-3 py-2 rounded-md transition-all duration-300 border border-border/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
                onClick={() => setShowMobileMenu(false)}
              >
                ABOUT
              </Link>
            </nav>

            {/* Mobile Auth Section */}
            <div className="border-t border-gray-200 dark:border-slate-700 pt-4">
              {user ? (
                <div className="space-y-3">
                  <div className="text-sm px-3">
                    <div className="font-medium text-gray-900 dark:text-white">{user.name}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 truncate" title={user.email}>{user.email}</div>
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                      user.role === 'Admin' 
                        ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' 
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}>
                      {user.role}
                    </span>
                  </div>
                  <div className="flex flex-col space-y-2">
                    <Link
                      to="/dashboard"
                      className="flex items-center text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 px-3 py-2 rounded-md transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      className="flex items-center text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 px-3 py-2 rounded-md transition-colors"
                      onClick={() => setShowMobileMenu(false)}
                    >
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </Link>
                    {user.role === 'Admin' && (
                      <Link
                        to="/admin/dashboard"
                        className="flex items-center text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 px-3 py-2 rounded-md transition-colors"
                        onClick={() => setShowMobileMenu(false)}
                      >
                        <Settings className="h-4 w-4 mr-2" />
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        handleLogout();
                        setShowMobileMenu(false);
                      }}
                      className="flex items-center text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700 px-3 py-2 rounded-md transition-colors text-left"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              ) : (
                <Link 
                  to="/login"
                  onClick={() => setShowMobileMenu(false)}
                >
                  <Button 
                    variant="signin" 
                    className="w-full font-medium justify-center"
                  >
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;