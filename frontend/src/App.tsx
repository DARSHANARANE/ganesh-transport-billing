import { BrowserRouter, Routes, Route } from 'react-router-dom'

import AppLayout from './components/layout/AppLayout'
import AddInvoice from './pages/AddInvoice'
import Invoices from './pages/Invoices'
import EditInvoice from "./pages/EditInvoice";

import { useEffect } from "react";
import { wakeUpServer } from "./services/healthService";

function App() {

  useEffect(() => {
    wakeUpServer();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<AddInvoice />} />
          <Route path="/invoices" element={<Invoices />} />
          <Route path="/invoices/:id/edit" element={<EditInvoice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App