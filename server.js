const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'beauty-center-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 saat
}));

// EJS template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// API Routes
app.use('/api', apiRoutes);

// In-memory data storage
let notifications = []; // Bildirimler
let bookings = []; // Rezervasyonlar
let appointments = []; // Randevular
let customers = []; // Müşteriler
let staff = []; // Personel
let products = []; // Ürünler
let finances = []; // Finansal işlemler

// Helper functions
const isAuthenticated = (req, res, next) => {
    if (req.session.userId) {
        return next();
    }
    res.redirect('/login');
};

const generateId = () => uuidv4();

// Routes
app.get('/', (req, res) => {
    if (req.session.userId) {
        // Dashboard istatistikleri için in-memory verileri kullan
        const today = new Date().toDateString();
        const todayAppointments = appointments.filter(apt => 
            new Date(apt.date).toDateString() === today
        );
        
        const completedAppointments = appointments.filter(apt => 
            apt.status === 'completed'
        );
        
        const monthlyRevenue = finances
            .filter(fin => fin.type === 'income' && 
                new Date(fin.date).getMonth() === new Date().getMonth() &&
                new Date(fin.date).getFullYear() === new Date().getFullYear())
            .reduce((sum, fin) => sum + parseFloat(fin.amount || 0), 0);
        
        res.render('home', { 
            user: { name: req.session.userName, role: req.session.userRole },
            currentPage: 'home',
            stats: {
                totalAppointments: appointments.length,
                todayAppointments: todayAppointments.length,
                totalCustomers: customers.length,
                totalStaff: staff.length,
                monthlyRevenue: monthlyRevenue
            },
            todayAppointments: todayAppointments.slice(0, 5)
        });
    } else {
        res.redirect('/login');
    }
});

app.get('/login', (req, res) => {
    if (req.session.userId) {
        return res.redirect('/');
    }
    res.render('login', { error: null });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    // Basit demo kullanıcıları
    const demoUsers = [
        { id: 1, username: 'admin', password: 'admin', full_name: 'Admin Kullanıcı', role: 'admin' },
        { id: 2, username: 'user', password: 'user', full_name: 'Normal Kullanıcı', role: 'user' }
    ];
    
    const user = demoUsers.find(u => u.username === username && u.password === password);
    
    if (user) {
        req.session.userId = user.id;
        req.session.userRole = user.role;
        req.session.userName = user.full_name;
        console.log('Login successful for:', user.full_name);
        res.redirect('/');
    } else {
        console.log('Login failed for:', username);
        res.render('login', { error: 'Kullanıcı adı veya şifre hatalı!' });
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

app.get('/dashboard', isAuthenticated, (req, res) => {
    const stats = {
        totalAppointments: appointments.length,
        totalCustomers: customers.length,
        totalStaff: staff.length,
        totalProducts: products.length,
        todayAppointments: appointments.filter(apt => 
            new Date(apt.date).toDateString() === new Date().toDateString()
        ).length
    };
    
    res.render('dashboard', { 
        user: { name: req.session.userName, role: req.session.userRole },
        stats: stats,
        currentPage: 'dashboard'
    });
});

// API Routes - Appointments
app.get('/api/appointments', isAuthenticated, (req, res) => {
    res.json(appointments);
});

app.post('/api/appointments', isAuthenticated, (req, res) => {
    const appointment = {
        id: generateId(),
        customerId: req.body.customerId,
        staffId: req.body.staffId,
        service: req.body.service,
        date: req.body.date,
        time: req.body.time,
        duration: req.body.duration || 60,
        status: req.body.status || 'scheduled',
        notes: req.body.notes || '',
        price: req.body.price || 0,
        createdAt: new Date().toISOString()
    };
    appointments.push(appointment);
    res.json({ success: true, appointment });
});

app.put('/api/appointments/:id', isAuthenticated, (req, res) => {
    const index = appointments.findIndex(apt => apt.id === req.params.id);
    if (index !== -1) {
        appointments[index] = { ...appointments[index], ...req.body };
        res.json({ success: true, appointment: appointments[index] });
    } else {
        res.status(404).json({ success: false, message: 'Randevu bulunamadı' });
    }
});

app.delete('/api/appointments/:id', isAuthenticated, (req, res) => {
    const index = appointments.findIndex(apt => apt.id === req.params.id);
    if (index !== -1) {
        appointments.splice(index, 1);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, message: 'Randevu bulunamadı' });
    }
});

// API Routes - Customers
app.get('/api/customers', isAuthenticated, (req, res) => {
    res.json(customers);
});

app.post('/api/customers', isAuthenticated, (req, res) => {
    const customer = {
        id: generateId(),
        name: req.body.name,
        surname: req.body.surname,
        phone: req.body.phone,
        email: req.body.email,
        birthDate: req.body.birthDate,
        gender: req.body.gender,
        address: req.body.address,
        notes: req.body.notes || '',
        createdAt: new Date().toISOString()
    };
    customers.push(customer);
    res.json({ success: true, customer });
});

app.put('/api/customers/:id', isAuthenticated, (req, res) => {
    const index = customers.findIndex(cust => cust.id === req.params.id);
    if (index !== -1) {
        customers[index] = { ...customers[index], ...req.body };
        res.json({ success: true, customer: customers[index] });
    } else {
        res.status(404).json({ success: false, message: 'Müşteri bulunamadı' });
    }
});

app.delete('/api/customers/:id', isAuthenticated, (req, res) => {
    const index = customers.findIndex(cust => cust.id === req.params.id);
    if (index !== -1) {
        customers.splice(index, 1);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, message: 'Müşteri bulunamadı' });
    }
});

