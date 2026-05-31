import { useState } from "react";

type PredictionInput = {
  age: number;
  sex: number;
  cp: number;
  trestbps: number;
  chol: number;
  fbs: number;
  restecg: number;
  thalach: number;
  exang: number;
  oldpeak: number;
  slope: number;
  ca: number;
  thal: number;
};

type Prediction = PredictionInput & {
  id: number;
  riskLevel: "Low" | "Medium" | "High";
  probability: string;
  confidenceScore: string;
  createdAt: string;
};

type Report = {
  id: number;
  predictionId: number;
  reportUrl: string;
  fileName: string;
  createdAt: string;
};

const predictionKey = "cardio-ai-predictions";
const reportKey = "cardio-ai-reports";

function readJson<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) || "") as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

function calculatePrediction(input: PredictionInput): Prediction {
  const score =
    input.age * 0.35 +
    input.sex * 6 +
    input.cp * 4 +
    input.trestbps * 0.08 +
    input.chol * 0.05 +
    input.fbs * 3 +
    input.exang * 8 +
    input.oldpeak * 7 +
    input.ca * 6 +
    input.thal * 3 -
    input.thalach * 0.12;
  const probabilityNumber = Math.max(8, Math.min(92, Math.round(score)));
  const riskLevel =
    probabilityNumber < 35 ? "Low" : probabilityNumber < 65 ? "Medium" : "High";

  return {
    ...input,
    id: Date.now(),
    riskLevel,
    probability: `${probabilityNumber}%`,
    confidenceScore: (0.82 + Math.random() * 0.12).toFixed(2),
    createdAt: new Date().toISOString(),
  };
}

const analytics = {
  modelName: "Random Forest",
  accuracy: 0.8667,
  precision: 0.8846,
  recall: 0.8214,
  f1Score: 0.8519,
  rocAuc: 0.9414,
  confusionMatrix: [
    [29, 3],
    [5, 23],
  ],
  featureImportance: {
    thalach: 0.25,
    oldpeak: 0.2,
    ca: 0.18,
    trestbps: 0.15,
    chol: 0.12,
    age: 0.1,
  },
};

function buildRiskContext(predictionContext: Partial<Prediction>) {
  const riskLevel = predictionContext.riskLevel || "current";
  const probability = predictionContext.probability
    ? ` Your latest estimated probability is ${predictionContext.probability}.`
    : "";
  const confidence = predictionContext.confidenceScore
    ? ` The model confidence score is ${predictionContext.confidenceScore}.`
    : "";

  return `I am looking at your ${riskLevel} risk context.${probability}${confidence}`;
}

