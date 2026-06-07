import { useState } from "react";

function History() {
  const [data, setData] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("history"));

      return stored && stored.length > 0
        ? stored
        : [
            { brand: "Samsung", price: 80000 },
            { brand: "Apple", price: 100000 },
            {brand:"Oneplus",price:30000}
          ];
    } catch {
      return [
        { brand: "Samsung", price: 80000 },
        { brand: "Apple", price: 100000 },
        {brand:"OnePlus", price:30000}
      ];
    }
  });

  
  const deleteItem = (index) => {
    const updated = data.filter((_, i) => i !== index);

    setData(updated);
    localStorage.setItem("history", JSON.stringify(updated));
  };

  const clearAll = () => {
    setData([]);
    localStorage.removeItem("history");
  };

  return (
    <div className="container mt-4">
      <h3>History</h3>

      <button className="btn btn-danger mb-3" onClick={clearAll}>
        Clear All
      </button>

      {data.length === 0 ? (
        <p>No history found</p>
      ) : (
        data.map((item, i) => (
          <div
            key={i}
            className="card p-2 mb-2 d-flex flex-row justify-content-between align-items-center"  >
            <div>
              {item.brand} - ₹{item.price}
            </div>

            
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => deleteItem(i)} >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default History;
