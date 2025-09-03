// Form handler
const form = document.getElementById("dataForm");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);

    const res = await fetch("/api/data", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    alert(data.message);
    form.reset();
  });
}

// Load data table
async function loadData() {
  const table = document.getElementById("dataTable");
  if (!table) return; // hanya jalan di index.html

  const res = await fetch("/api/data");
  const data = await res.json();
  table.innerHTML = "";

  data.forEach(item => {
    table.innerHTML += `
      <tr>
        <td>${item.nama}</td>
        <td>${item.tinggi}</td>
        <td>${item.tanggal}</td>
        <td><img src="/uploads/${item.gambar}" width="100"></td>
      </tr>
    `;
  });
}

loadData();
