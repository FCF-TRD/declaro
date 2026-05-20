import Benefits from './components/Benefits';
import Booking from './components/Booking';
import Dashboard from './components/Dashboard';
import FAQ from './components/FAQ';
import Features from './components/Features';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Security from './components/Security';
import SocialProof from './components/SocialProof';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-brand">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <Dashboard />
        <Benefits />
        <Security />
        <Booking />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
