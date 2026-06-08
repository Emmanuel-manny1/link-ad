import { useState } from "react";

const emails = [
  { id: 1, sender: "Agent Semipe", subject: "The billboard is available for use", time: "8:38 AM", unread: true },
  { id: 2, sender: "noreply", subject: "Payment Confirmed", time: "7:13 PM", unread: false },
  { id: 3, sender: "noreply", subject: "Open to view your payment receipt", time: "4:56 AM", unread: false },
  { id: 4, sender: "Minerva Barnett", subject: "Payment Confirmed", time: "8:13 AM", unread: true },
  { id: 5, sender: "Minerva Barnett", subject: "Payment Confirmed", time: "8:13 AM", unread: true },
  { id: 6, sender: "Minerva Barnett", subject: "Payment Confirmed", time: "8:13 AM", unread: true },
  { id: 7, sender: "Minerva Barnett", subject: "Payment Confirmed", time: "8:13 AM", unread: true },
  { id: 8, sender: "Minerva Barnett", subject: "Payment Confirmed", time: "8:13 AM", unread: true },
  { id: 9, sender: "Minerva Barnett", subject: "Payment Confirmed", time: "8:13 AM", unread: true },
];

const StarIcon = ({ starred, onClick }) => (
  <button
    onClick={onClick}
    className={`shrink-0 transition-colors duration-150 ${starred ? "text-amber-400" : "text-gray-300 hover:text-amber-400"}`}
  >
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  </button>
);

export const Inbox = () => {
  const [checked, setChecked] = useState({});
  const [starred, setStarred] = useState({});
  const [search, setSearch] = useState("");

  const toggleCheck = (id) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleStar = (id) => setStarred((prev) => ({ ...prev, [id]: !prev[id] }));

  const filtered = emails.filter(
    (e) =>
      e.sender.toLowerCase().includes(search.toLowerCase()) ||
      e.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white font-sans">
      <div className="max-w-4xl mx-auto">

        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          {/* Search */}
          <div className="relative w-72">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search Inbox"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-100 rounded-full outline-none focus:bg-gray-200 transition text-gray-600 placeholder-gray-400"
            />
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-3">
            <button className="p-2 rounded hover:bg-gray-100 transition text-gray-500 hover:text-gray-800">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" />
              </svg>
            </button>
            <button className="p-2 rounded hover:bg-gray-100 transition text-gray-500 hover:text-gray-800">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
              </svg>
            </button>
            <button className="p-2 rounded hover:bg-gray-100 transition text-gray-500 hover:text-red-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4h6v2" />
              </svg>
            </button>
          </div>
        </div>

        {/* Email List */}
        <div className="divide-y divide-gray-100">
          {filtered.map((email) => (
            <div
              key={email.id}
              className="flex items-center px-4 py-3 gap-3 cursor-pointer hover:bg-gray-50 transition-colors duration-150"
            >
              <input
                type="checkbox"
                checked={!!checked[email.id]}
                onChange={() => toggleCheck(email.id)}
                className="w-4 h-4 rounded border-gray-300 accent-gray-800 shrink-0"
              />
              <StarIcon starred={!!starred[email.id]} onClick={() => toggleStar(email.id)} />
              <span className={`w-40 shrink-0 text-sm truncate ${email.unread ? "font-semibold text-gray-900" : "font-medium text-gray-500"}`}>
                {email.sender}
              </span>
              <span className="flex-1 text-sm text-gray-500 truncate">{email.subject}</span>
              <span className="text-xs text-gray-400 shrink-0 ml-4">{email.time}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}