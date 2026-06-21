import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import {
  ageDistribution,
  jobDistribution,
  maritalDistribution,
  educationDistribution,
  campaignDistribution,
  subscriptionByJob,
  subscriptionByEducation,
  monthlyContacts,
} from '../data/bankData';
import { BarChart3, Users, GraduationCap, Heart, Phone } from 'lucide-react';

const COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e'];
const CHART_COLORS = {
  primary: '#6366f1',
  secondary: '#8b5cf6',
  accent: '#22c55e',
  warning: '#f59e0b',
};

export function EDA() {
  return (
    <div className="space-y-8">
      {/* Age Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Age Distribution</h3>
            <p className="text-gray-500 text-sm">Distribution of customers by age groups</p>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                <Bar dataKey="count" fill={CHART_COLORS.primary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-3">Key Insights</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mt-1.5"></span>
                Majority of customers (60%) are aged between 26-45 years
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mt-1.5"></span>
                Working professionals form the largest customer segment
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mt-1.5"></span>
                Senior citizens (66+) represent only 4.2% of the dataset
              </li>
            </ul>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <pre className="text-xs text-gray-700 overflow-x-auto">
{`# Age distribution visualization
plt.figure(figsize=(10, 6))
sns.histplot(df['age'], bins=20, kde=True)
plt.title('Age Distribution')
plt.xlabel('Age')
plt.ylabel('Frequency')
plt.savefig('Charts/age_distribution.png')`}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Job Distribution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-100 p-2 rounded-lg">
            <BarChart3 className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Job Category Distribution</h3>
            <p className="text-gray-500 text-sm">Customer distribution by occupation type</p>
          </div>
        </div>
        
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={jobDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis dataKey="job" type="category" tick={{ fontSize: 11 }} width={100} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
              <Bar dataKey="count" fill={CHART_COLORS.secondary} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">Blue-collar</div>
            <div className="text-sm text-gray-600">Most Common (21.5%)</div>
          </div>
          <div className="bg-indigo-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-indigo-600">Management</div>
            <div className="text-sm text-gray-600">Second Most (20.9%)</div>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">Technician</div>
            <div className="text-sm text-gray-600">Third Most (16.8%)</div>
          </div>
        </div>
      </div>

      {/* Marital Status & Education */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Marital Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-pink-100 p-2 rounded-lg">
              <Heart className="w-6 h-6 text-pink-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Marital Status</h3>
              <p className="text-gray-500 text-sm">Distribution by marital status</p>
            </div>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={maritalDistribution}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, percent }) => `${name} (${((percent ?? 0) * 100).toFixed(1)}%)`}
                >
                  {maritalDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-2">
            {maritalDistribution.map((item, idx) => (
              <div key={item.status} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx] }}></span>
                  <span className="capitalize">{item.status}</span>
                </div>
                <span className="font-medium">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-green-100 p-2 rounded-lg">
              <GraduationCap className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Education Level</h3>
              <p className="text-gray-500 text-sm">Distribution by education</p>
            </div>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={educationDistribution}
                  dataKey="count"
                  nameKey="level"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, percent }) => `${name} (${((percent ?? 0) * 100).toFixed(1)}%)`}
                >
                  {educationDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-2">
            {educationDistribution.map((item, idx) => (
              <div key={item.level} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[(idx + 2) % COLORS.length] }}></span>
                  <span className="capitalize">{item.level}</span>
                </div>
                <span className="font-medium">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Campaign Contact Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-amber-100 p-2 rounded-lg">
            <Phone className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">Campaign Contact Analysis</h3>
            <p className="text-gray-500 text-sm">Number of contacts made during the campaign</p>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={campaignDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="contacts" tick={{ fontSize: 12 }} label={{ value: 'Number of Contacts', position: 'bottom', offset: -5 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
                <Bar dataKey="count" fill={CHART_COLORS.warning} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact Frequency Insights</h4>
            <div className="space-y-3">
              {campaignDistribution.map((item) => (
                <div key={item.contacts} className="flex items-center gap-3">
                  <div className="w-16 text-sm font-medium text-gray-700">{item.contacts} contact{item.contacts !== '1' ? 's' : ''}</div>
                  <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <div className="w-16 text-sm text-right text-gray-600">{item.percentage}%</div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">
                <strong>Observation:</strong> 45.3% of customers were contacted only once, suggesting first contact effectiveness is crucial.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Rate Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Subscription Rate by Demographics</h3>
        
        <div className="grid lg:grid-cols-2 gap-6">
          {/* By Job */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">By Job Type</h4>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subscriptionByJob} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" domain={[0, 35]} tick={{ fontSize: 12 }} unit="%" />
                  <YAxis dataKey="job" type="category" tick={{ fontSize: 11 }} width={100} />
                  <Tooltip />
                  <Bar dataKey="rate" fill="#22c55e" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* By Education */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">By Education Level</h4>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subscriptionByEducation}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="education" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 20]} tick={{ fontSize: 12 }} unit="%" />
                  <Tooltip />
                  <Bar dataKey="rate" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-600">31.4%</div>
            <div className="text-sm text-green-700">Students</div>
            <div className="text-xs text-gray-500">Highest Rate</div>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">25.2%</div>
            <div className="text-sm text-blue-700">Retired</div>
            <div className="text-xs text-gray-500">2nd Highest</div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">15.3%</div>
            <div className="text-sm text-purple-700">Tertiary Edu.</div>
            <div className="text-xs text-gray-500">Best Education</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-red-600">6.7%</div>
            <div className="text-sm text-red-700">Housemaid</div>
            <div className="text-xs text-gray-500">Lowest Rate</div>
          </div>
        </div>
      </div>

      {/* Monthly Contacts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Monthly Contact Distribution</h3>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyContacts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="contacts" 
                stroke="#6366f1" 
                strokeWidth={3}
                dot={{ fill: '#6366f1', strokeWidth: 2 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
          <p className="text-sm text-indigo-800">
            <strong>Key Finding:</strong> May shows the highest contact volume (13,766 contacts), indicating peak campaign activity. 
            December and March have the lowest contact volumes, likely due to holiday seasons and fiscal year transitions.
          </p>
        </div>
      </div>

      {/* EDA Code */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Complete EDA Code</h3>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm max-h-96">
          <code>{`import matplotlib.pyplot as plt
import seaborn as sns

# Set style
plt.style.use('seaborn-v0_8-whitegrid')
sns.set_palette("husl")

# 1. Age Distribution
fig, ax = plt.subplots(figsize=(10, 6))
sns.histplot(df['age'], bins=30, kde=True, ax=ax)
ax.set_title('Age Distribution of Customers', fontsize=14, fontweight='bold')
ax.set_xlabel('Age')
ax.set_ylabel('Frequency')
plt.tight_layout()
plt.savefig('Charts/age_distribution.png', dpi=300)

# 2. Job Category Distribution
fig, ax = plt.subplots(figsize=(12, 8))
job_counts = df['job'].value_counts()
sns.barplot(x=job_counts.values, y=job_counts.index, ax=ax)
ax.set_title('Job Category Distribution', fontsize=14, fontweight='bold')
ax.set_xlabel('Count')
ax.set_ylabel('Job Category')
plt.tight_layout()
plt.savefig('Charts/job_distribution.png', dpi=300)

# 3. Marital Status Distribution
fig, ax = plt.subplots(figsize=(8, 8))
marital_counts = df['marital'].value_counts()
ax.pie(marital_counts, labels=marital_counts.index, autopct='%1.1f%%', startangle=90)
ax.set_title('Marital Status Distribution', fontsize=14, fontweight='bold')
plt.savefig('Charts/marital_distribution.png', dpi=300)

# 4. Education Level Analysis
fig, ax = plt.subplots(figsize=(10, 6))
edu_counts = df['education'].value_counts()
sns.barplot(x=edu_counts.index, y=edu_counts.values, ax=ax)
ax.set_title('Education Level Distribution', fontsize=14, fontweight='bold')
plt.xticks(rotation=45)
plt.tight_layout()
plt.savefig('Charts/education_distribution.png', dpi=300)

# 5. Campaign Contact Analysis
fig, ax = plt.subplots(figsize=(10, 6))
sns.countplot(x='campaign', data=df[df['campaign'] <= 10], ax=ax)
ax.set_title('Campaign Contact Frequency', fontsize=14, fontweight='bold')
ax.set_xlabel('Number of Contacts')
ax.set_ylabel('Count')
plt.tight_layout()
plt.savefig('Charts/campaign_contacts.png', dpi=300)

# 6. Correlation Heatmap
fig, ax = plt.subplots(figsize=(12, 10))
numeric_cols = df.select_dtypes(include=[np.number]).columns
corr_matrix = df[numeric_cols].corr()
sns.heatmap(corr_matrix, annot=True, cmap='coolwarm', center=0, ax=ax)
ax.set_title('Feature Correlation Heatmap', fontsize=14, fontweight='bold')
plt.tight_layout()
plt.savefig('Charts/correlation_heatmap.png', dpi=300)

# 7. Subscription Rate by Job
fig, ax = plt.subplots(figsize=(12, 6))
subscription_by_job = df.groupby('job')['y'].apply(
    lambda x: (x == 'yes').mean() * 100
).sort_values(ascending=False)
sns.barplot(x=subscription_by_job.values, y=subscription_by_job.index, ax=ax)
ax.set_title('Subscription Rate by Job Type', fontsize=14, fontweight='bold')
ax.set_xlabel('Subscription Rate (%)')
plt.tight_layout()
plt.savefig('Charts/subscription_by_job.png', dpi=300)

print("All charts saved to Charts folder!")`}</code>
        </pre>
      </div>
    </div>
  );
}
