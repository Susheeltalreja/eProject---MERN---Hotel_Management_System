import { Link } from 'react-router-dom';
import { Calendar, Star, Coffee, Shield } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-surface">
      {/* Hero Section */}
      <div 
        className="relative bg-secondary h-[500px] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)), url('https://images.unsplash.com/photo-1542314831-c6a4d14d8370?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="container mx-auto px-6 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary tracking-wide">LuxuryStay</h1>
          <p className="text-xl md:text-2xl font-light mb-10 max-w-2xl mx-auto">
            Experience uncompromised luxury and unparalleled comfort in the heart of the city.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register" className="btn-primary flex items-center gap-2 text-lg px-8 py-3">
              <Calendar size={20} /> Book Now
            </Link>
            <Link to="/login" className="bg-transparent border border-white text-white hover:bg-white hover:text-secondary font-semibold py-3 px-8 rounded transition-colors text-lg">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">World-Class Amenities</h2>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="card text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-6 text-primary">
                <Star size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">5-Star Service</h3>
              <p className="text-gray-600">Our dedicated staff is available 24/7 to cater to your every need and ensure a memorable stay.</p>
            </div>
            
            <div className="card text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-6 text-primary">
                <Coffee size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Fine Dining</h3>
              <p className="text-gray-600">Experience culinary excellence with our Michelin-starred chefs and extensive wine collection.</p>
            </div>
            
            <div className="card text-center hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-6 text-primary">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Ultimate Privacy</h3>
              <p className="text-gray-600">Enjoy complete peace of mind with our state-of-the-art security and discreet service protocols.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-secondary text-slate-400 py-12 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl text-primary font-bold mb-4">LuxuryStay</h2>
          <p>© 2026 LuxuryStay Hotel Management. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
