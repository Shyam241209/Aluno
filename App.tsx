import React from 'react';
import Header from './components/Header';
import AuthSection from './components/AuthSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow pt-[90px]">
        <AuthSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;