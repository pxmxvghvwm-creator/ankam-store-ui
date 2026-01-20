import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StoreProvider } from '@/app/components/StoreContext';
import { Navigation } from '@/app/components/Navigation';
import { Dashboard } from '@/app/components/Dashboard';
import { SalesBilling } from '@/app/components/SalesBilling';
import { VendorPurchase } from '@/app/components/VendorPurchase';
import { Inventory } from '@/app/components/Inventory';
import { Vendors } from '@/app/components/Vendors';

export default function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/sales" element={<SalesBilling />} />
            <Route path="/purchases" element={<VendorPurchase />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/vendors" element={<Vendors />} />
          </Routes>
        </div>
      </Router>
    </StoreProvider>
  );
}
