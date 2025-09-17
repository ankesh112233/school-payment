import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import MultiSelectDropdown from "../components/MultiSelectDropdown";
import DatePickerFilter from "../components/DatePickerFilter";
import Table from "../components/Table";
import Pagination from "../components/Pagination";
import { format } from "date-fns";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

// Dark mode toggle component
function DarkModeToggle() {
  const [dark, setDark] = useState(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <button
      onClick={() => setDark((d) => !d)}
      className="ml-2 px-2 py-1 border rounded"
      title="Toggle dark mode"
    >
      {dark ? "🌙" : "☀️"}
    </button>
  );
}

const statusOptions = [
  { value: "success", label: "Success" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
];

// Example school options (replace with API call if needed)
const schoolOptions = [
  { value: "65b0e6293e9f76a9694d84b4", label: "School A" },
  { value: "65b0e6293e9f76a9694d84b5", label: "School B" },
];

const columns = [
  { key: "collect_id", header: "Collect ID" },
  { key: "school_id", header: "School ID" },
  { key: "gateway", header: "Gateway" },
  { key: "order_amount", header: "Order Amount" },
  { key: "transaction_amount", header: "Transaction Amount" },
  { key: "status", header: "Status" },
  { key: "custom_order_id", header: "Custom Order ID" },
];

function Dashboard() {
  // Filters and state
  const [searchParams, setSearchParams] = useSearchParams();
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [limit] = useState(10);
  const [selectedStatuses, setSelectedStatuses] = useState(
    searchParams.get("status") ? searchParams.get("status").split(",") : []
  );
  const [selectedSchools, setSelectedSchools] = useState(
    searchParams.get("school") ? searchParams.get("school").split(",") : []
  );
  const [fromDate, setFromDate] = useState(
    searchParams.get("from") ? new Date(searchParams.get("from")) : null
  );
  const [toDate, setToDate] = useState(
    searchParams.get("to") ? new Date(searchParams.get("to")) : null
  );
  const [sort, setSort] = useState(searchParams.get("sort") || "payment_time");
  const [order, setOrder] = useState(searchParams.get("order") || "desc");
  const [hasNext, setHasNext] = useState(false);
  const [chartData, setChartData] = useState([]);

  // Update URL params when filters change
  useEffect(() => {
    setSearchParams({
      status: selectedStatuses.join(","),
      school: selectedSchools.join(","),
      from: fromDate ? format(fromDate, "yyyy-MM-dd") : "",
      to: toDate ? format(toDate, "yyyy-MM-dd") : "",
      sort,
      order,
      page,
    });
  }, [
    selectedStatuses,
    selectedSchools,
    fromDate,
    toDate,
    sort,
    order,
    page,
    setSearchParams,
  ]);

  // Fetch transactions when filters change
  useEffect(() => {
    const params = {
      page,
      limit,
      sort,
      order,
    };
    if (selectedStatuses.length) params.status = selectedStatuses.join(",");
    if (selectedSchools.length) params.school_id = selectedSchools.join(",");
    if (fromDate) params.from = format(fromDate, "yyyy-MM-dd");
    if (toDate) params.to = format(toDate, "yyyy-MM-dd");

    api
      .get("/transactions", { params })
      .then((res) => {
        setTransactions(res.data);
        setHasNext(res.data.length === limit);
        // Prepare chart data (group by date)
        const grouped = {};
        res.data.forEach((tx) => {
          const date = tx.payment_time
            ? tx.payment_time.split("T")[0]
            : "Unknown";
          if (!grouped[date]) grouped[date] = 0;
          grouped[date] += tx.transaction_amount || 0;
        });
        setChartData(
          Object.entries(grouped).map(([date, amt]) => ({
            date,
            transaction_amount: amt,
          }))
        );
      })
      .catch((err) => {
        setTransactions([]);
        setChartData([]);
      });
  }, [
    page,
    limit,
    selectedStatuses,
    selectedSchools,
    fromDate,
    toDate,
    sort,
    order,
  ]);

  // Table sorting handler
  const handleSort = (key) => {
    if (sort === key) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSort(key);
      setOrder("asc");
    }
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Transactions Overview
        </h1>
        <DarkModeToggle />
      </div>
      <div className="flex flex-wrap gap-4 mb-4">
        <MultiSelectDropdown
          label="Status"
          options={statusOptions}
          value={selectedStatuses}
          onChange={setSelectedStatuses}
        />
        <MultiSelectDropdown
          label="School"
          options={schoolOptions}
          value={selectedSchools}
          onChange={setSelectedSchools}
        />
        <DatePickerFilter label="From" value={fromDate} onChange={setFromDate} />
        <DatePickerFilter label="To" value={toDate} onChange={setToDate} />
      </div>
      <div className="mb-6">
        <LineChart width={600} height={250} data={chartData}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
          <Line
            type="monotone"
            dataKey="transaction_amount"
            stroke="#8884d8"
            name="Transaction Amount"
          />
        </LineChart>
      </div>
      <Table
        columns={columns}
        data={transactions}
        sortKey={sort}
        sortOrder={order}
        onSort={handleSort}
      />
      <Pagination page={page} setPage={setPage} hasNext={hasNext} />
    </div>
  );
}

export default Dashboard;