import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProductModal from './components/ProductModal';
import StockManager from './pages/StockManager';

export default function App() {
  const [products, setProducts] = useState([
    { id: 1, name: "Sistema Gestão GS", price: 850.00, stock: 10, status: true },
    { id: 2, name: "Consultoria Igor", price: 1200.00, stock: 2, status: true },
    { id: 3, name: "Licença Pro", price: 450.00, stock: 15, status: true },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [filterLowStock, setFilterLowStock] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSave = (data) => {
    const validatedData = {
      ...data,
      price: Math.max(0, parseFloat(data.price) || 0),
      stock: Math.max(0, parseInt(data.stock) || 0)
    };

    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...validatedData, id: p.id } : p));
    } else {
      setProducts([...products, { ...validatedData, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  const toggleStatus = (id) => {
    setProducts(products.map(p => p.id === id ? { ...p, status: !p.status } : p));
  };

  const deleteProduct = (id) => {
    if (window.confirm("Remover este item permanentemente?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#010409] text-slate-200 flex font-sans selection:bg-blue-500/30">
      <Sidebar filterLowStock={filterLowStock} setFilterLowStock={setFilterLowStock} />
      
      <div className="flex-grow flex flex-col overflow-hidden">
        <Navbar 
          onAddClick={() => { setEditingProduct(null); setIsModalOpen(true); }} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
        />
        
        <main className="p-8 max-w-7xl w-full mx-auto overflow-y-auto pb-20">
          <StockManager 
            products={products} 
            onEdit={(p) => { setEditingProduct(p); setIsModalOpen(true); }} 
            onToggleStatus={toggleStatus}
            onDelete={deleteProduct}
            filterLowStock={filterLowStock}
            setFilterLowStock={setFilterLowStock}
            searchTerm={searchTerm}
          />
        </main>
      </div>

      <ProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSave} 
        product={editingProduct} 
      />
    </div>
  );
}