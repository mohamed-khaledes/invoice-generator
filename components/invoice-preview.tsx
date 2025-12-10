// "use client";

import { Download } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { useInvoice } from "@/context/invoice-context";
import { formatDate } from "@/utils/formatters";
import { generatePDF } from "@/utils/pdf-generator";
// import { useState } from "react";

interface InvoicePreviewProps {
  onBack: () => void;
}

export default function InvoicePreview({ onBack }: InvoicePreviewProps) {
  const { invoice } = useInvoice();
  // const [pdfUrl, setPdfUrl] = useState<string | null>(null);
 
  const handleDownloadPDF = () => {
    generatePDF(invoice);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6 flex-wrap">
          <h1 className="text-2xl font-bold">Invoice Preview</h1>
          <div className="space-x-2 flex my-3 md:my-0">
            <Button variant="outline" onClick={onBack}>
              Back to Edit
            </Button>
            <Button onClick={handleDownloadPDF}>
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* {pdfUrl && (
          <div className="mt-4 border rounded-lg overflow-hidden">
            <iframe src={pdfUrl} width="100%" height="600px" />
          </div>
        )} */}

        <Card >
          <CardContent className="p-8 text-sm md:text-lg overflow-auto">
            {/* Invoice Header */}
            <div className="md:flex justify-between items-start mb-8">
              <div>
                <h2 className="text-lg md:text-3xl font-bold mb-2">INVOICE</h2>
                <p className="text-gray-600">#{invoice.invoiceNumber}</p>
              </div>
              <div className="md:text-right">
                <p className="text-sm text-gray-600">
                  Date: {formatDate(invoice.date)}
                </p>
              </div>
            </div>

            {/* From/To */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <div className="flex flex-nowrap gap-1">
                  <h3 className="font-semibold mb-2">Issued From: </h3>
                  <p className="font-medium">{invoice.fromName}</p>
                </div>
                  <p className="text-gray-600">{invoice.fromEmail}</p>
              </div>
              <div>
                <div className="flex flex-nowrap gap-1">
                <h3 className="font-semibold mb-2">Issued To: </h3>
                <p className="font-medium">{invoice.toName}</p>
                </div>
                <p className="text-gray-600">{invoice.toEmail}</p>
              </div>
            </div>

            {/* Items Table */}
            <table className="w-full mb-8">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left py-2">Description</th>
                  <th className="text-center py-2">Qty</th>
                  <th className="text-right py-2">Rate</th>
                  <th className="text-right py-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="py-2">{item.description}</td>
                    <td className="py-2 text-center">{item.quantity}</td>
                    <td className="py-2 text-right">
                      {invoice.currency}
                      {typeof item.rate === "number"
                        ? item.rate.toFixed(2)
                        : "0.00"}
                    </td>
                    <td className="py-2 text-right">
                      {invoice.currency}
                      {typeof item.amount === "number"
                        ? item.amount.toFixed(2)
                        : "0.00"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="flex w-full">
              <div className="w-full space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{invoice.currency}{invoice.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>
                    Tax (
                    {typeof invoice.taxRate === "number" ? invoice.taxRate : 0}
                    %):
                  </span>
                  <span>{invoice.currency}{invoice.taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold md:text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>{invoice.currency}{invoice.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
