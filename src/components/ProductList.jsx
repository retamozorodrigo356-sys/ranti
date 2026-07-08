'use client';

import { useState, useTransition } from 'react';
import ProductCreate from './ProductCreate';
import ProductUpdate from './ProductUpdate';
import ProductDelete from './ProductDelete';

export default function ProductList({ products, isLoading, createProduct, updateProduct, deleteProduct, resetDatabase }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Estados para controlar los modales/placeholders de los compañeros
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = ['Todos', 'Tubérculos', 'Granos', 'Lácteos', 'Endulzantes', 'Café y Cacao'];

  // Filtrado y búsqueda
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Métricas del catálogo del productor
  const totalProducts = products.length;
  const activeStock = products.filter(p => p.stock > 0).length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  const handleEditClick = (product) => {
    setSelectedProduct(product);
    setIsUpdateOpen(true);
  };

  const handleDeleteClick = (product) => {
    setSelectedProduct(product);
    setIsDeleteOpen(true);
  };

  return (
    <div className="flex flex-col min-h-full bg-stone-50 dark:bg-zinc-950 font-sans pb-24">
      {/* 1. Header Orgánico del Productor */}
      <header className="bg-white dark:bg-zinc-900 px-5 pt-5 pb-4 border-b border-border-custom shadow-xs sticky top-0 z-20">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            {/* Ranti Logo Icon (Leaf SVG) */}
            <div className="w-9 h-9 bg-primary-light dark:bg-emerald-950/40 rounded-xl flex items-center justify-center text-primary">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17 8C14.24 8 12.08 9.94 11.23 12.5C12.18 11.56 13.5 11 15 11C18.31 11 21 13.69 21 17C21 17.5 20.9 18 20.73 18.46C20.9 18.28 21 18.06 21 17.8C21 16.25 19.75 15 18.2 15C17.58 15 17 15.34 16.66 15.86C16.88 15.31 17 14.7 17 14.05C17 10.71 14.29 8 11 8H10C8.34 8 7 9.34 7 11V13C7 16.87 10.13 20 14 20H15C18.31 20 21 17.31 21 14C21 10.69 18.31 8 15 8H17ZM6 12C6 9.79 7.79 8 10 8V6C6.69 6 4 8.69 4 12C4 13.5 4.56 14.88 5.47 15.93L6.88 14.52C6.32 13.82 6 12.95 6 12Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-stone-900 dark:text-zinc-50">Ranti</h1>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-primary">Portal Productor</p>
            </div>
          </div>

          {/* Perfil del Productor */}
          <div className="flex items-center gap-2.5">
            <div className="text-right">
              <p className="text-xs font-semibold text-stone-850 dark:text-zinc-200">Don Marcelino</p>
              <div className="flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse-subtle"></span>
                <span className="text-[9px] text-stone-400 font-medium">Conectado</span>
              </div>
            </div>
            {/* Avatar */}
            <div className="w-9 h-9 rounded-full bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-700 dark:text-amber-300 font-bold border border-amber-200 dark:border-amber-900 text-sm">
              DM
            </div>
          </div>
        </div>

        {/* Panel de Métricas Rápidas */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-border-custom text-center">
          <div className="bg-stone-50 dark:bg-zinc-950/40 p-2 rounded-lg">
            <span className="block text-xs text-stone-400 font-medium">Total</span>
            <span className="text-lg font-bold text-stone-800 dark:text-zinc-250">{totalProducts}</span>
          </div>
          <div className="bg-emerald-50/50 dark:bg-emerald-950/20 p-2 rounded-lg">
            <span className="block text-xs text-emerald-600 dark:text-emerald-400 font-medium">En Stock</span>
            <span className="text-lg font-bold text-emerald-700 dark:text-emerald-300">{activeStock}</span>
          </div>
          <div className="bg-rose-50/50 dark:bg-rose-950/20 p-2 rounded-lg">
            <span className="block text-xs text-rose-600 dark:text-rose-400 font-medium">Agotado</span>
            <span className="text-lg font-bold text-rose-700 dark:text-rose-300">{outOfStock}</span>
          </div>
        </div>
      </header>

      {/* 2. Barra de Búsqueda y Filtros */}
      <section className="px-5 py-4 bg-white dark:bg-zinc-900 border-b border-border-custom sticky top-[138px] z-10">
        {/* Buscador */}
        <div className="relative mb-3.5">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
            <svg className="h-4.5 w-4.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
          <input
            type="text"
            className="w-full bg-stone-50 dark:bg-zinc-950 border border-border-custom rounded-xl pl-10 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-stone-400"
            placeholder="Buscar por nombre o descripción..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-600 focus:outline-none"
            >
              <svg className="h-4 w-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}
        </div>

        {/* Píldoras de Categorías (Scroll Horizontal) */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-1 -mx-5 px-5">
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border shrink-0 ${isSelected
                    ? 'bg-primary border-primary text-white shadow-sm shadow-emerald-250/20'
                    : 'bg-stone-50 dark:bg-zinc-950 border-border-custom text-stone-600 dark:text-zinc-400 hover:bg-stone-100 dark:hover:bg-zinc-900'
                  }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Listado de Productos */}
      <main className="flex-1 px-5 pt-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-sm text-muted-custom">Cargando catálogo de productos...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            {/* SVG Ilustración Vacía */}
            <div className="w-20 h-20 bg-stone-100 dark:bg-zinc-900 rounded-full flex items-center justify-center text-stone-400 dark:text-zinc-600 mb-4">
              <svg className="w-10 h-10 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-stone-850 dark:text-zinc-200">No se encontraron productos</h3>
            <p className="text-xs text-muted-custom mt-1 max-w-[240px]">
              Intenta cambiar la búsqueda o el filtro de categoría.
            </p>
            {(searchTerm || selectedCategory !== 'Todos') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('Todos');
                }}
                className="mt-4 text-xs font-semibold text-primary bg-primary-light dark:bg-emerald-950/30 px-4 py-2 rounded-lg hover:bg-primary/20 dark:hover:bg-emerald-950/50 transition-colors"
              >
                Limpiar Filtros
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {filteredProducts.map((product) => {
              const hasLowStock = product.stock > 0 && product.stock <= 10;
              const isOutOfStock = product.stock === 0;

              return (
                <div
                  key={product.id}
                  className="bg-card-bg border border-border-custom rounded-2xl p-3 flex gap-3.5 shadow-2xs hover:shadow-xs transition-shadow relative overflow-hidden"
                >
                  {/* Imagen del Producto */}
                  <div className="w-[84px] h-[84px] rounded-xl bg-stone-100 dark:bg-zinc-800 overflow-hidden relative shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover select-none transition-transform hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Detalles del Producto */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <span className="text-[10px] font-bold text-primary bg-primary-light dark:bg-emerald-950/30 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          {product.category}
                        </span>

                        {/* Stock Badges */}
                        {isOutOfStock ? (
                          <span className="text-[9px] font-bold bg-rose-150 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 px-2 py-0.5 rounded-md">
                            Agotado
                          </span>
                        ) : hasLowStock ? (
                          <span className="text-[9px] font-bold bg-amber-150 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400 px-2 py-0.5 rounded-md animate-pulse-subtle">
                            Bajo Stock ({product.stock})
                          </span>
                        ) : (
                          <span className="text-[9px] font-semibold bg-emerald-100/50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400 px-2 py-0.5 rounded-md">
                            {product.stock} {product.unit.split(' ')[0]}s
                          </span>
                        )}
                      </div>

                      <h2 className="text-[14px] font-bold text-stone-900 dark:text-zinc-100 mt-1 truncate">
                        {product.name}
                      </h2>
                      <p className="text-[11px] text-muted-custom mt-0.5 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-end mt-2 pt-2 border-t border-dotted border-border-custom">
                      {/* Precio */}
                      <div>
                        <span className="text-[10px] text-stone-400 font-medium block">Precio</span>
                        <span className="text-sm font-black text-stone-850 dark:text-zinc-50">
                          S/. {product.price.toFixed(2)}
                          <span className="text-[10px] font-normal text-muted-custom"> / {product.unit}</span>
                        </span>
                      </div>

                      {/* Botones de Acción (CRUD Placeholders) */}
                      <div className="flex gap-1.5">
                        {/* Editar - Para Compañero 2 */}
                        <button
                          onClick={() => handleEditClick(product)}
                          className="w-8 h-8 rounded-lg border border-border-custom bg-stone-50 dark:bg-zinc-900 flex items-center justify-center text-stone-600 dark:text-zinc-400 hover:bg-amber-50 hover:text-amber-600 dark:hover:bg-amber-950/30 dark:hover:text-amber-400 hover:border-amber-200 transition-colors"
                          title="Editar producto"
                        >
                          <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z"></path>
                          </svg>
                        </button>

                        {/* Eliminar - Para Compañero 3 */}
                        <button
                          onClick={() => handleDeleteClick(product)}
                          className="w-8 h-8 rounded-lg border border-border-custom bg-stone-50 dark:bg-zinc-900 flex items-center justify-center text-stone-600 dark:text-zinc-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30 dark:hover:text-rose-400 hover:border-rose-200 transition-colors"
                          title="Eliminar producto"
                        >
                          <svg className="w-3.5 h-3.5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Botón de utilidad para restaurar datos iniciales (Muy útil en pruebas) */}
        {!isLoading && (
          <div className="mt-8 text-center">
            <button
              onClick={resetDatabase}
              className="text-[10px] font-bold text-stone-400 hover:text-primary transition-colors flex items-center justify-center gap-1.5 mx-auto py-2 px-3 border border-dashed border-stone-200 dark:border-zinc-800 rounded-lg hover:border-primary-hover"
            >
              <svg className="w-3 h-3 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
              </svg>
              Restaurar catálogo inicial
            </button>
          </div>
        )}
      </main>

      {/* 4. FAB (Botón de Creación Flotante) - Para Compañero 1 */}
      <button
        onClick={() => setIsCreateOpen(true)}
        className="fixed bottom-6 right-6 sm:absolute sm:bottom-6 sm:right-6 w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary-hover active:scale-95 transition-all z-35"
        title="Crear producto"
      >
        <svg className="w-7 h-7 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </button>

      {/* Renderizado de Modales Placeholders */}
      <ProductCreate
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={createProduct}
      />

      {selectedProduct && (
        <>
          <ProductUpdate
            isOpen={isUpdateOpen}
            onClose={() => {
              setIsUpdateOpen(false);
              setSelectedProduct(null);
            }}
            onUpdate={updateProduct}
            product={selectedProduct}
          />

          <ProductDelete
            isOpen={isDeleteOpen}
            onClose={() => {
              setIsDeleteOpen(false);
              setSelectedProduct(null);
            }}
            onDelete={deleteProduct}
            product={selectedProduct}
          />
        </>
      )}
    </div>
  );
}
