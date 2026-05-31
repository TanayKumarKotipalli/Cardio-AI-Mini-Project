import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useAuth } from "@/_core/hooks/useAuth";
import { useTheme } from "@/contexts/ThemeContext";
import { LogOut, Moon, Sun, User } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";

export default function Settings() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const logoutMutation = trpc.auth.logout.useMutation();
  const [, setLocation] = useLocation();

  const handleLogout = async () => {
    try {
      await logoutMutation.mutateAsync();
      logout();
      toast.success("Logged out successfully");
      setLocation("/login");
    } catch (error) {
      toast.error("Failed to logout");
      console.error(error);
    }
  };

  return (
    <motion.div
      className="space-y-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Settings
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Section */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {user?.name || "User"}
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                {user?.email || "No email provided"}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Joined{" "}
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "Recently"}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 pt-6 border-t border-gray-200 dark:border-slate-700">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                Email
              </p>
              <p className="text-gray-900 dark:text-white font-medium">
                {user?.email || "Not provided"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                Account Type
              </p>
              <p className="text-gray-900 dark:text-white font-medium capitalize">
                {user?.role || "User"}
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Preferences Section */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Preferences
          </h2>

          {/* Theme Toggle */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              {theme === "dark" ? (
                <Moon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-600" />
              )}
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Dark Mode
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {theme === "dark" ? "Enabled" : "Disabled"}
                </p>
              </div>
            </div>
            <Button
              onClick={toggleTheme}
              variant="outline"
              className="border-gray-300 dark:border-slate-600"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Security Section */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Security
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                Authentication
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                You are logged in via Manus OAuth. Your account is secure and
                protected.
              </p>
              <Button
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                className="bg-red-600 hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600 text-white"
              >
                {logoutMutation.isPending ? (
                  "Logging out..."
                ) : (
                  <>
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Data & Privacy */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Data & Privacy
          </h2>

          <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p>
              Your health data is encrypted and stored securely. We never share
              your personal information with third parties.
            </p>
            <p>
              All predictions and reports are stored in your account and are
              only accessible to you.
            </p>
            <p>
              For more information about how we handle your data, please refer
              to our privacy policy.
            </p>
          </div>
        </Card>
      </motion.div>

      {/* About Section */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            About CardioAI
          </h2>

          <div className="space-y-4 text-gray-600 dark:text-gray-300">
            <p>
              <strong>Version:</strong> 1.0.0
            </p>
            <p>
              <strong>Model:</strong> Random Forest (UCI Heart Disease Dataset)
            </p>
            <p>
              <strong>Accuracy:</strong> 86.67%
            </p>
            <p>
              <strong>AI Assistant:</strong> Powered by Gemini LLM
            </p>
            <p className="pt-4 text-sm">
              CardioAI is an educational tool designed to provide insights into
              heart disease risk based on clinical data. Always consult with a
              qualified healthcare professional for medical advice.
            </p>
          </div>
        </Card>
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
