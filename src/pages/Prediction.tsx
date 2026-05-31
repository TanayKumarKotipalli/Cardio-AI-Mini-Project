import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { motion } from "framer-motion";

const PredictionSchema = z.object({
  age: z.number().min(1).max(120),
  sex: z.number().int().min(0).max(1),
  cp: z.number().int().min(0).max(3),
  trestbps: z.number().min(0).max(300),
  chol: z.number().min(0).max(600),
  fbs: z.number().int().min(0).max(1),
  restecg: z.number().int().min(0).max(2),
  thalach: z.number().min(0).max(250),
  exang: z.number().int().min(0).max(1),
  oldpeak: z.string(),
  slope: z.number().int().min(0).max(2),
  ca: z.number().int().min(0).max(4),
  thal: z.number().int().min(0).max(3),
});

type PredictionFormData = z.infer<typeof PredictionSchema>;

export default function Prediction() {
  const [, setLocation] = useLocation();
  const createPredictionMutation = trpc.prediction.create.useMutation();

  const form = useForm<PredictionFormData>({
    resolver: zodResolver(PredictionSchema),
    defaultValues: {
      age: 50,
      sex: 0,
      cp: 0,
      trestbps: 120,
      chol: 200,
      fbs: 0,
      restecg: 0,
      thalach: 150,
      exang: 0,
      oldpeak: "0",
      slope: 0,
      ca: 0,
      thal: 0,
    },
  });

  const onSubmit = async (data: PredictionFormData) => {
    try {
      const result = await createPredictionMutation.mutateAsync({
        ...data,
        oldpeak: parseFloat(data.oldpeak),
      } as any);

      toast.success("Prediction created successfully!");
      setLocation("/results");
    } catch (error) {
      toast.error("Failed to create prediction");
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
          Heart Disease Risk Assessment
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Enter your clinical information for a personalized risk prediction
        </p>
      </div>

      <Card className="p-8 dark:bg-slate-800 dark:border-slate-700">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Row 1: Age, Sex, Chest Pain Type */}
            <div className="grid md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Age (years)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="1"
                        max="120"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                        className="dark:bg-slate-700 dark:border-slate-600"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="sex"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sex</FormLabel>
                    <Select
                      value={field.value.toString()}
                      onValueChange={(val) => field.onChange(parseInt(val))}
                    >
                      <FormControl>
                        <SelectTrigger className="dark:bg-slate-700 dark:border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="dark:bg-slate-700 dark:border-slate-600">
                        <SelectItem value="0">Female</SelectItem>
                        <SelectItem value="1">Male</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="cp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chest Pain Type</FormLabel>
                    <Select
                      value={field.value.toString()}
                      onValueChange={(val) => field.onChange(parseInt(val))}
                    >
                      <FormControl>
                        <SelectTrigger className="dark:bg-slate-700 dark:border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="dark:bg-slate-700 dark:border-slate-600">
                        <SelectItem value="0">Typical Angina</SelectItem>
                        <SelectItem value="1">Atypical Angina</SelectItem>
                        <SelectItem value="2">Non-anginal Pain</SelectItem>
                        <SelectItem value="3">Asymptomatic</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Row 2: Blood Pressure, Cholesterol, Fasting Blood Sugar */}
            <div className="grid md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="trestbps"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Resting Blood Pressure (mmHg)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        max="300"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                        className="dark:bg-slate-700 dark:border-slate-600"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="chol"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cholesterol (mg/dL)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        max="600"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                        className="dark:bg-slate-700 dark:border-slate-600"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="fbs"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fasting Blood Sugar &gt; 120 mg/dL</FormLabel>
                    <Select
                      value={field.value.toString()}
                      onValueChange={(val) => field.onChange(parseInt(val))}
                    >
                      <FormControl>
                        <SelectTrigger className="dark:bg-slate-700 dark:border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="dark:bg-slate-700 dark:border-slate-600">
                        <SelectItem value="0">No</SelectItem>
                        <SelectItem value="1">Yes</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Row 3: Resting ECG, Max Heart Rate, Exercise Angina */}
            <div className="grid md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="restecg"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Resting ECG</FormLabel>
                    <Select
                      value={field.value.toString()}
                      onValueChange={(val) => field.onChange(parseInt(val))}
                    >
                      <FormControl>
                        <SelectTrigger className="dark:bg-slate-700 dark:border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="dark:bg-slate-700 dark:border-slate-600">
                        <SelectItem value="0">Normal</SelectItem>
                        <SelectItem value="1">ST-T Abnormality</SelectItem>
                        <SelectItem value="2">LV Hypertrophy</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="thalach"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Max Heart Rate Achieved (bpm)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min="0"
                        max="250"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                        className="dark:bg-slate-700 dark:border-slate-600"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="exang"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Exercise Induced Angina</FormLabel>
                    <Select
                      value={field.value.toString()}
                      onValueChange={(val) => field.onChange(parseInt(val))}
                    >
                      <FormControl>
                        <SelectTrigger className="dark:bg-slate-700 dark:border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="dark:bg-slate-700 dark:border-slate-600">
                        <SelectItem value="0">No</SelectItem>
                        <SelectItem value="1">Yes</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Row 4: ST Depression, Slope, Major Vessels, Thalassemia */}
            <div className="grid md:grid-cols-4 gap-6">
              <FormField
                control={form.control}
                name="oldpeak"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ST Depression (oldpeak)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.1"
                        {...field}
                        className="dark:bg-slate-700 dark:border-slate-600"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="slope"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Slope of ST Segment</FormLabel>
                    <Select
                      value={field.value.toString()}
                      onValueChange={(val) => field.onChange(parseInt(val))}
                    >
                      <FormControl>
                        <SelectTrigger className="dark:bg-slate-700 dark:border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="dark:bg-slate-700 dark:border-slate-600">
                        <SelectItem value="0">Upsloping</SelectItem>
                        <SelectItem value="1">Flat</SelectItem>
                        <SelectItem value="2">Downsloping</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ca"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Major Vessels (0-4)</FormLabel>
                    <Select
                      value={field.value.toString()}
                      onValueChange={(val) => field.onChange(parseInt(val))}
                    >
                      <FormControl>
                        <SelectTrigger className="dark:bg-slate-700 dark:border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="dark:bg-slate-700 dark:border-slate-600">
                        <SelectItem value="0">0</SelectItem>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="thal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Thalassemia</FormLabel>
                    <Select
                      value={field.value.toString()}
                      onValueChange={(val) => field.onChange(parseInt(val))}
                    >
                      <FormControl>
                        <SelectTrigger className="dark:bg-slate-700 dark:border-slate-600">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="dark:bg-slate-700 dark:border-slate-600">
                        <SelectItem value="0">Normal</SelectItem>
                        <SelectItem value="1">Fixed Defect</SelectItem>
                        <SelectItem value="2">Reversible Defect</SelectItem>
                        <SelectItem value="3">Severe</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-6">
              <Button
                type="submit"
                disabled={createPredictionMutation.isPending}
                className="flex-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
              >
                {createPredictionMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Risk"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </Card>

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
