import { useState } from "react";
import { Link, useLocation } from "wouter";
import { User, Bell, Search } from "lucide-react";
import ProfilePopover from "./profile-popover";

export default function Navigation() {
  const [location] = useLocation();
  const [showProfile, setShowProfile] = useState(false);
  const [isConnected, setIsConnected] = useState(true); // Mock connected state

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-primary/95 backdrop-blur-lg border-b border-dark-tertiary">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-r from-accent-cyan to-accent-orange rounded-xl flex items-center justify-center font-bold text-lg">
                
              </div>
              <span className="text-xl font-bold">AbsLaunchpad</span>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/">
              <span className={`nav-link transition-colors cursor-pointer ${
                location === "/" ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
              }`}>
                Home
              </span>
            </Link>
            <Link href="/launchpad">
              <span className={`nav-link transition-colors cursor-pointer ${
                location === "/launchpad" ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
              }`}>
                Explorer
              </span>
            </Link>
            <Link href="/portfolio">
              <span className={`nav-link transition-colors cursor-pointer ${
                location === "/portfolio" ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
              }`}>
                Portfolio
              </span>
            </Link>
            <span className="nav-link text-text-secondary hover:text-text-primary cursor-pointer">
              Create Token
            </span>
          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center relative">
            <Search className="absolute left-3 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search tokens..."
              className="bg-dark-secondary border border-dark-tertiary rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-accent-cyan transition-colors w-64"
            />
          </div>
          
          <div className="flex items-center space-x-3">
            {isConnected ? (
              <>
                {/* Notifications */}
                <button className="relative p-2 hover:bg-dark-secondary rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-red rounded-full"></div>
                </button>

                {/* Profile */}
                <button 
                  onClick={() => setShowProfile(!showProfile)}
                  className="flex items-center space-x-2 bg-dark-secondary hover:bg-dark-tertiary border border-dark-tertiary rounded-lg px-3 py-2 transition-colors"
                >
                  <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=MemeTrader69" 
                    alt="Profile"
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="hidden md:block text-sm font-medium">MemeTrader69</span>
                  <div className="hidden md:block w-2 h-2 bg-accent-green rounded-full"></div>
                </button>
              </>
            ) : (
              <button 
                onClick={() => setIsConnected(true)}
                className="bg-gradient-to-r from-accent-cyan to-accent-orange text-dark-primary px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>

      <ProfilePopover isOpen={showProfile} onClose={() => setShowProfile(false)} />
    </nav>
  );
}
