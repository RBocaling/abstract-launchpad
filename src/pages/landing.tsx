import { Link } from "wouter";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Background Animation */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent-cyan rounded-full filter blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-orange rounded-full filter blur-3xl animate-float" style={{animationDelay: '-1s'}}></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-accent-cyan via-text-primary to-accent-orange bg-clip-text text-transparent">
              Launch Your Meme Coin
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary mb-8 max-w-3xl mx-auto">
              The most advanced launchpad for meme coins. Create, trade, and grow your community with professional-grade tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/launchpad">
                <button className="bg-gradient-to-r from-accent-cyan to-accent-orange hover:from-accent-cyan/80 hover:to-accent-orange/80 px-8 py-4 rounded-xl font-bold text-lg text-dark-primary transition-all hover:scale-105 animate-pulse-glow">
                  Get Started 🚀
                </button>
              </Link>
              <button className="border-2 border-dark-tertiary hover:border-accent-cyan px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105">
                Learn More
              </button>
            </div>
          </motion.div>
          
          {/* Feature Cards */}
          <motion.div 
            className="grid md:grid-cols-3 gap-8 mt-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.div 
              className="group bg-gradient-to-br from-dark-secondary/80 to-dark-tertiary/60 backdrop-blur-sm p-6 rounded-2xl border border-dark-tertiary hover:border-accent-cyan/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-accent-cyan/10"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl mb-4 animate-rocket-bounce">🚀</div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-accent-cyan transition-colors">Lightning Fast</h3>
              <p className="text-text-secondary group-hover:text-text-primary transition-colors">Deploy your meme coin in seconds with our optimized smart contracts.</p>
            </motion.div>
            
            <motion.div 
              className="group bg-gradient-to-br from-dark-secondary/80 to-dark-tertiary/60 backdrop-blur-sm p-6 rounded-2xl border border-dark-tertiary hover:border-accent-green/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-accent-green/10"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl mb-4 animate-diamond-sparkle">💎</div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-accent-green transition-colors">Diamond Hands</h3>
              <p className="text-text-secondary group-hover:text-text-primary transition-colors">Built with enterprise-grade security and audited smart contracts for HODLers.</p>
            </motion.div>
            
            <motion.div 
              className="group bg-gradient-to-br from-dark-secondary/80 to-dark-tertiary/60 backdrop-blur-sm p-6 rounded-2xl border border-dark-tertiary hover:border-accent-orange/50 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-accent-orange/10"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-accent-orange transition-colors">To the Moon</h3>
              <p className="text-text-secondary group-hover:text-text-primary transition-colors">Advanced TradingView charts, analytics, and professional trading tools.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-secondary border-t border-dark-tertiary py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-accent-cyan to-accent-orange rounded-lg flex items-center justify-center font-bold">
                  🚀
                </div>
                <span className="text-lg font-bold">MemeLaunch</span>
              </div>
              <p className="text-text-secondary">The ultimate meme coin launchpad for the next generation of crypto.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <div className="space-y-2">
                <a href="#" className="block text-text-secondary hover:text-text-primary transition-colors">Launchpad</a>
                <a href="#" className="block text-text-secondary hover:text-text-primary transition-colors">Trading</a>
                <a href="#" className="block text-text-secondary hover:text-text-primary transition-colors">Analytics</a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <div className="space-y-2">
                <a href="#" className="block text-text-secondary hover:text-text-primary transition-colors">Discord</a>
                <a href="#" className="block text-text-secondary hover:text-text-primary transition-colors">Twitter</a>
                <a href="#" className="block text-text-secondary hover:text-text-primary transition-colors">Telegram</a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <div className="space-y-2">
                <a href="#" className="block text-text-secondary hover:text-text-primary transition-colors">Documentation</a>
                <a href="#" className="block text-text-secondary hover:text-text-primary transition-colors">Help Center</a>
                <a href="#" className="block text-text-secondary hover:text-text-primary transition-colors">Contact</a>
              </div>
            </div>
          </div>
          <div className="border-t border-dark-tertiary mt-8 pt-8 text-center text-text-secondary">
            <p>&copy; 2025 MemeLaunch. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
