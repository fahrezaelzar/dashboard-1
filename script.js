// --- Sidebar toggle ---
const sidebar = document.getElementById('default-sidebar');
const toggleBtn = document.getElementById('sidebar-toggle');
const closeBtn = document.getElementById('sidebar-close');

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => sidebar.classList.toggle('-translate-x-full'));
}
if (closeBtn) {
  closeBtn.addEventListener('click', () => sidebar.classList.add('-translate-x-full'));
}
document.addEventListener('click', function (event) {
  if (
    window.innerWidth < 640 &&
    sidebar && !sidebar.contains(event.target) &&
    toggleBtn && !toggleBtn.contains(event.target) &&
    !sidebar.classList.contains('-translate-x-full')
  ) {
    sidebar.classList.add('-translate-x-full');
  }
});

// --- LocalStorage Helper ---
function getData() {
  return JSON.parse(localStorage.getItem("barangData")) || [];
}
function saveData(data) {
  localStorage.setItem("barangData", JSON.stringify(data));
}

// --- Format Rupiah ---
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// --- Tambah Barang ---
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("inputForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const barang = {
        nama_barang: document.getElementById("nama_barang").value,
        harga: parseInt(document.getElementById("harga").value),
        barang_masuk: document.getElementById("barang_masuk").value,
        jumlah_barang_masuk: parseInt(document.getElementById("jumlah_barang_masuk").value),
        barang_keluar: document.getElementById("barang_keluar").value,
        jumlah_barang_keluar: parseInt(document.getElementById("jumlah_barang_keluar").value) || 0
      };

      const data = getData();
      data.push(barang);
      saveData(data);

      alert("Barang berhasil ditambahkan!");
      form.reset();
      window.location.href = "/index.html";
    });
  }

  // --- Tampilkan Tabel Barang di index.html ---
  const tableBody = document.getElementById("table-body");
  if (tableBody) {
    const data = getData();
    tableBody.innerHTML = "";
    data.forEach((b, i) => {
      tableBody.innerHTML += `
        <tr class="bg-white border-b hover:bg-gray-50">
          <td class="px-6 py-3">${b.nama_barang}</td>
          <td class="px-6 py-3">${formatRupiah(b.harga)}</td>
          <td class="px-6 py-3">${b.barang_masuk}</td>
          <td class="px-6 py-3">${b.jumlah_barang_masuk}</td>
          <td class="px-6 py-3">${b.barang_keluar || "-"}</td>
          <td class="px-6 py-3">${b.jumlah_barang_keluar || 0}</td>
          <td class="px-6 py-3 text-right">
            <button onclick="editData(${i})" class="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">Edit</button>
            <button onclick="deleteData(${i})" class="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700">Hapus</button>
          </td>
        </tr>
      `;
    });
  }

  // --- Form Edit Barang (edit.html) ---
  const editForm = document.getElementById("editForm");
  if (editForm) {
    const index = localStorage.getItem("editIndex");
    if (index !== null) {
      const data = getData();
      const barang = data[index];

      document.getElementById("edit_index").value = index;
      document.getElementById("edit_nama_barang").value = barang.nama_barang;
      document.getElementById("edit_harga").value = barang.harga;
      document.getElementById("edit_barang_masuk").value = barang.barang_masuk;
      document.getElementById("edit_jumlah_barang_masuk").value = barang.jumlah_barang_masuk;
      document.getElementById("edit_barang_keluar").value = barang.barang_keluar;
      document.getElementById("edit_jumlah_barang_keluar").value = barang.jumlah_barang_keluar;
    }

    editForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const idx = document.getElementById("edit_index").value;
      const data = getData();
      data[idx] = {
        nama_barang: document.getElementById("edit_nama_barang").value,
        harga: parseInt(document.getElementById("edit_harga").value),
        barang_masuk: document.getElementById("edit_barang_masuk").value,
        jumlah_barang_masuk: parseInt(document.getElementById("edit_jumlah_barang_masuk").value),
        barang_keluar: document.getElementById("edit_barang_keluar").value,
        jumlah_barang_keluar: parseInt(document.getElementById("edit_jumlah_barang_keluar").value) || 0
      };
      saveData(data);
      alert("Barang berhasil diupdate!");
      localStorage.removeItem("editIndex");
      window.location.href = "index.html";
    });
  }
});

// --- Hapus Data ---
function deleteData(index) {
  const data = getData();
  data.splice(index, 1);
  saveData(data);
  location.reload();
}

// --- Edit Data ---
function editData(index) {
  localStorage.setItem("editIndex", index);
  window.location.href = "edit.html";
}

// --- Laporan (laporan.html) ---
document.addEventListener("DOMContentLoaded", function () {
  const laporanBody = document.getElementById("laporan-body");
  if (laporanBody) {
    const data = getData();
    let totalTerjual = 0;
    let totalKeuntungan = 0;

    laporanBody.innerHTML = "";
    data.forEach((b) => {
      const terjual = b.jumlah_barang_keluar || 0;
      const keuntungan = terjual * b.harga;

      totalTerjual += terjual;
      totalKeuntungan += keuntungan;

      laporanBody.innerHTML += `
        <tr>
          <td class="px-6 py-3 border">${b.nama_barang}</td>
          <td class="px-6 py-3 border">${formatRupiah(b.harga)}</td>
          <td class="px-6 py-3 border">${terjual}</td>
          <td class="px-6 py-3 border">${formatRupiah(keuntungan)}</td>
        </tr>
      `;
    });

    // update ringkasan atas
    document.getElementById("total-terjual").textContent = totalTerjual;
    document.getElementById("total-keuntungan").textContent = formatRupiah(totalKeuntungan);

    // update total bawah tabel
    document.getElementById("tfoot-terjual").textContent = totalTerjual;
    document.getElementById("tfoot-keuntungan").textContent = formatRupiah(totalKeuntungan);
  }
});

