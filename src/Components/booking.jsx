import { useState } from "react";
import { Link } from "react-router-dom";


const timelineItems = [
  { title: "Campaign Starts", date: "May 10, 2026" },
  { title: "Creative Moderation", date: "May 11, 2026" },
  { title: "Campaign Goes Live", date: "May 12, 2026" },
  { title: "Campaign Completion", date: "June 12, 2026" },
];

const pricingItems = [
  { label: "4 Week Campaign", amount: "₦1,800,000" },
  { label: "Platform Service Fee", amount: "₦40,000" },
  { label: "VAT", amount: "₦20,000" },
  { label: "Creative Verification", amount: "Free" },
];

export const Booking  = () => {
  const [proceeding, setProceeding] = useState(false);

  return (
    <div className=" bg-gray-100 p-6 font-sans">

      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Review Your Booking</h1>
          <p className="text-sm text-gray-400 mt-1">
            Carefully verify campaign details, uploaded creatives, and billing information before payment.
          </p>
        </div>
        <div className="flex items-start gap-2 bg-white border border-gray-100 rounded-xl px-3 py-2 text-xs max-w-[180px]">
          <div className="w-2 h-2 rounded-full bg-orange-500 mt-1 shrink-0" />
          <div>
            <p className="font-semibold text-gray-800">Secure Reservation</p>
            <p className="text-gray-400 leading-snug">Your booking slot is temporarily reserved for 15 minutes.</p>
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="grid grid-cols-[1fr_220px] gap-4 items-start">

        {/* Left column */}
        <div className="flex flex-col gap-4">

          {/* Campaign Details */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="font-bold text-gray-900">Campaign Details</p>
                <p className="text-xs text-gray-400 mt-0.5">Review all selected campaign settings.</p>
              </div>
              <Link to="/campaign" className="bg-orange-500 text-white text-sm font-semibold px-5 py-1 rounded-lg cursor-pointer">
                Edit
              </Link>
            </div>

            {/* Billboard image */}
            <div className="relative rounded-xl overflow-hidden mb-4">
              <img src="/images/billboard-preview.png"
                alt="Billboard"
                className="w-full object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 pt-8 pb-3">
                <p className="text-white font-bold text-sm">Victoria Island Led Billboard</p>
                <p className="text-white/70 text-xs mt-0.5">Lagos, Nigeria • Premium Commercial District</p>
              </div>
            </div>

            {/* Meta fields */}
            <div className="grid grid-cols-3 gap-3 mb-3">
              {[
                { label: "Campaign Duration", value: "4 weeks" },
                { label: "Campaign Type", value: "Brand awareness" },
                { label: "Start Date", value: "May 10, 2026" },
              ].map(({ label, value }) => (
                <div key={label} className="bg-gray-50 rounded-lg px-3 py-2.5">
                  <p className="text-xs text-gray-400 mb-1">{label}</p>
                  <p className="text-sm font-semibold text-gray-900">{value}</p>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 rounded-lg px-3 py-2.5">
              <p className="text-xs text-gray-400 mb-1">Estimated Reach</p>
              <p className="text-sm font-semibold text-gray-900">1.2M+ Impressions</p>
            </div>
          </div>

          {/* Campaign Timeline */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="font-bold text-gray-900">Campaign Timeline</p>
                <p className="text-xs font-['Inter'] font-medium text-[#6B7280] mt-0.5">Track the full lifecycle of your campaign deployment.</p>
              </div>
              <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-full px-3 py-1 text-xs text-green-600 font-semibold">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <p className="text-black font-['Inter']">On Schedule</p>
              </div>
            </div>

            {timelineItems.map(({ title, date }) => (
              <div key={title} className="flex justify-between gap-3">
                <div className="flex flex-col justify-between items-center pt-1">
                  <div className="w-2 h-2 rounded-full bg-orange-50 border-2 border-black-500 flex items-center justify-center shrink-0">
                    <div className="w-1 h-1 rounded-full bg-orange-500" />
                  </div>
                </div>
                <div className=" space-y-5 pb-4">
                  <div className="flex justify-between space-x-100 gap-3 mb-1">
                    <p className="text-sm font-bold text-gray-900">{title}</p>
                    <p className="text-xs font-semibold  ">{date}</p>
                  </div>
                  <p className="text-xs pl-6 mt-5">
                    Your reserved billboard slot becomes active and awaits creative deployment.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — Pricing */}
        <div className="bg-white rounded-2xl h-130  border justify- border-gray-100 overflow-hidden">
          <img src="/images/mini-billboard.png" alt="Billboard thumbnail" className=" w-53 mt-1 ml-1 mr-1 object-contain" />
          <div className="p-4 flex flex-col gap-4">
            {pricingItems.map(({ label, amount }) => (
              <div key={label} className="flex justify-between items-center gap-2.5 mb-2.5 text-xs font-semibold">
                <span className="text-xs font-semibold">{label}</span>
                <span className={`font-bold ${amount === "Free" ? "text-green-600" : "text-gray-900"}`}>
                  {amount}
                </span>
              </div>
            ))}

            <div className="border-t border-gray-100 flex flex-col gap-4 pt-3 mt-2">
              <div>
              <p className="text-xs">Total Payment</p>
              <p className="text-xs">Includes taxes and platform fees.</p>
              </div>
              <p className="text-xl font-bold text-gray-900 mt-1">₦1,860,000</p>
            </div>

            <Link to="/payment"
              onClick={() => setProceeding(true)}
              className="w-full mt-4 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all text-white font-bold text-xs rounded-xl py-2 px-5 items-center cursor-pointer whitespace-nowrap"
            >
              {proceeding ? "Processing..." : "Proceed to Secure Payment"}
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}