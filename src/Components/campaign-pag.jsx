import { Timer, LineChart, Package, Users } from "lucide-react";

const stats = [
  { label: "Active Campaigns", value: "1", icon: <Timer className="w-5 h-5 text-orange-400" />, iconBg: "bg-orange-100", change: null },
  { label: "Est Views", value: "500k+", icon: <LineChart className="w-5 h-5 text-green-400" />, iconBg: "bg-green-100", change: { text: "4.3% Down from yesterday", up: false } },
  { label: "Product Visits", value: "10293", icon: <Package className="w-5 h-5 text-yellow-400" />, iconBg: "bg-yellow-100", change: { text: "1.3% Up from past week", up: true } },
  { label: "Total Sales", value: "2,400", icon: <Users className="w-5 h-5 text-indigo-400" />, iconBg: "bg-indigo-100", change: { text: "8.5% Up from yesterday", up: true } },
];

const campaignDetails = [
  { label: "Campaign Duration", value: "4 weeks" },
  { label: "Campaign Type", value: "Brand Awareness" },
  { label: "Start Date", value: "May 10, 2026" },
  { label: "Estimated Reach", value: "1.2M+ Impressions" },
  { label: "Current Date", value: "May 29, 2026" },
];

export const CampaignPage = () => {
  return (
    <div className="p-6 space-y-6">

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">{stat.label}</span>
              <div className={`w-10 h-10 rounded-full ${stat.iconBg} flex items-center justify-center text-lg`}>
                {stat.icon}
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            {stat.change && (
              <p className={`text-xs mt-1 flex items-center gap-1 ${stat.change.up ? "text-teal-500" : "text-red-400"}`}>
                {stat.change.up ? "↗" : "↘"} {stat.change.text}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Campaign Progress */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="text-center mb-4">
          <h2 className="text-lg font-bold text-gray-900">Campaign Progress</h2>
          <p className="text-sm text-gray-400">Lipgloss Ad</p>
        </div>

        {/* Billboard Image */}
        <div className="relative rounded-2xl overflow-hidden h-56 bg-black">
          <img
  src="/images/lipgloss.png"
  alt="Lipgloss Ad"
  className="w-full h-64 object-contain"
/>
          <div className="absolute bottom-4 left-4">
            <p className="text-white text-lg">Victoria Island Led Billboard</p>
            <p className="text-gray-300 text-xs">Lagos, Nigeria • Premium Commercial District</p>
          </div>
        </div>

        {/* Campaign Details */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mt-4">
          {campaignDetails.map((detail, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-400 mb-1">{detail.label}</p>
              <p className="text-sm font-semibold text-gray-800">{detail.value}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}