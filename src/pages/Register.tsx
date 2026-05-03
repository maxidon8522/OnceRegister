import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import clsx from 'clsx';

export function Register() {
  const {
    products,
    cart,
    addItem,
    updateItemQuantity,
    removeItem,
    clearCart,
    calculateTotal,
    completeTransaction,
    formatCurrency,
  } = useAppContext();
  const [error, setError] = useState('');

  const cartTotal = calculateTotal();
  const cartProducts = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.productId),
    }))
    .filter((item) => item.product);

  const handleAddItem = (productId: string) => {
    const result = addItem(productId);
    setError(result.ok ? '' : result.error ?? '商品を追加できません。');
  };

  const handleQuantity = (productId: string, quantity: number) => {
    const result = updateItemQuantity(productId, quantity);
    setError(result.ok ? '' : result.error ?? '数量を変更できません。');
  };

  const handleCheckout = () => {
    const result = completeTransaction(cart);
    setError(result.ok ? '' : result.error ?? '会計を完了できません。');
  };

  return (
    <div className="flex h-[calc(100vh-80px)] bg-surface">
      <div className="flex flex-1 flex-col overflow-y-auto border-r-2 border-outline-variant bg-surface-container-lowest p-md">
        <div className="mb-md">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">レジ</h2>
        </div>
        <div className="grid grid-cols-2 gap-sm lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => {
            const isOutOfStock = product.stock <= 0;
            const isLowStock = product.stock > 0 && product.stock <= 5;

            return (
              <button
                key={product.id}
                disabled={isOutOfStock}
                onClick={() => handleAddItem(product.id)}
                className={clsx(
                  'group relative flex h-[140px] flex-col justify-between overflow-hidden rounded p-sm text-left transition-all',
                  isOutOfStock
                    ? 'cursor-not-allowed border border-outline-variant bg-surface-variant opacity-60'
                    : 'border border-outline bg-surface-container-lowest hover:border-2 hover:border-secondary-container'
                )}
              >
                <div className="absolute right-sm top-sm">
                  <span
                    className={clsx(
                      'rounded px-2 py-1 font-label-sm text-label-sm',
                      isOutOfStock
                        ? 'bg-outline text-on-surface-variant'
                        : isLowStock
                        ? 'bg-error text-on-error'
                        : 'bg-secondary-fixed text-on-secondary-fixed'
                    )}
                  >
                    Stock: {product.stock}
                  </span>
                </div>
                <div className="mt-4">
                  <h3
                    className={clsx(
                      'line-clamp-2 font-body-lg text-body-lg',
                      isOutOfStock ? 'text-on-surface-variant' : 'text-on-surface'
                    )}
                  >
                    {product.name}
                  </h3>
                </div>
                <div className="mt-auto">
                  <span
                    className={clsx(
                      'font-headline-md text-headline-md',
                      isOutOfStock ? 'text-on-surface-variant' : 'text-on-surface'
                    )}
                  >
                    {formatCurrency(product.price)}
                  </span>
                </div>

                {isOutOfStock && (
                  <div className="absolute inset-0 flex items-center justify-center bg-surface-variant/30">
                    <span className="transform -rotate-12 rounded border-2 border-outline bg-surface px-4 py-2 font-label-bold text-label-bold text-on-surface">
                      SOLD OUT
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex w-[480px] shrink-0 flex-col bg-surface-container-lowest">
        <div className="border-b border-outline-variant bg-surface-container-low p-md">
          <h2 className="flex items-center gap-2 font-headline-md text-headline-md text-on-surface">
            <span className="material-symbols-outlined">shopping_cart</span>
            カート
          </h2>
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-sm">
          {error && <p className="rounded bg-error-container p-sm font-body-md text-body-md text-on-error-container">{error}</p>}
          {cartProducts.map((item) => (
            <div
              key={item.productId}
              className="flex items-center justify-between rounded border border-outline-variant bg-surface p-sm"
            >
              <div className="flex-1">
                <h4 className="font-label-bold text-label-bold text-on-surface">{item.product!.name}</h4>
                <div className="font-body-md text-body-md text-on-surface-variant">
                  {formatCurrency(item.product!.price)}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded border border-outline bg-surface-container-lowest">
                  <button
                    onClick={() => handleQuantity(item.productId, item.quantity - 1)}
                    className="flex h-[40px] w-[40px] items-center justify-center border-r border-outline text-on-surface transition-colors hover:bg-surface-container-high"
                  >
                    <span className="material-symbols-outlined">remove</span>
                  </button>
                  <span className="w-[48px] text-center font-headline-md text-headline-md text-on-surface">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleQuantity(item.productId, item.quantity + 1)}
                    className="flex h-[40px] w-[40px] items-center justify-center border-l border-outline text-on-surface transition-colors hover:bg-surface-container-high"
                  >
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.productId)}
                  className="flex h-[48px] w-[48px] items-center justify-center rounded border-2 border-outline text-on-surface-variant transition-colors hover:border-error hover:text-error"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </div>
          ))}
          {cart.length === 0 && (
            <div className="flex h-full items-center justify-center text-on-surface-variant">
              <p>カートは空です</p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-md border-t-2 border-outline bg-surface-container-low p-md">
          <div className="flex items-end justify-between">
            <span className="font-headline-md text-headline-md text-on-surface">合計</span>
            <span className="font-display-price text-display-price text-on-surface">
              {formatCurrency(cartTotal)}
            </span>
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-4">
            <button
              onClick={() => {
                clearCart();
                setError('');
              }}
              disabled={cart.length === 0}
              className="flex h-[64px] items-center justify-center rounded border-2 border-outline font-label-bold text-label-bold uppercase text-on-surface transition-colors hover:bg-surface-variant disabled:opacity-50"
            >
              カートを空にする
            </button>
            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="flex h-[64px] items-center justify-center rounded bg-secondary font-headline-md text-headline-md text-on-secondary shadow-[0_2px_0_0_rgba(0,0,0,0.1)] transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              会計完了
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
