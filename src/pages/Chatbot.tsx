import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Send, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your AI medical assistant. I can help explain your heart disease risk prediction, answer questions about heart health, and provide lifestyle recommendations. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { data: predictions } = trpc.prediction.getHistory.useQuery();
  const chatMutation = trpc.prediction.chat.useMutation();

  const latestPrediction = predictions?.[0];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const predictionContext = latestPrediction
        ? {
            riskLevel: latestPrediction.riskLevel as "Low" | "Medium" | "High",
            probability: latestPrediction.probability,
            confidenceScore: latestPrediction.confidenceScore,
            age: latestPrediction.age,
            chol: latestPrediction.chol,
            trestbps: latestPrediction.trestbps,
            thalach: latestPrediction.thalach,
          }
        : {
            riskLevel: "Low" as const,
            probability: "0%",
            confidenceScore: "0.00",
          };

      const response = await chatMutation.mutateAsync({
        message: input,
        predictionContext,
      });

      const responseContent = typeof response.response === 'string' 
        ? response.response 
        : '';

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseContent,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      toast.error("Failed to get response from AI assistant");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedPrompts = [
    "What does my risk level mean?",
    "How can I reduce my heart disease risk?",
    "What lifestyle changes should I make?",
    "Explain my cholesterol level",
  ];

  return (
    <motion.div
      className="space-y-8 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          AI Medical Assistant
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Ask questions about your heart health and get personalized insights
        </p>
      </div>

      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700 flex flex-col h-[600px]">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto mb-6 space-y-4 pr-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.role === "user"
                    ? "bg-blue-600 dark:bg-blue-500 text-white rounded-br-none"
                    : "bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white rounded-bl-none"
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p
                  className={`text-xs mt-2 ${
                    message.role === "user"
                      ? "text-blue-100"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white px-4 py-3 rounded-lg rounded-bl-none">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        {messages.length === 1 && (
          <div className="mb-6 grid grid-cols-2 gap-2">
            {suggestedPrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => {
                  setInput(prompt);
                }}
                className="text-left text-xs p-2 rounded bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-300 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && !isLoading) {
                handleSendMessage();
              }
            }}
            placeholder="Ask me anything about your heart health..."
            disabled={isLoading}
            className="dark:bg-slate-700 dark:border-slate-600"
          />
          <Button
            onClick={handleSendMessage}
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </div>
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
