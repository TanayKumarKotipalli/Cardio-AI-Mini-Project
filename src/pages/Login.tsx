import { FormEvent, useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Heart, Lock, Mail } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("patient@example.com");
  const [password, setPassword] = useState("password123");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/prediction");
    }
  }, [isAuthenticated, setLocation]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      login({ email, password });
      toast.success("Logged in successfully");
      setLocation("/prediction");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl items-center justify-center">
        <div className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                <Heart className="h-7 w-7" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                  CardioAI
                </p>
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                  Welcome back
                </h1>
              </div>
            </div>

            <p className="max-w-xl text-lg text-gray-600 dark:text-gray-300">
              Sign in to continue your heart disease risk assessment, view your
              prediction history, and talk with the AI medical assistant.
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              {["Clinical ML", "AI Chat", "PDF Reports"].map((item) => (
                <Card
                  key={item}
                  className="border-blue-100 bg-white/70 p-4 text-center text-sm font-medium text-gray-700 shadow-sm dark:border-slate-700 dark:bg-slate-800/70 dark:text-gray-200"
                >
                  {item}
                </Card>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <Card className="mx-auto max-w-md border-blue-100 bg-white/90 p-8 shadow-2xl shadow-blue-900/10 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
              <div className="mb-8 text-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Patient Login
                </h2>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  Use any email and password for this mini-project demo.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className="pl-10 dark:bg-slate-800 dark:border-slate-700"
                      placeholder="patient@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <Input
                      type="password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="pl-10 dark:bg-slate-800 dark:border-slate-700"
                      placeholder="Enter password"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-11 w-full bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  {isSubmitting ? "Signing in..." : "Login"}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
