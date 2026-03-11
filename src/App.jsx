import { MessageSquare, Send, Users } from "lucide-react";
import { useState } from "react";

function App() {
  const [numbers, setNumbers] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Clean and split the numbers string into an array
    const numberArray = numbers
      .split(",")
      .map((n) => n.trim())
      .filter((n) => n !== "");

    try {
      const response = await fetch(
        "https://sms-server-mu-two.vercel.app/api/send-bulk-sms",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ numbers: numberArray, message }),
        },
      );
      const data = await response.json();
      setStatus(data.summary || data.error);
    } catch (err) {
      setStatus("Failed to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <MessageSquare className="text-blue-600" /> Bulk SMS Portal
        </h1>

        <form onSubmit={handleSend} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <Users size={16} /> Recipient Numbers (USA)
            </label>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="+1234567890, +1987654321"
              rows="3"
              value={numbers}
              onChange={(e) => setNumbers(e.target.value)}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Separate numbers with commas.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message Content
            </label>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="Enter your message here..."
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition ${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? (
              "Sending..."
            ) : (
              <>
                <Send size={18} /> Send Blast
              </>
            )}
          </button>
        </form>

        {status && (
          <div
            className={`mt-6 p-4 rounded-lg text-sm font-medium ${
              status.includes("failed")
                ? "bg-amber-50 text-amber-700 border border-amber-200"
                : "bg-green-50 text-green-700 border border-green-200"
            }`}
          >
            {status}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
