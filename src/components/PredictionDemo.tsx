import { useState } from 'react';
import { Play, User, Briefcase, GraduationCap, CreditCard, Phone, CheckCircle, XCircle } from 'lucide-react';

interface FormData {
  age: number;
  job: string;
  marital: string;
  education: string;
  balance: number;
  housing: string;
  loan: string;
  duration: number;
  campaign: number;
}

export function PredictionDemo() {
  const [formData, setFormData] = useState<FormData>({
    age: 35,
    job: 'management',
    marital: 'married',
    education: 'tertiary',
    balance: 1500,
    housing: 'yes',
    loan: 'no',
    duration: 300,
    campaign: 2,
  });

  const [prediction, setPrediction] = useState<{ result: string; probability: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: keyof FormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setPrediction(null);
  };

  const simulatePrediction = () => {
    setIsLoading(true);
    
    // Simulate model prediction based on feature importance and patterns
    setTimeout(() => {
      let score = 0;
      
      // Duration is most important (45.2%)
      if (formData.duration > 400) score += 35;
      else if (formData.duration > 300) score += 25;
      else if (formData.duration > 200) score += 15;
      else score += 5;
      
      // Balance importance (12.3%)
      if (formData.balance > 2000) score += 15;
      else if (formData.balance > 1000) score += 10;
      else score += 5;
      
      // Age importance (9.9%)
      if (formData.age < 25 || formData.age > 60) score += 12;
      else if (formData.age < 35) score += 8;
      else score += 5;
      
      // Job type
      if (formData.job === 'student' || formData.job === 'retired') score += 15;
      else if (formData.job === 'management' || formData.job === 'admin.') score += 8;
      else score += 4;
      
      // Education
      if (formData.education === 'tertiary') score += 8;
      else if (formData.education === 'secondary') score += 5;
      else score += 3;
      
      // Campaign contacts (fewer is better)
      if (formData.campaign <= 2) score += 8;
      else if (formData.campaign <= 4) score += 4;
      else score += 1;
      
      // Existing loans reduce probability
      if (formData.loan === 'yes') score -= 5;
      if (formData.housing === 'yes') score -= 3;
      
      // Add some randomness
      score += Math.random() * 10 - 5;
      
      const probability = Math.min(Math.max(score, 5), 95);
      const result = probability >= 45 ? 'yes' : 'no';
      
      setPrediction({ result, probability: Math.round(probability) });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-green-100 p-2 rounded-lg">
          <Play className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-900">Interactive Prediction Demo</h3>
          <p className="text-gray-500 text-sm">Enter customer details to simulate a prediction</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {/* Age */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
            <User className="w-4 h-4" /> Age
          </label>
          <input
            type="number"
            min="18"
            max="95"
            value={formData.age}
            onChange={(e) => handleChange('age', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Job */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
            <Briefcase className="w-4 h-4" /> Job
          </label>
          <select
            value={formData.job}
            onChange={(e) => handleChange('job', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="management">Management</option>
            <option value="technician">Technician</option>
            <option value="admin.">Admin</option>
            <option value="blue-collar">Blue-collar</option>
            <option value="services">Services</option>
            <option value="retired">Retired</option>
            <option value="student">Student</option>
            <option value="entrepreneur">Entrepreneur</option>
            <option value="self-employed">Self-employed</option>
            <option value="housemaid">Housemaid</option>
            <option value="unemployed">Unemployed</option>
          </select>
        </div>

        {/* Marital Status */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">Marital Status</label>
          <select
            value={formData.marital}
            onChange={(e) => handleChange('marital', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="married">Married</option>
            <option value="single">Single</option>
            <option value="divorced">Divorced</option>
          </select>
        </div>

        {/* Education */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
            <GraduationCap className="w-4 h-4" /> Education
          </label>
          <select
            value={formData.education}
            onChange={(e) => handleChange('education', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="tertiary">Tertiary</option>
            <option value="secondary">Secondary</option>
            <option value="primary">Primary</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        {/* Balance */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
            <CreditCard className="w-4 h-4" /> Balance (€)
          </label>
          <input
            type="number"
            value={formData.balance}
            onChange={(e) => handleChange('balance', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Housing Loan */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">Housing Loan</label>
          <select
            value={formData.housing}
            onChange={(e) => handleChange('housing', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        {/* Personal Loan */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">Personal Loan</label>
          <select
            value={formData.loan}
            onChange={(e) => handleChange('loan', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>

        {/* Duration */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
            <Phone className="w-4 h-4" /> Call Duration (sec)
          </label>
          <input
            type="number"
            min="0"
            max="5000"
            value={formData.duration}
            onChange={(e) => handleChange('duration', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Campaign */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">Campaign Contacts</label>
          <input
            type="number"
            min="1"
            max="50"
            value={formData.campaign}
            onChange={(e) => handleChange('campaign', parseInt(e.target.value) || 1)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Predict Button */}
      <button
        onClick={simulatePrediction}
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Running Prediction...
          </>
        ) : (
          <>
            <Play className="w-5 h-5" />
            Predict Subscription
          </>
        )}
      </button>

      {/* Prediction Result */}
      {prediction && (
        <div className={`mt-6 p-6 rounded-xl ${prediction.result === 'yes' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {prediction.result === 'yes' ? (
                <CheckCircle className="w-10 h-10 text-green-500" />
              ) : (
                <XCircle className="w-10 h-10 text-red-500" />
              )}
              <div>
                <div className={`text-xl font-bold ${prediction.result === 'yes' ? 'text-green-700' : 'text-red-700'}`}>
                  {prediction.result === 'yes' ? 'Likely to Subscribe' : 'Unlikely to Subscribe'}
                </div>
                <div className={`text-sm ${prediction.result === 'yes' ? 'text-green-600' : 'text-red-600'}`}>
                  Model prediction based on input features
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className={`text-3xl font-bold ${prediction.result === 'yes' ? 'text-green-600' : 'text-red-600'}`}>
                {prediction.probability}%
              </div>
              <div className="text-sm text-gray-500">Confidence</div>
            </div>
          </div>
          <div className="mt-4 h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${prediction.result === 'yes' ? 'bg-green-500' : 'bg-red-500'}`}
              style={{ width: `${prediction.probability}%` }}
            ></div>
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-gray-500 text-center">
        * This is a simulated prediction for demonstration purposes. Actual model predictions may vary.
      </p>
    </div>
  );
}
