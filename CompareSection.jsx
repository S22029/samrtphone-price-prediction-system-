import { useState } from "react";
import { predictPrice } from "./priceModel";

function CompareSection() {
  const [a, setA] = useState({
    brand: "Apple",
    ram: 8,
    storage: 128,
    processor: 2,
  });

  const [b, setB] = useState({
    brand: "Samsung",
    ram: 12,
    storage: 256,
    processor: 3,
  });

  const [result, setResult] = useState(null);

  const compare = () => {
    const pA = predictPrice(a);
    const pB = predictPrice(b);

    const diff = Math.abs(pA - pB);
    const percent = ((diff / Math.max(pA, pB)) * 100).toFixed(1);

    setResult({
      pA,
      pB,
      winner: pA > pB ? "A" : "B",
      diff,
      percent,
    });
  };

  const reset = () => {
    setResult(null);
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">📱 Smart Phone Comparison</h3>

      <div className="row">
        {/* Phone A */}
        <div className="col-md-6">
          <div className="card p-3 shadow-sm">
            <h5 className="text-primary">Phone A</h5>

            <select
              className="form-control mb-2"
              value={a.brand}
              onChange={(e) => setA({ ...a, brand: e.target.value })}
            >
              <option>Apple</option>
              <option>Samsung</option>
              <option>OnePlus</option>
              <option>Redmi</option>
            </select>

            <input
              className="form-control mb-2"
              type="number"
              placeholder="RAM (GB)"
              value={a.ram}
              onChange={(e) => setA({ ...a, ram: +e.target.value })}
            />

            <input
              className="form-control mb-2"
              type="number"
              placeholder="Storage (ROM GB)"
              value={a.storage}
              onChange={(e) => setA({ ...a, storage: +e.target.value })}
            />

            <input
              className="form-control mb-2"
              type="number"
              placeholder="Processor (PRO Level)"
              value={a.processor}
              onChange={(e) => setA({ ...a, processor: +e.target.value })}
            />
          </div>
        </div>

        {/* Phone B */}
        <div className="col-md-6">
          <div className="card p-3 shadow-sm">
            <h5 className="text-success">Phone B</h5>

            <select
              className="form-control mb-2"
              value={b.brand}
              onChange={(e) => setB({ ...b, brand: e.target.value })}
            >
              <option>Apple</option>
              <option>Samsung</option>
              <option>OnePlus</option>
              <option>Redmi</option>
            </select>

            <input
              className="form-control mb-2"
              type="number"
              placeholder="RAM (GB)"
              value={b.ram}
              onChange={(e) => setB({ ...b, ram: +e.target.value })}
            />

            <input
              className="form-control mb-2"
              type="number"
              placeholder="Storage (ROM GB)"
              value={b.storage}
              onChange={(e) => setB({ ...b, storage: +e.target.value })}
            />

            <input
              className="form-control mb-2"
              type="number"
              placeholder="Processor (PRO Level)"
              value={b.processor}
              onChange={(e) => setB({ ...b, processor: +e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-3 d-flex gap-2">
        <button className="btn btn-success" onClick={compare}>
           Compare
        </button>

        <button className="btn btn-secondary" onClick={reset}>
          Reset
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="card mt-4 p-3 shadow-sm">
          <h5 className="mb-3">📊 Comparison Result</h5>

          <div className="row text-center">
            <div
              className={`col-md-6 p-2 ${
                result.winner === "A" ? "bg-success text-white rounded" : ""
              }`}
            >
              <h6>Phone A</h6>
              <h5>₹{result.pA}</h5>
            </div>

            <div
              className={`col-md-6 p-2 ${
                result.winner === "B" ? "bg-success text-white rounded" : ""
              }`}
            >
              <h6>Phone B</h6>
              <h5>₹{result.pB}</h5>
            </div>
          </div>

          <hr />

          <h4 className="text-center">
            🏆 Winner: Phone {result.winner}
          </h4>

          <p className="text-center">
            💰 Price Difference: ₹{result.diff}
          </p>

          <p className="text-center">
            📈 Difference: {result.percent}%
          </p>
        </div>
      )}
    </div>
  );
}

export default CompareSection;

