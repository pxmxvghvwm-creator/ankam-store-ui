import React, { useState } from 'react';
import { useStore } from './StoreContext';
import { AlertTriangle, Edit, Settings } from 'lucide-react';

export const Inventory: React.FC = () => {
  const { products, updateProduct } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<{
    sellingPrice?: number;
    quantity?: number;
  }>({});

  const handleEdit = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      setEditingId(productId);
      setEditValues({
        sellingPrice: product.sellingPrice,
        quantity: product.quantity,
      });
    }
  };

  const handleSaveEdit = (productId: string) => {
    if (editValues.sellingPrice !== undefined || editValues.quantity !== undefined) {
      updateProduct(productId, editValues);
    }
    setEditingId(null);
    setEditValues({});
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditValues({});
  };

  const handleToggleDisable = (productId: string, currentDisabled: boolean) => {
    updateProduct(productId, { disabled: !currentDisabled });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl mb-6">Inventory Management</h1>

      <div className="bg-white border border-gray-200 rounded">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left p-4 text-lg">Product Name</th>
              <th className="text-left p-4 text-lg">Category</th>
              <th className="text-right p-4 text-lg">Available Quantity</th>
              <th className="text-right p-4 text-lg">Selling Price</th>
              <th className="text-center p-4 text-lg">Status</th>
              <th className="text-center p-4 text-lg">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const isLowStock = product.quantity <= product.lowStockThreshold && !product.disabled;
              const isEditing = editingId === product.id;

              return (
                <tr
                  key={product.id}
                  className={`border-b border-gray-200 ${isLowStock ? 'bg-red-50' : ''} ${product.disabled ? 'opacity-50' : ''}`}
                >
                  <td className="p-4 text-lg">
                    {product.name}
                    {product.disabled && <span className="ml-2 text-sm text-gray-500">(Disabled)</span>}
                  </td>
                  <td className="p-4 text-lg">{product.category}</td>
                  <td className="text-right p-4 text-lg">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        value={editValues.quantity ?? product.quantity}
                        onChange={(e) => setEditValues({ ...editValues, quantity: parseInt(e.target.value) })}
                        className="w-24 p-2 border border-gray-300 rounded text-right"
                      />
                    ) : (
                      <>
                        {product.quantity}
                        {isLowStock && (
                          <AlertTriangle className="w-5 h-5 text-red-600 inline ml-2" />
                        )}
                      </>
                    )}
                  </td>
                  <td className="text-right p-4 text-lg">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={editValues.sellingPrice ?? product.sellingPrice}
                        onChange={(e) => setEditValues({ ...editValues, sellingPrice: parseFloat(e.target.value) })}
                        className="w-32 p-2 border border-gray-300 rounded text-right"
                      />
                    ) : (
                      `₹${product.sellingPrice}`
                    )}
                  </td>
                  <td className="text-center p-4">
                    {isLowStock && (
                      <span className="bg-red-600 text-white px-3 py-1 rounded text-sm">
                        Low Stock
                      </span>
                    )}
                  </td>
                  <td className="text-center p-4">
                    <div className="flex gap-2 justify-center">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() => handleSaveEdit(product.id)}
                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                          >
                            Save
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEdit(product.id)}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2"
                          >
                            <Edit className="w-4 h-4" />
                            Edit
                          </button>
                          <button
                            onClick={() => handleToggleDisable(product.id, product.disabled)}
                            className={`${product.disabled ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-600 hover:bg-orange-700'} text-white px-4 py-2 rounded flex items-center gap-2`}
                          >
                            <Settings className="w-4 h-4" />
                            {product.disabled ? 'Enable' : 'Disable'}
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded">
        <h3 className="text-lg mb-2">Legend:</h3>
        <div className="flex gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-50 border border-red-200"></div>
            <span>Low Stock Items</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <span>Low Stock Indicator</span>
          </div>
        </div>
      </div>
    </div>
  );
};
