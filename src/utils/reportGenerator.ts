import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface ReportData {
  patientName: string;
  patientEmail: string;
  generatedDate: string;
  prediction: {
    age: number;
    sex: number;
    chol: number;
    trestbps: number;
    thalach: number;
    riskLevel: "Low" | "Medium" | "High";
    probability: string;
    confidenceScore: string;
  };
}

export async function generatePDFReport(data: ReportData): Promise<Blob> {
  // Create HTML content for the report
  const reportHTML = `
    <div style="font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; color: #333;">
      <!-- Header -->
      <div style="text-align: center; margin-bottom: 40px; border-bottom: 3px solid #2563EB; padding-bottom: 20px;">
        <h1 style="color: #2563EB; margin: 0;">CardioAI Medical Report</h1>
        <p style="color: #666; margin: 10px 0 0 0;">Heart Disease Risk Assessment</p>
      </div>

      <!-- Patient Information -->
      <div style="margin-bottom: 30px;">
        <h2 style="color: #2563EB; font-size: 16px; margin-bottom: 15px;">Patient Information</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold; width: 40%;">Name:</td>
            <td style="padding: 10px;">${data.patientName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold;">Email:</td>
            <td style="padding: 10px;">${data.patientEmail}</td>
          </tr>
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold;">Report Date:</td>
            <td style="padding: 10px;">${data.generatedDate}</td>
          </tr>
        </table>
      </div>

      <!-- Clinical Data -->
      <div style="margin-bottom: 30px;">
        <h2 style="color: #2563EB; font-size: 16px; margin-bottom: 15px;">Clinical Information</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold; width: 40%;">Age:</td>
            <td style="padding: 10px;">${data.prediction.age} years</td>
          </tr>
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold;">Sex:</td>
            <td style="padding: 10px;">${data.prediction.sex === 0 ? "Female" : "Male"}</td>
          </tr>
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold;">Cholesterol:</td>
            <td style="padding: 10px;">${data.prediction.chol} mg/dL</td>
          </tr>
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold;">Resting Blood Pressure:</td>
            <td style="padding: 10px;">${data.prediction.trestbps} mmHg</td>
          </tr>
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold;">Max Heart Rate:</td>
            <td style="padding: 10px;">${data.prediction.thalach} bpm</td>
          </tr>
        </table>
      </div>

      <!-- Prediction Results -->
      <div style="margin-bottom: 30px; padding: 20px; background-color: #f0f9ff; border-left: 4px solid #2563EB; border-radius: 4px;">
        <h2 style="color: #2563EB; font-size: 16px; margin-top: 0;">Prediction Results</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold; width: 40%;">Risk Level:</td>
            <td style="padding: 10px; font-weight: bold; color: ${
              data.prediction.riskLevel === "Low"
                ? "#16a34a"
                : data.prediction.riskLevel === "Medium"
                  ? "#ea8c0d"
                  : "#dc2626"
            };">${data.prediction.riskLevel}</td>
          </tr>
          <tr style="border-bottom: 1px solid #ddd;">
            <td style="padding: 10px; font-weight: bold;">Disease Probability:</td>
            <td style="padding: 10px;">${data.prediction.probability}</td>
          </tr>
          <tr>
            <td style="padding: 10px; font-weight: bold;">Confidence Score:</td>
            <td style="padding: 10px;">${data.prediction.confidenceScore}</td>
          </tr>
        </table>
      </div>

      <!-- Recommendations -->
      <div style="margin-bottom: 30px;">
        <h2 style="color: #2563EB; font-size: 16px; margin-bottom: 15px;">Health Recommendations</h2>
        ${
          data.prediction.riskLevel === "Low"
            ? `
          <ul style="line-height: 1.8;">
            <li>Maintain your current healthy lifestyle</li>
            <li>Continue regular physical activity</li>
            <li>Keep a balanced diet low in sodium and saturated fats</li>
            <li>Schedule annual health check-ups</li>
            <li>Manage stress through relaxation techniques</li>
          </ul>
        `
            : data.prediction.riskLevel === "Medium"
              ? `
          <ul style="line-height: 1.8;">
            <li>Consult with your healthcare provider about these results</li>
            <li>Increase physical activity gradually</li>
            <li>Reduce sodium and saturated fat intake</li>
            <li>Monitor blood pressure and cholesterol regularly</li>
            <li>Consider lifestyle modifications to reduce risk factors</li>
          </ul>
        `
              : `
          <ul style="line-height: 1.8;">
            <li><strong>Contact your healthcare provider immediately</strong></li>
            <li>Schedule a comprehensive medical evaluation</li>
            <li>Implement significant lifestyle changes</li>
            <li>Consider cardiac screening and testing</li>
            <li>Take prescribed medications as directed</li>
          </ul>
        `
        }
      </div>

      <!-- Disclaimer -->
      <div style="margin-top: 40px; padding: 15px; background-color: #fef3c7; border: 1px solid #fcd34d; border-radius: 4px;">
        <p style="margin: 0; font-size: 12px; line-height: 1.6;">
          <strong>Medical Disclaimer:</strong> This AI assistant provides educational information only and does not provide a medical diagnosis. 
          The results are based on machine learning models trained on historical data and should not be used as a substitute for professional medical advice. 
          Please consult a qualified healthcare professional for proper diagnosis and treatment.
        </p>
      </div>

      <!-- Footer -->
      <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #999; font-size: 12px;">
        <p>CardioAI - Heart Disease Risk Assessment Platform</p>
        <p>Generated on ${new Date().toLocaleString()}</p>
      </div>
    </div>
  `;

  // Create a temporary container
  const container = document.createElement("div");
  container.innerHTML = reportHTML;
  container.style.position = "absolute";
  container.style.left = "-9999px";
  container.style.width = "800px";
  container.style.backgroundColor = "white";
  document.body.appendChild(container);

  try {
    // Convert HTML to canvas
    const canvas = await html2canvas(container, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
    });

    // Create PDF
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    const imgData = canvas.toDataURL("image/png");

    // Add pages to PDF
    while (heightLeft >= 0) {
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= 297; // A4 height in mm
      if (heightLeft > 0) {
        pdf.addPage();
        position = heightLeft - imgHeight;
      }
    }

    // Convert PDF to blob
    const pdfBlob = pdf.output("blob");
    return pdfBlob;
  } finally {
    // Clean up
    document.body.removeChild(container);
  }
}

export function downloadPDF(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
