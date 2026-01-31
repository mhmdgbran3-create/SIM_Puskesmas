// Data Storage (Simulasi Database)
let currentUser = null;
let patients = [];
let services = [];
let reportData = [];

// Users Database dengan Role-Based Access Control
const users = [
    {
        id: 1,
        username: 'pendaftaran',
        password: '123456',
        role: 'pendaftaran',
        name: 'Petugas Pendaftaran'
    },
    {
        id: 2,
        username: 'dokter',
        password: '123456',
        role: 'dokter',
        name: 'dr. Ahmad Hidayat'
    },
    {
        id: 3,
        username: 'pelaporan',
        password: '123456',
        role: 'pelaporan',
        name: 'Petugas Pelaporan'
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadFromLocalStorage();
    
    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    if (document.getElementById('tanggalDaftar')) {
        document.getElementById('tanggalDaftar').value = today;
    }
    
    // Event Listeners
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('formPendaftaran').addEventListener('submit', handlePendaftaran);
    document.getElementById('formPelayanan').addEventListener('submit', handlePelayanan);
    
    // Search functionality
    document.getElementById('searchPasien')?.addEventListener('input', searchPasien);
    document.getElementById('searchPasienPoli')?.addEventListener('input', searchPasienPoli);
});

function initializeApp() {
    // Generate sample data if empty
    if (patients.length === 0) {
        generateSampleData();
    }
}

