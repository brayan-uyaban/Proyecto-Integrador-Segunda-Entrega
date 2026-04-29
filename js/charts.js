const Charts = (() => {
  const getPalette = () => ["#2563eb", "#06b6d4", "#f59e0b", "#22c55e", "#94a3b8"];

  const buildDoughnut = (canvas, labels, values) => {
    if (!canvas || typeof Chart === "undefined") return;
    new Chart(canvas, {
      type: "doughnut",
      data: {
        labels,
        datasets: [{ data: values, backgroundColor: getPalette(), borderWidth: 0, hoverOffset: 6 }]
      },
      options: {
        plugins: { legend: { position: "right", labels: { boxWidth: 10, usePointStyle: true } } },
        cutout: "68%",
        maintainAspectRatio: false
      }
    });
  };

  const buildLine = (canvas, labels, values, label = "Tickets") => {
    if (!canvas || typeof Chart === "undefined") return;
    new Chart(canvas, {
      type: "line",
      data: {
        labels,
        datasets: [{
          label,
          data: values,
          borderColor: "#2563eb",
          backgroundColor: "rgba(37,99,235,0.15)",
          fill: false,
          tension: 0.35,
          pointBackgroundColor: "#2563eb",
          pointRadius: 4
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, grid: { color: "rgba(148,163,184,0.15)" } }, x: { grid: { display: false } } },
        maintainAspectRatio: false
      }
    });
  };

  return { buildDoughnut, buildLine };
})();
