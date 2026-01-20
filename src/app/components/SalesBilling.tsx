import React, { useState } from 'react';
import { useStore, type SaleItem } from './StoreContext';
import { Trash2 } from 'lucide-react';

export const SalesBilling: React.FC = () => {
  const { products, addSale, sales } = useStore();
  const [customerName, setCustomerName] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [items, setItems] = useState<SaleItem[]>([]);
  const [includeTax, setIncludeTax] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const billNumber = `SALE-${String(sales.length + 1).padStart(3, '0')}`;
  const date = new Date().toLocaleDateString('en-IN');

  const handleAddProduct = () => {
    if (!selectedProductId) return;

    const product = products.find(p => p.id === selectedProductId);
    if (!product) return;

    const existingItem = items.find(i => i.productId === selectedProductId);
    if (existingItem) {
      setItems(items.map(i =>
        i.productId === selectedProductId
          ? { ...i, quantity: i.quantity + quantity, lineTotal: (i.quantity + quantity) * i.price }
          : i
      ));
    } else {
      const newItem: SaleItem = {
        productId: product.id,
        productName: product.name,
        quantity: quantity,
        price: product.sellingPrice,
        lineTotal: quantity * product.sellingPrice,
      };
      setItems([...items, newItem]);
    }

    setSelectedProductId('');
    setQuantity(1);
  };

  const handleRemoveItem = (productId: string) => {
    setItems(items.filter(i => i.productId !== productId));
  };

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const tax = includeTax ? subtotal * 0.05 : 0;
  const total = subtotal + tax;

  const handleGenerateBill = () => {
    if (items.length === 0) return;

    const sale = {
      id: String(Date.now()),
      billNumber,
      date: new Date().toISOString(),
      customerName,
      items,
      subtotal,
      tax,
      total,
    };

    addSale(sale);
    setShowConfirmation(true);

    // Reset form
    setTimeout(() => {
      setItems([]);
      setCustomerName('');
      setIncludeTax(false);
      setShowConfirmation(false);
    }, 2000);
  };

  const canSave = items.length > 0;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl mb-6">Create Sales Bill</h1>

      <div className="bg-white border border-gray-200 p-6 rounded mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-lg mb-2">Bill Number</label>
            <input
              type="text"
              value={billNumber}
              disabled
              className="w-full p-3 border border-gray-300 rounded bg-gray-100 text-lg"
            />
          </div>

          <div>
            <label className="block text-lg mb-2">Date</label>
            <input
              type="text"
              value={date}
              disabled
              className="w-full p-3 border border-gray-300 rounded bg-gray-100 text-lg"
            />
          </div>

          <div>
            <label className="block text-lg mb-2">Customer Name (Optional)</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter name"
              className="w-full p-3 border border-gray-300 rounded text-lg"
            />
          </div>
        </div>

        {/* Product Entry */}
        <div className="border-t pt-6">
          <h2 className="text-xl mb-4">Add Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <label className="block text-lg mb-2">Select Product</label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded text-lg"
              >
                <option value="">-- Select Product --</option>
                {products.filter(p => !p.disabled && p.quantity > 0).map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} (Stock: {p.quantity}) - ₹{p.sellingPrice}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-lg mb-2">Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-full p-3 border border-gray-300 rounded text-lg"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={handleAddProduct}
                disabled={!selectedProductId}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded text-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Add Product
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Products Table */}
      {items.length > 0 && (
        <div className="bg-white border border-gray-200 rounded mb-6">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left p-4 text-lg">Product Name</th>
                <th className="text-right p-4 text-lg">Quantity</th>
                <th className="text-right p-4 text-lg">Price</th>
                <th className="text-right p-4 text-lg">Line Total</th>
                <th className="text-center p-4 text-lg">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.productId} className="border-b border-gray-200">
                  <td className="p-4 text-lg">{item.productName}</td>
                  <td className="text-right p-4 text-lg">{item.quantity}</td>
                  <td className="text-right p-4 text-lg">₹{item.price}</td>
                  <td className="text-right p-4 text-lg">₹{item.lineTotal.toLocaleString()}</td>
                  <td className="text-center p-4">
                    <button
                      onClick={() => handleRemoveItem(item.productId)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-5 h-5 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Summary */}
      {items.length > 0 && (
        <div className="bg-blue-50 border-2 border-blue-300 p-6 rounded mb-6">
          <div className="max-w-md ml-auto">
            <div className="flex justify-between mb-3 text-lg">
              <span>Subtotal:</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 text-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeTax}
                  onChange={(e) => setIncludeTax(e.target.checked)}
                  className="w-5 h-5"
                />
                Tax (5%):
              </label>
              <span className="text-lg">₹{tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-2xl border-t-2 border-blue-400 pt-3">
              <strong>Total Amount:</strong>
              <strong>₹{total.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleGenerateBill}
          disabled={!canSave}
          className="bg-green-600 text-white py-4 px-8 rounded text-xl hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Generate Bill
        </button>
        <button
          onClick={handleGenerateBill}
          disabled={!canSave}
          className="bg-blue-600 text-white py-4 px-8 rounded text-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Print / Download
        </button>
        <button
          onClick={handleGenerateBill}
          disabled={!canSave}
          className="bg-gray-600 text-white py-4 px-8 rounded text-xl hover:bg-gray-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Save
        </button>
      </div>

      {/* Confirmation Message */}
      {showConfirmation && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white py-4 px-6 rounded shadow-lg text-lg">
          ✓ Bill saved successfully!
        </div>
      )}
    </div>
  );
};
