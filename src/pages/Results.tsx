import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle, Heart, TrendingUp } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Results() {
  const [, setLocation] = useLocation();
  const { data: predictions } = trpc.prediction.getHistory.useQuery();
  const latestPrediction = predictions?.[0];

  if (!latestPrediction) {
    return (
      <motion.div
        className="space-y-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center py-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            No Results Yet
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Create a prediction to see your results
          </p>
          <Button
            onClick={() => setLocation("/prediction")}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Create Prediction
          </Button>
        </div>
      </motion.div>
    );
  }

  const riskColor =
    latestPrediction.riskLevel === "Low"
      ? "text-green-600 dark:text-green-400"
      : latestPrediction.riskLevel === "Medium"
        ? "text-yellow-600 dark:text-yellow-400"
        : "text-red-600 dark:text-red-400";

  const riskBgColor =
    latestPrediction.riskLevel === "Low"
      ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
      : latestPrediction.riskLevel === "Medium"
        ? "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800"
        : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800";

  const RiskIcon =
    latestPrediction.riskLevel === "Low"
      ? CheckCircle
      : latestPrediction.riskLevel === "Medium"
        ? AlertCircle
        : AlertCircle;

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Your Prediction Results
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Analysis completed on{" "}
          {new Date(latestPrediction.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Risk Level Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className={`p-8 ${riskBgColor}`}>
          <div className="flex items-center gap-4 mb-6">
            <RiskIcon className={`w-12 h-12 ${riskColor}`} />
            <div>
              <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                Risk Level
              </p>
              <p className={`text-4xl font-bold ${riskColor}`}>
                {latestPrediction.riskLevel}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                Disease Probability
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {latestPrediction.probability}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                Confidence Score
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {latestPrediction.confidenceScore}
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Clinical Data */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="p-8 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Your Clinical Data
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300">Age</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {latestPrediction.age} years
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300">Sex</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {latestPrediction.sex === 0 ? "Female" : "Male"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Cholesterol
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {latestPrediction.chol} mg/dL
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Blood Pressure
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {latestPrediction.trestbps} mmHg
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Max Heart Rate
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {latestPrediction.thalach} bpm
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                ST Depression
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {latestPrediction.oldpeak}
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="p-8 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Health Recommendations
          </h2>

          <div className="space-y-4">
            {latestPrediction.riskLevel === "Low" && (
              <>
                <div className="flex gap-4">
                  <Heart className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Maintain Your Healthy Lifestyle
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Continue regular exercise, balanced diet, and stress
                      management
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Regular Check-ups
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Schedule annual health screenings with your healthcare
                      provider
                    </p>
                  </div>
                </div>
              </>
            )}

            {latestPrediction.riskLevel === "Medium" && (
              <>
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Consult Your Doctor
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Schedule an appointment with your healthcare provider to
                      discuss these results
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Heart className="w-6 h-6 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Lifestyle Modifications
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Increase physical activity, reduce sodium intake, and
                      manage stress
                    </p>
                  </div>
                </div>
              </>
            )}

            {latestPrediction.riskLevel === "High" && (
              <>
                <div className="flex gap-4">
                  <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Seek Medical Attention
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Contact your healthcare provider immediately for a
                      comprehensive evaluation
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Heart className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Urgent Lifestyle Changes
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      Implement immediate dietary changes, increase exercise
                      gradually, and manage risk factors
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="flex gap-4 flex-wrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Button
          onClick={() => setLocation("/chatbot")}
          className="flex-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          Ask AI Chatbot
        </Button>
        <Button
          onClick={() => setLocation("/prediction")}
          variant="outline"
          className="flex-1"
        >
          New Prediction
        </Button>
      </motion.div>

      {/* Medical Disclaimer */}
      <Card className="p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          ⚠️ <strong>Medical Disclaimer:</strong> This AI assistant provides
          educational information only and does not provide a medical diagnosis.
          Please consult a qualified healthcare professional.
        </p>
      </Card>
    </motion.div>
  );
}
