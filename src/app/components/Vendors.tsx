import React, { useState } from 'react';
import { useStore } from './StoreContext';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const Vendors: React.FC = () => {
  const { vendors, purchases } = useStore();
  const [expandedVendorId, setExpandedVendorId] = useState<string | null>(null);

  const toggleVendor = (vendorId: string) => {
    setExpandedVendorId(expandedVendorId === vendorId ? null : vendorId);
  };

  const getVendorPurchases = (vendorId: string) => {
    return purchases.filter(p => p.vendorId === vendorId);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl mb-6">Vendors Management</h1>

      {/* Vendors Table */}
      <div className="bg-white border border-gray-200 rounded">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left p-4 text-lg">Vendor Name</th>
              <th className="text-left p-4 text-lg">Contact Info</th>
              <th className="text-right p-4 text-lg">Total Purchases</th>
              <th className="text-right p-4 text-lg">Outstanding Amount</th>
              <th className="text-center p-4 text-lg">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((vendor) => {
              const vendorPurchases = getVendorPurchases(vendor.id);
              const isExpanded = expandedVendorId === vendor.id;

              return (
                <React.Fragment key={vendor.id}>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 text-lg">{vendor.name}</td>
                    <td className="p-4 text-lg">{vendor.contactInfo}</td>
                    <td className="text-right p-4 text-lg">₹{vendor.totalPurchases.toLocaleString()}</td>
                    <td className="text-right p-4 text-lg">
                      <span className={vendor.outstandingAmount > 0 ? 'text-red-600' : 'text-green-600'}>
                        ₹{vendor.outstandingAmount.toLocaleString()}
                      </span>
                    </td>
                    <td className="text-center p-4">
                      <button
                        onClick={() => toggleVendor(vendor.id)}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center gap-2 mx-auto"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-4 h-4" />
                            Hide History
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4" />
                            View History
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                  
                  {/* Expandable Purchase History */}
                  {isExpanded && (
                    <tr>
                      <td colSpan={5} className="p-0">
                        <div className="bg-gray-50 p-6 border-t border-gray-200">
                          <h3 className="text-xl mb-4">Purchase History for {vendor.name}</h3>
                          
                          {vendorPurchases.length === 0 ? (
                            <p className="text-gray-500">No purchase history available</p>
                          ) : (
                            <div className="space-y-4">
                              {vendorPurchases.map((purchase) => (
                                <div key={purchase.id} className="bg-white border border-gray-200 rounded p-4">
                                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                                    <div>
                                      <span className="text-sm text-gray-600">Bill Number:</span>
                                      <p className="text-lg">{purchase.vendorBillNumber || 'N/A'}</p>
                                    </div>
                                    <div>
                                      <span className="text-sm text-gray-600">Date:</span>
                                      <p className="text-lg">{new Date(purchase.date).toLocaleDateString('en-IN')}</p>
                                    </div>
                                    <div>
                                      <span className="text-sm text-gray-600">Items:</span>
                                      <p className="text-lg">{purchase.items.length} products</p>
                                    </div>
                                    <div>
                                      <span className="text-sm text-gray-600">Total Amount:</span>
                                      <p className="text-lg">₹{purchase.total.toLocaleString()}</p>
                                    </div>
                                  </div>

                                  {/* Products in this purchase */}
                                  <div className="mt-3 border-t pt-3">
                                    <h4 className="text-sm text-gray-600 mb-2">Products Purchased:</h4>
                                    <table className="w-full text-sm">
                                      <thead className="bg-gray-100">
                                        <tr>
                                          <th className="text-left p-2">Product</th>
                                          <th className="text-right p-2">Quantity</th>
                                          <th className="text-right p-2">Price</th>
                                          <th className="text-right p-2">Total</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {purchase.items.map((item, idx) => (
                                          <tr key={idx} className="border-t border-gray-100">
                                            <td className="p-2">{item.productName}</td>
                                            <td className="text-right p-2">{item.quantity}</td>
                                            <td className="text-right p-2">₹{item.purchasePrice}</td>
                                            <td className="text-right p-2">₹{item.lineTotal.toLocaleString()}</td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add Vendor Button */}
      <div className="mt-6">
        <button className="bg-green-600 text-white py-4 px-8 rounded text-xl hover:bg-green-700">
          Add New Vendor
        </button>
      </div>
    </div>
  );
};
