import React, { useState } from 'react';
import { useStore, type PurchaseItem } from './StoreContext';
import { Trash2 } from 'lucide-react';

export const VendorPurchase: React.FC = () => {
  const { vendors, addPurchase, updateProduct, products } = useStore();
  const [vendorId, setVendorId] = useState('');
  const [vendorBillNumber, setVendorBillNumber] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [productName, setProductName] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [items, setItems] = useState<PurchaseItem[]>([]);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleAddProduct = () => {
    if (!productName || !purchasePrice || !quantity) return;

    const newItem: PurchaseItem = {
      productName,
      quantity: parseInt(quantity),
      purchasePrice: parseFloat(purchasePrice),
      lineTotal: parseInt(quantity) * parseFloat(purchasePrice),
    };

    setItems([...items, newItem]);
    setProductName('');
    setPurchasePrice('');
    setQuantity('');
  };

  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);

  const handleSavePurchase = () => {
    if (!vendorId || items.length === 0) return;

    const vendor = vendors.find(v => v.id === vendorId);
    if (!vendor) return;

    const purchase = {
      id: String(Date.now()),
      vendorId,
      vendorName: vendor.name,
      vendorBillNumber,
      date: new Date(date).toISOString(),
      items,
      total,
    };

    addPurchase(purchase);

    // Update inventory for existing products
    items.forEach(item => {
      const existingProduct = products.find(p => p.name.toLowerCase() === item.productName.toLowerCase());
      if (existingProduct) {
        updateProduct(existingProduct.id, {
          quantity: existingProduct.quantity + item.quantity,
          purchasePrice: item.purchasePrice,
        });
      }
    });

    setShowConfirmation(true);

    // Reset form
    setTimeout(() => {
      setVendorId('');
      setVendorBillNumber('');
      setDate(new Date().toISOString().split('T')[0]);
      setItems([]);
      setShowConfirmation(false);
    }, 2000);
  };

  const canSave = vendorId && items.length > 0;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl mb-6">Add Purchase from Vendor</h1>

      <div className="bg-white border border-gray-200 p-6 rounded mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-lg mb-2">Select Vendor</label>
            <select
              value={vendorId}
              onChange={(e) => setVendorId(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded text-lg"
            >
              <option value="">-- Select Vendor --</option>
              {vendors.map(v => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-lg mb-2">Vendor Bill Number</label>
            <input
              type="text"
              value={vendorBillNumber}
              onChange={(e) => setVendorBillNumber(e.target.value)}
              placeholder="Enter bill number"
              className="w-full p-3 border border-gray-300 rounded text-lg"
            />
          </div>

          <div>
            <label className="block text-lg mb-2">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded text-lg"
            />
          </div>
        </div>

        {/* Product Entry */}
        <div className="border-t pt-6">
          <h2 className="text-xl mb-4">Add Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-2">
              <label className="block text-lg mb-2">Product Name</label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Enter product name"
                className="w-full p-3 border border-gray-300 rounded text-lg"
              />
            </div>

            <div>
              <label className="block text-lg mb-2">Purchase Price</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                placeholder="0.00"
                className="w-full p-3 border border-gray-300 rounded text-lg"
              />
            </div>

            <div>
              <label className="block text-lg mb-2">Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="0"
                className="w-full p-3 border border-gray-300 rounded text-lg"
              />
            </div>

            <div className="flex items-end">
              <button
                onClick={handleAddProduct}
                disabled={!productName || !purchasePrice || !quantity}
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
                <th className="text-left p-4 text-lg">Product</th>
                <th className="text-right p-4 text-lg">Quantity</th>
                <th className="text-right p-4 text-lg">Purchase Price</th>
                <th className="text-right p-4 text-lg">Line Total</th>
                <th className="text-center p-4 text-lg">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="p-4 text-lg">{item.productName}</td>
                  <td className="text-right p-4 text-lg">{item.quantity}</td>
                  <td className="text-right p-4 text-lg">₹{item.purchasePrice}</td>
                  <td className="text-right p-4 text-lg">₹{item.lineTotal.toLocaleString()}</td>
                  <td className="text-center p-4">
                    <button
                      onClick={() => handleRemoveItem(index)}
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
            <div className="flex justify-between text-2xl">
              <strong>Total Purchase Amount:</strong>
              <strong>₹{total.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleSavePurchase}
          disabled={!canSave}
          className="bg-green-600 text-white py-4 px-8 rounded text-xl hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Save Purchase
        </button>
        <button
          onClick={handleSavePurchase}
          disabled={!canSave}
          className="bg-blue-600 text-white py-4 px-8 rounded text-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Update Inventory
        </button>
      </div>

      {/* Confirmation Message */}
      {showConfirmation && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white py-4 px-6 rounded shadow-lg text-lg">
          ✓ Purchase saved and inventory updated!
        </div>
      )}
    </div>
  );
};
