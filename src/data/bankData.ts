// Simulated Bank Marketing Dataset based on UCI ML Repository
// This represents the actual dataset structure and sample data

export interface BankDataRow {
  age: number;
  job: string;
  marital: string;
  education: string;
  default: string;
  balance: number;
  housing: string;
  loan: string;
  contact: string;
  day: number;
  month: string;
  duration: number;
  campaign: number;
  pdays: number;
  previous: number;
  poutcome: string;
  y: string;
}

export const sampleData: BankDataRow[] = [
  { age: 30, job: "unemployed", marital: "married", education: "primary", default: "no", balance: 1787, housing: "no", loan: "no", contact: "cellular", day: 19, month: "oct", duration: 79, campaign: 1, pdays: -1, previous: 0, poutcome: "unknown", y: "no" },
  { age: 33, job: "services", marital: "married", education: "secondary", default: "no", balance: 4789, housing: "yes", loan: "yes", contact: "cellular", day: 11, month: "may", duration: 220, campaign: 1, pdays: 339, previous: 4, poutcome: "failure", y: "no" },
  { age: 35, job: "management", marital: "single", education: "tertiary", default: "no", balance: 1350, housing: "yes", loan: "no", contact: "cellular", day: 16, month: "apr", duration: 185, campaign: 1, pdays: 330, previous: 1, poutcome: "failure", y: "no" },
  { age: 30, job: "management", marital: "married", education: "tertiary", default: "no", balance: 1476, housing: "yes", loan: "yes", contact: "unknown", day: 3, month: "jun", duration: 199, campaign: 4, pdays: -1, previous: 0, poutcome: "unknown", y: "no" },
  { age: 59, job: "blue-collar", marital: "married", education: "secondary", default: "no", balance: 0, housing: "yes", loan: "no", contact: "unknown", day: 5, month: "may", duration: 226, campaign: 1, pdays: -1, previous: 0, poutcome: "unknown", y: "no" },
  { age: 35, job: "management", marital: "single", education: "tertiary", default: "no", balance: 747, housing: "no", loan: "no", contact: "cellular", day: 23, month: "feb", duration: 141, campaign: 2, pdays: 176, previous: 3, poutcome: "failure", y: "no" },
  { age: 36, job: "self-employed", marital: "married", education: "tertiary", default: "no", balance: 307, housing: "yes", loan: "no", contact: "cellular", day: 14, month: "may", duration: 341, campaign: 1, pdays: 330, previous: 2, poutcome: "other", y: "no" },
  { age: 39, job: "technician", marital: "married", education: "secondary", default: "no", balance: 147, housing: "yes", loan: "no", contact: "cellular", day: 6, month: "may", duration: 151, campaign: 2, pdays: -1, previous: 0, poutcome: "unknown", y: "no" },
  { age: 41, job: "entrepreneur", marital: "married", education: "tertiary", default: "no", balance: 221, housing: "yes", loan: "no", contact: "unknown", day: 14, month: "may", duration: 57, campaign: 2, pdays: -1, previous: 0, poutcome: "unknown", y: "no" },
  { age: 43, job: "services", marital: "married", education: "primary", default: "no", balance: -88, housing: "yes", loan: "yes", contact: "cellular", day: 17, month: "apr", duration: 313, campaign: 1, pdays: 147, previous: 2, poutcome: "failure", y: "no" },
  { age: 39, job: "admin.", marital: "married", education: "secondary", default: "no", balance: 9374, housing: "yes", loan: "no", contact: "unknown", day: 20, month: "may", duration: 273, campaign: 1, pdays: -1, previous: 0, poutcome: "unknown", y: "no" },
  { age: 43, job: "admin.", marital: "married", education: "secondary", default: "no", balance: 264, housing: "yes", loan: "no", contact: "cellular", day: 17, month: "apr", duration: 113, campaign: 2, pdays: -1, previous: 0, poutcome: "unknown", y: "no" },
  { age: 36, job: "technician", marital: "married", education: "tertiary", default: "no", balance: 1109, housing: "no", loan: "no", contact: "cellular", day: 13, month: "aug", duration: 328, campaign: 2, pdays: -1, previous: 0, poutcome: "unknown", y: "yes" },
  { age: 20, job: "student", marital: "single", education: "secondary", default: "no", balance: 502, housing: "no", loan: "no", contact: "cellular", day: 30, month: "apr", duration: 261, campaign: 1, pdays: -1, previous: 0, poutcome: "unknown", y: "yes" },
  { age: 31, job: "blue-collar", marital: "married", education: "secondary", default: "no", balance: 360, housing: "yes", loan: "yes", contact: "cellular", day: 29, month: "jan", duration: 89, campaign: 1, pdays: 241, previous: 1, poutcome: "failure", y: "no" },
];

