import { useState, useEffect } from "react";
import {BarChart, Bar,XAxis,YAxis,Tooltip,ResponsiveContainer,CartesianGrid,} from "recharts";

function Analytics() {
  const [filter, setFilter] = useState("");
  const [phones, setPhones] = useState([]);


  useEffect(() => {
    const interval = setInterval(() => {
      setPhones([
        { brand: "Apple", price: 100000 + Math.floor(Math.random() * 10000) },
        { brand: "Samsung", price: 80000 + Math.floor(Math.random() * 8000) },
        { brand: "OnePlus", price: 20000 + Math.floor(Math.random() * 5000) },
      ]);
    }, 2000); 

    return () => clearInterval(interval);
  }, []);

  // Filter logic
  const filtered = phones.filter((p) =>
    p.brand.toLowerCase().includes(filter.toLowerCase())
  );

  //  Analytics calculations
  const prices = filtered.map((p) => p.price);
  const avg =
    prices.length > 0
      ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
      : 0;
  const max = prices.length > 0 ? Math.max(...prices) : 0;
  const min = prices.length > 0 ? Math.min(...prices) : 0;

  return (
    <div className="container mt-4">
      <h3 className="mb-3"> Analytics Dashboard</h3>

      {/*  Search */}
      <input
        type="text"
        placeholder="Search brand..."
        className="form-control mb-3"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      {/* Stats Cards */}
      <div className="row mb-3">
        <div className="col-md-4">
          <div className="card p-3 text-center shadow-sm">
            <h6>Average Price</h6>
            <h5>₹{avg}</h5>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 text-center shadow-sm">
            <h6>Max Price</h6>
            <h5>₹{max}</h5>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 text-center shadow-sm">
            <h6>Min Price</h6>
            <h5>₹{min}</h5>
          </div>
        </div>
      </div>

      {/*  Filtered List */}
      <div className="mb-3">
        {filtered.map((p, i) => (
          <div key={i} className="card mb-2 p-2 shadow-sm">
            <strong>{p.brand}</strong> - ₹{p.price}
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="card p-3 shadow-sm">
        <h5 className="mb-3">Price Comparison</h5>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={filtered}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="brand" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="price" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;

