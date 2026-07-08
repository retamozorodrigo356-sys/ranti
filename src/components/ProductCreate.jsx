'use client';

import { useState } from 'react';

export default function ProductCreate({ isOpen, onClose, onCreate }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState('kg');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('Tubérculos');
  const [imageUrl, setImageUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    // Imagen por defecto si no ingresan una
    const fallbackImages = {
      'Tubérculos': 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&auto=format&fit=crop&q=80',
      'Granos': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&auto=format&fit=crop&q=80',
      'Lácteos': 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=400&auto=format&fit=crop&q=80',
      'Endulzantes': 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&auto=format&fit=crop&q=80',
      'Café y Cacao': 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&auto=format&fit=crop&q=80',
    };

    const newProduct = {
      name: name.trim(),
      description: description.trim(),
      price: parseFloat(price) || 0,
      unit: unit.trim(),
      stock: parseInt(stock) || 0,
      category,
      imageUrl: imageUrl.trim() || fallbackImages[category] || 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&auto=format&fit=crop&q=80',
    };

    // Llamamos al hook que actualiza el estado mock (hecho por nosotros)
    // El Compañero 1 conectará esto a su API aquí.
    onCreate(newProduct);

    // Resetear form y cerrar
    setName('');
    setDescription('');
    setPrice('');
    setUnit('kg');
    setStock('');
    setImageUrl('');
    onClose();

    alert('¡Mock Exitoso! Producto creado y guardado localmente.');
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-end justify-center z-50 animate-fade-in">
      <div className="bg-card-bg w-full max-w-[420px] rounded-t-3xl max-h-[90vh] overflow-y-auto p-6 flex flex-col shadow-2xl border-t border-border-custom animate-slide-up no-scrollbar">

        {/* Banner Git Flow y Asignación */}
        <div className="mb-5 bg-emerald-50 dark:bg-emerald-950/40 border border-primary/20 p-3.5 rounded-xl text-xs text-primary leading-relaxed">
          <div className="font-bold flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider">
            <span className="w-2 h-2 bg-primary rounded-full"></span>
            Asignado a: Compañero 1
          </div>
          <p>
            Trabajar en rama: <code className="bg-primary/10 dark:bg-emerald-950/80 px-1 py-0.5 rounded font-mono font-bold">feature/crear-producto</code>
          </p>
          <p className="mt-1 text-stone-500 dark:text-zinc-400">
            Aquí debes integrar la API/Base de datos en el método `onCreate` de `useProducts.js`. El diseño del formulario ya está maquetado y listo para usar.
          </p>
        </div>

        {/* Header Modal */}
        <div className="flex justify-between items-center pb-4 border-b border-border-custom mb-5">
          <h2 className="text-lg font-black text-stone-900 dark:text-zinc-50">Nuevo Producto</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-100 dark:bg-zinc-800 flex items-center justify-center text-stone-500 dark:text-zinc-450 hover:bg-stone-200 transition-colors"
          >
            <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-stone-600 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
              Nombre del Producto *
            </label>
            <input
              type="text"
              required
              className="w-full bg-stone-50 dark:bg-zinc-950 border border-border-custom rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="Ej. Quinua Real Roja"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
              Descripción
            </label>
            <textarea
              rows="2"
              className="w-full bg-stone-50 dark:bg-zinc-950 border border-border-custom rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
              placeholder="Ej. Del campo a tu mesa, cosechado a..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-stone-600 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
                Precio (S/.) *
              </label>
              <input
                type="number"
                step="0.10"
                min="0.10"
                required
                className="w-full bg-stone-50 dark:bg-zinc-950 border border-border-custom rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-600 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
                Unidad *
              </label>
              <input
                type="text"
                required
                className="w-full bg-stone-50 dark:bg-zinc-950 border border-border-custom rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="Ej. kg, molde, atado"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-stone-600 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
                Categoría *
              </label>
              <select
                className="w-full bg-stone-50 dark:bg-zinc-950 border border-border-custom rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Tubérculos">Tubérculos</option>
                <option value="Granos">Granos</option>
                <option value="Lácteos">Lácteos</option>
                <option value="Endulzantes">Endulzantes</option>
                <option value="Café y Cacao">Café y Cacao</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-600 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
                Stock Inicial *
              </label>
              <input
                type="number"
                min="0"
                required
                className="w-full bg-stone-50 dark:bg-zinc-950 border border-border-custom rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-600 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
              URL de Imagen (Opcional)
            </label>
            <input
              type="url"
              className="w-full bg-stone-50 dark:bg-zinc-950 border border-border-custom rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="https://images.unsplash.com/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>

          <div className="flex gap-3.5 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-border-custom rounded-xl py-3 text-sm font-semibold text-stone-600 dark:text-zinc-400 hover:bg-stone-50 dark:hover:bg-zinc-900 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 bg-primary text-white rounded-xl py-3 text-sm font-semibold hover:bg-primary-hover active:scale-97 transition-all shadow-sm"
            >
              Crear Producto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}