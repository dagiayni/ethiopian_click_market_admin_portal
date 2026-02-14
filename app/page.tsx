"use client";

import {
  TrendingUp,
  Users,
  Package,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  ShoppingBag
} from "lucide-react";
import { useEffect, useState } from "react";
import { adminApi } from "@/lib/api";

export default function Home() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = () => {
    setLoading(true);
    adminApi.getAnalytics()
      .then(data => {
        const formattedStats = [
          {
            title: "Total Revenue",
            value: `ETB ${data.total_revenue.toLocaleString()}`,
            change: "+20.1%",
            trend: "up",
            icon: DollarSign,
          },
          {
            title: "Active Clients",
            value: data.active_clients.toLocaleString(),
            change: "+180.1%",
            trend: "up",
            icon: Users,
          },
          {
            title: "Product Sales",
            value: data.total_products.toLocaleString(),
            change: "+19%",
            trend: "up",
            icon: Package,
          },
          {
            title: "Active Now",
            value: data.active_now.toLocaleString(),
            change: "+201 since last hour",
            trend: "up",
            icon: TrendingUp,
          },
        ];
        setStats(formattedStats);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError(err.message || "Failed to load dashboard data");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);
  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-light tracking-tight text-foreground">
          Welcome back, <span className="font-semibold italic">Admin</span>
        </h1>
        <p className="text-muted-foreground mt-2">
          Here's what's happening with Ethiopian Click Market today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          [1, 2, 3, 4].map((i) => (
            <div key={i} className="h-40 rounded-2xl bg-card border border-border animate-pulse" />
          ))
        ) : error ? (
          <div className="col-span-1 md:col-span-2 lg:col-span-4 p-12 rounded-2xl bg-card border border-border flex flex-col items-center justify-center gap-4 text-center">
            <p className="text-rose-500 font-medium uppercase tracking-widest text-xs">Error: {error}</p>
            <button onClick={fetchAnalytics} className="text-accent underline text-xs uppercase tracking-widest font-bold">Retry Loading</button>
          </div>
        ) : stats?.map((stat: any, i: number) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-card border border-border luxury-shadow group hover:border-accent/40 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-secondary-dark/5 dark:bg-white/5 border border-border group-hover:bg-accent/10 group-hover:border-accent/20 transition-all">
                <stat.icon className="text-muted-foreground group-hover:text-accent transition-colors" size={20} />
              </div>
              <div className={stat.trend === "up" ? "text-emerald-500 flex items-center gap-1 text-xs" : "text-rose-500 flex items-center gap-1 text-xs"}>
                {stat.trend === "up" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </div>
            </div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">{stat.title}</p>
            <h3 className="text-2xl font-bold mt-1 tracking-tight">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Recent Activity / Quick Actions Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Activity Chart Area (Placeholder) */}
        <div className="lg:col-span-2 rounded-2xl bg-card border border-border luxury-shadow p-8 min-h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h4 className="text-lg font-semibold tracking-tight uppercase">Revenue Overview</h4>
            <div className="p-1 px-2 rounded-lg bg-secondary-dark/5 dark:bg-white/5 border border-border text-xs text-muted-foreground">
              Last 30 Days
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-border rounded-xl">
            <p className="text-muted-foreground text-sm font-medium">Chart visualization coming soon</p>
          </div>
        </div>

        {/* Quick Actions / Recent Orders */}
        <div className="rounded-2xl bg-card border border-border luxury-shadow p-8">
          <h4 className="text-lg font-semibold tracking-tight uppercase mb-6">Recent Sales</h4>
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-secondary-dark/5 dark:bg-white/5 border border-border flex items-center justify-center group-hover:border-accent/30 group-hover:bg-accent/5 transition-all">
                  <ShoppingBag size={18} className="text-muted-foreground group-hover:text-accent" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">Traditional Dress #00{i + 1}</p>
                  <p className="text-[11px] text-muted-foreground uppercase tracking-tighter">Customer Name</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">ETB 129.00</p>
                  <p className="text-[10px] text-emerald-500 font-medium">Success</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 rounded-xl border border-accent text-accent hover:bg-accent hover:text-primary-dark font-medium text-sm transition-all duration-300">
            View All Sales
          </button>
        </div>
      </div>
    </div>
  );
}
