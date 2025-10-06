// Data store
let products = [
  // sample initial item:
  { name: "Projector", category: "Electronics", status: "usable", qty: 4 }
];

////////////////////
// NAVIGATION
////////////////////
// Page Navigation
const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(nav => nav.classList.remove("active"));
    item.classList.add("active");

    const pageId = item.getAttribute("data-page");
    pages.forEach(page => page.classList.remove("active"));
    document.getElementById(pageId).classList.add("active");

    pageTitle.textContent = item.textContent.trim();
  });
});

// Profile dropdown
const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdownContent = document.querySelector(".dropdown-content");

dropdownBtn.addEventListener("click", () => {
  dropdownContent.style.display =
    dropdownContent.style.display === "block" ? "none" : "block";
});

// Add, Edit, Delete Item functionality
const addItemBtn = document.getElementById("addItemBtn");
const itemTable = document.getElementById("itemTable").querySelector("tbody");

addItemBtn.addEventListener("click", () => {
  const name = document.getElementById("itemName").value.trim();
  const category = document.getElementById("itemCategory").value.trim();
  const status = document.getElementById("itemStatus").value.trim();
  const quantity = document.getElementById("itemQuantity").value.trim();

  if (!name || !category || !status || !quantity) {
    alert("Please fill out all fields!");
    return;
  }

  const newRow = document.createElement("tr");
  newRow.innerHTML = `
    <td>${name}</td>
    <td>${category}</td>
    <td>${status}</td>
    <td>${quantity}</td>
    <td>
      <button class="edit-btn">✏️</button>
      <button class="delete-btn">🗑️</button>
    </td>
  `;
  itemTable.appendChild(newRow);
  clearFields();
  updateSummary();
  attachRowEvents();
});

function clearFields() {
  document.getElementById("itemName").value = "";
  document.getElementById("itemCategory").value = "";
  document.getElementById("itemStatus").value = "";
  document.getElementById("itemQuantity").value = "";
}

function attachRowEvents() {
  const deleteBtns = document.querySelectorAll(".delete-btn");
  const editBtns = document.querySelectorAll(".edit-btn");

  deleteBtns.forEach(btn => {
    btn.onclick = function () {
      this.closest("tr").remove();
      updateSummary();
    };
  });

  editBtns.forEach(btn => {
    btn.onclick = function () {
      const row = this.closest("tr");
      const cells = row.querySelectorAll("td");

      document.getElementById("itemName").value = cells[0].textContent;
      document.getElementById("itemCategory").value = cells[1].textContent;
      document.getElementById("itemStatus").value = cells[2].textContent;
      document.getElementById("itemQuantity").value = cells[3].textContent;

      row.remove();
      updateSummary();
    };
  });
}

attachRowEvents();

// Generate Report button
const generateBtn = document.getElementById("generate-btn");
const reportList = document.getElementById("report-list");

if (generateBtn) {
  generateBtn.addEventListener("click", () => {
    const time = new Date().toLocaleString();
    const li = document.createElement("li");
    li.textContent = `📄 ${time} — Report generated successfully`;
    reportList.prepend(li);
    alert("Report Generated!");
  });
}

// Bar Chart
const ctx = document.getElementById("inventoryChart").getContext("2d");
const itemChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Total", "Usable", "Broken", "Borrowed"],
    datasets: [
      {
        label: "Inventory Status",
        data: [0, 0, 0, 0],
        backgroundColor: ["#1a5e2e", "#2e7d32", "#e53935", "#f9a825"],
      },
    ],
  },
});

// Real-time update
function updateSummary() {
  const rows = document.querySelectorAll("#itemTable tbody tr");
  let total = 0,
    usable = 0,
    broken = 0,
    borrowed = 0;

  rows.forEach(row => {
    const status = row.children[2].textContent.toLowerCase();
    const qty = parseInt(row.children[3].textContent);
    total += qty;

    if (status.includes("available") || status.includes("usable")) usable += qty;
    if (status.includes("defective") || status.includes("broken")) broken += qty;
    if (status.includes("borrowed")) borrowed += qty;
  });

  document.getElementById("totalItems").textContent = total;
  document.getElementById("usableItems").textContent = usable;
  document.getElementById("brokenItems").textContent = broken;
  document.getElementById("borrowedItems").textContent = borrowed;

  itemChart.data.datasets[0].data = [total, usable, broken, borrowed];
  itemChart.update();
}