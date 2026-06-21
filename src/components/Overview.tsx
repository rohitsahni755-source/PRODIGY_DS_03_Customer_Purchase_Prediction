import { Target, Database, GitBranch, CheckCircle, BarChart3, FileText } from 'lucide-react';

export function Overview() {
  const objectives = [
    "Build a decision tree classifier to predict customer term deposit subscription",
    "Perform comprehensive data exploration and preprocessing",
    "Create insightful visualizations for data understanding",
    "Evaluate model performance using multiple metrics",
    "Identify key features influencing purchase decisions"
  ];

  const techStack = [
    { name: "Python", icon: "🐍", desc: "Core programming language" },
    { name: "Pandas", icon: "🐼", desc: "Data manipulation & analysis" },
    { name: "NumPy", icon: "🔢", desc: "Numerical computing" },
    { name: "Matplotlib", icon: "📊", desc: "Static visualizations" },
    { name: "Seaborn", icon: "📈", desc: "Statistical graphics" },
    { name: "Scikit-learn", icon: "🤖", desc: "Machine learning library" },
  ];

  const workflow = [
    { step: 1, title: "Data Import", desc: "Load and inspect the Bank Marketing dataset" },
    { step: 2, title: "Data Cleaning", desc: "Handle missing values, duplicates, and encoding" },
    { step: 3, title: "EDA", desc: "Exploratory data analysis with visualizations" },
    { step: 4, title: "Preprocessing", desc: "Feature scaling and train-test split" },
    { step: 5, title: "Model Training", desc: "Build and train Decision Tree Classifier" },
    { step: 6, title: "Evaluation", desc: "Assess model performance with metrics" },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white">
        <div className="flex items-start justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-sm mb-4">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Prodigy InfoTech Data Science Internship
            </div>
            <h2 className="text-3xl font-bold mb-4">Customer Purchase Prediction using Decision Tree Classification</h2>
            <p className="text-indigo-100 text-lg leading-relaxed">
              A comprehensive machine learning project to predict whether a customer will subscribe to a term deposit 
              based on demographic and behavioral data from the UCI Bank Marketing dataset.
            </p>
          </div>
          <div className="hidden lg:block">
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
              <div className="text-center">
                <div className="text-5xl font-bold">89.2%</div>
                <div className="text-indigo-200 mt-1">Model Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Objectives */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-indigo-100 p-2 rounded-lg">
            <Target className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Project Objectives</h3>
        </div>
        <div className="grid gap-3">
          {objectives.map((obj, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{obj}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Dataset Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Database className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Dataset Information</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Bank Marketing Dataset</h4>
            <p className="text-gray-600 mb-4">
              The dataset is from UCI Machine Learning Repository, containing direct marketing campaigns 
              of a Portuguese banking institution. The classification goal is to predict if a client 
              will subscribe to a term deposit.
            </p>
            <div className="flex gap-3">
              <div className="bg-blue-50 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">45,211</div>
                <div className="text-sm text-gray-600">Instances</div>
              </div>
              <div className="bg-purple-50 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">17</div>
                <div className="text-sm text-gray-600">Features</div>
              </div>
              <div className="bg-green-50 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold text-green-600">Binary</div>
                <div className="text-sm text-gray-600">Target</div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-3">Target Variable Distribution</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">No Subscription</span>
                  <span className="font-medium">88.3%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-red-400 rounded-full" style={{ width: '88.3%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Subscribed</span>
                  <span className="font-medium">11.7%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-400 rounded-full" style={{ width: '11.7%' }}></div>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Note: The dataset is imbalanced with majority class being non-subscribers.
            </p>
          </div>
        </div>
      </div>

      {/* Project Workflow */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-100 p-2 rounded-lg">
            <GitBranch className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Project Workflow</h3>
        </div>
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {workflow.map((item, idx) => (
            <div key={idx} className="relative">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 h-full border border-indigo-100">
                <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold mb-3">
                  {item.step}
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
              {idx < workflow.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-2 transform -translate-y-1/2 text-indigo-300 z-10">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-100 p-2 rounded-lg">
            <BarChart3 className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Tools & Technologies</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techStack.map((tech, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl p-4 text-center hover:bg-gray-100 transition-colors">
              <div className="text-3xl mb-2">{tech.icon}</div>
              <div className="font-semibold text-gray-900">{tech.name}</div>
              <div className="text-xs text-gray-500 mt-1">{tech.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Python Code Sample */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-yellow-100 p-2 rounded-lg">
            <FileText className="w-6 h-6 text-yellow-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Quick Start Code</h3>
        </div>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
          <code>{`# Import required libraries
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, classification_report

# Load the dataset
df = pd.read_csv('bank-full.csv', sep=';')

# Display basic information
print(f"Dataset Shape: {df.shape}")
print(df.info())

# Preprocessing and model training
X = df.drop('y', axis=1)
y = df['y'].map({'yes': 1, 'no': 0})

X_train, X_test, y_train, y_test = train_test_split(
    X_encoded, y, test_size=0.2, random_state=42
)

# Build Decision Tree Classifier
dt_classifier = DecisionTreeClassifier(
    max_depth=10,
    min_samples_split=20,
    random_state=42
)

dt_classifier.fit(X_train, y_train)
predictions = dt_classifier.predict(X_test)

# Evaluate model
print(f"Accuracy: {accuracy_score(y_test, predictions):.4f}")`}</code>
        </pre>
      </div>
    </div>
  );
}
