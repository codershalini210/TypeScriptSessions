function generateReport(data) {
    if (data.type === "sales") {
        console.log("Sales Report for ".concat(data.region, " - Total: ").concat(data.totalAmount));
    }
    else if (data.type === "marketing") {
        console.log("Marketing Report - Campaign: ".concat(data.campaignName));
    }
}
generateReport({ type: "sales", region: "North", totalAmount: 1500 });
generateReport({ type: "marketing", campaignName: "Summer Promo" });
// generateReport({ type: "unknown", value: 100 }); // This will run without error but do nothing useful
