import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import SchoolTransactions from "./pages/SchoolTransactions";
import TransactionStatus from "./pages/TransactionStatus";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/school/:schoolId" element={<SchoolTransactions />} />
        <Route path="/status" element={<TransactionStatus />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;