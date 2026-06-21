import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { confusionMatrix, classificationReport, featureImportance, modelMetrics } from '../data/bankData';
import { Target, Award, TrendingUp, Zap, BarChart3 } from 'lucide-react';

export function Evaluation() {
  const metricsData = [
    { name: 'Accuracy', value: modelMetrics.accuracy * 100, color: '#6366f1' },
    { name: 'Precision', value: modelMetrics.precision * 100, color: '#22c55e' },
    { name: 'Recall', value: modelMetrics.recall * 100, color: '#f59e0b' },
    { name: 'F1 Score', value: modelMetrics.f1Score * 100, color: '#ec4899' },
  ];

  const radarData = [
    { metric: 'Accuracy', A: 89 },
    { metric: 'Precision', A: 68 },
    { metric: 'Recall', A: 52 },
    { metric: 'F1 Score', A: 59 },
    { metric: 'ROC AUC', A: 76 },
  ];

  return (
    <div className="space-y-8">
      {/* Metrics Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{(modelMetrics.accuracy * 100).toFixed(1)}%</span>
          </div>
          <div className="font-medium">Accuracy</div>
          <div className="text-indigo-200 text-sm">Overall correct predictions</div>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{(modelMetrics.precision * 100).toFixed(1)}%</span>
          </div>
          <div className="font-medium">Precision</div>
          <div className="text-green-200 text-sm">True positives / Predicted positives</div>
        </div>
        
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{(modelMetrics.recall * 100).toFixed(1)}%</span>
          </div>
          <div className="font-medium">Recall</div>
          <div className="text-amber-200 text-sm">True positives / Actual positives</div>
        </div>
        
        <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Zap className="w-8 h-8 opacity-80" />
            <span className="text-3xl font-bold">{(modelMetrics.f1Score * 100).toFixed(1)}%</span>
          </div>
          <div className="font-medium">F1 Score</div>
          <div className="text-pink-200 text-sm">Harmonic mean of P & R</div>
        </div>
      </div>

      {/* Confusion Matrix */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Confusion Matrix</h3>
        
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="flex justify-center">
            <div className="relative">
              {/* Labels */}
              <div className="absolute -left-24 top-1/2 -translate-y-1/2 -rotate-90 text-gray-600 font-medium whitespace-nowrap">
                Actual Values
              </div>
              <div className="absolute left-1/2 -bottom-8 -translate-x-1/2 text-gray-600 font-medium">
                Predicted Values
              </div>
              
              {/* Matrix */}
              <div className="grid grid-cols-2 gap-2 ml-16">
                <div className="text-center text-sm text-gray-500 mb-2"></div>
                <div className="text-center text-sm text-gray-500 mb-2 col-span-2 grid grid-cols-2 gap-2">
                  <div>Predicted: No</div>
                  <div>Predicted: Yes</div>
                </div>
              </div>
              <div className="flex gap-2 ml-16">
                <div className="flex flex-col justify-center gap-2 mr-2 text-sm text-gray-500">
                  <div className="h-24 flex items-center">Actual: No</div>
                  <div className="h-24 flex items-center">Actual: Yes</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {/* TN */}
                  <div className="w-24 h-24 bg-green-500 rounded-lg flex flex-col items-center justify-center text-white">
                    <div className="text-2xl font-bold">{confusionMatrix.trueNegative}</div>
                    <div className="text-xs opacity-80">TN</div>
                  </div>
                  {/* FP */}
                  <div className="w-24 h-24 bg-red-400 rounded-lg flex flex-col items-center justify-center text-white">
                    <div className="text-2xl font-bold">{confusionMatrix.falsePositive}</div>
                    <div className="text-xs opacity-80">FP</div>
                  </div>
                  {/* FN */}
                  <div className="w-24 h-24 bg-red-400 rounded-lg flex flex-col items-center justify-center text-white">
                    <div className="text-2xl font-bold">{confusionMatrix.falseNegative}</div>
                    <div className="text-xs opacity-80">FN</div>
                  </div>
                  {/* TP */}
                  <div className="w-24 h-24 bg-green-500 rounded-lg flex flex-col items-center justify-center text-white">
                    <div className="text-2xl font-bold">{confusionMatrix.truePositive}</div>
                    <div className="text-xs opacity-80">TP</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Matrix Interpretation</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <div>
                  <div className="font-medium text-green-800">True Negative (TN): {confusionMatrix.trueNegative}</div>
                  <div className="text-sm text-green-600">Correctly predicted non-subscribers</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <div>
                  <div className="font-medium text-green-800">True Positive (TP): {confusionMatrix.truePositive}</div>
                  <div className="text-sm text-green-600">Correctly predicted subscribers</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                <div className="w-4 h-4 bg-red-400 rounded"></div>
                <div>
                  <div className="font-medium text-red-800">False Positive (FP): {confusionMatrix.falsePositive}</div>
                  <div className="text-sm text-red-600">Non-subscribers predicted as subscribers</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                <div className="w-4 h-4 bg-red-400 rounded"></div>
                <div>
                  <div className="font-medium text-red-800">False Negative (FN): {confusionMatrix.falseNegative}</div>
                  <div className="text-sm text-red-600">Subscribers predicted as non-subscribers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Classification Report */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Classification Report</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Class</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Precision</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Recall</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">F1-Score</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Support</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">0 (No - Non-subscriber)</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.class0.precision.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.class0.recall.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.class0.f1Score.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.class0.support.toLocaleString()}</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">1 (Yes - Subscriber)</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.class1.precision.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.class1.recall.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.class1.f1Score.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.class1.support.toLocaleString()}</td>
              </tr>
              <tr className="bg-gray-50 font-medium">
                <td className="px-4 py-3">Accuracy</td>
                <td className="px-4 py-3 text-right" colSpan={2}></td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.accuracy.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{(classificationReport.class0.support + classificationReport.class1.support).toLocaleString()}</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Macro Avg</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.macroAvg.precision.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.macroAvg.recall.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.macroAvg.f1Score.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{(classificationReport.class0.support + classificationReport.class1.support).toLocaleString()}</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">Weighted Avg</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.weightedAvg.precision.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.weightedAvg.recall.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{classificationReport.weightedAvg.f1Score.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-mono">{(classificationReport.class0.support + classificationReport.class1.support).toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-800">
            <strong>Note:</strong> The model shows higher precision (0.91) for the majority class (No) but lower recall (0.42) for the minority class (Yes). 
            This is expected due to class imbalance in the dataset.
          </p>
        </div>
      </div>

      {/* Metrics Visualization */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Performance Metrics Comparison</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metricsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} unit="%" />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={80} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {metricsData.map((entry, index) => (
                    <Bar key={`cell-${index}`} dataKey="value" fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Model Performance Radar</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar
                  name="Performance"
                  dataKey="A"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.5}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Feature Importance */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-100 p-2 rounded-lg">
            <BarChart3 className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Feature Importance</h3>
            <p className="text-gray-500 text-sm">Most influential features for predicting customer purchase decisions</p>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureImportance.slice(0, 10)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" domain={[0, 0.5]} tick={{ fontSize: 12 }} />
                <YAxis dataKey="feature" type="category" tick={{ fontSize: 11 }} width={120} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                <Bar dataKey="importance" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Key Findings</h4>
            <div className="space-y-3">
              {featureImportance.slice(0, 5).map((item, idx) => (
                <div key={item.feature} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center font-bold text-purple-600 text-sm">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{item.feature}</span>
                      <span className="text-sm font-mono text-purple-600">{(item.importance * 100).toFixed(1)}%</span>
                    </div>
                    <div className="text-sm text-gray-500">{item.description}</div>
                    <div className="mt-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-purple-400 rounded-full"
                        style={{ width: `${(item.importance / featureImportance[0].importance) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <p className="text-sm text-purple-800">
                <strong>Insight:</strong> Call duration is by far the most important feature (45.2%), suggesting that longer conversations 
                correlate strongly with subscription likelihood. This indicates the importance of quality customer engagement.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Evaluation Code */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Model Evaluation Code</h3>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm max-h-96">
          <code>{`from sklearn.metrics import (
    accuracy_score, 
    precision_score, 
    recall_score, 
    f1_score,
    confusion_matrix,
    classification_report,
    roc_auc_score
)
import matplotlib.pyplot as plt
import seaborn as sns

# Calculate metrics
accuracy = accuracy_score(y_test, y_pred_test)
precision = precision_score(y_test, y_pred_test)
recall = recall_score(y_test, y_pred_test)
f1 = f1_score(y_test, y_pred_test)
roc_auc = roc_auc_score(y_test, y_prob_test)

print("=" * 50)
print("MODEL EVALUATION METRICS")
print("=" * 50)
print(f"Accuracy:  {accuracy:.4f}")
print(f"Precision: {precision:.4f}")
print(f"Recall:    {recall:.4f}")
print(f"F1 Score:  {f1:.4f}")
print(f"ROC AUC:   {roc_auc:.4f}")

# Confusion Matrix
cm = confusion_matrix(y_test, y_pred_test)
print("\\nConfusion Matrix:")
print(cm)

# Classification Report
print("\\nClassification Report:")
print(classification_report(y_test, y_pred_test, target_names=['No', 'Yes']))

# Plot Confusion Matrix
fig, ax = plt.subplots(figsize=(8, 6))
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', ax=ax,
            xticklabels=['Predicted: No', 'Predicted: Yes'],
            yticklabels=['Actual: No', 'Actual: Yes'])
ax.set_title('Confusion Matrix', fontsize=14, fontweight='bold')
plt.tight_layout()
plt.savefig('Charts/confusion_matrix.png', dpi=300)

# Feature Importance
importances = dt_classifier.feature_importances_
feature_importance_df = pd.DataFrame({
    'Feature': X.columns,
    'Importance': importances
}).sort_values('Importance', ascending=False)

print("\\nTop 10 Feature Importances:")
print(feature_importance_df.head(10))

# Plot Feature Importance
fig, ax = plt.subplots(figsize=(10, 8))
top_features = feature_importance_df.head(10)
sns.barplot(x='Importance', y='Feature', data=top_features, ax=ax)
ax.set_title('Top 10 Feature Importances', fontsize=14, fontweight='bold')
plt.tight_layout()
plt.savefig('Charts/feature_importance.png', dpi=300)

print("\\nCharts saved to Charts folder!")`}</code>
        </pre>
      </div>
    </div>
  );
}