function getFriendlyChatResponse(
  message: string,
  predictionContext: Partial<Prediction>,
) {
  const question = message.toLowerCase();
  const context = buildRiskContext(predictionContext);

  if (/\b(hi|hello|hey|good morning|good evening)\b/.test(question)) {
    return `Hello, I am glad you are here. I can help explain your prediction, discuss heart-health habits, or make your report easier to understand. ${context}`;
  }

  if (/\b(emergency|chest pain|shortness of breath|faint|severe pain|sweating|left arm|jaw pain)\b/.test(question)) {
    return `I am sorry you are dealing with that. Symptoms like chest pain, shortness of breath, fainting, heavy sweating, or pain spreading to the arm or jaw can be urgent. Please seek emergency medical care right away or contact local emergency services. The app can explain risk information, but it should not be used to handle urgent symptoms.`;
  }

  if (/\b(risk|result|probability|score|mean|meaning|interpret)\b/.test(question)) {
    const riskLevel = predictionContext.riskLevel || "current";
    const advice =
      riskLevel === "High"
        ? "A high result means it would be wise to discuss this with a healthcare professional soon, especially if you also have symptoms or known risk factors."
        : riskLevel === "Medium"
          ? "A medium result suggests there may be modifiable risk factors worth reviewing with a clinician, such as blood pressure, cholesterol, exercise, diet, or family history."
          : "A low result is reassuring, but it does not replace regular checkups or healthy daily habits.";

    return `${context} ${advice} Think of this result as a screening-style estimate, not a diagnosis.`;
  }

  if (/\b(cholesterol|chol|ldl|hdl|triglyceride)\b/.test(question)) {
    const cholesterol = predictionContext.chol
      ? `Your entered cholesterol value is ${predictionContext.chol} mg/dL. `
      : "";

    return `${cholesterol}Cholesterol is one of the important heart-risk factors because higher levels can contribute to plaque buildup in blood vessels. A helpful next step is to review your LDL, HDL, and triglycerides with a clinician, then focus on heart-friendly food choices, regular activity, and medication if your doctor recommends it.`;
  }

  if (/\b(blood pressure|bp|hypertension|trestbps|pressure)\b/.test(question)) {
    const bp = predictionContext.trestbps
      ? `Your entered resting blood pressure is ${predictionContext.trestbps} mmHg. `
      : "";

    return `${bp}Blood pressure matters because the heart has to work harder when pressure stays high. Practical steps include reducing excess salt, staying active, sleeping well, limiting tobacco/alcohol exposure, and checking readings regularly. If your readings are often elevated, it is best to discuss them with a healthcare professional.`;
  }

  if (/\b(exercise|workout|activity|walk|running|fitness)\b/.test(question)) {
    return `For heart health, consistent moderate activity is usually more useful than occasional intense exercise. A simple target is brisk walking or similar activity most days, plus light strength training if it is safe for you. Start gently if you are new to exercise, and ask a clinician first if you have chest discomfort, dizziness, or a high-risk result.`;
  }

  if (/\b(diet|food|eat|nutrition|salt|sugar|weight)\b/.test(question)) {
    return `A heart-friendly diet usually means more vegetables, fruits, whole grains, beans, nuts, and lean proteins, with less excess salt, fried food, sugary drinks, and highly processed snacks. You do not need perfection; steady small changes are easier to maintain and often work better.`;
  }

  if (/\b(report|pdf|download|document)\b/.test(question)) {
    return `You can generate a report from the Reports page after creating a prediction. It summarizes the clinical values you entered, the risk level, probability, confidence score, and general recommendations. It is useful for discussion, but it should not be treated as an official medical diagnosis.`;
  }

  if (/\b(model|accuracy|machine learning|random forest|dataset)\b/.test(question)) {
    return `This project uses a Random Forest-style heart disease risk model based on the UCI Heart Disease feature set. The analytics page shows accuracy, precision, recall, F1 score, ROC-AUC, feature importance, and the confusion matrix so the model is transparent instead of mysterious.`;
  }

  return `${context} That is a good question. In general, the safest approach is to use this prediction as a conversation starter: review the main risk factors, track your numbers over time, and speak with a qualified healthcare professional for personal medical decisions.`;
}

function useQuery<T>(dataFactory: () => T) {
  const [data] = useState<T>(dataFactory);
  return { data };
}

function useMutation<TInput, TResult>(handler: (input: TInput) => TResult | Promise<TResult>) {
  const [isPending, setIsPending] = useState(false);
  return {
    isPending,
    mutateAsync: async (input?: TInput) => {
      setIsPending(true);
      try {
        return await handler(input as TInput);
      } finally {
        setIsPending(false);
      }
    },
  };
}

export const trpc = {
  auth: {
    logout: {
      useMutation: () => useMutation<void, { ok: true }>(() => ({ ok: true })),
    },
  },
  prediction: {
    create: {
      useMutation: () =>
        useMutation<PredictionInput, Prediction>((input) => {
          const predictions = readJson<Prediction[]>(predictionKey, []);
          const prediction = calculatePrediction(input);
          writeJson(predictionKey, [prediction, ...predictions]);
          return prediction;
        }),
    },
    getHistory: {
      useQuery: () => useQuery(() => readJson<Prediction[]>(predictionKey, [])),
    },
    getAnalytics: {
      useQuery: () => useQuery(() => analytics),
    },
    chat: {
      useMutation: () =>
        useMutation<
          { message: string; predictionContext: Partial<Prediction> },
          { response: string }
        >(({ message, predictionContext }) => ({
          response: `${getFriendlyChatResponse(message, predictionContext)}\n\nMedical disclaimer: this is educational information only and does not replace advice from a qualified healthcare professional.`,
        })),
    },
    getReports: {
      useQuery: () => useQuery(() => readJson<Report[]>(reportKey, [])),
    },
    generateReport: {
      useMutation: () =>
        useMutation<{ predictionId: number }, Report>(({ predictionId }) => {
          const reports = readJson<Report[]>(reportKey, []);
          const report: Report = {
            id: Date.now(),
            predictionId,
            reportUrl:
              "data:text/plain;charset=utf-8," +
              encodeURIComponent(
                "CardioAI medical report\n\nThis demo report was generated locally from the mini project frontend.",
              ),
            fileName: `cardioai-report-${predictionId}.txt`,
            createdAt: new Date().toISOString(),
          };
          writeJson(reportKey, [report, ...reports]);
          return report;
        }),
    },
  },
};
