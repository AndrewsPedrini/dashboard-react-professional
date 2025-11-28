function BarChart({ data }) {
  const maxValue = Math.max(...data.map((d) => d.value)) || 1;

  return (
    <div className="chart">
      {data.map((item) => {
        const height = (item.value / maxValue) * 100;
        return (
          <div key={item.day} className="chart__column">
            <div className="chart__bar-wrapper">
              <div
                className="chart__bar"
                style={{ height: `${height}%` }}
                title={`${item.day}: ${item.value} tarefas`}
              />
            </div>
            <span className="chart__label">{item.day}</span>
          </div>
        );
      })}
    </div>
  );
}

export default BarChart;
