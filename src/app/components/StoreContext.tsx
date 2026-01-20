import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  sellingPrice: number;
  purchasePrice: number;
  lowStockThreshold: number;
  disabled: boolean;
}

export interface Vendor {
  id: string;
  name: string;
  contactInfo: string;
  totalPurchases: number;
  outstandingAmount: number;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  lineTotal: number;
}

export interface Sale {
  id: string;
  billNumber: string;
  date: string;
  customerName: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  total: number;
}

export interface PurchaseItem {
  productName: string;
  quantity: number;
  purchasePrice: number;
  lineTotal: number;
}

export interface Purchase {
  id: string;
  vendorId: string;
  vendorName: string;
  vendorBillNumber: string;
  date: string;
  items: PurchaseItem[];
  total: number;
}

interface StoreContextType {
  products: Product[];
  vendors: Vendor[];
  sales: Sale[];
  purchases: Purchase[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  addVendor: (vendor: Vendor) => void;
  updateVendor: (id: string, updates: Partial<Vendor>) => void;
  addSale: (sale: Sale) => void;
  addPurchase: (purchase: Purchase) => void;
  getProductById: (id: string) => Product | undefined;
  getVendorById: (id: string) => Vendor | undefined;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const mockProducts: Product[] = [
  { id: '1', name: 'Rice - Basmati 5kg', category: 'Groceries', quantity: 45, sellingPrice: 450, purchasePrice: 380, lowStockThreshold: 10, disabled: false },
  { id: '2', name: 'Cooking Oil 1L', category: 'Groceries', quantity: 8, sellingPrice: 180, purchasePrice: 150, lowStockThreshold: 15, disabled: false },
  { id: '3', name: 'Sugar 1kg', category: 'Groceries', quantity: 120, sellingPrice: 55, purchasePrice: 48, lowStockThreshold: 20, disabled: false },
  { id: '4', name: 'Tea Powder 500g', category: 'Beverages', quantity: 30, sellingPrice: 250, purchasePrice: 210, lowStockThreshold: 10, disabled: false },
  { id: '5', name: 'Biscuits Pack', category: 'Snacks', quantity: 5, sellingPrice: 40, purchasePrice: 32, lowStockThreshold: 20, disabled: false },
];

const mockVendors: Vendor[] = [
  { id: '1', name: 'Rajesh Traders', contactInfo: '9876543210', totalPurchases: 125000, outstandingAmount: 15000 },
  { id: '2', name: 'Kumar Wholesale', contactInfo: '9123456789', totalPurchases: 85000, outstandingAmount: 0 },
  { id: '3', name: 'Shanti Suppliers', contactInfo: '9988776655', totalPurchases: 45000, outstandingAmount: 8500 },
];

const mockSales: Sale[] = [
  {
    id: '1',
    billNumber: 'SALE-001',
    date: new Date().toISOString(),
    customerName: 'Priya',
    items: [
      { productId: '1', productName: 'Rice - Basmati 5kg', quantity: 2, price: 450, lineTotal: 900 },
      { productId: '3', productName: 'Sugar 1kg', quantity: 3, price: 55, lineTotal: 165 },
    ],
    subtotal: 1065,
    tax: 0,
    total: 1065,
  },
];

const mockPurchases: Purchase[] = [
  {
    id: '1',
    vendorId: '1',
    vendorName: 'Rajesh Traders',
    vendorBillNumber: 'RT-2024-001',
    date: new Date().toISOString(),
    items: [
      { productName: 'Rice - Basmati 5kg', quantity: 50, purchasePrice: 380, lineTotal: 19000 },
      { productName: 'Cooking Oil 1L', quantity: 30, purchasePrice: 150, lineTotal: 4500 },
    ],
    total: 23500,
  },
];

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [vendors, setVendors] = useState<Vendor[]>(mockVendors);
  const [sales, setSales] = useState<Sale[]>(mockSales);
  const [purchases, setPurchases] = useState<Purchase[]>(mockPurchases);

  const addProduct = (product: Product) => {
    setProducts([...products, product]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const addVendor = (vendor: Vendor) => {
    setVendors([...vendors, vendor]);
  };

  const updateVendor = (id: string, updates: Partial<Vendor>) => {
    setVendors(vendors.map(v => v.id === id ? { ...v, ...updates } : v));
  };

  const addSale = (sale: Sale) => {
    setSales([...sales, sale]);
    // Update product quantities
    sale.items.forEach(item => {
      updateProduct(item.productId, {
        quantity: products.find(p => p.id === item.productId)!.quantity - item.quantity
      });
    });
  };

  const addPurchase = (purchase: Purchase) => {
    setPurchases([...purchases, purchase]);
  };

  const getProductById = (id: string) => products.find(p => p.id === id);
  const getVendorById = (id: string) => vendors.find(v => v.id === id);

  return (
    <StoreContext.Provider
      value={{
        products,
        vendors,
        sales,
        purchases,
        addProduct,
        updateProduct,
        addVendor,
        updateVendor,
        addSale,
        addPurchase,
        getProductById,
        getVendorById,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
};
