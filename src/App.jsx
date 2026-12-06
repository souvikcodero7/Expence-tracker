
import React, { useEffect, useMemo, useState } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';
import {
  Wallet, LayoutDashboard, ReceiptText, ChartNoAxesCombined,
  ArrowDownLeft, ArrowUpRight, Plus, Trash2, Download, Search,
  X, CalendarDays, Bell, Menu, TrendingUp, CircleDollarSign,
  Eye, EyeOff, LockKeyhole, Mail, User, LogOut, ShieldCheck,
  ChevronDown, KeyRound
} from 'lucide-react';

import './styles.css';

ChartJS.register(
  ArcElement, Tooltip, Legend, CategoryScale,
  LinearScale, BarElement, PointElement, LineElement
);

const CATEGORIES = [
  'Food', 'Transport', 'Shopping', 'Bills', 'Health',
  'Education', 'Entertainment', 'Salary', 'Freelance', 'Other'
];

const today = (() => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
})();

const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
}).format(Number(value) || 0);

const monthLabel = value => new Date(`${value}-02T00:00:00`)
  .toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

const accountKey = 'fintrack-demo-accounts';
const sessionKey = 'fintrack-demo-session';

const initialTransactions = [
  { id: 1, title: 'Monthly salary', amount: 35000, type: 'income', category: 'Salary', date: today, note: 'Monthly payment' },
  { id: 2, title: 'Grocery shopping', amount: 1800, type: 'expense', category: 'Food', date: today, note: 'Weekly groceries' },
  { id: 3, title: 'Internet subscription', amount: 799, type: 'expense', category: 'Bills', date: today, note: 'Monthly internet' },
  { id: 4, title: 'Metro and bus', amount: 450, type: 'expense', category: 'Transport', date: today, note: 'Daily commute' }
];

