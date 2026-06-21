import { useState } from 'react';
import { Header } from './components/Header';
import { Overview } from './components/Overview';
import { DataExploration } from './components/DataExploration';
import { EDA } from './components/EDA';
import { Model } from './components/Model';
import { Evaluation } from './components/Evaluation';
import { Readme } from './components/Readme';
import { ChevronUp } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 400) {
      setShowScrollTop(true);
    } else {
      setShowScrollTop(false);
    }
  };

  useState(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return <Overview />;
      case 'data-exploration':
        return <DataExploration />;
      case 'eda':
        return <EDA />;
      case 'model':
        return <Model />;
      case 'evaluation':
        return <Evaluation />;
      case 'readme':
        return <Readme />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeSection={activeSection} onNavigate={setActiveSection} />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {renderSection()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-3">Customer Purchase Prediction</h3>
              <p className="text-sm">
                A machine learning project for predicting customer term deposit subscriptions 
                using Decision Tree Classification.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">Python</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">Pandas</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">NumPy</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">Matplotlib</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">Seaborn</span>
                <span className="px-2 py-1 bg-gray-800 rounded text-xs">Scikit-learn</span>
              </div>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Project Info</h3>
              <ul className="text-sm space-y-1">
                <li>Dataset: UCI Bank Marketing</li>
                <li>Model: Decision Tree Classifier</li>
                <li>Accuracy: 89.21%</li>
                <li>Task: Binary Classification</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
            <p>Prodigy InfoTech Data Science Internship © 2024</p>
            <p className="mt-1 text-gray-500">Task 3: Decision Tree Classification for Customer Purchase Prediction</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-300 z-50"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default App;
