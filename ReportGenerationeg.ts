// reportGenerator.js
interface SalesData{
    type:"sales";
    region:string;
    totalAmount:number
}
interface MarketingData{
    type:"marketing";
    campaignName:string
}
type ReportData = SalesData | MarketingData;



function generateReport(data:ReportData) :void {
if (data.type === "sales") {
console.log(`Sales Report for ${data.region} - Total: ${data.totalAmount}`);
} else if (data.type === "marketing") {
console.log(`Marketing Report - Campaign: ${data.campaignName}`);
}
}

generateReport({ type: "sales", region: "North", totalAmount: 1500 });
generateReport({ type: "marketing", campaignName: "Summer Promo" });
// generateReport({ type: "unknown", value: 100 }); // This will run without error but do nothing useful