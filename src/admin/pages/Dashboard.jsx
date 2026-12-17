import React from "react";
import Nav from "../components/Nav";

const stats = [
  { label: "Total Revenue", value: "₹1,24,500", change: "+12.8%", icon: "₹" },
  { label: "Total Orders", value: "286", change: "+8.2%", icon: "▤" },
  { label: "Products", value: "64", change: "+4 new", icon: "◇" },
  { label: "Customers", value: "1,248", change: "+15.3%", icon: "♧" },
];

const recentOrders = [
  { id: "#BTQ-1048", customer: "Ananya Sharma", item: "Lavender Midi Dress", amount: "₹2,499", status: "Delivered" },
  { id: "#BTQ-1047", customer: "Riya Menon", item: "Classic Linen Shirt", amount: "₹1,899", status: "Processing" },
  { id: "#BTQ-1046", customer: "Meera Nair", item: "Rose Wrap Dress", amount: "₹3,200", status: "Shipped" },
  { id: "#BTQ-1045", customer: "Arjun Das", item: "Men's Casual Jacket", amount: "₹4,500", status: "Processing" },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#f8f7fc]">
      <Nav />

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-purple-600">
              Boutique / Admin
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-gray-900">
              Dashboard
            </h1>
            <p className="mt-1 text-gray-500">
              Welcome back! Here’s what’s happening with your store.
            </p>
          </div>

          <a
            href="/add"
            className="inline-flex items-center justify-center rounded-xl bg-purple-700 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-purple-800"
          >
            + Add product
          </a>
        </div>

        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-xl font-bold text-purple-700">
                  {stat.icon}
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-emerald-600">
                {stat.change} <span className="font-normal text-gray-400">from last month</span>
              </p>
            </article>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Sales overview</h2>
                <p className="mt-1 text-sm text-gray-500">Your store performance</p>
              </div>
              <select className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 outline-none focus:border-purple-400">
                <option>This week</option>
                <option>This month</option>
                <option>This year</option>
              </select>
            </div>

            <div className="mt-8 flex h-56 items-end justify-between gap-3 border-b border-l border-gray-100 px-3">
              {[38, 56, 44, 72, 53, 88, 67, 96, 61, 78, 52, 84].map(
                (height, index) => (
                  <div
                    key={index}
                    className="group flex h-full flex-1 items-end"
                    title={`Sales ${height}%`}
                  >
                    <div
                      style={{ height: `${height}%` }}
                      className="w-full rounded-t-lg bg-purple-200 transition group-hover:bg-purple-600"
                    />
                  </div>
                )
              )}
            </div>
            <div className="mt-3 flex justify-between px-2 text-xs text-gray-400">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span>
              <span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">Quick actions</h2>
            <p className="mt-1 text-sm text-gray-500">Manage your boutique</p>

            <div className="mt-5 space-y-3">
              <a href="/add" className="block rounded-xl bg-purple-50 p-4 transition hover:bg-purple-100">
                <span className="font-semibold text-purple-900">Add a product</span>
                <span className="mt-1 block text-sm text-gray-500">Add a new style to your collection</span>
              </a>
              <a href="/collections" className="block rounded-xl bg-purple-50 p-4 transition hover:bg-purple-100">
                <span className="font-semibold text-purple-900">View collection</span>
                <span className="mt-1 block text-sm text-gray-500">Browse and manage products</span>
              </a>
              <a href="/orders" className="block rounded-xl bg-purple-50 p-4 transition hover:bg-purple-100">
                <span className="font-semibold text-purple-900">Manage orders</span>
                <span className="mt-1 block text-sm text-gray-500">Review recent customer orders</span>
              </a>
            </div>
          </div>
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Recent orders</h2>
              <p className="mt-1 text-sm text-gray-500">Latest activity in your store</p>
            </div>
            <a href="/orders" className="text-sm font-semibold text-purple-700 hover:text-purple-900">
              View all orders →
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-purple-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-6 py-3 font-semibold">Order</th>
                  <th className="px-6 py-3 font-semibold">Customer</th>
                  <th className="px-6 py-3 font-semibold">Item</th>
                  <th className="px-6 py-3 font-semibold">Amount</th>
                  <th className="px-6 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-purple-800">{order.id}</td>
                    <td className="px-6 py-4 text-gray-700">{order.customer}</td>
                    <td className="px-6 py-4 text-gray-600">{order.item}</td>
                    <td className="px-6 py-4 font-medium text-gray-800">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}