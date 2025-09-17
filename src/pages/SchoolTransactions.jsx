import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import Pagination from "../components/Pagination";
import Table from "../components/Table";

function SchoolTransactions() {
  const { schoolId } = useParams();
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [hasNext, setHasNext] = useState(false);

  useEffect(() => {
    api.get(`/transactions/school/${schoolId}`, { params: { page, limit } })
      .then((res) => {
        setTransactions(res.data);
        setHasNext(res.data.length === limit);
      });
  }, [schoolId, page, limit]);

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Transactions for School {schoolId}</h2>
      <table className="min-w-full border">
        <thead>
          <tr>
            <th>Collect ID</th>
            <th>Order Amount</th>
            <th>Status</th>
            {/* ...other columns */}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.collect_id}>
              <td>{tx.collect_id}</td>
              <td>{tx.order_amount}</td>
              <td>{tx.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination page={page} setPage={setPage} hasNext={hasNext} />
      <Table columns={columns} data={transactions} />
    </div>
  );
}

export default SchoolTransactions;

  useEffect(() => {
    api.get(`/transactions/school/${schoolId}`).then((res) => setTransactions(res.data));
  }, [schoolId]);

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Transactions for School {schoolId}</h2>
      <table className="min-w-full border">
        <thead>
          <tr>
            <th>Collect ID</th>
            <th>Order Amount</th>
            <th>Status</th>
            {/* ...other columns */}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.collect_id}>
              <td>{tx.collect_id}</td>
              <td>{tx.order_amount}</td>
              <td>{tx.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );


