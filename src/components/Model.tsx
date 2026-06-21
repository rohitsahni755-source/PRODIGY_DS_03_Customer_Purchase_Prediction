import { TreeDeciduous, Split, Layers, Settings, Cpu, Save } from 'lucide-react';
import { PredictionDemo } from './PredictionDemo';

export function Model() {
  return (
    <div className="space-y-8">
      {/* Decision Tree Overview */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-8 text-white">
        <div className="flex items-start gap-6">
          <div className="bg-white/20 p-4 rounded-xl">
            <TreeDeciduous className="w-12 h-12" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Decision Tree Classifier</h2>
            <p className="text-green-100 max-w-2xl">
              A decision tree is a supervised machine learning algorithm used for classification. 
              It creates a tree-like model of decisions based on feature values, making it highly 
              interpretable and effective for understanding customer purchase patterns.
            </p>
          </div>
        </div>
      </div>

      {/* How Decision Trees Work */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-100 p-2 rounded-lg">
            <Split className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">How Decision Trees Work</h3>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-600 flex-shrink-0">1</div>
              <div>
                <h4 className="font-semibold text-gray-900">Root Node Selection</h4>
                <p className="text-sm text-gray-600">The algorithm selects the best feature to split the data at the root using criteria like Gini impurity or Information Gain.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-600 flex-shrink-0">2</div>
              <div>
                <h4 className="font-semibold text-gray-900">Recursive Splitting</h4>
                <p className="text-sm text-gray-600">The process recursively splits data into subsets based on feature values, creating internal nodes.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-600 flex-shrink-0">3</div>
              <div>
                <h4 className="font-semibold text-gray-900">Leaf Node Creation</h4>
                <p className="text-sm text-gray-600">Splitting continues until stopping criteria are met, creating leaf nodes that contain class predictions.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center font-bold text-indigo-600 flex-shrink-0">4</div>
              <div>
                <h4 className="font-semibold text-gray-900">Prediction</h4>
                <p className="text-sm text-gray-600">New samples traverse the tree from root to leaf, and the majority class at the leaf determines the prediction.</p>
              </div>
            </div>
          </div>
          
          {/* Visual Tree Representation */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h4 className="font-semibold text-gray-900 mb-4 text-center">Simplified Tree Visualization</h4>
            <div className="flex flex-col items-center">
              {/* Root */}
              <div className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium text-sm">
                duration &gt; 319?
              </div>
              <div className="w-px h-6 bg-gray-300"></div>
              <div className="flex items-center gap-8">
                <div className="text-sm text-green-600 font-medium">Yes</div>
                <div className="text-sm text-red-600 font-medium">No</div>
              </div>
              <div className="flex">
                <div className="w-24 h-px bg-gray-300"></div>
                <div className="w-24 h-px bg-gray-300"></div>
              </div>
              <div className="flex gap-8">
                <div className="w-px h-6 bg-gray-300"></div>
                <div className="w-px h-6 bg-gray-300"></div>
              </div>
              {/* Level 2 */}
              <div className="flex gap-4">
                <div className="bg-purple-600 text-white px-3 py-1.5 rounded-lg font-medium text-xs">
                  balance &gt; 1000?
                </div>
                <div className="bg-purple-600 text-white px-3 py-1.5 rounded-lg font-medium text-xs">
                  campaign &lt;= 3?
                </div>
              </div>
              <div className="flex gap-4 mt-4">
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="w-px h-4 bg-gray-300"></div>
                <div className="w-px h-4 bg-gray-300"></div>
              </div>
              {/* Leaf nodes */}
              <div className="flex gap-3 mt-2">
                <div className="bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">Yes</div>
                <div className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">No</div>
                <div className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">No</div>
                <div className="bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">Yes</div>
              </div>
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">
              Simplified representation of decision paths for term deposit subscription
            </p>
          </div>
        </div>
      </div>

      {/* Model Parameters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Settings className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Model Parameters</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500">criterion</div>
            <div className="font-mono font-semibold text-indigo-600">'gini'</div>
            <div className="text-xs text-gray-400 mt-1">Function to measure quality of split</div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500">max_depth</div>
            <div className="font-mono font-semibold text-indigo-600">10</div>
            <div className="text-xs text-gray-400 mt-1">Maximum depth of the tree</div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500">min_samples_split</div>
            <div className="font-mono font-semibold text-indigo-600">20</div>
            <div className="text-xs text-gray-400 mt-1">Min samples required to split</div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500">min_samples_leaf</div>
            <div className="font-mono font-semibold text-indigo-600">10</div>
            <div className="text-xs text-gray-400 mt-1">Min samples in leaf node</div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500">random_state</div>
            <div className="font-mono font-semibold text-indigo-600">42</div>
            <div className="text-xs text-gray-400 mt-1">Seed for reproducibility</div>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="text-sm text-gray-500">splitter</div>
            <div className="font-mono font-semibold text-indigo-600">'best'</div>
            <div className="text-xs text-gray-400 mt-1">Strategy to choose split</div>
          </div>
        </div>
      </div>

      {/* Train-Test Split */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Layers className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Train-Test Split</h3>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-blue-600">Training Set</span>
                  <span>80%</span>
                </div>
                <div className="h-8 bg-blue-500 rounded-l-lg flex items-center justify-center text-white font-medium">
                  36,168 samples
                </div>
              </div>
              <div className="w-1/4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-amber-600">Test Set</span>
                  <span>20%</span>
                </div>
                <div className="h-8 bg-amber-500 rounded-r-lg flex items-center justify-center text-white font-medium text-sm">
                  9,043
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Split Configuration</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• <code className="bg-gray-100 px-1">test_size=0.2</code> - 20% reserved for testing</li>
                <li>• <code className="bg-gray-100 px-1">random_state=42</code> - Reproducible results</li>
                <li>• <code className="bg-gray-100 px-1">stratify=y</code> - Maintains class distribution</li>
              </ul>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-3">Python Code</h4>
            <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
              <code>{`from sklearn.model_selection import train_test_split

# Split features and target
X = df_encoded.drop('y_encoded', axis=1)
y = df_encoded['y_encoded']

# Perform train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, 
    test_size=0.2, 
    random_state=42,
    stratify=y
)

print(f"Training set size: {len(X_train)}")
print(f"Test set size: {len(X_test)}")`}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Model Training */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-amber-100 p-2 rounded-lg">
            <Cpu className="w-6 h-6 text-amber-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Model Training & Prediction</h3>
        </div>
        
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
          <code>{`from sklearn.tree import DecisionTreeClassifier

# Initialize the Decision Tree Classifier
dt_classifier = DecisionTreeClassifier(
    criterion='gini',
    max_depth=10,
    min_samples_split=20,
    min_samples_leaf=10,
    random_state=42
)

# Train the model
print("Training the Decision Tree Classifier...")
dt_classifier.fit(X_train, y_train)
print("Model training complete!")

# Generate predictions
y_pred_train = dt_classifier.predict(X_train)
y_pred_test = dt_classifier.predict(X_test)

# Get probability predictions
y_prob_test = dt_classifier.predict_proba(X_test)[:, 1]

print(f"Training samples: {len(X_train)}")
print(f"Test samples: {len(X_test)}")
print(f"Number of features: {X_train.shape[1]}")`}</code>
        </pre>
        
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">✓</div>
            <div className="font-medium text-green-800">Model Trained</div>
            <div className="text-xs text-gray-500">Successfully fitted</div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">36,168</div>
            <div className="font-medium text-blue-800">Training Samples</div>
            <div className="text-xs text-gray-500">Used for learning</div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">16</div>
            <div className="font-medium text-purple-800">Features Used</div>
            <div className="text-xs text-gray-500">After encoding</div>
          </div>
        </div>
      </div>

      {/* Save Model */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-indigo-100 p-2 rounded-lg">
            <Save className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Save Trained Model</h3>
        </div>
        
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
          <code>{`import joblib
import os

# Create Models directory if it doesn't exist
os.makedirs('Models', exist_ok=True)

# Save the trained model
model_path = 'Models/decision_tree_classifier.pkl'
joblib.dump(dt_classifier, model_path)
print(f"Model saved to: {model_path}")

# Save the label encoders for future predictions
encoders_path = 'Models/label_encoders.pkl'
joblib.dump(label_encoders, encoders_path)
print(f"Encoders saved to: {encoders_path}")

# Save the scaler
scaler_path = 'Models/standard_scaler.pkl'
joblib.dump(scaler, scaler_path)
print(f"Scaler saved to: {scaler_path}")

# Load model example
# loaded_model = joblib.load('Models/decision_tree_classifier.pkl')
# predictions = loaded_model.predict(new_data)`}</code>
        </pre>
        
        <div className="mt-4 bg-indigo-50 border border-indigo-200 rounded-lg p-4">
          <h4 className="font-medium text-indigo-900 mb-2">📁 Models Folder Structure</h4>
          <pre className="text-sm text-indigo-700">
{`Models/
├── decision_tree_classifier.pkl  # Trained model
├── label_encoders.pkl            # Categorical encoders
└── standard_scaler.pkl           # Feature scaler`}
          </pre>
        </div>
      </div>

      {/* Tree Visualization Code */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Visualize Decision Tree</h3>
        
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
          <code>{`from sklearn.tree import plot_tree
import matplotlib.pyplot as plt

# Create figure for tree visualization
fig, ax = plt.subplots(figsize=(20, 12))

# Plot the decision tree
plot_tree(
    dt_classifier,
    feature_names=X.columns,
    class_names=['No', 'Yes'],
    filled=True,
    rounded=True,
    ax=ax,
    max_depth=4,  # Limit depth for readability
    fontsize=10
)

plt.title('Decision Tree Classifier - Customer Purchase Prediction', 
          fontsize=16, fontweight='bold')
plt.tight_layout()

# Save the visualization
plt.savefig('Charts/decision_tree_visualization.png', dpi=300, bbox_inches='tight')
plt.savefig('Screenshots/decision_tree.png', dpi=150)
print("Decision tree visualization saved!")

# Alternative: Export as text rules
from sklearn.tree import export_text
tree_rules = export_text(dt_classifier, feature_names=list(X.columns))
print("\\nDecision Tree Rules (first 50 lines):")
print('\\n'.join(tree_rules.split('\\n')[:50]))`}</code>
        </pre>
      </div>

      {/* Interactive Prediction Demo */}
      <PredictionDemo />
    </div>
  );
}
