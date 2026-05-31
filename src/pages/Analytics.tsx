import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { trpc } from "@/lib/trpc";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Analytics() {
  const { data: analytics } = trpc.prediction.getAnalytics.useQuery();

  if (!analytics) {
    return <div>Loading analytics...</div>;
  }

  const metricsData = [
    { name: "Accuracy", value: (analytics.accuracy * 100).toFixed(2) },
    { name: "Precision", value: (analytics.precision * 100).toFixed(2) },
    { name: "Recall", value: (analytics.recall * 100).toFixed(2) },
    { name: "F1 Score", value: (analytics.f1Score * 100).toFixed(2) },
  ];

  const confusionMatrixData = [
    { name: "True Negative", value: analytics.confusionMatrix[0][0] },
    { name: "False Positive", value: analytics.confusionMatrix[0][1] },
    { name: "False Negative", value: analytics.confusionMatrix[1][0] },
    { name: "True Positive", value: analytics.confusionMatrix[1][1] },
  ];

  const featureImportanceData = Object.entries(analytics.featureImportance)
    .map(([name, value]) => ({
      name,
      importance: (value as number) * 100,
    }))
    .sort((a, b) => b.importance - a.importance);

  const COLORS = ["#2563EB", "#14B8A6", "#F59E0B", "#EF4444"];

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Model Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Performance metrics and evaluation of our heart disease prediction
          model
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6">
        {metricsData.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="p-6 dark:bg-slate-800 dark:border-slate-700 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                {metric.name}
              </p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {metric.value}%
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Model Info */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Model Information
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Model Type
              </p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {analytics.modelName}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                ROC-AUC Score
              </p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {(analytics.rocAuc * 100).toFixed(2)}%
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Metrics Bar Chart */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Performance Metrics
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={metricsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#2563EB" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Confusion Matrix */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Confusion Matrix
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={confusionMatrixData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {confusionMatrixData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      {/* Feature Importance */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Feature Importance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={featureImportanceData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="importance" fill="#14B8A6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      {/* Model Details */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            About This Model
          </h3>
          <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p>
              This heart disease prediction model was trained on the UCI Heart
              Disease Dataset using multiple machine learning algorithms
              including Logistic Regression, Random Forest, Decision Tree, and
              XGBoost. The best-performing model (Random Forest) was selected
              for production use.
            </p>
            <p>
              The model analyzes 13 clinical features: age, sex, chest pain
              type, resting blood pressure, cholesterol, fasting blood sugar,
              resting ECG, maximum heart rate, exercise-induced angina, ST
              depression, slope of ST segment, number of major vessels, and
              thalassemia type.
            </p>
            <p>
              With an accuracy of 86.67% and ROC-AUC score of 0.9414, this
              model provides reliable risk assessments to support clinical
              decision-making.
            </p>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