// API Routes - Staff
app.get('/api/staff', isAuthenticated, (req, res) => {
    res.json(staff);
});

app.post('/api/staff', isAuthenticated, (req, res) => {
    const staffMember = {
        id: generateId(),
        name: req.body.name,
        surname: req.body.surname,
        phone: req.body.phone,
        email: req.body.email,
        position: req.body.position,
        specialization: req.body.specialization,
        salary: req.body.salary || 0,
        hireDate: req.body.hireDate,
        status: req.body.status || 'active',
        createdAt: new Date().toISOString()
    };
    staff.push(staffMember);
    res.json({ success: true, staff: staffMember });
});

app.put('/api/staff/:id', isAuthenticated, (req, res) => {
    const index = staff.findIndex(s => s.id === req.params.id);
    if (index !== -1) {
        staff[index] = { ...staff[index], ...req.body };
        res.json({ success: true, staff: staff[index] });
    } else {
        res.status(404).json({ success: false, message: 'Personel bulunamadı' });
    }
});

app.delete('/api/staff/:id', isAuthenticated, (req, res) => {
    const index = staff.findIndex(s => s.id === req.params.id);
    if (index !== -1) {
        staff.splice(index, 1);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, message: 'Personel bulunamadı' });
    }
});

// API Routes - Products
app.get('/api/products', isAuthenticated, (req, res) => {
    res.json(products);
});

app.post('/api/products', isAuthenticated, (req, res) => {
    const product = {
        id: generateId(),
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        cost: req.body.cost || 0,
        stock: req.body.stock || 0,
        description: req.body.description || '',
        brand: req.body.brand || '',
        barcode: req.body.barcode || '',
        status: req.body.status || 'active',
        createdAt: new Date().toISOString()
    };
    products.push(product);
    res.json({ success: true, product });
});

app.put('/api/products/:id', isAuthenticated, (req, res) => {
    const index = products.findIndex(p => p.id === req.params.id);
    if (index !== -1) {
        products[index] = { ...products[index], ...req.body };
        res.json({ success: true, product: products[index] });
    } else {
        res.status(404).json({ success: false, message: 'Ürün bulunamadı' });
    }
});

