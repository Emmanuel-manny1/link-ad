import { useState } from "react";

const CardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M2 10h20" />
  </svg>
);

const WalletIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth={2}>
    <path d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
    <path d="M16 3H8L4 7h16l-4-4z" />
    <circle cx="16" cy="14" r="1.5" fill="currentColor" />
  </svg>
);

const OpayIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <circle cx="12" cy="12" r="10" fill="#00A651" />
    <text x="12" y="16" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">O</text>
  </svg>
);

const MoreIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" />
  </svg>
);

const VisaIcon = () => (
  <svg viewBox="0 0 48 16" className="h-4 w-auto">
    <rect width="48" height="16" rx="2" fill="#1A1F71"/>
    <text x="24" y="12" textAnchor="middle" fontSize="10" fill="white" fontWeight="bold" fontFamily="serif">VISA</text>
  </svg>
);

const MastercardIcon = () => (
  <svg viewBox="0 0 38 24" className="h-4 w-auto">
    <circle cx="15" cy="12" r="10" fill="#EB001B" />
    <circle cx="23" cy="12" r="10" fill="#F79E1B" />
    <path d="M19 5.3a10 10 0 000 13.4A10 10 0 0019 5.3z" fill="#FF5F00" />
  </svg>
);

const AmexIcon = () => (
  <svg viewBox="0 0 48 16" className="h-4 w-auto">
    <rect width="48" height="16" rx="2" fill="#2E77BC"/>
    <text x="24" y="12" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">AMEX</text>
  </svg>
);

export const BillboardPayment = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [postal, setPostal] = useState("");
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  const formatCard = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  };

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setPaid(true); }, 2200);
  };

  const methods = [
    { id: "card", label: "Card", icon: <CardIcon /> },
    { id: "wallet", label: "Wallet", icon: <WalletIcon /> },
    { id: "opay", label: "Opay", icon: <OpayIcon /> },
    { id: "more", label: "", icon: <MoreIcon /> },
  ];

  return (
    <div className=" bg-gray-100 p-6 font-sans">

         <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Payment</h1>
            <p className="text-sm text-gray-400 mt-1">
              Safe & easy payment will get your campaign started.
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
      <div className=" max-w-lg mx-auto">

     
        {/* ── WHITE CARD ── */}
        <div className="bg-white rounded-3xl shadow-sm p-5 space-y-5">

          {/* Billboard Image */}
          <div className="relative h-44 bg-gray-900 overflow-hidden rounded-2xl">
            <img
              src="/images/hero.png"
              alt="Billboard"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute top-0 left-0 p-4 text-white">
              <p className="font-bold text-sm leading-tight">Victoria Island Led Billboard</p>
              <p className="text-[11px] text-gray-300 mt-0.5">Lagos, Nigeria • Premium Commercial District</p>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-gray-900 rounded-2xl p-4 text-white">
            <p className="text-[11px] text-gray-400 mb-1">Total payment</p>
            <p className="text-2xl font-bold tracking-tight">₦1,860,000</p>
            <div className="mt-3 pt-3 border-t border-gray-700 grid grid-cols-2 gap-y-1.5 text-xs">
              <span className="text-gray-400">Campaign Fee</span>
              <span className="text-right font-medium">₦1,800,000</span>
              <span className="text-gray-400">Platform Fee</span>
              <span className="text-right font-medium">₦40,000</span>
              <span className="text-gray-400">VAT</span>
              <span className="text-right font-medium">₦20,000</span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <p className="font-bold text-gray-900 text-base mb-1">Payment Method</p>
            <p className="text-xs mb-3">All transactions are encrypted and securely processed.</p>

            {/* Method Tabs */}
            <div className="flex gap-2 mb-4">
              {methods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id)}
                  className={`flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-xl border-2 text-xs font-medium transition-all flex-1 cursor-pointer
                    ${paymentMethod === m.id
                      ? "border-orange-500 bg-orange-50 text-orange-600"
                      : "border-gray-200 bg-white text-gray-400 hover:border-gray-300"
                    }`}
                >
                  {m.icon}
                  {m.label && <span>{m.label}</span>}
                </button>
              ))}
            </div>

            {/* Card Form */}
            {paymentMethod === "card" && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Card number</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCard(e.target.value))}
                      placeholder="1234 1234 1234 1234"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 pr-28"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                      <VisaIcon /><MastercardIcon /><AmexIcon />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-xs text-gray-500 mb-1 block">Expiry</label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      placeholder="MM / YY"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-gray-500 mb-1 block">CVC</label>
                    <input
                      type="text"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      placeholder="CVC"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="text-xs text-gray-500 mb-1 block">Country</label>
                    <div className="relative">
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 appearance-none cursor-pointer"
                      >
                        <option>Nigeria</option>
                        <option>Ghana</option>
                        <option>Kenya</option>
                        <option>South Africa</option>
                        <option>United Kingdom</option>
                      </select>
                      <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-gray-500 mb-1 block">Postal code</label>
                    <input
                      type="text"
                      value={postal}
                      onChange={(e) => setPostal(e.target.value.slice(0, 10))}
                      placeholder="90210"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "wallet" && (
              <div className="rounded-2xl border border-gray-200 p-4 text-center text-sm text-gray-400">
                Connect your wallet to continue
              </div>
            )}
            {paymentMethod === "opay" && (
              <div className="rounded-2xl border border-gray-200 p-4 text-center text-sm text-gray-400">
                You'll be redirected to Opay to complete payment
              </div>
            )}
            {paymentMethod === "more" && (
              <div className="rounded-2xl border border-gray-200 p-4 text-center text-sm text-gray-400">
                More payment options coming soon
              </div>
            )}
          </div>

          {/* CTA Button */}
          <button
            onClick={handlePay}
            disabled={loading || paid}
            className={`w-full py-4 rounded-2xl font-bold text-white text-base transition-all duration-200 cursor-pointer
              ${paid
                ? "bg-green-500"
                : loading
                  ? "bg-orange-400 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600 active:scale-[0.98]"
              }`}
          >
            {paid ? "✓ Payment Successful!" : loading ? "Processing..." : "Complete Secure Payment"}
          </button>

        </div>
        {/* ── END WHITE CARD ── */}

      </div>
    </div>
  );
}