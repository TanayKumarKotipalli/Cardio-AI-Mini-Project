import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FileText, Download, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Reports() {
  const { data: reports } = trpc.prediction.getReports.useQuery();
  const generateReportMutation = trpc.prediction.generateReport.useMutation();
  const { data: predictions } = trpc.prediction.getHistory.useQuery();

  const handleGenerateReport = async (predictionId: number) => {
    try {
      const result = await generateReportMutation.mutateAsync({
        predictionId,
      });
      toast.success("Report generated successfully!");
    } catch (error) {
      toast.error("Failed to generate report");
      console.error(error);
    }
  };

  const handleDownloadReport = (reportUrl: string, fileName: string) => {
    const link = document.createElement("a");
    link.href = reportUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
          Medical Reports
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Generate and download professional medical reports for your
          predictions
        </p>
      </div>

      {/* Generate New Report */}
      {predictions && predictions.length > 0 && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-6 dark:bg-slate-800 dark:border-slate-700 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Generate New Report
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Create a professional PDF report from your latest prediction
            </p>
            <Button
              onClick={() => handleGenerateReport(predictions[0].id)}
              disabled={generateReportMutation.isPending}
              className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              {generateReportMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  Generate Report
                </>
              )}
            </Button>
          </Card>
        </motion.div>
      )}

      {/* Reports List */}
      {reports && reports.length > 0 ? (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Your Reports
          </h2>
          {reports.map((report, index) => (
            <motion.div
              key={report.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
            >
              <Card className="p-6 dark:bg-slate-800 dark:border-slate-700 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <FileText className="w-8 h-8 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {report.fileName}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Generated on{" "}
                        {new Date(report.createdAt).toLocaleDateString()}{" "}
                        {new Date(report.createdAt).toLocaleTimeString()}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Prediction ID: {report.predictionId}
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={() =>
                      handleDownloadReport(report.reportUrl, report.fileName)
                    }
                    className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 flex-shrink-0"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-12 dark:bg-slate-800 dark:border-slate-700 text-center">
            <FileText className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No Reports Yet
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Generate your first medical report from a prediction
            </p>
            {predictions && predictions.length > 0 && (
              <Button
                onClick={() => handleGenerateReport(predictions[0].id)}
                disabled={generateReportMutation.isPending}
                className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                {generateReportMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4 mr-2" />
                    Generate First Report
                  </>
                )}
              </Button>
            )}
          </Card>
        </motion.div>
      )}

      {/* Report Information */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Report Contents
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300">
            <li className="flex gap-2">
              <span className="text-blue-600 dark:text-blue-400">✓</span>
              <span>Patient information and demographics</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600 dark:text-blue-400">✓</span>
              <span>All entered clinical values</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600 dark:text-blue-400">✓</span>
              <span>ML prediction results and risk level</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600 dark:text-blue-400">✓</span>
              <span>Probability percentage and confidence score</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600 dark:text-blue-400">✓</span>
              <span>Personalized health recommendations</span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-600 dark:text-blue-400">✓</span>
              <span>Medical disclaimer</span>
            </li>
          </ul>
        </Card>
      </motion.div>
    </motion.div>
  );
}
