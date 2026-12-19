
import { useMemo, useState } from "react";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowLeftRight,
  RefreshCw,
  Download,
  CalendarDays,
  CircleCheck,
  Clock3,
  Search,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "./App.css";

type Period = "week" | "month" | "year";

type TransactionType =
  | "Purchase"
  | "Sale"
  | "Income"
  | "Deposit"
  | "Withdrawal";

type Transaction = {
  id: string;
  name: string;
  type: TransactionType;
  date: string;
  amount: number;
  status: "Completed" | "Pending";
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

const number = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

const formatMoney = (value: number) => currency.format(value);

const formatSignedMoney = (value: number) =>
  `${value >= 0 ? "+" : "−"}${formatMoney(Math.abs(value))}`;

const chartData: Record<Period, { date: string; balance: number }[]> = {
  week: [
    { date: "Dec 13", balance: 118500 },
    { date: "Dec 14", balance: 119200 },
    { date: "Dec 15", balance: 118900 },
    { date: "Dec 16", balance: 120875 },
    { date: "Dec 17", balance: 121840 },
    { date: "Dec 18", balance: 122399 },
    { date: "Dec 19", balance: 124850 },
  ],
  month: [
    { date: "Nov 20", balance: 110000 },
    { date: "Nov 23", balance: 112400 },
    { date: "Nov 26", balance: 111900 },
    { date: "Nov 29", balance: 115200 },
    { date: "Dec 02", balance: 114800 },
    { date: "Dec 05", balance: 117300 },
    { date: "Dec 08", balance: 116900 },
    { date: "Dec 11", balance: 119500 },
    { date: "Dec 14", balance: 118900 },
    { date: "Dec 16", balance: 120875 },
    { date: "Dec 18", balance: 122399 },
    { date: "Dec 19", balance: 124850 },
  ],
  year: [
    { date: "Jan", balance: 92000 },
    { date: "Feb", balance: 95000 },
    { date: "Mar", balance: 97000 },
    { date: "Apr", balance: 94500 },
    { date: "May", balance: 101000 },
    { date: "Jun", balance: 104500 },
    { date: "Jul", balance: 102000 },
    { date: "Aug", balance: 109000 },
    { date: "Sep", balance: 112500 },
    { date: "Oct", balance: 116000 },
    { date: "Nov", balance: 119500 },
    { date: "Dec", balance: 124850 },
  ],
};

const assets = [
  { name: "Stocks", value: 55, color: "#638b77" },
  { name: "Bonds", value: 25, color: "#a9bca9" },
  { name: "ETF", value: 15, color: "#d8bc8b" },
  { name: "Cash", value: 5, color: "#d9ded6" },
];

const initialTransactions: Transaction[] = [
  {
    id: "TRX-10482",
    name: "Apple Inc.",
    type: "Purchase",
    date: "Dec 19, 2026",
    amount: -1250,
    status: "Completed",
  },
  {
    id: "TRX-10481",
    name: "Dividend payment",
    type: "Income",
    date: "Dec 19, 2026",
    amount: 320.5,
    status: "Completed",
  },
  {
    id: "TRX-10480",
    name: "Microsoft Corp.",
    type: "Sale",
    date: "Dec 18, 2026",
    amount: 2400,
    status: "Completed",
  },
  {
    id: "TRX-10479",
    name: "Account deposit",
    type: "Deposit",
    date: "Dec 17, 2026",
    amount: 5000,
    status: "Completed",
  },
  {
    id: "TRX-10478",
    name: "Tesla Inc.",
    type: "Purchase",
    date: "Dec 17, 2026",
    amount: -890,
    status: "Pending",
  },
  {
    id: "TRX-10477",
    name: "Cash withdrawal",
    type: "Withdrawal",
    date: "Dec 16, 2026",
    amount: -500,
    status: "Completed",
  },
];

const metrics = [
  {
    label: "Total portfolio value",
    value: 124850,
    change: 8.24,
    icon: Wallet,
  },
  {
    label: "Available balance",
    value: 28420.5,
    change: 4.12,
    icon: CircleCheck,
  },
  {
    label: "Total profit / loss",
    value: 14250.8,
    change: 12.84,
    icon: TrendingUp,
  },
  {
    label: "Monthly expenses",
    value: 4280,
    change: -2.31,
    icon: TrendingDown,
  },
];

function MetricCard({
  item,
}: {
  item: (typeof metrics)[number];
}) {
  const Icon = item.icon;
  const positive = item.change >= 0;

  return (
    <article className="metric-card">
      <div className="metric-top">
        <span>{item.label}</span>
        <div className="metric-icon">
          <Icon size={18} />
        </div>
      </div>

      <strong className="metric-value">
        {formatMoney(item.value)}
      </strong>

      <div className="metric-footer">
        <span className={positive ? "positive" : "negative"}>
          {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {Math.abs(item.change).toFixed(2)}%
        </span>
        <span>vs. previous month</span>
      </div>
    </article>
  );
}

function PerformanceChart({ period }: { period: Period }) {
  const data = chartData[period];

  return (
    <section className="surface performance">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PORTFOLIO</span>
          <h2>Balance overview</h2>
          <p>Historical balance movement</p>
        </div>
      </div>

      <div className="chart-total">
        <strong>{formatMoney(124850)}</strong>
        <span>+1.98% today</span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#638b77" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#638b77" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#edf0eb"
              strokeDasharray="3 5"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#999f95", fontSize: 10 }}
              dy={10}
            />

            <YAxis
              domain={["dataMin - 3000", "dataMax + 3000"]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#999f95", fontSize: 10 }}
              tickFormatter={(value: number) =>
                `$${number.format(value / 1000)}k`
              }
              width={55}
            />

            <Tooltip
              formatter={(value) => formatMoney(Number(value))}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e8ebe4",
                boxShadow: "0 5px 20px #0000000c",
                fontSize: 12,
              }}
            />

            <Area
              type="monotone"
              dataKey="balance"
              stroke="#638b77"
              strokeWidth={2.5}
              fill="url(#balanceFill)"
              activeDot={{ r: 5, fill: "#638b77", stroke: "#fff", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function AssetDistribution() {
  return (
    <section className="surface distribution">
      <div className="section-heading">
        <div>
          <span className="eyebrow">BREAKDOWN</span>
          <h2>Asset allocation</h2>
          <p>Portfolio composition</p>
        </div>
      </div>

      <div className="donut-container">
        <PieChart width={190} height={190}>
          <Pie
            data={assets}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={62}
            outerRadius={85}
            paddingAngle={3}
            stroke="none"
          >
            {assets.map((asset) => (
              <Cell key={asset.name} fill={asset.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `${value}%`} />
        </PieChart>

        <div className="donut-center">
          <strong>100%</strong>
          <span>Allocation</span>
        </div>
      </div>

      <div className="asset-legend">
        {assets.map((asset) => (
          <div className="legend-row" key={asset.name}>
            <span className="legend-name">
              <i style={{ background: asset.color }} />
              {asset.name}
            </span>
            <strong>{asset.value}%</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function Transactions({
  transactions,
}: {
  transactions: Transaction[];
}) {
  const [filter, setFilter] = useState("All");

  const filteredTransactions = useMemo(() => {
    return transactions.filter(
      (transaction) =>
        filter === "All" || transaction.type === filter
    );
  }, [transactions, filter]);

  function exportCSV() {
    const headers = ["ID", "Name", "Type", "Date", "Amount", "Status"];

    const rows = filteredTransactions.map((item) => [
      item.id,
      item.name,
      item.type,
      item.date,
      item.amount,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((cell) => {
          const value = String(cell).replace(/"/g, '""');
          return `"${value}"`;
        }).join(",")
      )
      .join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "financial-transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <section className="surface transactions">
      <div className="section-heading transactions-heading">
        <div>
          <span className="eyebrow">ACCOUNT ACTIVITY</span>
          <h2>Transactions</h2>
          <p>Recent financial operations</p>
        </div>

        <button className="export-button" onClick={exportCSV}>
          <Download size={15} />
          Export CSV
        </button>
      </div>

      <div className="transaction-toolbar">
        <div className="filter-control">
          <ArrowLeftRight size={15} />
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All transactions</option>
            <option value="Purchase">Purchases</option>
            <option value="Sale">Sales</option>
            <option value="Income">Income</option>
            <option value="Deposit">Deposits</option>
            <option value="Withdrawal">Withdrawals</option>
          </select>
        </div>

        <span className="result-count">
          {filteredTransactions.length} transactions
        </span>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>DESCRIPTION</th>
              <th>TYPE</th>
              <th>DATE</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="operation">
                    <div className="operation-icon">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <strong>{item.name}</strong>
                      <span>#{item.id}</span>
                    </div>
                  </div>
                </td>

                <td>{item.type}</td>
                <td>{item.date}</td>

                <td className={item.amount >= 0 ? "positive amount" : "amount"}>
                  {formatSignedMoney(item.amount)}
                </td>

                <td>
                  <span className={`status ${item.status.toLowerCase()}`}>
                    {item.status === "Completed" ? (
                      <CircleCheck size={13} />
                    ) : (
                      <Clock3 size={13} />
                    )}
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}

            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan={5} className="empty-state">
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function App() {
  const [period, setPeriod] = useState<Period>("month");
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [transactions] = useState(initialTransactions);

  async function refreshData() {
    if (loading) return;

    setLoading(true);

    try {
      // Replace with actual API requests.
      await new Promise((resolve) => setTimeout(resolve, 600));
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="dashboard">
      <header className="top-header">
        <div className="brand">
          <div className="brand-mark">f.</div>
          <span>finora</span>
        </div>

        <div className="header-right">
          <span className="sync-label">
            <i />
            Synchronized
          </span>
          <button className="icon-button" aria-label="Search">
            <Search size={17} />
          </button>
        </div>
      </header>

      <section className="page-intro">
        <div>
          <span className="eyebrow">FINANCIAL OVERVIEW</span>
          <h1>Your finances, in focus.</h1>
          <p>A clear view of your account and portfolio performance.</p>
        </div>

        <div className="dashboard-controls">
          <div className="period-control">
            {([
              ["week", "Week"],
              ["month", "Month"],
              ["year", "Year"],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                className={period === key ? "active" : ""}
                onClick={() => setPeriod(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            className="refresh-button"
            onClick={refreshData}
            disabled={loading}
          >
            <RefreshCw
              size={15}
              className={loading ? "spinning" : ""}
            />
            {loading ? "Updating" : "Refresh"}
          </button>
        </div>
      </section>

      <section className="metrics-grid">
        {metrics.map((item) => (
          <MetricCard key={item.label} item={item} />
        ))}
      </section>

      <section className="analytics-grid">
        <PerformanceChart period={period} />
        <AssetDistribution />
      </section>

      <Transactions transactions={transactions} />

      <footer className="dashboard-footer">
        <span>Finora Financial</span>
        <span>
          Last updated: {lastUpdated.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </footer>
    </main>
  );
}
