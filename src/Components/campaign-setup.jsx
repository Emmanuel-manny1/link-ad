import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { Link } from "react-router-dom";

export const CampaignSetup = () => {
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [selectedType, setSelectedType] = useState(null);

  const durations = ["1 week", "2 Weeks", "1 Month", "Custom"];
  const campaignTypes = ["Brand Awareness", "Product launch", "Political campaign", "Custom"];

  return (
    <div className="flex gap-6 p-6">

      {/* Left panel */}
      <div className="flex-1 bg-white rounded-2xl p-6 space-y-6">

        {/* Campaign Duration */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-700">Campaign Duration</p>
          <div className="flex flex-wrap gap-3">
            {durations.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDuration(d)}
                className={`px-4 py-2 rounded-md border text-sm cursor-pointer transition-colors
                  ${selectedDuration === d
                    ? "border-orange-500 text-orange-500 bg-orange-50"
                    : "border-gray-300 text-gray-700 hover:border-orange-400"
                  }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Campaign Type */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-700">Campaign Type</p>
          <div className="flex flex-wrap gap-3">
            {campaignTypes.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`px-4 py-2 rounded-md border text-sm cursor-pointer transition-colors
                  ${selectedType === t
                    ? "border-orange-500 text-orange-500 bg-orange-50"
                    : "border-gray-300 text-gray-700 hover:border-orange-400"
                  }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Upload section header */}
        <div className="flex items-center gap-4 ">
          <div className="w-12 h-12 cursor-pointer rounded-full border border-orange-400 flex items-center justify-center text-orange-500">
            <UploadCloud size={22} />
          </div>
          <div>
            <p className="font-medium text-gray-800">Upload files</p>
            <p className="text-xs text-gray-500">Select and upload a copy of the media you wish to display</p>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* Drag & drop area */}
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center gap-3 text-center">
          <UploadCloud size={32} className="text-orange-500 " />
          <div>
            <p className="font-medium text-gray-800">Choose a file or drag & drop it here</p>
            <p className="text-xs text-gray-400 mt-1">JPEG, PNG, PDG, and MP4 formats, up to 50MB</p>
          </div>
          <button className="mt-2 px-6 py-2 border border-orange-500 text-orange-500 rounded-md text-sm hover:bg-orange-50 transition-colors cursor-pointer">
            Browse File
          </button>
        </div>

      </div>

      {/* Right panel - summary card */}
      <div className="w-64 h-100 bg-[#0f1b2d] rounded-2xl overflow-hidden flex flex-col">
        {/* Billboard image */}
        <img
          src="/images/camp.png"
          alt="Billboard"
          className="w-full h-40 object-contain"
        />

        {/* Pricing */}
        <div className="p-4 flex flex-col gap-2 text-white flex-1">
          <p className="text-sm text-gray-300">₦450,000 × 4 weeks</p>
          <p className="text-sm text-gray-300">Service Fee</p>
          <p className="text-sm text-gray-300">Tax</p>

          <div className="flex items-center justify-between mt-3">
            <span className="text-sm text-gray-300">Total</span>
            <span className="text-xl font-bold text-white">₦1,860,000</span>
          </div>

          <Link to="/review" className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-lg text-sm font-medium transition-colors text-center cursor-pointer">
            Continue to Review
          </Link>
        </div>
      </div>

    </div>
  );
};