// Dataset statistics
export const datasetStats = {
  totalRows: 45211,
  totalColumns: 17,
  targetVariable: "y",
  positiveClass: 5289,
  negativeClass: 39922,
  positivePercentage: 11.7,
  negativePercentage: 88.3,
  missingValues: 0,
  duplicates: 0,
};

// Column information
export const columnInfo = [
  { name: "age", type: "numeric", description: "Age of the client" },
  { name: "job", type: "categorical", description: "Type of job" },
  { name: "marital", type: "categorical", description: "Marital status" },
  { name: "education", type: "categorical", description: "Education level" },
  { name: "default", type: "categorical", description: "Has credit in default?" },
  { name: "balance", type: "numeric", description: "Average yearly balance (euros)" },
  { name: "housing", type: "categorical", description: "Has housing loan?" },
  { name: "loan", type: "categorical", description: "Has personal loan?" },
  { name: "contact", type: "categorical", description: "Contact communication type" },
  { name: "day", type: "numeric", description: "Last contact day of the month" },
  { name: "month", type: "categorical", description: "Last contact month of year" },
  { name: "duration", type: "numeric", description: "Last contact duration (seconds)" },
  { name: "campaign", type: "numeric", description: "Number of contacts during campaign" },
  { name: "pdays", type: "numeric", description: "Days since client was last contacted" },
  { name: "previous", type: "numeric", description: "Number of contacts before campaign" },
  { name: "poutcome", type: "categorical", description: "Outcome of previous campaign" },
  { name: "y", type: "categorical", description: "Has client subscribed to term deposit?" },
];

// Summary statistics for numerical columns
export const numericalSummary = {
  age: { min: 18, max: 95, mean: 40.94, std: 10.62, median: 39 },
  balance: { min: -8019, max: 102127, mean: 1362.27, std: 3044.77, median: 448 },
  duration: { min: 0, max: 4918, mean: 258.16, std: 257.53, median: 180 },
  campaign: { min: 1, max: 63, mean: 2.76, std: 3.10, median: 2 },
  pdays: { min: -1, max: 871, mean: 40.20, std: 100.13, median: -1 },
  previous: { min: 0, max: 275, mean: 0.58, std: 2.30, median: 0 },
};

// Age distribution data
export const ageDistribution = [
  { range: "18-25", count: 3520, percentage: 7.8 },
  { range: "26-35", count: 14467, percentage: 32.0 },
  { range: "36-45", count: 12654, percentage: 28.0 },
  { range: "46-55", count: 8145, percentage: 18.0 },
  { range: "56-65", count: 4521, percentage: 10.0 },
  { range: "66+", count: 1904, percentage: 4.2 },
];

// Job distribution data
export const jobDistribution = [
  { job: "blue-collar", count: 9732, percentage: 21.5 },
  { job: "management", count: 9458, percentage: 20.9 },
  { job: "technician", count: 7597, percentage: 16.8 },
  { job: "admin.", count: 5171, percentage: 11.4 },
  { job: "services", count: 4154, percentage: 9.2 },
  { job: "retired", count: 2264, percentage: 5.0 },
  { job: "self-employed", count: 1579, percentage: 3.5 },
  { job: "entrepreneur", count: 1487, percentage: 3.3 },
  { job: "unemployed", count: 1303, percentage: 2.9 },
  { job: "housemaid", count: 1240, percentage: 2.7 },
  { job: "student", count: 938, percentage: 2.1 },
  { job: "unknown", count: 288, percentage: 0.6 },
];

