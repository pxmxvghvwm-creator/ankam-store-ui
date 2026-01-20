import React from 'react';
import { useStore } from './StoreContext';
import { useNavigate } from 'react-router-dom';
import { DollarSign, ShoppingCart, Package, Users } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { sales, purchases, products, vendors } = useStore();
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];
  const todaySales = sales.filter(s => s.date.startsWith(today));
  const totalSalesToday = todaySales.reduce((sum, s) => sum + s.total, 0);
  const totalPurchases = purchases.reduce((sum, p) => sum + p.total, 0);
  const lowStockItems = products.filter(p => p.quantity <= p.lowStockThreshold && !p.disabled).length;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl mb-8">Daily Overview</h1>

      {/* Summary Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white border border-gray-200 p-6 rounded">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-8 h-8 text-green-600" />
            <h2 className="text-lg text-gray-600">Total Sales Today</h2>
          </div>
          <p className="text-4xl">₹{totalSalesToday.toLocaleString()}</p>
        </div>

        <div className="bg-white border border-gray-200 p-6 rounded">
          <div className="flex items-center gap-3 mb-2">
            <ShoppingCart className="w-8 h-8 text-blue-600" />
            <h2 className="text-lg text-gray-600">Total Purchases</h2>
          </div>
          <p className="text-4xl">₹{totalPurchases.toLocaleString()}</p>
        </div>

        <div className="bg-white border border-gray-200 p-6 rounded">
          <div className="flex items-center gap-3 mb-2">
            <Package className="w-8 h-8 text-orange-600" />
            <h2 className="text-lg text-gray-600">Low Stock Items</h2>
          </div>
          <p className="text-4xl">{lowStockItems}</p>
        </div>

        <div className="bg-white border border-gray-200 p-6 rounded">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8 text-purple-600" />
            <h2 className="text-lg text-gray-600">Total Vendors</h2>
          </div>
          <p className="text-4xl">{vendors.length}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          onClick={() => navigate('/sales')}
          className="bg-blue-600 text-white py-6 px-8 rounded text-xl hover:bg-blue-700 transition-colors"
        >
          Create Sales Bill
        </button>

        <button
          onClick={() => navigate('/purchases')}
          className="bg-green-600 text-white py-6 px-8 rounded text-xl hover:bg-green-700 transition-colors"
        >
          Add Purchase from Vendor
        </button>

        <button
          onClick={() => navigate('/inventory')}
          className="bg-orange-600 text-white py-6 px-8 rounded text-xl hover:bg-orange-700 transition-colors"
        >
          View Inventory
        </button>

        <button
          onClick={() => navigate('/vendors')}
          className="bg-purple-600 text-white py-6 px-8 rounded text-xl hover:bg-purple-700 transition-colors"
        >
          Vendors
        </button>
      </div>
    </div>
  );
};
