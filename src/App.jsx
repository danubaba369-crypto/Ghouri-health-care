import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhatsAppWidget from './components/WhatsAppWidget';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-light font-sans selection:bg-brand-red selection:text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        {/* We could add an About/Contact section here if needed, but for the template these are the core parts */}
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}

export default App;
