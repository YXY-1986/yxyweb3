
window.addEventListener("load", () => {
  const ctx = document.getElementById("skillsChart");
  if (!ctx) return;
  new Chart(ctx, {
    type: "radar",
    data: {
      labels: ["3D建模", "场景搭建", "UE场景", "Unity开发", "VR交互", "后期制作"],
      datasets: [{
        label: "技能熟练度",
        data: [95, 90, 88, 85, 80, 75],
        backgroundColor: "rgba(22,93,255,0.15)",
        borderColor: "#165DFF",
        borderWidth: 2
      }]
    },
    options: { scales: { r: { beginAtZero: true, max: 100 } } }
  });
});
