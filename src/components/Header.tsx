import { TreeDeciduous, Database, Brain } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navItems = [
  { id: 'overview', label: 'Overview' },
  { id: 'data-exploration', label: 'Data Exploration' },
  { id: 'eda', label: 'EDA' },
  { id: 'model', label: 'Model' },
  { id: 'evaluation', label: 'Evaluation' },
  { id: 'readme', label: 'README' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-indigo-900 via-purple-900 to-indigo-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <TreeDeciduous className="w-8 h-8 text-green-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Customer Purchase Prediction</h1>
              <p className="text-indigo-200 text-sm">Decision Tree Classification | Prodigy InfoTech</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full text-sm">
              <Database className="w-4 h-4 text-blue-300" />
              <span>UCI Bank Marketing</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full text-sm">
              <Brain className="w-4 h-4 text-purple-300" />
              <span>Scikit-learn</span>
            </div>
          </div>
        </div>
        
        <nav className="flex gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`px-4 py-2 rounded-t-lg font-medium transition-all whitespace-nowrap ${
                activeSection === item.id
                  ? 'bg-white text-indigo-900'
                  : 'text-indigo-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
