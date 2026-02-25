import { Outlet, Link, useNavigate } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Menu, User, LogOut, Home, Image, Video, User2, Shield, Palette } from "lucide-react";
import { useState } from "react";

export function RootLayout() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!user) return null;
    switch (user.role) {
      case 'admin':
        return '/admin';
      case 'artist':
        return '/artist';
      case 'curator':
        return '/curator';
      default:
        return '/gallery';
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <Image className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-semibold">Virtual Gallery</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/gallery" className="text-sm hover:text-blue-600 transition">
                Gallery
              </Link>
              <Link to="/virtual-tour" className="text-sm hover:text-blue-600 transition">
                Virtual Tour
              </Link>
              {isAuthenticated && getDashboardLink() && (
                <Link to={getDashboardLink()!} className="text-sm hover:text-blue-600 transition">
                  Dashboard
                </Link>
              )}
            </nav>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <User className="h-4 w-4" />
                      <span className="hidden md:inline">{user?.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">{user?.name}</p>
                        <p 
                          className="text-xs text-gray-500 hover:text-blue-600 cursor-pointer transition"
                          onClick={handleLogout}
                          title="Click to logout"
                        >
                          {user?.email}
                        </p>
                        <p className="text-xs text-blue-600 capitalize">{user?.role}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {getDashboardLink() && (
                      <DropdownMenuItem onClick={() => navigate(getDashboardLink()!)}>
                        {user?.role === 'admin' && <Shield className="mr-2 h-4 w-4" />}
                        {user?.role === 'artist' && <Palette className="mr-2 h-4 w-4" />}
                        {user?.role === 'curator' && <User2 className="mr-2 h-4 w-4" />}
                        Dashboard
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button onClick={() => navigate('/login')} size="sm">
                  Login
                </Button>
              )}

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 flex flex-col gap-2">
              <Link
                to="/gallery"
                className="text-sm hover:text-blue-600 transition py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Gallery
              </Link>
              <Link
                to="/virtual-tour"
                className="text-sm hover:text-blue-600 transition py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Virtual Tour
              </Link>
              {isAuthenticated && getDashboardLink() && (
                <Link
                  to={getDashboardLink()!}
                  className="text-sm hover:text-blue-600 transition py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
              )}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image className="h-6 w-6 text-blue-600" />
                <span className="font-semibold">Virtual Gallery</span>
              </div>
              <p className="text-sm text-gray-600">
                Discover and experience art from around the world through our virtual platform.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/gallery" className="hover:text-blue-600">Gallery</Link></li>
                <li><Link to="/virtual-tour" className="hover:text-blue-600">Virtual Tour</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Artists</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><Link to="/login" className="hover:text-blue-600">Artist Portal</Link></li>
                <li><Link to="/login" className="hover:text-blue-600">Upload Artwork</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
                <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-gray-600">
            © 2024 Virtual Gallery. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}