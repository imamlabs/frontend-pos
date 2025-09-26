$(document).ready(function () {
    // 1. Logika Sidebar Toggle (berlaku untuk semua halaman)
    $('#sidebar-toggle').on('click', function () {
        $('body').toggleClass('sidebar-toggled');
    });

    // ===============================================
    // FUNGSI-FUNGSI GLOBAL (Bisa dipakai di banyak halaman)
    // ===============================================
    function formatRupiah(number) { 
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number); 
    }
    const liveToastEl = document.getElementById('liveToast');
    const liveToast = liveToastEl ? new bootstrap.Toast(liveToastEl) : null;
    function showToast(message) {
        if (liveToast) {
            $('#liveToast .toast-body').text(message);
            liveToast.show();
        }
    }

    // ===============================================
    // FUNGSI UNTUK HALAMAN SALES (index.html)
    // ===============================================
    if ($('#pos-form').length) {
        const products_pos = { 'MA001': { name: 'Pop Mie Rasa Ayam', price: 5000 }, 'MA002': { name: 'Indomie Goreng Original', price: 2500 }, 'MA003': { name: 'Indomie Soto Kuah', price: 2500 }, 'MN001': { name: 'Teh Botol Sosro', price: 3500 }, 'MN002': { name: 'Aqua 600ml', price: 3000 }, 'MN003': { name: 'Coca-Cola Can', price: 6000 }, 'SK001': { name: 'Chitato Sapi Panggang', price: 11000 }, 'SK002': { name: 'Taro Net', price: 2000 }, 'SK003': { name: 'Silverqueen 65gr', price: 15000 }, 'PR001': { name: 'Rokok Sampoerna Mild', price: 28000 }, 'PR002': { name: 'Paracetamol Tablet', price: 7500 }, 'ATK01': { name: 'Pulpen Standard AE7', price: 2500 }, 'ATK02': { name: 'Buku Tulis Sidu 38', price: 4000 }, 'RT001': { name: 'Deterjen Rinso 1kg', price: 25000 }, 'RT002': { name: 'Sabun Mandi Lifebuoy', price: 4500 }, 'RT003': { name: 'Sikat Gigi Pepsodent', price: 6000 }, 'MK001': { name: 'Minyak Goreng Sania 2L', price: 35000 }, 'MK002': { name: 'Gula Pasir Gulaku 1kg', price: 16000 }, 'MK003': { name: 'Kecap Bango 500ml', price: 22000 }, 'MK004': { name: 'Sarden ABC', price: 12000 } };
        let cartTable = $('#cartTable').DataTable({ "data": [], "columns": [ { "data": null, "render": (data, type, row, meta) => meta.row + 1, "width": "5%" }, { "data": "barcode" }, { "data": "name" }, { "data": "price", "render": data => new Intl.NumberFormat('id-ID').format(data) }, { "data": "qty", "width": "10%" }, { "data": "total", "render": data => new Intl.NumberFormat('id-ID').format(data) }, { "data": null, "defaultContent": '<button class="btn btn-sm btn-danger btn-delete"><i class="fas fa-trash"></i></button>', "orderable": false, "width": "15%" } ], "pageLength": 10, "lengthChange": true, "info": true, "searching": true });
        function updateTotals() { let subTotal = 0; cartTable.rows().data().each(function (item) { subTotal += item.total; }); const discount = parseFloat($('#discount-input').val()) || 0; const grandTotal = subTotal - discount; $('#sub-total').text(new Intl.NumberFormat('id-ID').format(subTotal)); $('#grand-total').text(new Intl.NumberFormat('id-ID').format(grandTotal)); $('#grand-total-display').text(new Intl.NumberFormat('id-ID').format(grandTotal)); updateChange(); }
        function updateChange() { const grandTotalText = $('#grand-total').text().replace(/\./g, ''); const grandTotal = parseFloat(grandTotalText) || 0; const cash = parseFloat($('#cash-input').val()) || 0; const change = cash - grandTotal; $('#change-display').text(new Intl.NumberFormat('id-ID').format(change >= 0 ? change : 0)); }
        function loadInitialData() { const initialItems = [ { barcode: 'MA002', qty: 1 }, { barcode: 'MA003', qty: 3 }, { barcode: 'MA001', qty: 1 } ]; initialItems.forEach(item => { const product = products_pos[item.barcode]; if (product) { const newItem = { barcode: item.barcode, name: product.name, price: product.price, qty: item.qty, total: product.price * item.qty }; cartTable.row.add(newItem); } }); cartTable.draw(); updateTotals(); }
        $('#pos-form').on('submit', function (e) { e.preventDefault(); const barcode = $('#barcode-input').val().trim(); const qty = parseInt($('#qty-input').val()) || 1; const product = products_pos[barcode]; if (product) { const newItem = { barcode: barcode, name: product.name, price: product.price, qty: qty, total: product.price * qty }; cartTable.row.add(newItem).draw(); updateTotals(); $('#barcode-input').val('').focus(); $('#qty-input').val('1'); } else { alert('Produk tidak ditemukan!'); } });
        $('#cash-input, #discount-input').on('input', updateTotals);
        $('#cartTable tbody').on('click', '.btn-delete', function () { cartTable.row($(this).parents('tr')).remove().draw(); updateTotals(); });
        loadInitialData();
    }

    // =======================================================
    // FUNGSI UNTUK HALAMAN DASHBOARD (dashboard.html)
    // =======================================================
    if ($('#produkTerlarisChart').length) {
        const ctx = document.getElementById('produkTerlarisChart');
        new Chart(ctx, { type: 'bar', data: { labels: ['Pensil 2B', 'Aqua', 'Buku Sidu', 'Pulpen Pilot', 'Pop Mie'], datasets: [{ label: 'Jumlah Terjual', data: [5, 2, 2, 2, 1], backgroundColor: [ 'rgba(78, 115, 223, 0.8)', 'rgba(28, 200, 138, 0.8)', 'rgba(246, 194, 62, 0.8)', 'rgba(231, 74, 59, 0.8)', 'rgba(54, 185, 204, 0.8)' ], borderWidth: 1 }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } } });
    }
    
    // =======================================================
    // FUNGSI UNTUK VALIDASI FORM (add-user.html)
    // =======================================================
    const forms = document.querySelectorAll('.needs-validation');
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });

    // =======================================================
    // FUNGSI UNTUK HALAMAN CRUD PRODUCTS (products.html)
    // =======================================================
    if ($('#productsTable').length) {
        let productData = [{ id: 1, barcode: 'MA001', name: 'Pop Mie Rasa Ayam', price: 5000, stock: 100 }, { id: 2, barcode: 'MA002', name: 'Indomie Goreng Original', price: 2500, stock: 250 }, { id: 3, barcode: 'MN001', name: 'Teh Botol Sosro', price: 3500, stock: 150 }, { id: 4, barcode: 'SK001', name: 'Chitato Sapi Panggang', price: 11000, stock: 80 }];
        const productModal = new bootstrap.Modal(document.getElementById('productModal'));
        const confirmDeleteModal = new bootstrap.Modal(document.getElementById('confirmDeleteModal'));
        let productToDeleteId = null;
        let productsTable = $('#productsTable').DataTable({ data: productData, columns: [ { "data": null, "render": (data, type, row, meta) => meta.row + 1 }, { "data": "barcode" }, { "data": "name" }, { "data": "price", "render": data => new Intl.NumberFormat('id-ID').format(data) }, { "data": "stock" }, { "data": "id", "render": id => `<button class="btn btn-sm btn-edit me-2" data-id="${id}">Edit</button><button class="btn btn-sm btn-delete" data-id="${id}">Delete</button>`, "orderable": false } ] });
        $('#addNewProductBtn').on('click', function() { $('#productForm')[0].reset(); $('#productId').val(''); $('#productModalLabel').text('Add New Product'); });
        $('#productForm').on('submit', function(e) { e.preventDefault(); const product = { id: $('#productId').val(), barcode: $('#productBarcode').val(), name: $('#productName').val(), price: parseFloat($('#productPrice').val()), stock: parseInt($('#productStock').val()) }; if (product.id) { const index = productData.findIndex(p => p.id == product.id); productData[index] = product; showToast('Product updated successfully!'); } else { product.id = Date.now(); productData.push(product); showToast('Product added successfully!'); } productsTable.clear().rows.add(productData).draw(); productModal.hide(); });
        $('#productsTable tbody').on('click', '.btn-edit', function() { const id = $(this).data('id'); const product = productData.find(p => p.id == id); $('#productId').val(product.id); $('#productBarcode').val(product.barcode); $('#productName').val(product.name); $('#productPrice').val(product.price); $('#productStock').val(product.stock); $('#productModalLabel').text('Edit Product'); productModal.show(); });
        $('#productsTable tbody').on('click', '.btn-delete', function() { productToDeleteId = $(this).data('id'); confirmDeleteModal.show(); });
        $('#confirmDeleteBtn').on('click', function() { productData = productData.filter(p => p.id != productToDeleteId); productsTable.clear().rows.add(productData).draw(); confirmDeleteModal.hide(); showToast('Product deleted successfully!'); });
    }

    // =======================================================
    // FUNGSI UNTUK HALAMAN CUSTOMERS (customers.html)
    // =======================================================
    if ($('#customer-display-area').length) {
        let customerData = [{ id: 1, name: 'Donny Kurniawan', phone: '08123456789', email: 'donny@example.com', level: 'Gold', points: 1500, lastVisit: '2025-08-05', transactions: [{date: '2025-08-05', total: 500000}, {date: '2025-07-20', total: 250000}] }, { id: 2, name: 'Adonia Vincent', phone: '08234567890', email: 'adonia@example.com', level: 'Silver', points: 750, lastVisit: '2025-08-01', transactions: [{date: '2025-08-01', total: 150000}] }, { id: 3, name: 'Ratna Hariningsih', phone: '08345678901', email: 'ratna@example.com', level: 'Bronze', points: 250, lastVisit: '2025-06-15', transactions: [{date: '2025-06-15', total: 80000}] }, { id: 4, name: 'Budi Santoso', phone: '08456789012', email: 'budi@example.com', level: 'Silver', points: 900, lastVisit: '2025-08-04', transactions: [{date: '2025-08-04', total: 320000}]}, { id: 5, name: 'Citra Lestari', phone: '08567890123', email: 'citra@example.com', level: 'Gold', points: 2100, lastVisit: '2025-08-06', transactions: [{date: '2025-08-06', total: 750000}]}, { id: 6, name: 'Eko Prasetyo', phone: '08678901234', email: 'eko@example.com', level: 'Bronze', points: 150, lastVisit: '2025-05-10', transactions: [{date: '2025-05-10', total: 50000}]}, { id: 7, name: 'Fajar Nugroho', phone: '08789012345', email: 'fajar@example.com', level: 'Silver', points: 620, lastVisit: '2025-07-28', transactions: [{date: '2025-07-28', total: 210000}]}, { id: 8, name: 'Gita Permata', phone: '08890123456', email: 'gita@example.com', level: 'Gold', points: 1850, lastVisit: '2025-08-03', transactions: [{date: '2025-08-03', total: 450000}]}, { id: 9, name: 'Hendra Wijaya', phone: '08901234567', email: 'hendra@example.com', level: 'Bronze', points: 50, lastVisit: '2025-01-20', transactions: [{date: '2025-01-20', total: 30000}]}, { id: 10, name: 'Indah Sari', phone: '08112345678', email: 'indah@example.com', level: 'Silver', points: 810, lastVisit: '2025-08-02', transactions: [{date: '2025-08-02', total: 180000}]}, { id: 11, name: 'Joko Susilo', phone: '08122345679', email: 'joko@example.com', level: 'Gold', points: 3200, lastVisit: '2025-08-05', transactions: [{date: '2025-08-05', total: 1200000}]}, { id: 12, name: 'Kartika Dewi', phone: '08133456780', email: 'kartika@example.com', level: 'Bronze', points: 300, lastVisit: '2025-07-11', transactions: [{date: '2025-07-11', total: 95000}]}, { id: 13, name: 'Lia Amelia', phone: '08144567891', email: 'lia@example.com', level: 'Silver', points: 550, lastVisit: '2025-06-30', transactions: [{date: '2025-06-30', total: 130000}]}, { id: 14, name: 'Muhammad Iqbal', phone: '08155678902', email: 'iqbal@example.com', level: 'Gold', points: 1650, lastVisit: '2025-08-04', transactions: [{date: '2025-08-04', total: 400000}]}, { id: 15, name: 'Nina Zatulini', phone: '08166789013', email: 'nina@example.com', level: 'Bronze', points: 450, lastVisit: '2025-08-01', transactions: [{date: '2025-08-01', total: 110000}]}, { id: 16, name: 'Putri Ayu', phone: '08177890124', email: 'putri@example.com', level: 'Gold', points: 2500, lastVisit: '2025-08-06', transactions: [{date: '2025-08-06', total: 800000}]}, { id: 17, name: 'Rahmat Hidayat', phone: '08188901235', email: 'rahmat@example.com', level: 'Silver', points: 1100, lastVisit: '2025-07-25', transactions: [{date: '2025-07-25', total: 350000}]}, { id: 18, name: 'Siti Nurhaliza', phone: '08199012346', email: 'siti@example.com', level: 'Bronze', points: 200, lastVisit: '2025-04-18', transactions: [{date: '2025-04-18', total: 70000}]}, { id: 19, name: 'Taufik Hidayat', phone: '08211234567', email: 'taufik@example.com', level: 'Silver', points: 950, lastVisit: '2025-08-03', transactions: [{date: '2025-08-03', total: 280000}]}, { id: 20, name: 'Yuni Shara', phone: '08222345678', email: 'yuni@example.com', level: 'Gold', points: 1950, lastVisit: '2025-08-05', transactions: [{date: '2025-08-05', total: 550000}]}];
        const cardView = $('#card-view'); const tableView = $('#table-view'); const customerModal = new bootstrap.Modal(document.getElementById('customerModal')); const historyModal = new bootstrap.Modal(document.getElementById('historyModal'));
        function renderCards(data) { cardView.empty(); if (data.length === 0) { cardView.html('<p class="text-center text-muted">No customers found.</p>'); return; } data.forEach(customer => { const levelClass = `level-${customer.level.toLowerCase()}`; const cardHTML = `<div class="col-xl-4 col-md-6"><div class="customer-card"><div class="customer-card-header"><img src="https://i.pravatar.cc/150?u=${customer.id}" alt="${customer.name}" class="customer-avatar"><div><p class="customer-name">${customer.name}</p><span class="badge ${levelClass}">${customer.level}</span></div></div><div class="customer-card-body"><div class="info-item"><span><i class="fas fa-phone-alt me-2"></i>Phone</span> <span>${customer.phone}</span></div><div class="info-item"><span><i class="fas fa-star me-2"></i>Points</span> <span>${customer.points}</span></div><div class="info-item"><span><i class="fas fa-calendar-alt me-2"></i>Last Visit</span> <span>${customer.lastVisit}</span></div></div><div class="customer-card-footer"><button class="btn btn-sm btn-outline-secondary btn-history" data-id="${customer.id}">History</button><button class="btn btn-sm btn-outline-primary btn-edit" data-id="${customer.id}">Edit</button></div></div></div>`; cardView.append(cardHTML); }); }
        let customersTable = $('#customersTable').DataTable({ data: customerData, columns: [ { "data": "name" }, { "data": "phone" }, { "data": "level", "render": level => `<span class="badge level-${level.toLowerCase()}">${level}</span>` }, { "data": "points" }, { "data": "lastVisit" }, { "data": "id", "render": id => `<button class="btn btn-sm btn-outline-secondary btn-history" data-id="${id}">History</button> <button class="btn btn-sm btn-outline-primary btn-edit" data-id="${id}">Edit</button>`, "orderable": false } ] });
        $('#card-view-btn').on('click', function() { $(this).addClass('active'); $('#table-view-btn').removeClass('active'); cardView.removeClass('d-none'); tableView.addClass('d-none'); });
        $('#table-view-btn').on('click', function() { $(this).addClass('active'); $('#card-view-btn').removeClass('active'); cardView.addClass('d-none'); tableView.removeClass('d-none'); });
        $('#filter-level').on('change', function() { const level = $(this).val(); const filteredData = (level === 'all') ? customerData : customerData.filter(c => c.level === level); renderCards(filteredData); customersTable.clear().rows.add(filteredData).draw(); });
        $(document).on('click', '.btn-edit', function() { const id = $(this).data('id'); const customer = customerData.find(c => c.id == id); $('#customerId').val(customer.id); $('#customerName').val(customer.name); $('#customerPhone').val(customer.phone); $('#customerEmail').val(customer.email); $('#customerLevel').val(customer.level); $('#customerModalLabel').text('Edit Customer'); customerModal.show(); });
        $(document).on('click', '.btn-history', function() { const id = $(this).data('id'); const customer = customerData.find(c => c.id == id); let historyHTML = `<p>Transaction history for <strong>${customer.name}</strong>:</p><table class="table table-sm"><thead><tr><th>Date</th><th>Total</th></tr></thead><tbody>`; customer.transactions.forEach(tx => { historyHTML += `<tr><td>${tx.date}</td><td>Rp ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(tx.total)}</td></tr>`; }); historyHTML += '</tbody></table>'; $('#historyModalBody').html(historyHTML); historyModal.show(); });
        renderCards(customerData);
    }

    // =======================================================
    // FUNGSI UNTUK HALAMAN REPORTS (reports.html)
    // =======================================================
    if ($('#reportrange').length) {
        var start = moment().subtract(29, 'days');
        var end = moment();
        function cb(start, end) { $('#reportrange span').html(start.format('MMMM D, YYYY') + ' - ' + end.format('MMMM D, YYYY')); }
        $('#reportrange').daterangepicker({ startDate: start, endDate: end, ranges: { 'Today': [moment(), moment()], 'Yesterday': [moment().subtract(1, 'days'), moment().subtract(1, 'days')], 'Last 7 Days': [moment().subtract(6, 'days'), moment()], 'Last 30 Days': [moment().subtract(29, 'days'), moment()], 'This Month': [moment().startOf('month'), moment().endOf('month')], 'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')] } }, cb);
        cb(start, end);

        const salesTrendCtx = document.getElementById('salesTrendChart');
        if (salesTrendCtx) { new Chart(salesTrendCtx, { type: 'line', data: { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], datasets: [{ label: 'Revenue', data: [25600000, 35200000, 28900000, 35900000], borderColor: 'rgba(78, 115, 223, 1)', backgroundColor: 'rgba(78, 115, 223, 0.05)', fill: true, tension: 0.3 }] }, options: { responsive: true, maintainAspectRatio: false } }); }
        const topCategoriesCtx = document.getElementById('topCategoriesChart');
        if (topCategoriesCtx) { new Chart(topCategoriesCtx, { type: 'doughnut', data: { labels: ['Makanan', 'Minuman', 'ATK', 'Kebutuhan RT'], datasets: [{ data: [45, 25, 15, 15], backgroundColor: ['#4e73df', '#1cc88a', '#36b9cc', '#f6c23e'] }] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } } }); }
        $('#reportsTable').DataTable({ "data": [ { "invoice": "YP2508060001", "date": "2025-08-06", "customer": "Umum", "items": 3, "total": 13000, "status": "Paid"}, { "invoice": "YP2508060002", "date": "2025-08-06", "customer": "Donny K.", "items": 5, "total": 55000, "status": "Paid"}, { "invoice": "YP2508050012", "date": "2025-08-05", "customer": "Adonia V.", "items": 2, "total": 15000, "status": "Paid"} ], "columns": [ { "data": "invoice" }, { "data": "date" }, { "data": "customer" }, { "data": "items" }, { "data": "total", "render": data => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(data) }, { "data": "status", "render": status => `<span class="badge bg-success">${status}</span>` } ] });
    }
    // =======================================================
    // 6. FUNGSI UNTUK HALAMAN CONFIGURATION (configuration.html)
    // =======================================================
    if ($('#configTab').length) {
        $('.config-form').on('submit', function(e) {
            e.preventDefault();
            // Di aplikasi nyata, di sini Anda akan mengirim data ke server.
            // Kita hanya akan menampilkan notifikasi sukses.
            showToast('Pengaturan berhasil disimpan!');
        });
    }

    
});