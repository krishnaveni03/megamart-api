import express from "express";

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Generate a large transactions dataset
const transactions = [];
for (let i = 1; i <= 50; i++) {
  transactions.push({
    transaction_id: `TXN${1000 + i}`,
    timestamp: `2025-09-24T${String(10 + (i % 10)).padStart(2, "0")}:${String(
      i % 60
    ).padStart(2, "0")}:22Z`,
    product_id: `P-${100 + i}`,
    product_name: [
      "Wireless Earbuds",
      "Smartwatch",
      "Bluetooth Speaker",
      "Laptop Sleeve",
      "Gaming Mouse",
      "Mechanical Keyboard",
      "Smartphone Stand",
      "Portable Charger",
      "Smart TV",
      "Noise Cancelling Headphones",
    ][i % 10],
    quantity: Math.floor(Math.random() * 5) + 1,
    unit_price: (Math.random() * 200 + 10).toFixed(2),
    total_price: 0, // We'll calculate below
    payment_method: ["Credit Card", "UPI", "Net Banking", "Cash"][
      i % 4
    ],
    customer_id: `CUST${5000 + i}`
  });
}

// Calculate total_price for each transaction
transactions.forEach((t) => {
  t.total_price = (t.quantity * t.unit_price).toFixed(2);
});

// ✅ Calculate total sales for the day
const totalSales = transactions.reduce(
  (sum, t) => sum + parseFloat(t.total_price),
  0
);

// ✅ Full JSON sales data
const salesData = {
  store_id: "MM123",
  store_name: "MegaMart - Downtown",
  source: "marketplace",
  date: "2025-09-24",
  total_sales: parseFloat(totalSales.toFixed(2)),
  currency: "USD",
  transactions: transactions
};

// ✅ API endpoint: GET /api/v1/sales
app.get("/api/v1/sales", (req, res) => {
  res.json(salesData);
});

// ✅ Health check endpoint
app.get("/", (req, res) => {
  res.send("✅ MegaMart Sales API is running and serving a large JSON dataset!");
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
