import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useInvoice } from "@/context/invoice-context";
import { Button } from "./ui/button";

export default function BasicDetails() {
  const { invoice, updateInvoice } = useInvoice();
  const currencyArr = [' $ ',' EG ',' SR ']
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invoice Details</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="invoiceNumber">Invoice Number</Label>
          <Input
            value={invoice.invoiceNumber}
            onChange={(e) => updateInvoice({ invoiceNumber: e.target.value })}
            id="invoiceNumber"
          />
        </div>
        <div>
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            onChange={(e) => updateInvoice({ date: e.target.value })}
            value={invoice.date}
          />
        </div>
        <div>
          <Label htmlFor="invoiceCurrency">Invoice currency</Label>
        <div className="flex flex-nowrap gap-2 my-2">
        {currencyArr?.map((item:string,i:number)=>{
          return(
            <Button  
            key={i}
            className="w-18"
            variant={invoice?.currency == item ?'default':'outline'}
            value={invoice.currency}
            onClick={() => updateInvoice({ currency: item })}>{item}</Button>
          )
        })}
        </div>  
        </div>
      </CardContent>
    </Card>
  );
}