function generateSampleData() {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    const samplePatients = [
        {
            id: 1001,
            noRM: 'RM001',
            nik: '3201012345678901',
            nama: 'Budi Santoso',
            tanggalLahir: '1985-05-15',
            jenisKelamin: 'Laki-laki',
            alamat: 'Jl. Merdeka No. 10, Jakarta',
            noTelepon: '081234567890',
            poli: 'Poli Umum',
            keluhan: 'Demam dan batuk',
            status: 'selesai',
            tanggalDaftar: today,
            nomorAntrian: 1,
            serviceId: 2001
        },
        {
            id: 1002,
            noRM: 'RM002',
            nik: '3201012345678902',
            nama: 'Siti Nurhaliza',
            tanggalLahir: '1990-08-20',
            jenisKelamin: 'Perempuan',
            alamat: 'Jl. Sudirman No. 25, Jakarta',
            noTelepon: '081234567891',
            poli: 'Poli KIA',
            keluhan: 'Kontrol kehamilan',
            status: 'menunggu',
            tanggalDaftar: today,
            nomorAntrian: 2
        },
        {
            id: 1003,
            noRM: 'RM003',
            nik: '3201012345678903',
            nama: 'Ahmad Fauzi',
            tanggalLahir: '1995-03-10',
            jenisKelamin: 'Laki-laki',
            alamat: 'Jl. Gatot Subroto No. 45, Jakarta',
            noTelepon: '081234567892',
            poli: 'Poli Gigi',
            keluhan: 'Sakit gigi',
            status: 'selesai',
            tanggalDaftar: yesterdayStr,
            nomorAntrian: 1,
            serviceId: 2002
        },
        {
            id: 1004,
            noRM: 'RM004',
            nik: '3201012345678904',
            nama: 'Dewi Lestari',
            tanggalLahir: '1988-12-25',
            jenisKelamin: 'Perempuan',
            alamat: 'Jl. Thamrin No. 88, Jakarta',
            noTelepon: '081234567893',
            poli: 'Poli Umum',
            keluhan: 'Check up rutin',
            status: 'selesai',
            tanggalDaftar: yesterdayStr,
            nomorAntrian: 2,
            serviceId: 2003
        }
    ];
    
    // Sample services data
    const sampleServices = [
        {
            id: 2001,
            patientId: 1001,
            noRM: 'RM001',
            nama: 'Budi Santoso',
            poli: 'Poli Umum',
            tanggal: today,
            waktu: '09:30:00',
            anamnesa: 'Pasien mengeluh demam sejak 3 hari yang lalu, disertai batuk berdahak',
            tekananDarah: '120/80',
            suhu: '38.5',
            nadi: '88',
            beratBadan: '68',
            diagnosa: 'ISPA (Infeksi Saluran Pernapasan Atas)',
            tindakan: 'Pemberian obat antipiretik (Paracetamol 500mg 3x1), Amoxicillin 500mg 3x1, OBH sirup 3x1 sendok makan. Istirahat yang cukup dan minum air putih minimal 2 liter per hari.',
            catatan: 'Kontrol kembali jika demam tidak turun dalam 3 hari',
            dokter: 'dr. Ahmad Hidayat'
        },
        {
            id: 2002,
            patientId: 1003,
            noRM: 'RM003',
            nama: 'Ahmad Fauzi',
            poli: 'Poli Gigi',
            tanggal: yesterdayStr,
            waktu: '10:15:00',
            anamnesa: 'Pasien mengeluh sakit gigi pada geraham kanan bawah sejak 2 hari',
            tekananDarah: '110/70',
            suhu: '36.7',
            nadi: '76',
            beratBadan: '72',
            diagnosa: 'Karies Gigi M1 Kanan Bawah',
            tindakan: 'Penambalan gigi dengan bahan resin komposit. Pemberian analgesik (Asam Mefenamat 500mg 3x1) dan antibiotik (Amoxicillin 500mg 3x1) selama 3 hari.',
            catatan: 'Hindari makanan keras, kontrol 1 minggu lagi',
            dokter: 'drg. Siti Aminah'
        },
        {
            id: 2003,
            patientId: 1004,
            noRM: 'RM004',
            nama: 'Dewi Lestari',
            poli: 'Poli Umum',
            tanggal: yesterdayStr,
            waktu: '11:00:00',
            anamnesa: 'Pasien datang untuk pemeriksaan kesehatan rutin, tidak ada keluhan',
            tekananDarah: '115/75',
            suhu: '36.5',
            nadi: '72',
            beratBadan: '55',
            diagnosa: 'Sehat, tidak ada kelainan',
            tindakan: 'Pemeriksaan fisik lengkap, pemeriksaan tekanan darah, gula darah sewaktu (hasil: 95 mg/dL - normal). Edukasi pola hidup sehat.',
            catatan: 'Dianjurkan untuk check up rutin 6 bulan sekali',
            dokter: 'dr. Ahmad Hidayat'
        }
    ];
    
    // Sample report data
    const sampleReportData = [
        {
            id: 2001,
            patientId: 1001,
            noRM: 'RM001',
            nama: 'Budi Santoso',
            poli: 'Poli Umum',
            tanggal: today,
            waktu: '09:30:00',
            anamnesa: 'Pasien mengeluh demam sejak 3 hari yang lalu, disertai batuk berdahak',
            tekananDarah: '120/80',
            suhu: '38.5',
            nadi: '88',
            beratBadan: '68',
            diagnosa: 'ISPA (Infeksi Saluran Pernapasan Atas)',
            tindakan: 'Pemberian obat antipiretik (Paracetamol 500mg 3x1), Amoxicillin 500mg 3x1, OBH sirup 3x1 sendok makan. Istirahat yang cukup dan minum air putih minimal 2 liter per hari.',
            catatan: 'Kontrol kembali jika demam tidak turun dalam 3 hari',
            dokter: 'dr. Ahmad Hidayat',
            jenisKelamin: 'Laki-laki',
            umur: calculateAge('1985-05-15')
        },
        {
            id: 2002,
            patientId: 1003,
            noRM: 'RM003',
            nama: 'Ahmad Fauzi',
            poli: 'Poli Gigi',
            tanggal: yesterdayStr,
            waktu: '10:15:00',
            anamnesa: 'Pasien mengeluh sakit gigi pada geraham kanan bawah sejak 2 hari',
            tekananDarah: '110/70',
            suhu: '36.7',
            nadi: '76',
            beratBadan: '72',
            diagnosa: 'Karies Gigi M1 Kanan Bawah',
            tindakan: 'Penambalan gigi dengan bahan resin komposit. Pemberian analgesik (Asam Mefenamat 500mg 3x1) dan antibiotik (Amoxicillin 500mg 3x1) selama 3 hari.',
            catatan: 'Hindari makanan keras, kontrol 1 minggu lagi',
            dokter: 'drg. Siti Aminah',
            jenisKelamin: 'Laki-laki',
            umur: calculateAge('1995-03-10')
        },
        {
            id: 2003,
            patientId: 1004,
            noRM: 'RM004',
            nama: 'Dewi Lestari',
            poli: 'Poli Umum',
            tanggal: yesterdayStr,
            waktu: '11:00:00',
            anamnesa: 'Pasien datang untuk pemeriksaan kesehatan rutin, tidak ada keluhan',
            tekananDarah: '115/75',
            suhu: '36.5',
            nadi: '72',
            beratBadan: '55',
            diagnosa: 'Sehat, tidak ada kelainan',
            tindakan: 'Pemeriksaan fisik lengkap, pemeriksaan tekanan darah, gula darah sewaktu (hasil: 95 mg/dL - normal). Edukasi pola hidup sehat.',
            catatan: 'Dianjurkan untuk check up rutin 6 bulan sekali',
            dokter: 'dr. Ahmad Hidayat',
            jenisKelamin: 'Perempuan',
            umur: calculateAge('1988-12-25')
        }
    ];
    
    patients = samplePatients;
    services = sampleServices;
    reportData = sampleReportData;
    saveToLocalStorage();
}

