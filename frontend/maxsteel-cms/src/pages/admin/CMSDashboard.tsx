import { useEffect, useState } from "react";
import { Package, MessageSquare, FileText, TrendingUp, Download } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { dashboardAPI, exportCSV, type DashboardResponse } from "../../api/client";
import { StatCard, PageHeader, Button, LoadingSpinner } from "../../components/ui/index";
import { formatDateTime } from "../../lib/utils";

export default function CMSDashboard() {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardAPI.get().then(r => { setData(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!data) return <p className="text-gray-500 text-center py-20">Failed to load dashboard.</p>;

  const { stats, recentActivity, chartData } = data;

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Welcome back — here's what's happening.">
        <Button variant="secondary" size="sm" onClick={() => exportCSV("products")}>
          <Download size={14} /> Export Products
        </Button>
        <Button variant="secondary" size="sm" onClick={() => exportCSV("inquiries")}>
          <Download size={14} /> Export Inquiries
        </Button>
      </PageHeader>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard label="Total Products" value={stats.totalProducts} sub={`${stats.activeProducts} in stock`} icon={Package} />
        <StatCard label="Total Inquiries" value={stats.totalInquiries} sub={`${stats.newInquiries} new`} icon={MessageSquare} accent />
        <StatCard label="Total Quotes" value={stats.totalQuotes} sub={`${stats.pendingQuotes} pending`} icon={FileText} />
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={18} className="text-[#006875]" />
            <h3 className="font-bold uppercase tracking-widest text-sm">Monthly Activity</h3>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="gInquiries" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00e3fd" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00e3fd" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gQuotes" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#000101" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#000101" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: "monospace" }} />
              <YAxis tick={{ fontSize: 11, fontFamily: "monospace" }} />
              <Tooltip contentStyle={{ fontSize: 12, fontFamily: "monospace" }} />
              <Legend wrapperStyle={{ fontSize: 11, fontFamily: "monospace" }} />
              <Area type="monotone" dataKey="inquiries" stroke="#00e3fd" fill="url(#gInquiries)" strokeWidth={2} />
              <Area type="monotone" dataKey="quotes" stroke="#000101" fill="url(#gQuotes)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="font-bold uppercase tracking-widest text-sm mb-5">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.length === 0 && <p className="text-sm text-gray-400 italic">No recent activity.</p>}
            {recentActivity.map(a => (
              <div key={a.id} className="flex gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${a.type === "inquiry" ? "bg-[#00e3fd]" : "bg-[#000101]"}`} />
                <div>
                  <p className="text-xs text-gray-700 leading-snug">{a.message}</p>
                  <p className="text-[10px] text-gray-400 font-mono mt-0.5">{formatDateTime(a.time)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
