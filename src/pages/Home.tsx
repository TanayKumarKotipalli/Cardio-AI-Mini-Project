import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { Heart, Brain, BarChart3, FileText, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Heart,
      title: "Heart Disease Risk Prediction",
      description: "Real ML model trained on UCI dataset for accurate risk assessment",
    },
    {
      icon: Brain,
      title: "AI Medical Chatbot",
      description: "Natural language understanding powered by Gemini LLM",
    },
    {
      icon: BarChart3,
      title: "Model Analytics",
      description: "Detailed metrics, confusion matrix, and feature importance",
    },
    {
      icon: FileText,
      title: "PDF Reports",
      description: "Generate and download professional medical reports",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your health data is encrypted and stored securely",
    },
    {
      icon: Zap,
      title: "Real-time Processing",
      description: "Instant predictions with confidence scores",
    },
  ];

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              CardioAI
            </span>
          </div>
          <div>
            {isAuthenticated ? (
              <Button
                onClick={() => setLocation("/prediction")}
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                Go to Dashboard
              </Button>
            ) : (
              <Button
                onClick={() => setLocation(getLoginUrl())}
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 } as any}
          >
            AI-Powered Heart Disease{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
              Risk Prediction
            </span>
          </motion.h1>

          <motion.p
            className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 } as any}
          >
            Advanced machine learning meets medical expertise. Get personalized
            heart disease risk assessments powered by real ML models trained on
            clinical data.
          </motion.p>

          <motion.div
            className="flex gap-4 justify-center flex-wrap"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 } as any}
          >
            {isAuthenticated ? (
              <>
                <Button
                  onClick={() => setLocation("/prediction")}
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
                >
                  Start Prediction
                </Button>
                <Button
                  onClick={() => setLocation("/chatbot")}
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400"
                >
                  Chat with AI
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={() => setLocation(getLoginUrl())}
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
                >
                  Get Started
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-300 dark:border-gray-600"
                >
                  Learn More
                </Button>
              </>
            )}
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-slate-900/50"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4"
            variants={itemVariants}
          >
            Powerful Features
          </motion.h2>
          <motion.p
            className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Everything you need for comprehensive heart disease risk assessment
            and management
          </motion.p>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="p-6 hover:shadow-lg transition-shadow dark:bg-slate-800 dark:border-slate-700">
                    <Icon className="w-12 h-12 text-blue-600 dark:text-blue-400 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            About Our Technology
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 dark:bg-slate-800 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Real Machine Learning
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Our model is trained on the UCI Heart Disease Dataset with
                multiple algorithms including Random Forest, Logistic
                Regression, and XGBoost. We automatically select the
                best-performing model for your predictions.
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>✓ 86.67% Accuracy</li>
                <li>✓ 0.9414 ROC-AUC Score</li>
                <li>✓ 13 Clinical Features</li>
              </ul>
            </Card>

            <Card className="p-8 dark:bg-slate-800 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                AI Medical Chatbot
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Powered by Gemini LLM with natural language understanding. Ask
                questions about your results, heart health, and lifestyle
                recommendations. Always includes medical disclaimers.
              </p>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>✓ Natural Language Processing</li>
                <li>✓ Context-Aware Responses</li>
                <li>✓ Medical Disclaimer Included</li>
              </ul>
            </Card>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-teal-600 dark:from-blue-900 dark:to-teal-900"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Start Your Heart Health Assessment Today
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get your personalized risk prediction and talk to our AI medical
            assistant
          </p>
          {isAuthenticated ? (
            <Button
              onClick={() => setLocation("/prediction")}
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            >
              Go to Prediction
            </Button>
          ) : (
            <Button
              onClick={() => setLocation(getLoginUrl())}
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
            >
              Sign In to Get Started
            </Button>
          )}
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-slate-950 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="mb-4">
            ⚠️ Medical Disclaimer: This AI assistant provides educational
            information only and does not provide a medical diagnosis. Please
            consult a qualified healthcare professional.
          </p>
          <p>&copy; 2026 CardioAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
