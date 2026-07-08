'use client';

import { useState, useEffect } from 'react';

// Productos iniciales simulados con temática agrícola peruana
const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Papa Amarilla Orgánica',
    description: 'Papa arenosa directa del campo de Huánuco, ideal para causas o purés.',
    price: 4.50,
    unit: 'kg',
    stock: 120,
    category: 'Tubérculos',
    imageUrl: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&auto=format&fit=crop&q=80',
    status: 'activo'
  },
  {
    id: 'prod-2',
    name: 'Quinoa Real Orgánica',
    description: 'Grano andino lavado de tres colores (roja, negra y blanca) cosechado a mano.',
    price: 12.00,
    unit: 'kg',
    stock: 45,
    category: 'Granos',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&auto=format&fit=crop&q=80',
    status: 'activo'
  },
  {
    id: 'prod-3',
    name: 'Miel de Abeja de Oxapampa',
    description: 'Miel 100% pura y multifloral de los valles de Oxapampa, textura cremosa.',
    price: 25.00,
    unit: 'frasco 500g',
    stock: 15,
    category: 'Endulzantes',
    imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&auto=format&fit=crop&q=80',
    status: 'activo'
  },
  {
    id: 'prod-4',
    name: 'Queso Andino Artesanal',
    description: 'Queso tipo Paria madurado elaborado con leche pura de vaca en Cajamarca.',
    price: 18.50,
    unit: 'molde 1kg',
    stock: 8, // Bajo stock
    category: 'Lácteos',
    imageUrl: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=400&auto=format&fit=crop&q=80',
    status: 'activo'
  },
  {
    id: 'prod-5',
    name: 'Café Especial Chanchamayo',
    description: 'Café de especialidad con notas cítricas y a chocolate, tostado medio, molido.',
    price: 22.00,
    unit: 'bolsa 250g',
    stock: 30,
    category: 'Café y Cacao',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&auto=format&fit=crop&q=80',
    status: 'activo'
  },
  {
    id: 'prod-6',
    name: 'Cacao Puro al 80%',
    description: 'Pasta de cacao de Quillabamba Cusco, ideal para taza o repostería fina.',
    price: 15.00,
    unit: 'tableta 200g',
    stock: 0, // Agotado
    category: 'Café y Cacao',
    imageUrl: 'https://images.unsplash.com/photo-1548907040-4d42b52115ca?w=400&auto=format&fit=crop&q=80',
    status: 'agotado'
  }
];

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar productos del localStorage (para que las acciones CRUD sean persistentes e interactivas)
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ranti_productor_products');
      if (stored) {
        setProducts(JSON.parse(stored));
      } else {
        setProducts(INITIAL_PRODUCTS);
        localStorage.setItem('ranti_productor_products', JSON.stringify(INITIAL_PRODUCTS));
      }
    } catch (e) {
      console.error('Error al acceder a localStorage', e);
      setProducts(INITIAL_PRODUCTS);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Guardar en localStorage cuando cambie el estado
  const saveProducts = (newProducts) => {
    setProducts(newProducts);
    try {
      localStorage.setItem('ranti_productor_products', JSON.stringify(newProducts));
    } catch (e) {
      console.error('Error al guardar en localStorage', e);
    }
  };

  // ==========================================
  // [LISTAR - NUESTRA TAREA]
  // ==========================================
  const getProductsList = () => {
    return products;
  };

  // ==========================================
  // [CREAR - COMPAÑERO 1]
  // ==========================================
  const createProduct = (newProduct) => {
    // TODO (Compañero 1): Agregar la lógica completa para validar y guardar en la base de datos/API.
    // Esta es una implementación mock reactiva básica para que la app no se rompa y persista el estado localmente.
    const created = {
      ...newProduct,
      id: `prod-${Date.now()}`,
      status: Number(newProduct.stock) > 0 ? 'activo' : 'agotado'
    };
    
    const updatedList = [created, ...products];
    saveProducts(updatedList);
    console.log('[Git Flow - Crear] Producto creado con éxito:', created);
    return created;
  };

  // ==========================================
  // [ACTUALIZAR - COMPAÑERO 2]
  // ==========================================
  const updateProduct = (id, updatedFields) => {
    // TODO (Compañero 2): Agregar la lógica completa para actualizar los campos en el servidor.
    // Esta es una implementación mock reactiva básica.
    const updatedList = products.map((prod) => {
      if (prod.id === id) {
        const nextProd = { ...prod, ...updatedFields };
        nextProd.status = Number(nextProd.stock) > 0 ? 'activo' : 'agotado';
        return nextProd;
      }
      return prod;
    });
    
    saveProducts(updatedList);
    console.log('[Git Flow - Actualizar] Producto actualizado con éxito:', id, updatedFields);
  };

  // ==========================================
  // [ELIMINAR - COMPAÑERO 3]
  // ==========================================
  const deleteProduct = (id) => {
    // TODO (Compañero 3): Agregar la lógica de eliminación física o lógica en el backend.
    // Esta es una implementación mock reactiva básica.
    const updatedList = products.filter((prod) => prod.id !== id);
    saveProducts(updatedList);
    console.log('[Git Flow - Eliminar] Producto eliminado con éxito:', id);
  };

  // Restablecer base de datos a su estado original (utilidad de desarrollo)
  const resetDatabase = () => {
    saveProducts(INITIAL_PRODUCTS);
  };

  return {
    products,
    isLoading,
    getProductsList,
    createProduct,
    updateProduct,
    deleteProduct,
    resetDatabase
  };
}
