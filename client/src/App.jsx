import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api';

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [activeTab, setActiveTab] = useState('Car');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  if (!token) {
    return <Login onLogin={login} />;
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'Car': return <Car token={token} />;
      case 'Packages': return <Packages token={token} />;
      case 'ServiceRecord': return <ServicePackage token={token} />;
      case 'Payment': return <Payment token={token} />;
      case 'Reports': return <Reports token={token} />;
      default: return <Car token={token} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 w-64 bg-slate-900 text-white flex flex-col z-50 transform transition-transform duration-300 md:relative md:translate-x-0 print:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 text-2xl font-bold border-b border-slate-800 text-center text-blue-400 flex justify-between items-center md:block">
          SmartPark
          <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-2 mt-4 overflow-y-auto">
          {['Car', 'Packages', 'ServiceRecord', 'Payment', 'Reports'].map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setIsMobileMenuOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all font-medium ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
            >
              {tab === 'Packages' ? 'Services' : tab}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={logout} className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-600 hover:text-white text-slate-300 transition-colors font-medium">
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden print:overflow-visible print:absolute print:inset-0 print:bg-white print:z-50">
        {/* Mobile Header */}
        <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between md:hidden print:hidden shrink-0">
          <div className="text-xl font-bold text-slate-800">SmartPark</div>
          <button className="text-slate-600 hover:text-slate-900" onClick={() => setIsMobileMenuOpen(true)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-y-auto w-full print:p-0">
          <div className="max-w-6xl mx-auto bg-white p-4 md:p-8 rounded-xl shadow-sm border border-gray-100 print:shadow-none print:border-none print:p-0">
            {renderTab()}
          </div>
        </div>
      </main>
    </div>
  );
};

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) onLogin(data.token);
      else setError(data.error);
    } catch (err) {
      setError('Login failed. Ensure backend is running.');
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <div className="hidden lg:flex lg:w-1/2 bg-blue-600 text-white p-12 flex-col justify-center relative overflow-hidden">
        <div className="relative z-10 max-w-lg mx-auto">
          <h1 className="text-5xl font-extrabold mb-6">Welcome to SmartPark</h1>
          <p className="text-xl text-blue-100 leading-relaxed mb-8">
            The complete Car Wash Management System. Streamline your operations, track vehicle services, manage packages, and monitor daily revenue effortlessly in one intuitive platform.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-blue-100">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Vehicle & Service Tracking
            </li>
            <li className="flex items-center gap-3 text-blue-100">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Real-time Payment Monitoring
            </li>
            <li className="flex items-center gap-3 text-blue-100">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Detailed Sales Reports
            </li>
          </ul>
        </div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500 rounded-full opacity-50 blur-3xl"></div>
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-700 rounded-full opacity-50 blur-3xl"></div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8">
        <form onSubmit={handleLogin} className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">SmartPark CMS</h2>
            <p className="text-slate-500 mt-2">Sign in to your account</p>
          </div>
          {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm text-center">{error}</div>}
          <div className="space-y-5">
            <input className="w-full border border-gray-300 p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
            <input className="w-full border border-gray-300 p-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3.5 rounded-xl transition-all font-semibold shadow-md hover:shadow-lg" type="submit">Sign In</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Car = ({ token }) => {
  const [form, setForm] = useState({ PlateNumber: '', Type: '', Model: '', DriverPhone: '', manufacturingYear: '', MechanicName: '' });
  const [cars, setCars] = useState([]);

  const loadCars = async () => {
    const res = await fetch(`${API_URL}/cars`, { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) setCars(await res.json());
  };

  useEffect(() => { loadCars(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/cars`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      alert('Car successfully registered');
      setForm({ PlateNumber: '', Type: '', Model: '', DriverPhone: '', manufacturingYear: '', MechanicName: '' });
      loadCars();
    } else {
      const d = await res.json();
      alert(d.error);
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-slate-800">Register New Car</h2>
      <form onSubmit={submit} className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Plate Number" value={form.PlateNumber} onChange={e=>setForm({...form, PlateNumber: e.target.value})} required/>
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Type" value={form.Type} onChange={e=>setForm({...form, Type: e.target.value})} required/>
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Model" value={form.Model} onChange={e=>setForm({...form, Model: e.target.value})} required/>
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Driver Phone" value={form.DriverPhone} onChange={e=>setForm({...form, DriverPhone: e.target.value})} required/>
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" type="number" placeholder="Manufacturing Year" value={form.manufacturingYear} onChange={e=>setForm({...form, manufacturingYear: e.target.value})} required/>
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Mechanic Name" value={form.MechanicName} onChange={e=>setForm({...form, MechanicName: e.target.value})} required/>
        <button className="md:col-span-2 bg-blue-600 text-white p-3 rounded-lg mt-2 font-semibold hover:bg-blue-700 transition-colors" type="submit">Register Car</button>
      </form>

      <h3 className="text-xl font-bold mb-4 text-slate-700">Registered Cars</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-600">
              <th className="p-3 border-b">Plate Number</th>
              <th className="p-3 border-b">Type/Model</th>
              <th className="p-3 border-b">Driver Phone</th>
              <th className="p-3 border-b">Year/Mechanic</th>
            </tr>
          </thead>
          <tbody>
            {cars.map(c => (
              <tr key={c.PlateNumber} className="border-b hover:bg-slate-50 transition-colors">
                <td className="p-3 font-medium text-blue-600">{c.PlateNumber}</td>
                <td className="p-3">{c.Type} - {c.Model}</td>
                <td className="p-3">{c.DriverPhone}</td>
                <td className="p-3 text-slate-500">{c.manufacturingYear} / {c.MechanicName}</td>
              </tr>
            ))}
            {cars.length === 0 && <tr><td colSpan="4" className="p-4 text-center text-slate-500">No cars registered yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Packages = ({ token }) => {
  const [form, setForm] = useState({ ServiceName: '', ServicePrice: '' });
  const [packages, setPackages] = useState([]);
 
  const loadPackages = async () => {
    const res = await fetch(`${API_URL}/services`, { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) setPackages(await res.json());
  };

  useEffect(() => { loadPackages(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/services`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      alert('Service added');
      setForm({ ServiceName: '', ServicePrice: '' });
      loadPackages();
    } else {
      const d = await res.json();
      alert(d.error);
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-slate-800">Available Services</h2>
      <form onSubmit={submit} className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Service Name" value={form.ServiceName} onChange={e => setForm({ ...form, ServiceName: e.target.value })} required />
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" type="number" placeholder="Service Price (RWF)" value={form.ServicePrice} onChange={e => setForm({ ...form, ServicePrice: e.target.value })} required />
        <button className="md:col-span-2 bg-blue-600 text-white p-3 rounded-lg mt-2 font-semibold hover:bg-blue-700 transition-colors" type="submit">Add Service</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map(p => (
          <div key={p.ServiceID} className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-xl font-bold text-slate-800 mb-2">{p.ServiceName}</h3>
            <div className="text-2xl font-extrabold text-blue-600">{p.ServicePrice} RWF</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ServicePackage = ({ token }) => {
  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState({ RecordNumber: null, PlateNumber: '', ServiceID: '', Date: '' });

  const load = async () => {
    const r1 = await fetch(`${API_URL}/service-packages`, { headers: { Authorization: `Bearer ${token}` } });
    setRecords(await r1.json());
    const r2 = await fetch(`${API_URL}/cars`, { headers: { Authorization: `Bearer ${token}` } });
    setCars(await r2.json());
    const r3 = await fetch(`${API_URL}/services`, { headers: { Authorization: `Bearer ${token}` } });
    setPackages(await r3.json());
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const url = form.RecordNumber ? `${API_URL}/service-packages/${form.RecordNumber}` : `${API_URL}/service-packages`;
    const method = form.RecordNumber ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      setForm({ RecordNumber: null, PlateNumber: '', ServiceID: '', Date: '' });
      load();
    } else alert('Error saving service package');
  };

  const remove = async (id) => {
    if (!confirm('Delete this record?')) return;
    await fetch(`${API_URL}/service-packages/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    load();
  };

  const generateBill = async (record) => {
    try {
      const res = await fetch(`${API_URL}/bill/${record.RecordNumber}`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      const printWindow = window.open('', '_blank');
      printWindow.document.write(`
        <html>
          <head>
            <title>Bill - ${data.RecordNumber}</title>
            <style>
              body { font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; max-width: 600px; margin: 0 auto; }
              .header { text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 20px; }
              .header h1 { margin: 0; color: #2563eb; }
              .row { display: flex; justify-content: space-between; margin-bottom: 10px; }
              .label { font-weight: bold; color: #64748b; }
              .value { font-weight: 500; }
              .total { font-size: 24px; font-weight: bold; text-align: right; margin-top: 30px; padding-top: 20px; border-top: 2px solid #e2e8f0; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>SmartPark</h1>
              <p>Car Wash Service Bill</p>
            </div>
            <div class="row">
              <span class="label">Record Number:</span>
              <span class="value">#${data.RecordNumber}</span>
            </div>
            <div class="row">
              <span class="label">Date:</span>
              <span class="value">${new Date(data.Date).toLocaleDateString()}</span>
            </div>
            <div class="row">
              <span class="label">Plate Number:</span>
              <span class="value">${data.PlateNumber}</span>
            </div>
            <div class="row">
              <span class="label">Service Name:</span>
              <span class="value">${data.ServiceName}</span>
            </div>
            <div class="total">
              Total Amount: ${data.ServicePrice} RWF
            </div>
            <script>window.print();</script>
          </body>
        </html>
      `);
      printWindow.document.close();
    } catch (e) {
      alert('Error generating bill');
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-slate-800">Assign Service Package</h2>
      <form onSubmit={submit} className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        <select className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white" value={form.PlateNumber} onChange={e => setForm({ ...form, PlateNumber: e.target.value })} required>
          <option value="">Select Car</option>
          {cars.map(c => <option key={c.PlateNumber} value={c.PlateNumber}>{c.PlateNumber}</option>)}
        </select>
        <select className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white" value={form.ServiceID} onChange={e => setForm({ ...form, ServiceID: e.target.value })} required>
          <option value="">Select Service</option>
          {packages.map(p => <option key={p.ServiceID} value={p.ServiceID}>{p.ServiceName} ({p.ServicePrice} RWF)</option>)}
        </select>
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" type="date" value={form.Date} onChange={e => setForm({ ...form, Date: e.target.value })} required />
        <div className="md:col-span-3 flex gap-4 mt-2">
          <button className="flex-1 bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors" type="submit">
            {form.RecordNumber ? 'Update Service Package' : 'Add Service Package'}
          </button>
          {form.RecordNumber && (
            <button type="button" onClick={() => setForm({ RecordNumber: null, PlateNumber: '', ServiceID: '', Date: '' })} className="bg-slate-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-600 transition-colors">
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-600">
              <th className="p-3 border-b">Record #</th>
              <th className="p-3 border-b">Car Details</th>
              <th className="p-3 border-b">Service</th>
              <th className="p-3 border-b">Date</th>
              <th className="p-3 border-b text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r.RecordNumber} className="border-b hover:bg-slate-50 transition-colors">
                <td className="p-3 font-medium text-slate-500">#{r.RecordNumber}</td>
                <td className="p-3">
                  <div className="font-semibold text-slate-800">{r.PlateNumber}</div>
                </td>
                <td className="p-3">
                  <div className="font-semibold text-blue-600">{r.ServiceName}</div>
                  <div className="text-sm text-slate-500">{r.ServicePrice} RWF</div>
                </td>
                <td className="p-3">{new Date(r.Date).toLocaleDateString()}</td>
                <td className="p-3 text-right space-x-3">
                  <button className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors" onClick={() => setForm({ RecordNumber: r.RecordNumber, PlateNumber: r.PlateNumber, ServiceID: r.ServiceID, Date: r.Date.split('T')[0] })}>Edit</button>
                  <button className="text-red-600 hover:text-red-800 font-medium text-sm transition-colors" onClick={() => remove(r.RecordNumber)}>Delete</button>
                  <button className="text-green-600 hover:text-green-800 font-medium text-sm transition-colors" onClick={() => generateBill(r)}>Bill</button>
                </td>
              </tr>
            ))}
            {records.length === 0 && <tr><td colSpan="5" className="p-4 text-center text-slate-500">No service records found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Payment = ({ token }) => {
  const [form, setForm] = useState({ PlateNumber: '', AmountPaid: '', PaymentDate: '' });
  const [cars, setCars] = useState([]);
  const [payments, setPayments] = useState([]);

  const load = async () => {
    fetch(`${API_URL}/cars`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setCars);
    fetch(`${API_URL}/payments`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json()).then(setPayments);
  };

  useEffect(() => { load(); }, [token]);

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/payments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      alert('Payment successfully recorded');
      setForm({ PlateNumber: '', AmountPaid: '', PaymentDate: '' });
      load();
    } else alert('Error saving payment');
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-slate-800">Record Payment</h2>
      <form onSubmit={submit} className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        <select className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white" value={form.PlateNumber} onChange={e => setForm({ ...form, PlateNumber: e.target.value })} required>
          <option value="">Select Car</option>
          {cars.map(c => <option key={c.PlateNumber} value={c.PlateNumber}>{c.PlateNumber}</option>)}
        </select>
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" type="number" placeholder="Amount Paid (RWF)" value={form.AmountPaid} onChange={e => setForm({ ...form, AmountPaid: e.target.value })} required />
        <input className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" type="date" value={form.PaymentDate} onChange={e => setForm({ ...form, PaymentDate: e.target.value })} required />
        <button className="md:col-span-3 bg-blue-600 text-white p-3 rounded-lg mt-2 font-semibold hover:bg-blue-700 transition-colors" type="submit">Save Payment</button>
      </form>

      <h3 className="text-xl font-bold mb-4 text-slate-700">Recent Payments</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-600">
              <th className="p-3 border-b">Payment ID</th>
              <th className="p-3 border-b">Plate Number</th>
              <th className="p-3 border-b">Amount Paid</th>
              <th className="p-3 border-b">Payment Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(p => (
              <tr key={p.PaymentID} className="border-b hover:bg-slate-50 transition-colors">
                <td className="p-3 font-medium text-slate-500">#{p.PaymentID}</td>
                <td className="p-3">{p.PlateNumber}</td>
                <td className="p-3 font-bold text-green-600">{p.AmountPaid} RWF</td>
                <td className="p-3">{new Date(p.PaymentDate).toLocaleDateString()}</td>
              </tr>
            ))}
            {payments.length === 0 && <tr><td colSpan="4" className="p-4 text-center text-slate-500">No payments recorded.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Reports = ({ token }) => {
  const [report, setReport] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const loadReport = async () => {
    const res = await fetch(`${API_URL}/reports?date=${date}`, { headers: { Authorization: `Bearer ${token}` } });
    if (res.ok) setReport(await res.json());
  };

  useEffect(() => { loadReport(); }, [date]);

  const printReport = () => {
    window.print();
  };

  const totalAmount = report.reduce((sum, r) => sum + parseFloat(r.AmountPaid), 0);

  return (
    <div className="print-section bg-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 no-print gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Daily Sales Report</h2>
          <p className="text-slate-500">View and print sales for a specific date</p>
        </div>
        <div className="flex gap-3">
          <input type="date" className="border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={date} onChange={e => setDate(e.target.value)} />
          <button onClick={printReport} className="bg-slate-800 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-slate-900 transition-colors flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
            Print
          </button>
        </div>
      </div>

      <div className="mb-8 text-center print-only hidden">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">SmartPark</h1>
        <h3 className="text-xl font-semibold text-slate-700">Daily Sales Report</h3>
        <p className="text-slate-500">Date: {new Date(date).toLocaleDateString()}</p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <th className="p-4 font-semibold">Plate Number</th>
              <th className="p-4 font-semibold">Service Name</th>
              <th className="p-4 font-semibold">Amount Paid</th>
              <th className="p-4 font-semibold text-right">Payment Date</th>
            </tr>
          </thead>
          <tbody>
            {report.map((r, i) => (
              <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="p-4 font-medium text-blue-600">{r.PlateNumber}</td>
                <td className="p-4 font-semibold text-slate-800">{r.ServiceName || '-'}</td>
                <td className="p-4 font-bold text-green-600">{r.AmountPaid} RWF</td>
                <td className="p-4 text-right text-slate-500">{new Date(r.PaymentDate).toLocaleDateString()}</td>
              </tr>
            ))}
            {report.length > 0 && (
              <tr className="bg-slate-50 font-bold text-slate-800">
                <td className="p-4" colSpan="2">Total Revenue</td>
                <td className="p-4 text-green-700">{totalAmount} RWF</td>
                <td className="p-4"></td>
              </tr>
            )}
            {report.length === 0 && (
              <tr><td colSpan="4" className="p-8 text-center text-slate-500">No sales recorded for this date.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
