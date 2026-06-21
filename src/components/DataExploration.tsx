import { Table, Hash, FileSpreadsheet, Search, AlertCircle } from 'lucide-react';
import { sampleData, columnInfo, numericalSummary, datasetStats } from '../data/bankData';

export function DataExploration() {
  return (
    <div className="space-y-8">
      {/* Dataset Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-lg">
            <FileSpreadsheet className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Dataset Shape & Information</h3>
        </div>
        
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
            <div className="text-3xl font-bold">{datasetStats.totalRows.toLocaleString()}</div>
            <div className="text-blue-100">Total Rows</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white">
            <div className="text-3xl font-bold">{datasetStats.totalColumns}</div>
            <div className="text-purple-100">Total Columns</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
            <div className="text-3xl font-bold">{datasetStats.missingValues}</div>
            <div className="text-green-100">Missing Values</div>
          </div>
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl p-4 text-white">
            <div className="text-3xl font-bold">{datasetStats.duplicates}</div>
            <div className="text-amber-100">Duplicates</div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-semibold text-gray-900 mb-2">Python Code: Loading Dataset</h4>
          <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
            <code>{`import pandas as pd

# Load the dataset
df = pd.read_csv('bank-full.csv', sep=';')

# Display shape
print(f"Dataset Shape: {df.shape}")
# Output: Dataset Shape: (45211, 17)

# Check data types
print(df.dtypes)

# Check for missing values
print(df.isnull().sum())

# Check for duplicates
print(f"Duplicate rows: {df.duplicated().sum()}")`}</code>
          </pre>
        </div>
      </div>

      {/* Column Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-indigo-100 p-2 rounded-lg">
            <Hash className="w-6 h-6 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Column Information (df.info())</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left font-semibold text-gray-700">#</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Column Name</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Data Type</th>
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {columnInfo.map((col, idx) => (
                <tr key={col.name} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-500">{idx}</td>
                  <td className="px-4 py-3 font-mono text-indigo-600">{col.name}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      col.type === 'numeric' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {col.type === 'numeric' ? 'int64/float64' : 'object'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{col.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Search className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Summary Statistics (df.describe())</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left font-semibold text-gray-700">Column</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Min</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Max</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Mean</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Std</th>
                <th className="px-4 py-3 text-right font-semibold text-gray-700">Median</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {Object.entries(numericalSummary).map(([col, stats]) => (
                <tr key={col} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-indigo-600">{col}</td>
                  <td className="px-4 py-3 text-right font-mono">{stats.min.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-mono">{stats.max.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right font-mono">{stats.mean.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right font-mono">{stats.std.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right font-mono">{stats.median.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Class Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-amber-100 p-2 rounded-lg">
            <AlertCircle className="w-6 h-6 text-amber-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Target Variable Distribution</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Class Imbalance Analysis</h4>
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-red-800">No (Not Subscribed)</span>
                  <span className="font-bold text-red-600">{datasetStats.negativeClass.toLocaleString()}</span>
                </div>
                <div className="h-4 bg-red-200 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 rounded-full" style={{ width: `${datasetStats.negativePercentage}%` }}></div>
                </div>
                <div className="text-sm text-red-600 mt-1">{datasetStats.negativePercentage}% of total</div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-green-800">Yes (Subscribed)</span>
                  <span className="font-bold text-green-600">{datasetStats.positiveClass.toLocaleString()}</span>
                </div>
                <div className="h-4 bg-green-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: `${datasetStats.positivePercentage}%` }}></div>
                </div>
                <div className="text-sm text-green-600 mt-1">{datasetStats.positivePercentage}% of total</div>
              </div>
            </div>
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">
                <strong>Note:</strong> The dataset shows significant class imbalance with approximately 7.5:1 ratio. 
                This needs to be considered during model training and evaluation.
              </p>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-3">Python Code: Class Distribution</h4>
            <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
              <code>{`# Check target distribution
print(df['y'].value_counts())

# Output:
# no     39922
# yes     5289
# Name: y, dtype: int64

# Percentage distribution
print(df['y'].value_counts(normalize=True) * 100)

# Output:
# no     88.3%
# yes    11.7%`}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Sample Data */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-green-100 p-2 rounded-lg">
            <Table className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Sample Data (df.head())</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-3 py-2 text-left font-semibold text-gray-700">age</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">job</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">marital</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">education</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">default</th>
                <th className="px-3 py-2 text-right font-semibold text-gray-700">balance</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">housing</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">loan</th>
                <th className="px-3 py-2 text-right font-semibold text-gray-700">duration</th>
                <th className="px-3 py-2 text-right font-semibold text-gray-700">campaign</th>
                <th className="px-3 py-2 text-left font-semibold text-gray-700">y</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sampleData.slice(0, 10).map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-3 py-2 font-mono">{row.age}</td>
                  <td className="px-3 py-2">{row.job}</td>
                  <td className="px-3 py-2">{row.marital}</td>
                  <td className="px-3 py-2">{row.education}</td>
                  <td className="px-3 py-2">{row.default}</td>
                  <td className="px-3 py-2 text-right font-mono">{row.balance}</td>
                  <td className="px-3 py-2">{row.housing}</td>
                  <td className="px-3 py-2">{row.loan}</td>
                  <td className="px-3 py-2 text-right font-mono">{row.duration}</td>
                  <td className="px-3 py-2 text-right font-mono">{row.campaign}</td>
                  <td className="px-3 py-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      row.y === 'yes' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {row.y}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Data Cleaning Code */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Data Cleaning & Preprocessing</h3>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
          <code>{`# Data Cleaning and Preprocessing

# 1. Check for missing values
print("Missing values per column:")
print(df.isnull().sum())

# 2. Check for duplicates
duplicates = df.duplicated().sum()
print(f"Number of duplicate rows: {duplicates}")

# 3. Remove duplicates if any
df = df.drop_duplicates()

# 4. Encode categorical variables using Label Encoding
from sklearn.preprocessing import LabelEncoder

categorical_cols = ['job', 'marital', 'education', 'default', 
                    'housing', 'loan', 'contact', 'month', 'poutcome']

label_encoders = {}
for col in categorical_cols:
    le = LabelEncoder()
    df[col + '_encoded'] = le.fit_transform(df[col])
    label_encoders[col] = le

# 5. Encode target variable
df['y_encoded'] = df['y'].map({'yes': 1, 'no': 0})

# 6. Scale numerical features
from sklearn.preprocessing import StandardScaler

numerical_cols = ['age', 'balance', 'duration', 'campaign', 'pdays', 'previous']
scaler = StandardScaler()
df[numerical_cols] = scaler.fit_transform(df[numerical_cols])

# 7. Split features and target
X = df.drop(['y', 'y_encoded'] + categorical_cols, axis=1)
y = df['y_encoded']

print(f"Feature matrix shape: {X.shape}")
print(f"Target vector shape: {y.shape}")`}</code>
        </pre>
      </div>
    </div>
  );
}
