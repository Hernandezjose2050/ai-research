import Header from './components/Header';
import Hero from './components/Hero';
import ResearchSection from './components/ResearchSection';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '70px' }}>
        <Hero />
        <ResearchSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
