import {
  RiMoneyDollarCircleLine,
  RiUserLine,
  RiInboxArchiveLine,
  RiArrowUpLine,
} from "react-icons/ri";

export default function AdminDashboard() {
  const stats = [
    {
      label: "Total Revenue",
      value: "$45,285",
      icon: <RiMoneyDollarCircleLine />,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "New Orders",
      value: "124",
      icon: <RiInboxArchiveLine />,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Total Users",
      value: "1,205",
      icon: <RiUserLine />,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="space-y-8">
      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-5"
          >
            <div className={`${stat.bg} ${stat.color} p-4 rounded-xl text-3xl`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
              <p className="text-green-500 text-xs flex items-center gap-1 mt-1">
                <RiArrowUpLine /> +12% from last month
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* RECENT ORDERS TABLE */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Recent Orders</h3>
          <button className="btn btn-sm btn-ghost text-green-600">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500">
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4].map((order) => (
                <tr
                  key={order}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="font-medium">User #{order}023</td>
                  <td>Premium Cotton Hoodie</td>
                  <td className="font-bold">$120.00</td>
                  <td>
                    <span className="badge badge-success badge-outline text-xs">
                      Delivered
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
