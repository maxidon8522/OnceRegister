import { useState } from 'react';
import { Product, useAppContext } from '../context/AppContext';
import clsx from 'clsx';

const parseInteger = (value: string) => (/^\d+$/.test(value) ? Number(value) : NaN);

export function ProductManagement() {
  const { products, createProduct, updateProduct, deleteProduct, formatCurrency } = useAppContext();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [error, setError] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const resetForm = () => {
    setName('');
    setPrice('');
    setStock('');
    setEditingProduct(null);
    setError('');
  };

  const submitProduct = () => {
    const parsedPrice = parseInteger(price);
    const parsedStock = parseInteger(stock);
    const result = editingProduct
      ? updateProduct(editingProduct.id, name, parsedPrice, parsedStock)
      : createProduct(name, parsedPrice, parsedStock);

    if (!result.ok) {
      setError(result.error ?? '入力内容を確認してください。');
      return;
    }
    resetForm();
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setPrice(String(product.price));
    setStock(String(product.stock));
    setError('');
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-surface-container-low p-lg">
      <div className="mb-lg flex items-center justify-between mx-auto max-w-container_max_width">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">商品管理</h2>
          <p className="mt-xs font-body-md text-body-md text-on-surface-variant">Manage inventory and pricing.</p>
        </div>
        <div className="flex items-center gap-md rounded border border-outline-variant bg-surface-container-lowest p-md">
          <div className="rounded bg-surface-container p-sm">
            <span className="material-symbols-outlined text-3xl text-primary">inventory_2</span>
          </div>
          <div>
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
              Total Products
            </p>
            <p className="mt-xs font-headline-md text-headline-md text-on-surface">{products.length}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-container_max_width grid-cols-12 gap-lg">
        <div className="col-span-12 lg:col-span-4">
          <div className="sticky top-[100px] rounded border border-outline-variant bg-surface-container-lowest p-md">
            <h3 className="mb-md font-headline-md text-headline-md text-on-surface">
              {editingProduct ? '商品編集' : '商品追加'}
            </h3>
            <form className="flex flex-col gap-md">
              <div className="flex flex-col gap-xs">
                <label className="font-label-bold text-label-bold text-on-surface">Name</label>
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-outline-variant bg-surface-bright p-sm font-body-md text-body-md text-on-surface transition-all focus:border-2 focus:border-primary focus:shadow-[2px_2px_0px_rgba(0,0,0,0.1)] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-label-bold text-label-bold text-on-surface">Price</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full border border-outline-variant bg-surface-bright p-sm font-body-md text-body-md text-on-surface transition-all focus:border-2 focus:border-primary focus:shadow-[2px_2px_0px_rgba(0,0,0,0.1)] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label className="font-label-bold text-label-bold text-on-surface">Initial Stock</label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full border border-outline-variant bg-surface-bright p-sm font-body-md text-body-md text-on-surface transition-all focus:border-2 focus:border-primary focus:shadow-[2px_2px_0px_rgba(0,0,0,0.1)] focus:outline-none"
                />
              </div>
              {error && <p className="rounded bg-error-container p-sm font-body-md text-body-md text-on-error-container">{error}</p>}
              <button
                type="button"
                onClick={submitProduct}
                className="mt-sm flex h-[56px] w-full items-center justify-center gap-2 rounded bg-secondary font-label-bold text-label-bold uppercase tracking-wider text-on-secondary shadow-[2px_2px_0px_rgba(0,0,0,0.1)] transition-colors hover:bg-on-secondary-container active:translate-y-[2px] active:shadow-none"
              >
                <span className="material-symbols-outlined">{editingProduct ? 'save' : 'add'}</span>
                {editingProduct ? 'Save Product' : 'Add Product'}
              </button>
              {editingProduct && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="h-[48px] rounded border-2 border-outline font-label-bold text-label-bold text-on-surface transition-colors hover:bg-surface-container"
                >
                  Cancel
                </button>
              )}
            </form>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="overflow-hidden rounded border border-outline-variant bg-surface-container-lowest">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-dim">
                  <th className="w-2/5 p-md font-label-bold text-label-bold uppercase tracking-wider text-on-surface">
                    Product Name
                  </th>
                  <th className="w-1/5 p-md font-label-bold text-label-bold uppercase tracking-wider text-on-surface">
                    Price
                  </th>
                  <th className="w-1/5 p-md font-label-bold text-label-bold uppercase tracking-wider text-on-surface">
                    Stock
                  </th>
                  <th className="w-1/5 p-md text-right font-label-bold text-label-bold uppercase tracking-wider text-on-surface">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="font-body-md text-body-md text-on-surface">
                {products.map((product) => {
                  const isLowStock = product.stock > 0 && product.stock <= 5;
                  const isOutOfStock = product.stock === 0;

                  return (
                    <tr
                      key={product.id}
                      className={clsx(
                        'border-b border-outline-variant transition-colors hover:bg-surface-bright',
                        isLowStock && 'bg-error-container/30',
                        isOutOfStock && 'bg-surface-variant/20'
                      )}
                    >
                      <td className="p-md font-bold">{product.name}</td>
                      <td className="p-md">{formatCurrency(product.price)}</td>
                      <td className="p-md">
                        <span
                          className={clsx(
                            'inline-flex items-center gap-1 rounded px-2 py-1 font-label-sm text-label-sm shadow-[2px_2px_0px_rgba(0,0,0,0.1)]',
                            isLowStock || isOutOfStock
                              ? 'bg-error text-on-error'
                              : 'bg-secondary-container text-on-secondary-container'
                          )}
                        >
                          <span className="material-symbols-outlined text-[14px]">
                            {isLowStock || isOutOfStock ? 'warning' : 'check_circle'}
                          </span>
                          {product.stock} {isLowStock ? 'Low' : isOutOfStock ? 'Empty' : ''}
                        </span>
                      </td>
                      <td className="p-md text-right">
                        <div className="flex items-center justify-end gap-sm">
                          <button
                            onClick={() => startEdit(product)}
                            className="rounded border-2 border-outline-variant p-2 text-on-surface transition-colors hover:bg-surface-container"
                          >
                            <span className="material-symbols-outlined">edit</span>
                          </button>
                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="rounded border-2 border-outline-variant p-2 text-error transition-colors hover:border-error hover:bg-error-container"
                          >
                            <span className="material-symbols-outlined">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