// Login Handler
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        showDashboard(user.role);
    } else {
        alert('Username atau password salah!');
    }
}

// Show Dashboard based on Role
function showDashboard(role) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show appropriate dashboard
    switch(role) {
        case 'pendaftaran':
            document.getElementById('pendaftaranPage').classList.add('active');
            document.getElementById('userNamePendaftaran').textContent = currentUser.name;
            loadPendaftaranDashboard();
            break;
        case 'dokter':
            document.getElementById('dokterPage').classList.add('active');
            document.getElementById('userNameDokter').textContent = currentUser.name;
            loadDokterDashboard();
            break;
        case 'pelaporan':
            document.getElementById('pelaporanPage').classList.add('active');
            document.getElementById('userNamePelaporan').textContent = currentUser.name;
            loadPelaporanDashboard();
            break;
    }
}

// Logout
function logout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('loginForm').reset();
}

// ========== PENDAFTARAN MODULE ==========

function loadPendaftaranDashboard() {
    updatePendaftaranStats();
    renderPasienTable();
    generateNoRM();
}

function updatePendaftaranStats() {
    const today = new Date().toISOString().split('T')[0];
    const todayPatients = patients.filter(p => p.tanggalDaftar === today);
    const waiting = patients.filter(p => p.status === 'menunggu');
    
    document.getElementById('totalPasienHariIni').textContent = todayPatients.length;
    document.getElementById('totalPasienAktif').textContent = patients.length;
    document.getElementById('pasienMenunggu').textContent = waiting.length;
}

