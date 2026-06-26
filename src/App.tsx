import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  BadgeIndianRupee,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  LogOut,
  Plus,
  ReceiptText,
  ShieldCheck,
  XCircle
} from "lucide-react";
import { api, type Expense, type User, setToken } from "./api";

type Dashboard = {
  status: Array<{ status: Expense["status"]; _count: number; _sum: { amount: number | null } }>;
  categories: Array<{ category: string; _count: number; _sum: { amount: number | null } }>;
};

const DEMO_USERS = ["admin", "manager", "employee"];

function Login({ onLogin }: { onLogin: (user: User) => void }) {
  const [email, setEmail] = useState("employee@flowpay.dev");
  const [password, setPassword] = useState("demo123");
  const [error, setError] = useState("");
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      const result = await api<{ token: string; user: User }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      setToken(result.token);
      localStorage.setItem("flowpay_user", JSON.stringify(result.user));
      onLogin(result.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  };
  return (
    <main className="login-page">
      <section className="login-copy">
        <span className="eyebrow">Odoo x Amalthea Hackathon</span>
        <h1>Expense workflows without the spreadsheet chase.</h1>
        <p>Submit, review and analyze employee expenses through role-based workflows.</p>
        <div className="feature-row"><ShieldCheck /> JWT authentication <CheckCircle2 /> Approval audit trail</div>
      </section>
      <form className="card login-card" onSubmit={submit}>
        <div className="brand"><CircleDollarSign /> FlowPay</div>
        <h2>Welcome back</h2>
        <label>Email<input value={email} onChange={e => setEmail(e.target.value)} type="email" /></label>
        <label>Password<input value={password} onChange={e => setPassword(e.target.value)} type="password" /></label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Sign in</button>
        <p className="muted">Demo password: <code>demo123</code></p>
        <div className="demo-buttons">
          {DEMO_USERS.map(role => (
            <button type="button" className="secondary" key={role}
              onClick={() => setEmail(`${role}@flowpay.dev`)}>
              {role}
            </button>
          ))}
        </div>
      </form>
    </main>
  );
}

function App() {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem("flowpay_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [dashboard, setDashboard] = useState<Dashboard>({ status: [], categories: [] });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const refresh = useCallback(async () => {
    if (!user) return;
    try {
      const [expenseData, dashboardData] = await Promise.all([
        api<Expense[]>("/expenses"),
        api<Dashboard>("/dashboard")
      ]);
      setExpenses(expenseData);
      setDashboard(dashboardData);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not load data");
    }
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  const totals = useMemo(() => {
    const map = new Map(dashboard.status.map(row => [row.status, row]));
    return {
      pending: map.get("PENDING")?._sum.amount || 0,
      approved: map.get("APPROVED")?._sum.amount || 0,
      rejected: map.get("REJECTED")?._count || 0
    };
  }, [dashboard]);

  if (!user) return <Login onLogin={setUser} />;

  const logout = () => {
    setToken();
    localStorage.removeItem("flowpay_user");
    setUser(null);
  };

  const decide = async (id: number, status: "APPROVED" | "REJECTED") => {
    await api(`/expenses/${id}/decision`, {
      method: "PATCH",
      body: JSON.stringify({ status, note: `${status.toLowerCase()} in FlowPay` })
    });
    setMessage(`Expense ${status.toLowerCase()}.`);
    refresh();
  };

  return (
    <div className="app-shell">
      <aside>
        <div className="brand"><CircleDollarSign /> FlowPay</div>
        <nav>
          <a className="active"><ReceiptText /> Expenses</a>
          <a><BadgeIndianRupee /> Analytics</a>
          <a><ShieldCheck /> Policies</a>
        </nav>
        <div className="profile">
          <strong>{user.name}</strong><span>{user.role.toLowerCase()}</span>
          <button className="secondary" onClick={logout}><LogOut size={16} /> Logout</button>
        </div>
      </aside>
      <main className="content">
        <header>
          <div><span className="eyebrow">{user.department || "Company"} workspace</span><h1>Expense overview</h1></div>
          <button onClick={() => setShowForm(true)}><Plus size={18} /> New expense</button>
        </header>
        {message && <div className="notice">{message}</div>}
        <section className="stats">
          <article className="card"><Clock3 /><span>Pending value</span><strong>₹{totals.pending.toLocaleString()}</strong></article>
          <article className="card"><CheckCircle2 /><span>Approved value</span><strong>₹{totals.approved.toLocaleString()}</strong></article>
          <article className="card"><XCircle /><span>Rejected claims</span><strong>{totals.rejected}</strong></article>
        </section>
        <section className="grid">
          <div className="card table-card">
            <div className="section-title"><div><span className="eyebrow">Live workflow</span><h2>Recent expenses</h2></div></div>
            <div className="expense-list">
              {expenses.length === 0 && <p className="empty">No expenses yet.</p>}
              {expenses.map(expense => (
                <article className="expense-row" key={expense.id}>
                  <div className="expense-icon"><ReceiptText /></div>
                  <div className="expense-main">
                    <strong>{expense.title}</strong>
                    <span>{expense.submittedBy?.name} · {expense.category} · {new Date(expense.createdAt).toLocaleDateString()}</span>
                  </div>
                  <strong>{expense.currency} {expense.amount.toLocaleString()}</strong>
                  <span className={`status ${expense.status.toLowerCase()}`}>{expense.status}</span>
                  {expense.status === "PENDING" && user.role !== "EMPLOYEE" && (
                    <div className="decision-buttons">
                      <button onClick={() => decide(expense.id, "APPROVED")} aria-label="Approve"><CheckCircle2 size={17} /></button>
                      <button className="danger" onClick={() => decide(expense.id, "REJECTED")} aria-label="Reject"><XCircle size={17} /></button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
          <div className="card category-card">
            <span className="eyebrow">Spend distribution</span><h2>Top categories</h2>
            {dashboard.categories.map(item => {
              const max = Math.max(...dashboard.categories.map(x => x._sum.amount || 0), 1);
              return (
                <div className="category" key={item.category}>
                  <div><span>{item.category}</span><strong>₹{(item._sum.amount || 0).toLocaleString()}</strong></div>
                  <div className="bar"><i style={{ width: `${((item._sum.amount || 0) / max) * 100}%` }} /></div>
                </div>
              );
            })}
          </div>
        </section>
        {showForm && <ExpenseForm onClose={() => setShowForm(false)} onSaved={() => { setShowForm(false); refresh(); }} />}
      </main>
    </div>
  );
}

function ExpenseForm({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ title: "", amount: "", category: "Travel", description: "" });
  const [error, setError] = useState("");
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    try {
      await api("/expenses", {
        method: "POST",
        body: JSON.stringify({ ...form, amount: Number(form.amount), currency: "INR" })
      });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save expense");
    }
  };
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <form className="card modal" onSubmit={submit} onMouseDown={e => e.stopPropagation()}>
        <div className="section-title"><h2>Submit expense</h2><button type="button" className="secondary" onClick={onClose}>Close</button></div>
        <label>Title<input required minLength={3} value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} /></label>
        <label>Amount (INR)<input required type="number" min="1" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} /></label>
        <label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}><option>Travel</option><option>Meals</option><option>Software</option><option>Office</option><option>Other</option></select></label>
        <label>Description<textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Submit for approval</button>
      </form>
    </div>
  );
}

export default App;