const readAccounts = () => {
  try {
    const value = JSON.parse(localStorage.getItem(accountKey) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function changeMode(next) {
    setMode(next);
    setMessage('');
    setError('');
    setPassword('');
    setConfirmPassword('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');

    const cleanEmail = email.trim().toLowerCase();
    const accounts = readAccounts();

    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (mode === 'register') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }

      if (password.length < 6) {
        setError('Password must contain at least 6 characters.');
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      if (accounts.some(account => account.email === cleanEmail)) {
        setError('This email is already registered. Please log in.');
        return;
      }

      const newAccount = {
        id: Date.now(),
        name: name.trim(),
        email: cleanEmail,
        password
      };

      localStorage.setItem(accountKey, JSON.stringify([...accounts, newAccount]));
      onLogin(newAccount);
      return;
    }

    if (mode === 'forgot') {
      if (!cleanEmail) {
        setError('Enter your registered email.');
        return;
      }

      const accountIndex = accounts.findIndex(
        account => account.email === cleanEmail
      );

      if (accountIndex === -1) {
        setError('No account found with this email.');
        return;
      }

      if (password.length < 6) {
        setError('New password must contain at least 6 characters.');
        return;
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      accounts[accountIndex].password = password;
      localStorage.setItem(accountKey, JSON.stringify(accounts));

      changeMode('login');
      setMessage('Password updated successfully. Please log in.');
      return;
    }

    const account = accounts.find(
      item => item.email === cleanEmail && item.password === password
    );

    if (!account) {
      setError('Incorrect email or password. Please try again.');
      return;
    }

    onLogin(account);
  }

  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot';

  return (
    <div className="auth-screen">
      <div className="auth-left">
        <a href="#" className="auth-logo">
          <span className="auth-logo-icon"><Wallet size={23} /></span>
          <span>Fin<span>Track</span></span>
        </a>

        <div className="auth-promo">
          <span className="auth-tag">SMART MONEY MANAGEMENT</span>
          <h1>Your money.<br />Your control.<br /><span>Your future.</span></h1>
          <p>
            Understand your spending, organize your income and
            make every financial decision count.
          </p>

          <div className="auth-feature">
            <span><ShieldCheck size={19} /></span>
            <div>
              <strong>Your personal dashboard</strong>
              <small>Manage your own financial records.</small>
            </div>
          </div>

          <div className="auth-feature">
            <span><ChartNoAxesCombined size={19} /></span>
            <div>
              <strong>Understand your finances</strong>
              <small>Visualize your income and expenses.</small>
            </div>
          </div>
        </div>

        <div className="auth-left-footer">FINTRACK · PERSONAL FINANCE</div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-card-icon">
            {isRegister ? <User size={23} /> :
              isForgot ? <KeyRound size={23} /> : <LockKeyhole size={23} />}
          </div>

          <span className="auth-eyebrow">
            {isRegister ? 'JOIN FINTRACK' :
              isForgot ? 'ACCOUNT RECOVERY' : 'WELCOME BACK'}
          </span>

          <h2>
            {isRegister ? 'Create your account' :
              isForgot ? 'Reset your password' : 'Sign in to FinTrack'}
          </h2>

          <p className="auth-description">
            {isRegister
              ? 'Create an account to start managing your finances.'
              : isForgot
                ? 'Enter your registered email and choose a new password.'
                : 'Enter your details to access your dashboard.'}
          </p>

          {message && <div className="auth-success">{message}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            {isRegister && (
              <label>
                Full name
                <span className="auth-input-wrap">
                  <User size={17} />
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoComplete="name"
                  />
                </span>
              </label>
            )}

            <label>
              Email address
              <span className="auth-input-wrap">
                <Mail size={17} />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  autoComplete="email"
                  required
                />
              </span>
            </label>

            <label>
              {isForgot ? 'New password' : 'Password'}
              <span className="auth-input-wrap">
                <LockKeyhole size={17} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder={isForgot ? 'Create a new password' : 'Enter your password'}
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  required
                />
                <button
                  type="button"
                  className="password-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>

            {(isRegister || isForgot) && (
              <label>
                Confirm password
                <span className="auth-input-wrap">
                  <LockKeyhole size={17} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Enter password again"
                    autoComplete="new-password"
                    required
                  />
                </span>
              </label>
            )}

            {!isRegister && !isForgot && (
              <div className="auth-extra">
                <span>Secure demo login</span>
                <button type="button" onClick={() => changeMode('forgot')}>
                  Forgot password?
                </button>
              </div>
            )}

            {error && <div className="auth-error">{error}</div>}

            <button type="submit" className="auth-submit">
              {isRegister ? 'Create Account' :
                isForgot ? 'Update Password' : 'Sign In'}
              <ArrowUpRight size={17} />
            </button>
          </form>

          <div className="auth-switch">
            {isRegister ? (
              <>Already have an account? <button onClick={() => changeMode('login')}>Sign in</button></>
            ) : isForgot ? (
              <>Remember your password? <button onClick={() => changeMode('login')}>Back to login</button></>
            ) : (
              <>New to FinTrack? <button onClick={() => changeMode('register')}>Create account</button></>
            )}
          </div>

          <div className="auth-demo-note">
            Demo authentication: accounts are saved in this browser.
            Password recovery does not send an email.
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const session = JSON.parse(localStorage.getItem(sessionKey) || 'null');
      if (!session?.email) return null;

      return readAccounts().find(
        account => account.email === session.email
      ) || null;
    } catch {
      return null;
    }
  });

  const [transactions, setTransactions] = useState([]);
  const [month, setMonth] = useState(today.slice(0, 7));
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [error, setError] = useState('');
  const [storageError, setStorageError] = useState('');

  const [form, setForm] = useState({
    title: '', amount: '', type: 'expense',
    category: 'Food', date: today, note: ''
  });

  const transactionKey = user
    ? `fintrack-transactions-${user.email}`
    : null;

  useEffect(() => {
    if (!user) return;

    try {
      const saved = JSON.parse(localStorage.getItem(transactionKey) || 'null');

      if (Array.isArray(saved)) {
        setTransactions(saved);
      } else {
        setTransactions(initialTransactions);
      }
    } catch {
      setTransactions(initialTransactions);
      setStorageError('Could not load saved transactions.');
    }
  }, [user, transactionKey]);

  useEffect(() => {
    if (!user || !transactionKey) return;

    try {
      localStorage.setItem(transactionKey, JSON.stringify(transactions));
      setStorageError('');
    } catch {
      setStorageError('Could not save transactions in this browser.');
    }
  }, [transactions, user, transactionKey]);

  function login(account) {
    localStorage.setItem(sessionKey, JSON.stringify({
      email: account.email
    }));

    setUser(account);
  }

  function logout() {
    localStorage.removeItem(sessionKey);
    setUser(null);
    setTransactions([]);
    setShowForm(false);
    setAccountOpen(false);
    setMenuOpen(false);
  }

  const monthTransactions = useMemo(
    () => transactions.filter(item => item.date.startsWith(month)),
    [transactions, month]
  );

  const income = monthTransactions
    .filter(item => item.type === 'income')
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expenses = monthTransactions
    .filter(item => item.type === 'expense')
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = income - expenses;

  const visibleTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return monthTransactions
      .filter(item => category === 'All' || item.category === category)
      .filter(item =>
        !query ||
        `${item.title} ${item.category} ${item.note || ''}`
          .toLowerCase().includes(query)
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [monthTransactions, category, search]);

  const expenseByCategory = useMemo(() => {
    const totals = {};

    monthTransactions
      .filter(item => item.type === 'expense')
      .forEach(item => {
        totals[item.category] = (totals[item.category] || 0) + Number(item.amount);
      });

    return totals;
  }, [monthTransactions]);

  const dailyExpenses = useMemo(() => {
    const totals = {};

    monthTransactions
      .filter(item => item.type === 'expense')
      .forEach(item => {
        totals[item.date] = (totals[item.date] || 0) + Number(item.amount);
      });

    return Object.entries(totals).sort(([a], [b]) => a.localeCompare(b));
  }, [monthTransactions]);

  const averageExpense = dailyExpenses.length
    ? expenses / dailyExpenses.length
    : 0;

  function addTransaction(event) {
    event.preventDefault();
    setError('');

    const amount = Number(form.amount);

    if (!form.title.trim() || !Number.isFinite(amount) || amount <= 0 || !form.date) {
      setError('Please enter a valid title, amount and date.');
      return;
    }

    setTransactions(current => [{
      ...form,
      id: Date.now() + Math.random(),
      title: form.title.trim(),
      amount
    }, ...current]);

    setForm({
      title: '', amount: '', type: 'expense',
      category: 'Food', date: today, note: ''
    });

    setShowForm(false);
  }

  function deleteTransaction(id) {
    if (window.confirm('Delete this transaction?')) {
      setTransactions(current => current.filter(item => item.id !== id));
    }
  }

  function exportCSV() {
    const rows = [
      ['Title', 'Type', 'Category', 'Amount (INR)', 'Date', 'Note'],
      ...visibleTransactions.map(item => [
        item.title, item.type, item.category,
        item.amount, item.date, item.note || ''
      ])
    ];

    const csv = rows.map(row =>
      row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')
    ).join('\n');

    const blob = new Blob([`\uFEFF${csv}`], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fintrack-${month}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!user) {
    return <AuthScreen onLogin={login} />;
  }

  const pieData = {
    labels: Object.keys(expenseByCategory),
    datasets: [{
      data: Object.values(expenseByCategory),
      backgroundColor: [
        '#ff9b54', '#5578d8', '#46b99a', '#a58bdf',
        '#e56c83', '#e5bd54', '#62a9c8', '#8a9aab'
      ],
      borderColor: '#ffffff',
      borderWidth: 4
    }]
  };

  const barData = {
    labels: ['Income', 'Expenses'],
    datasets: [{
      data: [income, expenses],
      backgroundColor: ['#5578d8', '#ff9b54'],
      borderRadius: 8,
      maxBarThickness: 65
    }]
  };

  const lineData = {
    labels: dailyExpenses.map(([date]) =>
      new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short'
      })
    ),
    datasets: [{
      label: 'Daily spending',
      data: dailyExpenses.map(([, amount]) => amount),
      borderColor: '#5578d8',
      backgroundColor: 'rgba(85,120,216,.12)',
      fill: true,
      tension: .4,
      pointRadius: 4,
      pointBackgroundColor: '#5578d8'
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          padding: 18,
          color: '#778397',
          font: { size: 10 }
        }
      },
      tooltip: {
        callbacks: {
          label: context =>
            ` ${context.dataset.label || context.label}: ${money(context.parsed)}`
        }
      }
    }
  };

  const axisOptions = {
    ...chartOptions,
    plugins: { ...chartOptions.plugins, legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#778397' } },
      y: {
        beginAtZero: true,
        grid: { color: '#edf0f5' },
        ticks: {
          color: '#778397',
          callback: value => money(value)
        }
      }
    }
  };

  return (
    <div className="fin-app">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <a href="#overview" className="fin-brand">
          <span className="brand-symbol"><Wallet size={22} /></span>
          <span>Fin<span>Track</span><small>PERSONAL FINANCE</small></span>
        </a>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          <a href="#overview" className="nav-item active" onClick={() => setMenuOpen(false)}>
            <LayoutDashboard size={18} /> Dashboard
          </a>
          <a href="#transactions" className="nav-item" onClick={() => setMenuOpen(false)}>
            <ReceiptText size={18} /> Transactions
          </a>
          <a href="#analytics" className="nav-item" onClick={() => setMenuOpen(false)}>
            <ChartNoAxesCombined size={18} /> Analytics
          </a>
          <a href="#summary" className="nav-item" onClick={() => setMenuOpen(false)}>
            <Wallet size={18} /> My Balance
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon"><CircleDollarSign size={21} /></div>
            <strong>Money matters.</strong>
            <p>Track every rupee. Make better decisions.</p>
          </div>

          <div className="sidebar-account">
            <span className="profile-avatar">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <span className="profile-details">
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </span>
            <button
              className="account-menu-btn"
              onClick={() => setAccountOpen(!accountOpen)}
              aria-label="Account menu"
            >
              <ChevronDown size={17} />
            </button>

            {accountOpen && (
              <div className="account-dropdown">
                <div className="dropdown-profile">
                  <strong>{user.name}</strong>
                  <small>{user.email}</small>
                </div>
                <button onClick={logout}>
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="fin-main">
        <header className="fin-header">
          <div className="header-left">
            <button
              className="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <Menu size={21} />
            </button>
            <div>
              <span className="header-kicker">FINANCIAL OVERVIEW</span>
              <h1>Dashboard</h1>
            </div>
          </div>

          <div className="header-right">
            <label className="date-selector">
              <CalendarDays size={16} />
              <input
                type="month"
                value={month}
                onChange={event => {
                  setMonth(event.target.value);
                  setCategory('All');
                }}
              />
            </label>

            <span className="welcome-user">Hi, {user.name.split(' ')[0]}</span>

            <button className="add-button" onClick={() => setShowForm(true)}>
              <Plus size={17} /> Add New
            </button>
          </div>
        </header>

        <section className="fin-welcome" id="overview">
          <div className="welcome-content">
            <span className="welcome-label">YOUR FINANCES, SIMPLIFIED</span>
            <h2>Take control of<br />your <span>money.</span></h2>
            <p>
              Welcome back, {user.name.split(' ')[0]}! Monitor your income,
              manage expenses and build better financial habits.
            </p>
            <button className="welcome-button" onClick={() => setShowForm(true)}>
              <Plus size={17} /> Add transaction
            </button>
          </div>

          <div className="welcome-graphic">
            <div className="graphic-circle circle-one"></div>
            <div className="graphic-circle circle-two"></div>
            <div className="graphic-card">
              <span className="graphic-card-label">TOTAL BALANCE</span>
              <CircleDollarSign size={27} />
              <strong>{money(balance)}</strong>
              <small>Monthly financial position</small>
              <div className="graphic-card-line"></div>
              <div className="graphic-card-bottom">
                <span>FINTRACK</span><span>•••• 2048</span>
              </div>
            </div>
          </div>
        </section>

        <section className="fin-summary" id="summary">
          <div className="section-title">
            <div>
              <span className="section-kicker">OVERVIEW</span>
              <h2>Financial Summary</h2>
            </div>
            <span className="period-tag">{monthLabel(month)}</span>
          </div>

          <div className="summary-cards">
            <article className="fin-card balance-box">
              <div className="fin-card-top">
                <span>Available Balance</span>
                <span className="fin-card-icon blue-icon"><Wallet size={19} /></span>
              </div>
              <strong>{money(balance)}</strong>
              <div className="card-caption"><TrendingUp size={14} /> Income minus expenses</div>
              <div className="balance-decoration"></div>
            </article>

            <article className="fin-card">
              <div className="fin-card-top">
                <span>Total Income</span>
                <span className="fin-card-icon green-icon"><ArrowDownLeft size={19} /></span>
              </div>
              <strong>{money(income)}</strong>
              <div className="card-caption green-text"><ArrowDownLeft size={14} /> Money received</div>
            </article>

            <article className="fin-card">
              <div className="fin-card-top">
                <span>Total Expenses</span>
                <span className="fin-card-icon orange-icon"><ArrowUpRight size={19} /></span>
              </div>
              <strong>{money(expenses)}</strong>
              <div className="card-caption orange-text"><ArrowUpRight size={14} /> Money spent</div>
            </article>

            <article className="fin-card">
              <div className="fin-card-top">
                <span>Average Daily Expense</span>
                <span className="fin-card-icon purple-icon"><CircleDollarSign size={19} /></span>
              </div>
              <strong>{money(averageExpense)}</strong>
              <div className="card-caption">Based on recorded spending days</div>
            </article>
          </div>
        </section>

        <section className="fin-analytics" id="analytics">
          <div className="section-title">
            <div>
              <span className="section-kicker">INSIGHTS</span>
              <h2>Spending Analytics</h2>
            </div>
          </div>

          <div className="analytics-grid">
            <article className="fin-panel category-panel">
              <div className="panel-title">
                <div><h3>Expense Categories</h3><p>How your money is distributed</p></div>
                <span className="panel-badge">CATEGORY</span>
              </div>
              <div className="fin-chart">
                {Object.keys(expenseByCategory).length
                  ? <Pie data={pieData} options={chartOptions} />
                  : <div className="fin-empty">No expense data available</div>}
              </div>
            </article>

            <article className="fin-panel comparison-panel">
              <div className="panel-title">
                <div><h3>Income vs Expenses</h3><p>Compare your monthly cash flow</p></div>
                <span className="panel-badge">MONTHLY</span>
              </div>
              <div className="fin-chart"><Bar data={barData} options={axisOptions} /></div>
            </article>

            <article className="fin-panel trend-panel">
              <div className="panel-title">
                <div><h3>Daily Spending Trend</h3><p>Track how your spending changes</p></div>
                <span className="panel-badge">DAILY</span>
              </div>
              <div className="fin-chart trend-chart">
                {dailyExpenses.length
                  ? <Line data={lineData} options={axisOptions} />
                  : <div className="fin-empty">No daily expense data available</div>}
              </div>
            </article>
          </div>
        </section>

        <section className="fin-panel transaction-panel" id="transactions">
          <div className="transaction-heading">
            <div>
              <span className="section-kicker">ACTIVITY</span>
              <h2>Recent Transactions</h2>
              <p>{visibleTransactions.length} records for {monthLabel(month)}</p>
            </div>
            <button className="export-button" onClick={exportCSV}>
              <Download size={16} /> Export CSV
            </button>
          </div>

          <div className="transaction-filters">
            <div className="fin-search">
              <Search size={17} />
              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search transactions..."
              />
            </div>
            <select value={category} onChange={event => setCategory(event.target.value)}>
              <option value="All">All Categories</option>
              {CATEGORIES.map(item => <option key={item}>{item}</option>)}
            </select>
          </div>

          <div className="fin-table-scroll">
            <table className="fin-table">
              <thead>
                <tr>
                  <th>Transaction</th><th>Category</th><th>Date</th>
                  <th>Type</th><th className="right-align">Amount</th><th></th>
                </tr>
              </thead>
              <tbody>
                {visibleTransactions.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div className="fin-transaction-name">
                        <span className={`transaction-icon ${item.type}`}>
                          {item.type === 'income'
                            ? <ArrowDownLeft size={17} />
                            : <ArrowUpRight size={17} />}
                        </span>
                        <span>
                          <strong>{item.title}</strong>
                          {item.note && <small>{item.note}</small>}
                        </span>
                      </div>
                    </td>
                    <td><span className="fin-category">{item.category}</span></td>
                    <td>{new Date(`${item.date}T00:00:00`).toLocaleDateString('en-IN', {
                      day: '2-digit', month: 'short', year: 'numeric'
                    })}</td>
                    <td><span className={`fin-type ${item.type}`}>{item.type}</span></td>
                    <td className={`right-align fin-amount ${item.type}`}>
                      {item.type === 'income' ? '+' : '−'}{money(item.amount)}
                    </td>
                    <td>
                      <button className="fin-delete" onClick={() => deleteTransaction(item.id)} title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
                {!visibleTransactions.length && (
                  <tr><td colSpan="6"><div className="fin-empty-table">No transactions found. Add one or change your filters.</div></td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {storageError && <p className="fin-storage-error">{storageError}</p>}

        <footer className="fin-footer">
          <span>© 2026 FinTrack</span>
          <span>Personal Finance Management System</span>
          <span>Made for better money habits.</span>
        </footer>
      </main>

      {showForm && (
        <div className="fin-modal-backdrop" onMouseDown={event => {
          if (event.target === event.currentTarget) setShowForm(false);
        }}>
          <form className="fin-modal" onSubmit={addTransaction}>
            <div className="fin-modal-heading">
              <div>
                <span className="section-kicker">NEW RECORD</span>
                <h2>Add Transaction</h2>
                <p>Enter the details of your transaction.</p>
              </div>
              <button type="button" className="fin-modal-close" onClick={() => setShowForm(false)}>
                <X size={20} />
              </button>
            </div>

            <label>Transaction Title
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Grocery shopping" />
            </label>

            <div className="fin-form-row">
              <label>Amount (₹)
                <input type="number" min="0.01" step="0.01" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="0.00" />
              </label>
              <label>Date
                <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </label>
            </div>

            <div className="fin-form-row">
              <label>Transaction Type
                <select value={form.type} onChange={e => setForm({
                  ...form,
                  type: e.target.value,
                  category: e.target.value === 'income' ? 'Salary' : 'Food'
                })}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </label>
              <label>Category
                <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.filter(item => form.type === 'income'
                    ? ['Salary', 'Freelance', 'Other'].includes(item)
                    : !['Salary', 'Freelance'].includes(item)
                  ).map(item => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>

            <label>Note (Optional)
              <input value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} placeholder="Write a short description" />
            </label>

            {error && <p className="fin-form-error">{error}</p>}

            <div className="fin-modal-actions">
              <button type="button" className="fin-cancel" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="add-button"><Plus size={16} /> Save Transaction</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
