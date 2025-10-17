// API Base URL
const API_URL = 'http://localhost:3000/api/mahasiswa';

// DOM Elements
const form = document.getElementById('mahasiswaForm');
const tableBody = document.getElementById('tableBody');
const emptyState = document.getElementById('emptyState');
const table = document.getElementById('mahasiswaTable');
const searchInput = document.getElementById('searchInput');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

let editMode = false;
let editId = null;
let searchTimeout;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadData();
});

// Form Submit Handler
form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const mahasiswa = {
        nama: document.getElementById('nama').value,
        nim: document.getElementById('nim').value,
        jurusan: document.getElementById('jurusan').value,
        email: document.getElementById('email').value
    };
    
    try {
        if (editMode) {
            // Update data
            const response = await fetch(`${API_URL}/${editId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(mahasiswa)
            });
            
            const result = await response.json();
            
            if (result.success) {
                alert('Data berhasil diperbarui!');
                resetForm();
                loadData();
            } else {
                alert('Error: ' + result.message);
            }
        } else {
            // Create new data
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(mahasiswa)
            });
            
            const result = await response.json();
            
            if (result.success) {
                alert('Data berhasil ditambahkan!');
                form.reset();
                loadData();
            } else {
                alert('Error: ' + result.message);
            }
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan saat menyimpan data. Pastikan server berjalan!');
    }
});

// Cancel Edit
cancelBtn.addEventListener('click', function() {
    resetForm();
});

// Search Functionality
searchInput.addEventListener('input', function(e) {
    clearTimeout(searchTimeout);
    const searchTerm = e.target.value.trim();
    
    searchTimeout = setTimeout(() => {
        if (searchTerm.length > 0) {
            searchData(searchTerm);
        } else {
            loadData();
        }
    }, 300);
});

// Load Data from API
async function loadData() {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();
        
        if (result.success) {
            displayData(result.data);
        } else {
            alert('Error loading data: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        emptyState.textContent = 'Tidak dapat terhubung ke server. Pastikan server sedang berjalan!';
        emptyState.classList.add('show');
        table.classList.add('hide');
    }
}

// Search Data
async function searchData(query) {
    try {
        const response = await fetch(`${API_URL}/search/${encodeURIComponent(query)}`);
        const result = await response.json();
        
        if (result.success) {
            displayData(result.data);
        } else {
            alert('Error searching data: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan saat mencari data!');
    }
}

// Display Data
function displayData(data) {
    tableBody.innerHTML = '';
    
    if (data.length === 0) {
        emptyState.textContent = searchInput.value.trim() 
            ? 'Tidak ada data yang cocok dengan pencarian.' 
            : 'Belum ada data mahasiswa. Silakan tambahkan data baru.';
        emptyState.classList.add('show');
        table.classList.add('hide');
        return;
    }
    
    emptyState.classList.remove('show');
    table.classList.remove('hide');
    
    data.forEach((mahasiswa, index) => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${escapeHtml(mahasiswa.nama)}</td>
            <td>${escapeHtml(mahasiswa.nim)}</td>
            <td>${escapeHtml(mahasiswa.jurusan)}</td>
            <td>${escapeHtml(mahasiswa.email)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-edit" onclick="editData(${mahasiswa.id})">Edit</button>
                    <button class="btn btn-delete" onclick="deleteData(${mahasiswa.id})">Hapus</button>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Edit Data
async function editData(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const result = await response.json();
        
        if (result.success) {
            const mahasiswa = result.data;
            
            editMode = true;
            editId = id;
            
            document.getElementById('nama').value = mahasiswa.nama;
            document.getElementById('nim').value = mahasiswa.nim;
            document.getElementById('jurusan').value = mahasiswa.jurusan;
            document.getElementById('email').value = mahasiswa.email;
            
            formTitle.textContent = 'Edit Data Mahasiswa';
            submitBtn.textContent = 'Update';
            cancelBtn.style.display = 'inline-block';
            
            // Scroll to form
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Terjadi kesalahan saat mengambil data!');
    }
}

// Delete Data
async function deleteData(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            
            if (result.success) {
                alert('Data berhasil dihapus!');
                loadData();
            } else {
                alert('Error: ' + result.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Terjadi kesalahan saat menghapus data!');
        }
    }
}

// Reset Form
function resetForm() {
    editMode = false;
    editId = null;
    formTitle.textContent = 'Tambah Data Mahasiswa';
    submitBtn.textContent = 'Tambah';
    cancelBtn.style.display = 'none';
    form.reset();
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