function renderPasienTable() {
    const tbody = document.getElementById('tablePasien');
    tbody.innerHTML = '';
    
    patients.forEach(patient => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${patient.noRM}</td>
            <td>${patient.nama}</td>
            <td>${formatDate(patient.tanggalLahir)}</td>
            <td>${patient.jenisKelamin}</td>
            <td>${patient.noTelepon}</td>
            <td>${patient.poli}</td>
            <td><span class="status-badge status-${patient.status}">${getStatusText(patient.status)}</span></td>
            <td>
                <button class="btn btn-info btn-sm" onclick="viewPatientDetail('${patient.id}')">Detail</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function generateNoRM() {
    const lastRM = patients.length > 0 ? 
        Math.max(...patients.map(p => parseInt(p.noRM.replace('RM', '')))) : 0;
    const newRM = 'RM' + String(lastRM + 1).padStart(3, '0');
    document.getElementById('noRM').value = newRM;
}

function handlePendaftaran(e) {
    e.preventDefault();
    
    const formData = {
        id: Date.now(),
        noRM: document.getElementById('noRM').value,
        nik: document.getElementById('nik').value,
        nama: document.getElementById('namaLengkap').value,
        tanggalLahir: document.getElementById('tanggalLahir').value,
        jenisKelamin: document.getElementById('jenisKelamin').value,
        alamat: document.getElementById('alamat').value,
        noTelepon: document.getElementById('noTelepon').value,
        poli: document.getElementById('poliTujuan').value,
        keluhan: document.getElementById('keluhan').value,
        status: 'menunggu',
        tanggalDaftar: document.getElementById('tanggalDaftar').value,
        nomorAntrian: getNextAntrian(document.getElementById('poliTujuan').value)
    };
    
    patients.push(formData);
    saveToLocalStorage();
    
    closeModal('modalPendaftaran');
    document.getElementById('formPendaftaran').reset();
    
    alert('Pasien berhasil didaftarkan!\nNo. RM: ' + formData.noRM + '\nNo. Antrian: ' + formData.nomorAntrian);
    
    loadPendaftaranDashboard();
}

function getNextAntrian(poli) {
    const today = new Date().toISOString().split('T')[0];
    const poliPatients = patients.filter(p => p.poli === poli && p.tanggalDaftar === today);
    return poliPatients.length + 1;
}

function searchPasien() {
    const searchTerm = document.getElementById('searchPasien').value.toLowerCase();
    const filteredPatients = patients.filter(p => 
        p.nama.toLowerCase().includes(searchTerm) ||
        p.noRM.toLowerCase().includes(searchTerm) ||
        p.nik.includes(searchTerm)
    );
    
    const tbody = document.getElementById('tablePasien');
    tbody.innerHTML = '';
    
    filteredPatients.forEach(patient => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${patient.noRM}</td>
            <td>${patient.nama}</td>
            <td>${formatDate(patient.tanggalLahir)}</td>
            <td>${patient.jenisKelamin}</td>
            <td>${patient.noTelepon}</td>
            <td>${patient.poli}</td>
            <td><span class="status-badge status-${patient.status}">${getStatusText(patient.status)}</span></td>
            <td>
                <button class="btn btn-info btn-sm" onclick="viewPatientDetail('${patient.id}')">Detail</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ========== DOKTER/POLI MODULE ==========

function loadDokterDashboard() {
    updateDokterStats();
    renderPasienPoliTable();
}

function updateDokterStats() {
    const today = new Date().toISOString().split('T')[0];
    const waiting = patients.filter(p => p.status === 'menunggu' && p.tanggalDaftar === today);
    const done = services.filter(s => s.tanggal === today);
    const dilayani = patients.filter(p => p.status === 'dilayani' && p.tanggalDaftar === today);
    
    document.getElementById('antrian').textContent = waiting.length;
    document.getElementById('selesaiDilayani').textContent = done.length;
    document.getElementById('totalPelayananHariIni').textContent = done.length + dilayani.length;
}

function renderPasienPoliTable() {
    const tbody = document.getElementById('tablePasienPoli');
    tbody.innerHTML = '';
    
    const today = new Date().toISOString().split('T')[0];
    const todayPatients = patients.filter(p => p.tanggalDaftar === today);
    
    todayPatients.forEach(patient => {
        const tr = document.createElement('tr');
        const umur = calculateAge(patient.tanggalLahir);
        
        tr.innerHTML = `
            <td>${patient.nomorAntrian}</td>
            <td>${patient.noRM}</td>
            <td>${patient.nama}</td>
            <td>${umur} tahun</td>
            <td>${patient.keluhan || '-'}</td>
            <td><span class="status-badge status-${patient.status}">${getStatusText(patient.status)}</span></td>
            <td>
                ${patient.status === 'selesai' ? 
                    '<button class="btn btn-info btn-sm" onclick="viewPatientDetail(\'' + patient.id + '\')">Detail</button>' :
                    '<button class="btn btn-success btn-sm" onclick="layaniPasien(\'' + patient.id + '\')">Layani</button>'
                }
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function layaniPasien(patientId) {
    const patient = patients.find(p => p.id == patientId);
    if (!patient) return;
    
    // Update status to dilayani
    patient.status = 'dilayani';
    saveToLocalStorage();
    
    // Fill patient info in modal
    document.getElementById('pelayananPasienId').value = patient.id;
    document.getElementById('infNoRM').textContent = patient.noRM;
    document.getElementById('infNama').textContent = patient.nama;
    document.getElementById('infUmur').textContent = calculateAge(patient.tanggalLahir) + ' tahun';
    document.getElementById('infJK').textContent = patient.jenisKelamin;
    
    showModal('modalPelayanan');
    loadDokterDashboard();
}

function handlePelayanan(e) {
    e.preventDefault();
    
    const patientId = document.getElementById('pelayananPasienId').value;
    const patient = patients.find(p => p.id == patientId);
    
    const serviceData = {
        id: Date.now(),
        patientId: patientId,
        noRM: patient.noRM,
        nama: patient.nama,
        poli: patient.poli,
        tanggal: new Date().toISOString().split('T')[0],
        waktu: new Date().toLocaleTimeString('id-ID'),
        anamnesa: document.getElementById('anamnesa').value,
        tekananDarah: document.getElementById('tekananDarah').value,
        suhu: document.getElementById('suhu').value,
        nadi: document.getElementById('nadi').value,
        beratBadan: document.getElementById('beratBadan').value,
        diagnosa: document.getElementById('diagnosa').value,
        tindakan: document.getElementById('tindakan').value,
        catatan: document.getElementById('catatan').value,
        dokter: currentUser.name
    };
    
    services.push(serviceData);
    
    // Update patient status to selesai
    patient.status = 'selesai';
    patient.serviceId = serviceData.id;
    
    // Add to report data
    reportData.push({
        ...serviceData,
        jenisKelamin: patient.jenisKelamin,
        umur: calculateAge(patient.tanggalLahir)
    });
    
    saveToLocalStorage();
    
    closeModal('modalPelayanan');
    document.getElementById('formPelayanan').reset();
    
    alert('Pelayanan pasien berhasil disimpan!');
    
    loadDokterDashboard();
}

function searchPasienPoli() {
    const searchTerm = document.getElementById('searchPasienPoli').value.toLowerCase();
    const today = new Date().toISOString().split('T')[0];
    const todayPatients = patients.filter(p => p.tanggalDaftar === today);
    
    const filteredPatients = todayPatients.filter(p => 
        p.nama.toLowerCase().includes(searchTerm) ||
        p.noRM.toLowerCase().includes(searchTerm) ||
        (p.keluhan && p.keluhan.toLowerCase().includes(searchTerm))
    );
    
    const tbody = document.getElementById('tablePasienPoli');
    tbody.innerHTML = '';
    
    filteredPatients.forEach(patient => {
        const tr = document.createElement('tr');
        const umur = calculateAge(patient.tanggalLahir);
        
        tr.innerHTML = `
            <td>${patient.nomorAntrian}</td>
            <td>${patient.noRM}</td>
            <td>${patient.nama}</td>
            <td>${umur} tahun</td>
            <td>${patient.keluhan || '-'}</td>
            <td><span class="status-badge status-${patient.status}">${getStatusText(patient.status)}</span></td>
            <td>
                ${patient.status === 'selesai' ? 
                    '<button class="btn btn-info btn-sm" onclick="viewPatientDetail(\'' + patient.id + '\')">Detail</button>' :
                    '<button class="btn btn-success btn-sm" onclick="layaniPasien(\'' + patient.id + '\')">Layani</button>'
                }
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// ========== PELAPORAN MODULE ==========

function loadPelaporanDashboard() {
    updatePelaporanStats();
    renderLaporanTable();
}

function updatePelaporanStats() {
    const filtered = filterReportData();
    const uniquePatients = [...new Set(filtered.map(r => r.noRM))];
    const pasienBaru = filtered.filter(r => {
        const patient = patients.find(p => p.noRM === r.noRM);
        return patient && patient.tanggalDaftar === r.tanggal;
    });
    
    document.getElementById('totalKunjungan').textContent = filtered.length;
    document.getElementById('pasienBaru').textContent = pasienBaru.length;
    document.getElementById('pasienLama').textContent = filtered.length - pasienBaru.length;
    
    // Calculate average
    const days = getUniqueDays(filtered);
    const avg = days > 0 ? Math.round(filtered.length / days) : 0;
    document.getElementById('rataKunjungan').textContent = avg;
}

function filterReportData() {
    const periode = document.getElementById('filterPeriode').value;
    const poli = document.getElementById('filterPoli').value;
    const tanggalMulai = document.getElementById('filterTanggalMulai').value;
    const tanggalAkhir = document.getElementById('filterTanggalAkhir').value;
    
    let filtered = [...reportData];
    
    // Filter by periode
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    
    switch(periode) {
        case 'hari_ini':
            filtered = filtered.filter(r => r.tanggal === todayStr);
            break;
        case 'minggu_ini':
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            const weekAgoStr = weekAgo.toISOString().split('T')[0];
            filtered = filtered.filter(r => r.tanggal >= weekAgoStr && r.tanggal <= todayStr);
            break;
        case 'bulan_ini':
            const monthStart = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
            filtered = filtered.filter(r => r.tanggal >= monthStart && r.tanggal <= todayStr);
            break;
        case 'custom':
            if (tanggalMulai && tanggalAkhir) {
                filtered = filtered.filter(r => r.tanggal >= tanggalMulai && r.tanggal <= tanggalAkhir);
            }
            break;
    }
    
    // Filter by poli
    if (poli) {
        filtered = filtered.filter(r => r.poli === poli);
    }
    
    return filtered;
}

function renderLaporanTable() {
    const tbody = document.getElementById('tableLaporan');
    tbody.innerHTML = '';
    
    const filtered = filterReportData();
    
    filtered.forEach(report => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${formatDate(report.tanggal)}</td>
            <td>${report.noRM}</td>
            <td>${report.nama}</td>
            <td>${report.poli}</td>
            <td>${report.diagnosa}</td>
            <td>${report.tindakan}</td>
            <td><span class="status-badge status-selesai">Selesai</span></td>
        `;
        tbody.appendChild(tr);
    });
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">Tidak ada data</td></tr>';
    }
}

function filterLaporan() {
    updatePelaporanStats();
    renderLaporanTable();
}

function exportLaporan() {
    const filtered = filterReportData();
    
    if (filtered.length === 0) {
        alert('Tidak ada data untuk di-export');
        return;
    }
    
    // Create CSV content
    let csv = 'Tanggal,No. RM,Nama Pasien,Poli,Diagnosa,Tindakan,Dokter\n';
    
    filtered.forEach(report => {
        csv += `${report.tanggal},${report.noRM},${report.nama},${report.poli},"${report.diagnosa}","${report.tindakan}",${report.dokter}\n`;
    });
    
    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Laporan_Kunjungan_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    alert('Laporan berhasil di-export!');
}

function getUniqueDays(data) {
    const uniqueDates = [...new Set(data.map(r => r.tanggal))];
    return uniqueDates.length;
}

// ========== UTILITY FUNCTIONS ==========

function showModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function viewPatientDetail(patientId) {
    const patient = patients.find(p => p.id == patientId);
    if (!patient) return;
    
    const service = services.find(s => s.patientId == patientId);
    
    let detailHTML = `
        <div style="padding: 25px;">
            <h3 style="margin-bottom: 20px; color: var(--primary-color);">Informasi Pasien</h3>
            <div class="info-grid" style="margin-bottom: 20px;">
                <div><strong>No. RM:</strong> ${patient.noRM}</div>
                <div><strong>NIK:</strong> ${patient.nik}</div>
                <div><strong>Nama:</strong> ${patient.nama}</div>
                <div><strong>Tanggal Lahir:</strong> ${formatDate(patient.tanggalLahir)}</div>
                <div><strong>Umur:</strong> ${calculateAge(patient.tanggalLahir)} tahun</div>
                <div><strong>Jenis Kelamin:</strong> ${patient.jenisKelamin}</div>
                <div><strong>No. Telepon:</strong> ${patient.noTelepon}</div>
                <div><strong>Poli:</strong> ${patient.poli}</div>
                <div style="grid-column: 1 / -1;"><strong>Alamat:</strong> ${patient.alamat}</div>
            </div>
    `;
    
    if (service) {
        detailHTML += `
            <h3 style="margin: 20px 0; color: var(--primary-color);">Riwayat Pelayanan</h3>
            <div class="patient-info-box">
                <p><strong>Tanggal Pelayanan:</strong> ${formatDate(service.tanggal)} ${service.waktu}</p>
                <p><strong>Dokter:</strong> ${service.dokter}</p>
                <p><strong>Anamnesa:</strong> ${service.anamnesa}</p>
                <p><strong>Vital Signs:</strong></p>
                <ul style="margin-left: 20px;">
                    <li>Tekanan Darah: ${service.tekananDarah || '-'}</li>
                    <li>Suhu: ${service.suhu || '-'}°C</li>
                    <li>Nadi: ${service.nadi || '-'} x/menit</li>
                    <li>Berat Badan: ${service.beratBadan || '-'} kg</li>
                </ul>
                <p><strong>Diagnosa:</strong> ${service.diagnosa}</p>
                <p><strong>Tindakan/Terapi:</strong> ${service.tindakan}</p>
                ${service.catatan ? `<p><strong>Catatan:</strong> ${service.catatan}</p>` : ''}
            </div>
        `;
    }
    
    detailHTML += '</div>';
    
    document.getElementById('detailPasienContent').innerHTML = detailHTML;
    showModal('modalDetail');
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

function getStatusText(status) {
    const statusMap = {
        'menunggu': 'Menunggu',
        'dilayani': 'Sedang Dilayani',
        'selesai': 'Selesai'
    };
    return statusMap[status] || status;
}

// ========== LOCAL STORAGE ==========

function saveToLocalStorage() {
    localStorage.setItem('patients', JSON.stringify(patients));
    localStorage.setItem('services', JSON.stringify(services));
    localStorage.setItem('reportData', JSON.stringify(reportData));
}

function loadFromLocalStorage() {
    const storedPatients = localStorage.getItem('patients');
    const storedServices = localStorage.getItem('services');
    const storedReportData = localStorage.getItem('reportData');
    
    if (storedPatients) patients = JSON.parse(storedPatients);
    if (storedServices) services = JSON.parse(storedServices);
    if (storedReportData) reportData = JSON.parse(storedReportData);
    
    // Check if user is already logged in
    const storedUser = sessionStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
        showDashboard(currentUser.role);
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}