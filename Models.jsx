function Models({ models }) {
  return (
    <div className="card">
      <h3>Model Performance</h3>

      <table>
        <thead>
          <tr>
            <th>Model</th>
            <th>R²</th>
            <th>MAE</th>
          </tr>
        </thead>

        <tbody>
          {models.map((m) => (
            <tr key={m.name}>
              <td>{m.name}</td>
              <td>{m.r2}</td>
              <td>{m.mae}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Models;