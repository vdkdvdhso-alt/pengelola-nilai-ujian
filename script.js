// ===== DATA =====
const USERS = {
  guru: { username: "guru", password: "guru123" },
  siswa: { username: "siswa", password: "siswa123" },
};

const defaultData = [
  { id: 1, nama: "Ahmad Fauzi", nilai: 85 },
  { id: 2, nama: "Budi Santoso", nilai: 90 },
  { id: 3, nama: "Citra Dewi", nilai: 78 },
  { id: 4, nama: "Dian Purnama", nilai: 88 },
  { id: 5, nama: "Eka Putri", nilai: 76 },
];

let nilaiData = JSON.parse(localStorage.getItem("nilaiData")) || defaultData;
let nextId = nilaiData.length > 0 ? Math.max(...nilaiData.map(d => d.id)) + 1 : 1;

function saveData() {
  localStorage.setItem("nilaiData", JSON.stringify(nilaiData));
}

let editIndex = null;
let hapusIndex = null;

// ===== NAVIGATION =====
function showPage(id) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  
  if (id === "page-input-nilai") {
    renderTable();
  } else if (id === "page-rekap-nilai") {
    renderRekapGuru(); // Memanggil fungsi render tabel rekap otomatis
  }
}

// ===== LOGIN =====
function doLogin() {
  const u = document.getElementById("login-username").value.trim();
  const p = document.getElementById("login-password").value.trim();
  const role = document.querySelector('input[name="role"]:checked').value;
  const err = document.getElementById("login-error");

  if (
    role === "guru" &&
    u === USERS.guru.username &&
    p === USERS.guru.password
  ) {
    err.style.display = "none";
    showToast("Login berhasil! Selamat datang, Guru.");
    showPage("page-dashboard-guru");
  } else if (
    role === "siswa" &&
    u === USERS.siswa.username &&
    p === USERS.siswa.password
  ) {
    err.style.display = "none";
    showToast("Login berhasil! Selamat datang, Siswa.");
    showPage("page-dashboard-siswa");
  } else {
    err.style.display = "block";
  }
}

function doLogout() {
  document.getElementById("login-username").value = "";
  document.getElementById("login-password").value = "";
  showPage("page-login");
}

// ===== PILIH KELAS =====
function goToInputNilai() {
  const j = document.getElementById("sel-jurusan").value;
  const k = document.getElementById("sel-kelas").value;
  const u = document.getElementById("sel-ujian").value;
  const s = document.getElementById("sel-semester").value;
  if (!j || !k || !u || !s) {
    showToast("Harap lengkapi semua pilihan!");
    return;
  }
  showPage("page-input-nilai");
}

// ===== RENDER TABLE (INPUT NILAI) =====
function renderTable() {
  const tbody = document.getElementById("tbody-nilai");
  tbody.innerHTML = "";
  nilaiData.forEach((siswa, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${siswa.nama}</td>
      <td>${siswa.nilai}</td>
      <td>
        <button class="btn-edit"  onclick="openEdit(${i})">Edit</button>
        <button class="btn-hapus" onclick="openHapus(${i})">Hapus</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

// ===== RENDER REKAP GURU (TANPA AKSI) =====
function renderRekapGuru() {
  const tbody = document.getElementById("tbody-rekap-guru");
  if (!tbody) return;
  
  tbody.innerHTML = "";
  nilaiData.forEach((siswa, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${siswa.nama}</td>
      <td>${siswa.nilai}</td>
    `;
    tbody.appendChild(tr);
  });
}

// ===== EDIT =====
function openEdit(i) {
  editIndex = i;
  document.getElementById("edit-nama").value = nilaiData[i].nama;
  document.getElementById("edit-nilai").value = nilaiData[i].nilai;
  showPage("page-edit-nilai");
}

function saveEdit() {
  const newNilai = parseInt(document.getElementById("edit-nilai").value);
  if (isNaN(newNilai) || newNilai < 0 || newNilai > 100) {
    showToast("Nilai harus antara 0 - 100!");
    return;
  }
  nilaiData[editIndex].nilai = newNilai;
  saveData();
  showToast("Nilai berhasil diperbarui!");
  showPage("page-input-nilai");
}

// ===== HAPUS =====
function openHapus(i) {
  hapusIndex = i;
  document.getElementById("modal-hapus").classList.add("active");
}

function confirmHapus() {
  nilaiData[hapusIndex].nilai = 0;
  saveData();
  closeModal();
  renderTable();
  showToast("Nilai berhasil diubah menjadi 0!");
}

function closeModal() {
  document.getElementById("modal-hapus").classList.remove("active");
}

// ===== SIMPAN SEMUA NILAI =====
function simpanSemuaNilai() {
  saveData();
  
  const modal = document.getElementById("modal-success-anim");
  
  const icon = modal.querySelector(".success-anim-icon");
  modal.querySelector(".modal-box").replaceChild(icon.cloneNode(true), icon);
  
  const text = modal.querySelector(".success-anim-text");
  modal.querySelector(".modal-box").replaceChild(text.cloneNode(true), text);
  
  modal.classList.add("active");
  
  setTimeout(() => {
    modal.classList.remove("active");
    showPage("page-dashboard-guru");
  }, 2000);
}

// ===== TOAST =====
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

// ===== ENTER KEY LOGIN =====
document.addEventListener("keydown", function (e) {
  if (
    e.key === "Enter" &&
    document.getElementById("page-login").classList.contains("active")
  ) {
    doLogin();
  }
});

// ===== INIT =====
window.onload = function () {
  console.log("=== PENGELOLA NILAI UJIAN ===");
  console.log("Login Guru  : username=guru  | password=guru123");
  console.log("Login Siswa : username=siswa | password=siswa123");
};