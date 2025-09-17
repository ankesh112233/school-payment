import { useState } from "react";
import api from "../api/axios";

function TransactionStatus() {
  const [customOrderId, setCustomOrderId] = useState("");
  const [status, setStatus] = useState(null);

  const checkStatus = async () => {
    const res = await api.get(`/transactions/status/${customOrderId}`);
    setStatus(res.data.status);
  };

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Check Transaction Status</h2>
      <input
        className="border p-1 mr-2"
        value={customOrderId}
        onChange={e => setCustomOrderId(e.target.value)}
        placeholder="Enter Custom Order ID"
      />
      <button className="bg-blue-500 text-white px-2 py-1" onClick={checkStatus}>
        Check
      </button>
      {status && <div className="mt-2">Status: <b>{status}</b></div>}
    </div>
  );
}

export default TransactionStatus;