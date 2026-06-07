   
   import { useState } from "react";
import PredictSection from "./PredictSection";
import CompareSection from "./CompareSection";
import Analytics from "./Analytics";
import History from "./History";

function App() {
  const [page, setPage] = useState("predict");

  return (
    <div>

    
      <div className="d-flex gap-5 p-3">
        <button onClick={() => setPage("predict")} className="btn btn-primary">Predict section </button>
        <button onClick={() => setPage("compare")} className="btn btn-primary">Compare section </button>
        <button onClick={() => setPage("analytics")} className="btn btn-primary"> Analytics</button>
        <button onClick={() => setPage("history")} className="btn btn-primary"> History </button>
      </div>

      <div className="p-3">

        {page === "predict" && <PredictSection />}
        {page === "compare" && <CompareSection />}
        {page === "analytics" && <Analytics />}
        {page === "history" && <History />}

      </div>

    </div>
  );
}

export default App;