const express = require('express');
const router = express.Router();

// Demo veriler
let demoUsers = [
    { id: 1, username: 'admin', email: 'admin@beautycenter.com', full_name: 'Admin Kullanıcı', role: 'admin', phone: '555-0001', is_active: 1, created_at: new Date() },
    { id: 2, username: 'user', email: 'user@beautycenter.com', full_name: 'Normal Kullanıcı', role: 'user', phone: '555-0002', is_active: 1, created_at: new Date() }
];

let demoCustomers = [
    { id: 1, first_name: 'Ayşe', last_name: 'Yılmaz', email: 'ayse@email.com', phone: '555-1001', birth_date: '1990-01-15', gender: 'Kadın', address: 'İstanbul', notes: 'VIP müşteri', created_at: new Date() },
    { id: 2, first_name: 'Mehmet', last_name: 'Demir', email: 'mehmet@email.com', phone: '555-1002', birth_date: '1985-05-20', gender: 'Erkek', address: 'Ankara', notes: 'Düzenli müşteri', created_at: new Date() }
];

let demoAppointments = [
    { id: 1, customer_id: 1, staff_id: 1, service_id: 1, appointment_date: '2024-01-15', appointment_time: '10:00', duration: 60, status: 'scheduled', notes: 'Saç kesimi', total_price: 150, created_at: new Date() },
    { id: 2, customer_id: 2, staff_id: 2, appointment_date: '2024-01-15', appointment_time: '14:00', duration: 90, status: 'completed', notes: 'Cilt bakımı', total_price: 300, created_at: new Date() }
];

let demoServices = [
    { id: 1, name: 'Saç Kesimi', description: 'Profesyonel saç kesimi', duration: 60, price: 150, category: 'Saç Bakımı', is_active: 1 },
    { id: 2, name: 'Cilt Bakımı', description: 'Yüz temizliği ve bakımı', duration: 90, price: 300, category: 'Cilt Bakımı', is_active: 1 }
];

let demoStaff = [
    { id: 1, first_name: 'Fatma', last_name: 'Kaya', email: 'fatma@beautycenter.com', phone: '555-2001', position: 'Kuaför', specialization: 'Saç Kesimi', hire_date: '2023-01-01', salary: 8000, is_active: 1 },
    { id: 2, first_name: 'Zeynep', last_name: 'Öz', email: 'zeynep@beautycenter.com', phone: '555-2002', position: 'Estetisyen', specialization: 'Cilt Bakımı', hire_date: '2023-02-01', salary: 9000, is_active: 1 }
];

let demoInventory = [
    { id: 1, product_id: 1, product_name: 'Şampuan', category: 'Saç Bakımı', brand: 'L\'Oreal', stock_quantity: 50, min_stock_level: 10, unit_price: 25, supplier: 'Kozmetik A.Ş.', location: 'Depo A', notes: 'Premium şampuan', created_at: new Date() }
];

// Kullanıcı CRUD işlemleri
router.get('/users', (req, res) => {
    res.json({ success: true, data: demoUsers });
});

router.post('/users', (req, res) => {
    const { username, email, password, full_name, role, phone } = req.body;
    const newUser = {
        id: demoUsers.length + 1,
        username,
        email,
        full_name,
        role,
        phone,
        is_active: 1,
        created_at: new Date()
    };
    demoUsers.push(newUser);
    res.json({ success: true, message: 'Kullanıcı başarıyla oluşturuldu', id: newUser.id });
});

// Müşteri CRUD işlemleri
router.get('/customers', (req, res) => {
    res.json({ success: true, data: demoCustomers });
});

router.post('/customers', (req, res) => {
    const { first_name, last_name, email, phone, birth_date, gender, address, notes } = req.body;
    const newCustomer = {
        id: demoCustomers.length + 1,
        first_name,
        last_name,
        email,
        phone,
        birth_date,
        gender,
        address,
        notes,
        created_at: new Date()
    };
    demoCustomers.push(newCustomer);
    res.json({ success: true, message: 'Müşteri başarıyla oluşturuldu', id: newCustomer.id });
});

// Randevu CRUD işlemleri
router.get('/appointments', (req, res) => {
    res.json({ success: true, data: demoAppointments });
});

router.post('/appointments', (req, res) => {
    const { customer_id, staff_id, service_id, appointment_date, appointment_time, duration, notes, total_price } = req.body;
    const newAppointment = {
        id: demoAppointments.length + 1,
        customer_id,
        staff_id,
        service_id,
        appointment_date,
        appointment_time,
        duration,
        status: 'scheduled',
        notes,
        total_price,
        created_at: new Date()
    };
    demoAppointments.push(newAppointment);
    res.json({ success: true, message: 'Randevu başarıyla oluşturuldu', id: newAppointment.id });
});

// Hizmet CRUD işlemleri
router.get('/services', (req, res) => {
    res.json({ success: true, data: demoServices });
});

router.post('/services', (req, res) => {
    const { name, description, duration, price, category } = req.body;
    const newService = {
        id: demoServices.length + 1,
        name,
        description,
        duration,
        price,
        category,
        is_active: 1
    };
    demoServices.push(newService);
    res.json({ success: true, message: 'Hizmet başarıyla oluşturuldu', id: newService.id });
});

// Personel CRUD işlemleri
router.get('/staff', (req, res) => {
    res.json({ success: true, data: demoStaff });
});

router.post('/staff', (req, res) => {
    const { first_name, last_name, email, phone, position, specialization, hire_date, salary } = req.body;
    const newStaff = {
        id: demoStaff.length + 1,
        first_name,
        last_name,
        email,
        phone,
        position,
        specialization,
        hire_date,
        salary,
        is_active: 1
    };
    demoStaff.push(newStaff);
    res.json({ success: true, message: 'Personel başarıyla oluşturuldu', id: newStaff.id });
});

// Envanter CRUD işlemleri
router.get('/inventory', (req, res) => {
    res.json({ success: true, data: demoInventory });
});

router.post('/inventory', (req, res) => {
    const { product_name, category, brand, stock_quantity, min_stock_level, unit_price, supplier, location, notes } = req.body;
    const newInventory = {
        id: demoInventory.length + 1,
        product_id: demoInventory.length + 1,
        product_name,
        category,
        brand,
        stock_quantity,
        min_stock_level,
        unit_price,
        supplier,
        location,
        notes,
        created_at: new Date()
    };
    demoInventory.push(newInventory);
    res.json({ success: true, message: 'Envanter kaydı başarıyla oluşturuldu', id: newInventory.id });
});

module.exports = router;