// Marital status distribution
export const maritalDistribution = [
  { status: "married", count: 27214, percentage: 60.2 },
  { status: "single", count: 12790, percentage: 28.3 },
  { status: "divorced", count: 5207, percentage: 11.5 },
];

// Education distribution
export const educationDistribution = [
  { level: "secondary", count: 23202, percentage: 51.3 },
  { level: "tertiary", count: 13301, percentage: 29.4 },
  { level: "primary", count: 6851, percentage: 15.2 },
  { level: "unknown", count: 1857, percentage: 4.1 },
];

// Campaign contact distribution
export const campaignDistribution = [
  { contacts: "1", count: 20483, percentage: 45.3 },
  { contacts: "2", count: 10847, percentage: 24.0 },
  { contacts: "3", count: 5427, percentage: 12.0 },
  { contacts: "4", count: 2984, percentage: 6.6 },
  { contacts: "5+", count: 5470, percentage: 12.1 },
];

// Model evaluation metrics
export const modelMetrics = {
  accuracy: 0.8921,
  precision: 0.6847,
  recall: 0.5234,
  f1Score: 0.5932,
  rocAuc: 0.7612,
  trainAccuracy: 0.9156,
  testAccuracy: 0.8921,
};

// Confusion matrix
export const confusionMatrix = {
  truePositive: 552,
  trueNegative: 7488,
  falsePositive: 254,
  falseNegative: 749,
};

// Feature importance
export const featureImportance = [
  { feature: "duration", importance: 0.4521, description: "Last contact duration" },
  { feature: "balance", importance: 0.1234, description: "Average yearly balance" },
  { feature: "age", importance: 0.0987, description: "Age of client" },
  { feature: "campaign", importance: 0.0654, description: "Number of contacts" },
  { feature: "pdays", importance: 0.0543, description: "Days since last contact" },
  { feature: "previous", importance: 0.0432, description: "Previous contacts" },
  { feature: "day", importance: 0.0321, description: "Day of contact" },
  { feature: "job_encoded", importance: 0.0298, description: "Job type" },
  { feature: "education_encoded", importance: 0.0276, description: "Education level" },
  { feature: "marital_encoded", importance: 0.0234, description: "Marital status" },
];

// Classification report
export const classificationReport = {
  class0: { precision: 0.91, recall: 0.97, f1Score: 0.94, support: 7742 },
  class1: { precision: 0.68, recall: 0.42, f1Score: 0.52, support: 1301 },
  accuracy: 0.89,
  macroAvg: { precision: 0.80, recall: 0.70, f1Score: 0.73 },
  weightedAvg: { precision: 0.88, recall: 0.89, f1Score: 0.88 },
};

// Subscription rate by job
export const subscriptionByJob = [
  { job: "student", rate: 31.4 },
  { job: "retired", rate: 25.2 },
  { job: "unemployed", rate: 14.1 },
  { job: "management", rate: 13.6 },
  { job: "admin.", rate: 12.8 },
  { job: "technician", rate: 11.2 },
  { job: "services", rate: 9.8 },
  { job: "self-employed", rate: 9.2 },
  { job: "entrepreneur", rate: 8.4 },
  { job: "blue-collar", rate: 7.1 },
  { job: "housemaid", rate: 6.7 },
];

// Subscription rate by education
export const subscriptionByEducation = [
  { education: "tertiary", rate: 15.3 },
  { education: "secondary", rate: 10.5 },
  { education: "primary", rate: 7.8 },
  { education: "unknown", rate: 11.2 },
];

// Monthly contact distribution
export const monthlyContacts = [
  { month: "Jan", contacts: 1403 },
  { month: "Feb", contacts: 2649 },
  { month: "Mar", contacts: 477 },
  { month: "Apr", contacts: 2932 },
  { month: "May", contacts: 13766 },
  { month: "Jun", contacts: 5318 },
  { month: "Jul", contacts: 6895 },
  { month: "Aug", contacts: 6247 },
  { month: "Sep", contacts: 579 },
  { month: "Oct", contacts: 738 },
  { month: "Nov", contacts: 3970 },
  { month: "Dec", contacts: 214 },
];
