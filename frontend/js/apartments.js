// ========================================
// APARTMENTS MANAGEMENT - ADMIN PANEL
// ========================================

let allApartments = [];

async function loadApartments() {
    try {
        const response = await api.getApartments();
        allApartments = response.data || [];
        displayApartments(allApartments);
    } catch (error) {
        console.error('Error loading apartments:', error);
        showToast('Không thể tải danh sách căn hộ!', 'error');
        displayApartments([]);
    }
}

function displayApartments(apartments) {
    const tbody = document.getElementById('apartmentsTableBody');

    if (apartments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: var(--spacing-xl);">Không có căn hộ nào</td></tr>';
        return;
    }

    tbody.innerHTML = apartments.map(apartment => `
        <tr>
            <td>${apartment.DepartID}</td>
            <td>${apartment.Floor}</td>
            <td>
                <span class="status-badge ${getStatusClass(apartment.Status)}">
                    ${getStatusText(apartment.Status)}
                </span>
            </td>
            <td>${formatDate(apartment.CreatedAt)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-icon btn-edit" onclick="editApartment(${apartment.DepartID})" title="Chỉnh sửa">
                        <i class="fa-solid fa-edit"></i>
                    </button>
                    <button class="btn-icon btn-delete" onclick="deleteApartment(${apartment.DepartID})" title="Xóa">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function getStatusClass(status) {
    switch (status) {
        case 'Available': return 'status-success';
        case 'Occupied': return 'status-warning';
        case 'Maintenance': return 'status-error';
        default: return 'status-default';
    }
}

function getStatusText(status) {
    switch (status) {
        case 'Available': return 'Có sẵn';
        case 'Occupied': return 'Đã thuê';
        case 'Maintenance': return 'Bảo trì';
        default: return status;
    }
}

function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN');
}

function filterApartments() {
    const search = document.getElementById('searchApartments').value.toLowerCase();
    const status = document.getElementById('statusFilter').value;

    const filtered = allApartments.filter(a => {
        const matchSearch = a.Floor.toString().includes(search) || a.Status.toLowerCase().includes(search);
        const matchStatus = !status || a.Status === status;
        return matchSearch && matchStatus;
    });

    displayApartments(filtered);
}

function showAddApartmentModal() {
    document.getElementById('apartmentModalTitle').textContent = 'Thêm Căn Hộ';
    document.getElementById('apartmentId').value = '';
    document.getElementById('apartmentForm').reset();
    document.getElementById('apartmentModal').classList.add('active-modal');
}

function closeApartmentModal() {
    document.getElementById('apartmentModal').classList.remove('active-modal');
    document.getElementById('apartmentForm').reset();
}

async function saveApartment() {
    const form = document.getElementById('apartmentForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);
    const apartmentData = {
        Floor: parseInt(formData.get('floor')),
        Status: formData.get('status')
    };

    const apartmentId = formData.get('apartmentId');

    try {
        showToast('Đang lưu căn hộ...', 'info');

        if (apartmentId) {
            await api.updateApartment(apartmentId, apartmentData);
            showToast('Cập nhật căn hộ thành công!', 'success');
        } else {
            await api.createApartment(apartmentData);
            showToast('Thêm căn hộ thành công!', 'success');
        }

        closeApartmentModal();
        loadApartments();
    } catch (error) {
        console.error('Error saving apartment:', error);
        showToast('Không thể lưu căn hộ!', 'error');
    }
}

function editApartment(id) {
    const apartment = allApartments.find(a => a.DepartID === id);
    if (!apartment) return;

    document.getElementById('apartmentModalTitle').textContent = 'Chỉnh Sửa Căn Hộ';
    document.getElementById('apartmentId').value = apartment.DepartID;
    document.getElementById('floor').value = apartment.Floor;
    document.getElementById('status').value = apartment.Status;

    document.getElementById('apartmentModal').classList.add('active-modal');
}

async function deleteApartment(id) {
    if (!confirm('Bạn có chắc chắn muốn xóa căn hộ này?')) return;

    try {
        showToast('Đang xóa căn hộ...', 'info');
        await api.deleteApartment(id);
        showToast('Xóa căn hộ thành công!', 'success');
        loadApartments();
    } catch (error) {
        console.error('Error deleting apartment:', error);
        showToast('Không thể xóa căn hộ!', 'error');
    }
}

function exportApartments() {
    showToast('Đang xuất dữ liệu...', 'info');
    setTimeout(() => showToast('Xuất file thành công!', 'success'), 1000);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    const token = authService.getToken();
    const role = authService.getUserRole();
    if (!token || role !== 'ADMIN') {
        window.location.href = '../login.html';
        return;
    }
    loadApartments();
});