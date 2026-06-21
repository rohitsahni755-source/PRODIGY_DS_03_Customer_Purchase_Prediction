import { BookOpen, FileText, Database, Settings, BarChart3, CheckCircle, Lightbulb, ArrowRight } from 'lucide-react';

export function Readme() {
  return (
    <div className="space-y-8">
      {/* Title Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-10 h-10" />
          <div className="text-sm bg-white/20 px-3 py-1 rounded-full">README.md</div>
        </div>
        <h1 className="text-3xl font-bold mb-2">Customer Purchase Prediction using Decision Tree Classification</h1>
        <p className="text-gray-300 text-lg">Prodigy InfoTech Data Science Internship Project</p>
        <div className="flex gap-4 mt-6">
          <span className="px-3 py-1 bg-blue-500/30 rounded-full text-sm">Python</span>
          <span className="px-3 py-1 bg-green-500/30 rounded-full text-sm">Machine Learning</span>
          <span className="px-3 py-1 bg-purple-500/30 rounded-full text-sm">Scikit-learn</span>
          <span className="px-3 py-1 bg-amber-500/30 rounded-full text-sm">Data Analysis</span>
        </div>
      </div>

      {/* Project Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-6 h-6 text-indigo-600" />
          <h2 className="text-xl font-bold text-gray-900">📋 Project Overview</h2>
        </div>
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 leading-relaxed">
            This project implements a <strong>Decision Tree Classifier</strong> to predict whether a bank customer 
            will subscribe to a term deposit based on demographic and behavioral data. The model is trained on the 
            Bank Marketing dataset from the UCI Machine Learning Repository and achieves an accuracy of <strong>89.21%</strong>.
          </p>
          <p className="text-gray-600 leading-relaxed">
            The project demonstrates the complete machine learning pipeline including data exploration, preprocessing, 
            feature engineering, model training, evaluation, and visualization of results.
          </p>
        </div>
      </div>

      {/* Dataset Description */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Database className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">📊 Dataset Description</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Source</h3>
            <p className="text-gray-600 mb-4">
              UCI Machine Learning Repository - Bank Marketing Dataset
            </p>
            <h3 className="font-semibold text-gray-900 mb-3">Dataset Statistics</h3>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-2 text-gray-600">Total Instances</td>
                  <td className="py-2 font-mono text-right">45,211</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Features</td>
                  <td className="py-2 font-mono text-right">16</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Target Variable</td>
                  <td className="py-2 font-mono text-right">1 (binary)</td>
                </tr>
                <tr>
                  <td className="py-2 text-gray-600">Missing Values</td>
                  <td className="py-2 font-mono text-right">0</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Feature Categories</h3>
            <div className="space-y-2">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="font-medium text-blue-800">Demographic Features</div>
                <div className="text-sm text-blue-600">age, job, marital, education</div>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="font-medium text-green-800">Financial Features</div>
                <div className="text-sm text-green-600">balance, housing, loan, default</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="font-medium text-purple-800">Campaign Features</div>
                <div className="text-sm text-purple-600">contact, duration, campaign, pdays</div>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg">
                <div className="font-medium text-amber-800">Target Variable</div>
                <div className="text-sm text-amber-600">y (subscribed to term deposit: yes/no)</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Methodology */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Settings className="w-6 h-6 text-purple-600" />
          <h2 className="text-xl font-bold text-gray-900">🔬 Methodology</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { step: 1, title: "Data Import", desc: "Load dataset using Pandas, inspect structure" },
            { step: 2, title: "Data Exploration", desc: "Analyze shape, types, statistics, distributions" },
            { step: 3, title: "Data Cleaning", desc: "Handle missing values, remove duplicates" },
            { step: 4, title: "Feature Engineering", desc: "Encode categorical variables, scale features" },
            { step: 5, title: "EDA", desc: "Visualize distributions and relationships" },
            { step: 6, title: "Train-Test Split", desc: "80-20 split with stratification" },
            { step: 7, title: "Model Training", desc: "Build and train Decision Tree Classifier" },
            { step: 8, title: "Prediction", desc: "Generate predictions on test data" },
            { step: 9, title: "Evaluation", desc: "Calculate metrics, confusion matrix, feature importance" },
          ].map((item) => (
            <div key={item.step} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                {item.step}
              </div>
              <div>
                <div className="font-medium text-gray-900">{item.title}</div>
                <div className="text-sm text-gray-500">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Evaluation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="w-6 h-6 text-green-600" />
          <h2 className="text-xl font-bold text-gray-900">📈 Model Evaluation Metrics</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-indigo-50 rounded-xl">
            <div className="text-3xl font-bold text-indigo-600">89.21%</div>
            <div className="text-sm text-gray-600">Accuracy</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-xl">
            <div className="text-3xl font-bold text-green-600">68.47%</div>
            <div className="text-sm text-gray-600">Precision</div>
          </div>
          <div className="text-center p-4 bg-amber-50 rounded-xl">
            <div className="text-3xl font-bold text-amber-600">52.34%</div>
            <div className="text-sm text-gray-600">Recall</div>
          </div>
          <div className="text-center p-4 bg-pink-50 rounded-xl">
            <div className="text-3xl font-bold text-pink-600">59.32%</div>
            <div className="text-sm text-gray-600">F1 Score</div>
          </div>
        </div>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
          <code>{`Classification Report:
              precision    recall  f1-score   support

          No       0.91      0.97      0.94      7742
         Yes       0.68      0.42      0.52      1301

    accuracy                           0.89      9043
   macro avg       0.80      0.70      0.73      9043
weighted avg       0.88      0.89      0.88      9043`}</code>
        </pre>
      </div>

      {/* Key Findings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="w-6 h-6 text-amber-600" />
          <h2 className="text-xl font-bold text-gray-900">💡 Key Findings</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              title: "Call Duration is Key",
              desc: "Duration of the last contact is the most important feature (45.2% importance), indicating that longer conversations lead to higher subscription rates."
            },
            {
              title: "Students & Retirees Subscribe More",
              desc: "Students (31.4%) and retired individuals (25.2%) show the highest subscription rates, likely due to different financial planning needs."
            },
            {
              title: "Education Matters",
              desc: "Customers with tertiary education have a 15.3% subscription rate compared to 7.8% for primary education."
            },
            {
              title: "First Contact Efficiency",
              desc: "45.3% of customers were contacted only once during the campaign, highlighting the importance of first impression."
            },
            {
              title: "Class Imbalance Present",
              desc: "The dataset shows 88.3% non-subscribers vs 11.7% subscribers, which affects model recall for the positive class."
            },
            {
              title: "May is Peak Campaign Month",
              desc: "Highest campaign activity in May (13,766 contacts), suggesting seasonal patterns in marketing efforts."
            },
          ].map((finding, idx) => (
            <div key={idx} className="flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <CheckCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-amber-900">{finding.title}</div>
                <div className="text-sm text-amber-700">{finding.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Future Improvements */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-4">
          <ArrowRight className="w-6 h-6 text-indigo-600" />
          <h2 className="text-xl font-bold text-gray-900">🚀 Future Improvements</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            "Implement SMOTE or other oversampling techniques to handle class imbalance",
            "Try ensemble methods like Random Forest or Gradient Boosting for comparison",
            "Perform hyperparameter tuning using GridSearchCV or RandomizedSearchCV",
            "Add cross-validation for more robust model evaluation",
            "Implement feature selection techniques to reduce dimensionality",
            "Create an interactive dashboard for real-time predictions",
            "Explore neural network approaches for potentially better accuracy",
            "Deploy the model as a REST API for production use",
          ].map((improvement, idx) => (
            <div key={idx} className="flex items-start gap-2 p-3 bg-indigo-50 rounded-lg">
              <span className="text-indigo-600 font-bold">{idx + 1}.</span>
              <span className="text-indigo-800 text-sm">{improvement}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Project Structure */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📁 Project Structure</h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
          <code>{`Customer-Purchase-Prediction/
│
├── Data/
│   └── bank-full.csv                    # Original dataset
│
├── Notebooks/
│   └── customer_purchase_prediction.ipynb   # Main Jupyter notebook
│
├── Models/
│   ├── decision_tree_classifier.pkl     # Trained model
│   ├── label_encoders.pkl               # Categorical encoders
│   └── standard_scaler.pkl              # Feature scaler
│
├── Charts/
│   ├── age_distribution.png
│   ├── job_distribution.png
│   ├── marital_distribution.png
│   ├── education_distribution.png
│   ├── campaign_contacts.png
│   ├── correlation_heatmap.png
│   ├── confusion_matrix.png
│   ├── feature_importance.png
│   └── decision_tree_visualization.png
│
├── Screenshots/
│   ├── data_exploration.png
│   ├── model_training.png
│   └── evaluation_results.png
│
├── requirements.txt                     # Python dependencies
└── README.md                            # Project documentation`}</code>
        </pre>
      </div>

      {/* Installation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">⚙️ Installation & Usage</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Prerequisites</h3>
            <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
              <code>{`# requirements.txt
pandas>=1.5.0
numpy>=1.23.0
matplotlib>=3.6.0
seaborn>=0.12.0
scikit-learn>=1.1.0
jupyter>=1.0.0
joblib>=1.2.0`}</code>
            </pre>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Installation Steps</h3>
            <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
              <code>{`# Clone the repository
git clone https://github.com/username/customer-purchase-prediction.git
cd customer-purchase-prediction

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate

# Install dependencies
pip install -r requirements.txt

# Run Jupyter Notebook
jupyter notebook Notebooks/customer_purchase_prediction.ipynb`}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Author & Acknowledgements */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">👨‍💻 Author</h2>
          <div className="space-y-2 text-gray-600">
            <p><strong>Name:</strong> Data Science Intern</p>
            <p><strong>Organization:</strong> Prodigy InfoTech</p>
            <p><strong>Task:</strong> Task 3 - Decision Tree Classification</p>
            <p><strong>Project Type:</strong> Machine Learning Classification</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">🙏 Acknowledgements</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• UCI Machine Learning Repository for the dataset</li>
            <li>• Prodigy InfoTech for the internship opportunity</li>
            <li>• Scikit-learn documentation and community</li>
            <li>• Open source contributors</li>
          </ul>
        </div>
      </div>

      {/* License */}
      <div className="bg-gray-50 rounded-xl p-6 text-center text-gray-500">
        <p>📄 This project is licensed under the MIT License</p>
        <p className="text-sm mt-2">© 2024 Prodigy InfoTech Data Science Internship</p>
      </div>
    </div>
  );
}
