import { useState } from "react";
import { predictPrice, getRecommendation } from "./priceModel";

function PredictSection() {
  const [spec, setSpec] = useState({
    brand: "Samsung",
    ram: 8,
    storage: 128,
    processor: 2,
  });

  const [price, setPrice] = useState(null);
  const [rec, setRec] = useState("");
  const [error, setError] = useState("");

  //  Processor label
  const getProcessorLabel = (val) => {
    if (val === 3) return " Flagship";
    if (val === 2) return " Mid-Range";
    return " Budget";
  };

  //  Predict
  const handlePredict = () => {
    //  Validation
    if (!spec.ram || !spec.storage || !spec.processor) {
      setError("Please fill all fields properly!");
      return;
    }

    setError("");

    const result = predictPrice(spec);
    setPrice(result);

    const recommendation = getRecommendation(spec, result);
    setRec(recommendation);

    //  Save history
    const history = JSON.parse(localStorage.getItem("history")) || [];
    history.push({ ...spec, price: result, time: new Date().toLocaleString() });
    localStorage.setItem("history", JSON.stringify(history));
  };

  //  Reset
  const handleReset = () => {
    setPrice(null);
    setRec("");
    setError("");
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">📱 Smart Price Prediction</h3>

      {/* Preview Card */}
      <div className="card shadow-sm p-3 mb-3">
        <h5 className="fw-bold">{spec.brand} Phone</h5>
        <p className="mb-1">
          {spec.ram}GB RAM · {spec.storage}GB Storage
        </p>
        <small>{getProcessorLabel(spec.processor)}</small>
      </div>

      {/* Inputs */}
      <div className="card p-3 shadow-sm">
        <h5 className="mb-3"> Enter Specifications</h5>

        <select
          className="form-control mb-2"
          value={spec.brand}
          onChange={(e) => setSpec({ ...spec, brand: e.target.value })}
        >
          <option>Samsung</option>
          <option>Apple</option>
          <option>OnePlus</option>
          <option>Redmi</option>
        </select>

        <input
          type="number"
          className="form-control mb-2"
          placeholder="RAM (GB)"
          value={spec.ram}
          onChange={(e) => setSpec({ ...spec, ram: +e.target.value })}
        />

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Storage (GB)"
          value={spec.storage}
          onChange={(e) => setSpec({ ...spec, storage: +e.target.value })}
        />

        <input
          type="number"
          className="form-control mb-2"
          placeholder="Processor (1-3)"
          value={spec.processor}
          onChange={(e) => setSpec({ ...spec, processor: +e.target.value })}
        />

        {/* Error */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* Buttons */}
        <div className="d-flex gap-2 mt-2">
          <button className="btn btn-primary" onClick={handlePredict}>
             Predict Price
          </button>

          <button className="btn btn-secondary" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>

      {/* Result */}
      {price && (
        <div className="card mt-4 p-3 shadow-lg text-center">
          <h4 className="text-success">₹{price}</h4>

          <p className="mt-2">{rec}</p>

          {/* Extra Insight */}
          <small className="text-muted">
             Based on selected specs & market trends
          </small>
        </div>
      )}
    </div>
  );
}

export default PredictSection;