app.delete('/api/products/:id', isAuthenticated, (req, res) => {
    const index = products.findIndex(p => p.id === req.params.id);
    if (index !== -1) {
        products.splice(index, 1);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, message: 'Ürün bulunamadı' });
    }
});

// API Routes - Finances
app.get('/api/finances', isAuthenticated, (req, res) => {
    res.json(finances);
});

app.post('/api/finances', isAuthenticated, (req, res) => {
    const finance = {
        id: generateId(),
        type: req.body.type, // 'income' or 'expense'
        category: req.body.category,
        amount: req.body.amount,
        description: req.body.description,
        date: req.body.date,
        createdAt: new Date().toISOString()
    };
    finances.push(finance);
    res.json({ success: true, finance });
});

// Page Routes
app.get('/appointments', isAuthenticated, (req, res) => {
    res.render('appointments', { user: { name: req.session.userName, role: req.session.userRole } });
});

app.get('/customers', isAuthenticated, (req, res) => {
    res.render('customers', { user: { name: req.session.userName, role: req.session.userRole } });
});

app.get('/staff', isAuthenticated, (req, res) => {
    res.render('staff', { user: { name: req.session.userName, role: req.session.userRole } });
});

app.get('/definitions', isAuthenticated, (req, res) => {
    res.render('definitions', { user: { name: req.session.userName, role: req.session.userRole }, currentPage: 'definitions' });
});

app.get('/products', isAuthenticated, (req, res) => {
    res.render('products', { user: { name: req.session.userName, role: req.session.userRole } });
});

app.get('/finances', isAuthenticated, (req, res) => {
    res.render('finances', { user: { name: req.session.userName, role: req.session.userRole } });
});

app.get('/services', isAuthenticated, (req, res) => {
    res.render('services', { 
        user: { name: req.session.userName, role: req.session.userRole },
        currentPage: 'services'
    });
});

app.get('/treatments', isAuthenticated, (req, res) => {
    res.render('treatments', { 
        user: { name: req.session.userName, role: req.session.userRole },
        currentPage: 'treatments'
    });
});

app.get('/packages', isAuthenticated, (req, res) => {
    res.render('packages', { 
        user: { name: req.session.userName, role: req.session.userRole },
        currentPage: 'packages'
    });
});

app.get('/inventory', isAuthenticated, (req, res) => {
    res.render('inventory', { 
        user: { name: req.session.userName, role: req.session.userRole },
        currentPage: 'inventory'
    });
});

app.get('/reports', isAuthenticated, (req, res) => {
    res.render('reports', { 
        user: { name: req.session.userName, role: req.session.userRole },
        currentPage: 'reports'
    });
});

app.get('/promotions', isAuthenticated, (req, res) => {
    res.render('promotions', { 
        user: { name: req.session.userName, role: req.session.userRole },
        currentPage: 'promotions'
    });
});

app.get('/users', isAuthenticated, (req, res) => {
    // Demo kullanıcıları
    const demoUsers = [
        { id: 1, username: 'admin', email: 'admin@beautycenter.com', full_name: 'Admin Kullanıcı', role: 'admin', phone: '555-0001', is_active: 1, created_at: new Date() },
        { id: 2, username: 'user', email: 'user@beautycenter.com', full_name: 'Normal Kullanıcı', role: 'user', phone: '555-0002', is_active: 1, created_at: new Date() }
    ];
    
    res.render('users', {
        user: { name: req.session.userName, role: req.session.userRole },
        currentPage: 'users',
        users: demoUsers
    });
});

app.get('/settings', isAuthenticated, (req, res) => {
    res.render('settings', { user: { name: req.session.userName, role: req.session.userRole } });
});

app.listen(PORT, () => {
    console.log(`BeautyCenter Admin Server running on port ${PORT}`);
    console.log(`Visit: http://localhost:${PORT}`);
});
