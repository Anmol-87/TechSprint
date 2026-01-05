// Select all tick buttons
function attachStatusButtons() {
  const buttons = document.querySelectorAll(".status-tick");

  buttons.forEach(btn => {
    btn.addEventListener("click", function () {
      const row = btn.closest("tr");
      const statusCell = row.querySelector("td:last-child");

      // Show alert
      alert("Order accepted!");

      // Remove the button and add 'Accepted' text
      statusCell.innerHTML = '<span class="status accepted">Accepted</span>';

      // Optionally, you can update the originalActivities array
      const activityId = btn.dataset.id;
      const activity = originalActivities.find(a => a.id == activityId);
      if (activity) activity.status = "Accepted";
    });
  });
}

// Call this after table is rendered
attachStatusButtons();

// Re-call attachStatusButtons after filters applied
function renderTableWithButtons(filteredActivities) {
  const tableBody = document.querySelector(".activity-table tbody");
  tableBody.innerHTML = "";
  filteredActivities.forEach(a => {
    const statusClass = a.status === "Completed" || a.status === "Accepted" ? "completed"
                      : "pending";

    const statusContent = (a.status === "Completed" || a.status === "Accepted")
      ? `<span class="status ${statusClass}">${a.status}</span>`
      : `<button class="status-tick" data-id="${a.id}">✔</button>`;

    const row = `
      <tr>
        <td>${a.name}</td>
        <td>${a.category}</td>
        <td>${a.weight} kg</td>
        <td>${new Date(a.time).toLocaleDateString()}</td>
        <td>${statusContent}</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });

  attachStatusButtons(); // reattach click listeners after rendering
}

// Replace your renderTable call in filters with:
renderTableWithButtons(originalActivities);
recyclerFilter.addEventListener("change", () => renderTableWithButtons(originalActivities.filter(a => (!recyclerFilter.value || a.name === recyclerFilter.value))));
wasteFilter.addEventListener("change", () => renderTableWithButtons(originalActivities.filter(a => (!wasteFilter.value || a.category === wasteFilter.value))));
dateFilter.addEventListener("change", () => renderTableWithButtons(originalActivities.filter(a => (!dateFilter.value || new Date(a.time).toISOString().split('T')[0] === dateFilter.value))));