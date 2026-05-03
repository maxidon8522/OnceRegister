import { useState } from 'react';
import { Transaction, TransactionItem, useAppContext } from '../context/AppContext';

export function SalesHistory() {
  const { products, getTransactions, updateTransaction, formatCurrency } = useAppContext();
  const transactions = getTransactions();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [editItems, setEditItems] = useState<TransactionItem[]>([]);
  const [error, setError] = useState('');

  const totalSales = transactions.reduce((sum, transaction) => sum + transaction.total, 0);

  const openEditModal = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setEditItems(transaction.items.map((item) => ({ ...item })));
    setError('');
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedTransaction(null);
    setEditItems([]);
    setError('');
  };

  const updateEditQuantity = (index: number, quantity: number) => {
    setEditItems((prev) =>
      prev.map((item, itemIndex) => (itemIndex === index ? { ...item, quantity } : item))
    );
  };

  const removeEditItem = (index: number) => {
    setEditItems((prev) => prev.filter((_, itemIndex) => itemIndex !== index));
  };

  const addEditItem = () => {
    const product = products[0];
    if (!product) return;
    setEditItems((prev) => [
      ...prev,
      { productId: product.id, name: product.name, price: product.price, quantity: 1 },
    ]);
  };

  const changeEditProduct = (index: number, productId: string) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return;
    setEditItems((prev) =>
      prev.map((item, itemIndex) =>
        itemIndex === index
          ? { productId: product.id, name: product.name, price: product.price, quantity: item.quantity }
          : item
      )
    );
  };

  const saveEdit = () => {
    if (!selectedTransaction) return;
    const result = updateTransaction(selectedTransaction.id, editItems);
    if (!result.ok) {
      setError(result.error ?? '保存できませんでした。');
      return;
    }
    closeEditModal();
  };

  const formatDateTime = (timestamp: number) =>
    new Intl.DateTimeFormat('ja-JP', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(timestamp);

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background p-md">
      <div className="mx-auto max-w-container_max_width">
        <div className="mb-lg">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">売上履歴</h2>
        </div>

        <div className="mb-lg grid grid-cols-1 gap-md md:grid-cols-2">
          <div className="flex flex-col gap-xs rounded-DEFAULT border border-outline-variant bg-surface-container-lowest p-md">
            <span className="font-label-bold text-label-bold uppercase tracking-wider text-on-surface-variant">
              Total Sales
            </span>
            <span className="font-display-price text-display-price text-on-surface">{formatCurrency(totalSales)}</span>
          </div>
          <div className="flex flex-col gap-xs rounded-DEFAULT border border-outline-variant bg-surface-container-lowest p-md">
            <span className="font-label-bold text-label-bold uppercase tracking-wider text-on-surface-variant">
              Total Transaction Count
            </span>
            <span className="font-display-price text-display-price text-on-surface">{transactions.length}</span>
          </div>
        </div>

        <div className="overflow-hidden rounded-DEFAULT border border-outline-variant bg-surface-container-lowest">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant bg-[#F1F5F9]">
                  <th className="p-sm font-label-bold text-label-bold text-on-surface-variant">日時</th>
                  <th className="p-sm font-label-bold text-label-bold text-on-surface-variant">商品内容</th>
                  <th className="p-sm text-right font-label-bold text-label-bold text-on-surface-variant">合計金額</th>
                  <th className="w-[120px] p-sm text-center font-label-bold text-label-bold text-on-surface-variant">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="font-body-md text-body-md text-on-surface">
                {transactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b border-outline-variant transition-colors hover:bg-surface-bright"
                  >
                    <td className="whitespace-nowrap p-sm">{formatDateTime(transaction.timestamp)}</td>
                    <td className="p-sm">
                      {transaction.items.map((item) => `${item.name} x${item.quantity}`).join(', ')}
                    </td>
                    <td className="p-sm text-right font-bold">{formatCurrency(transaction.total)}</td>
                    <td className="p-sm text-center">
                      <button
                        onClick={() => openEditModal(transaction)}
                        className="inline-flex h-[40px] w-full items-center justify-center gap-xs rounded-DEFAULT border-2 border-outline px-sm font-label-bold text-label-bold text-on-surface transition-colors hover:bg-surface-container"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isEditModalOpen && selectedTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 p-md">
          <div className="flex w-full max-w-2xl flex-col rounded-DEFAULT border border-outline-variant bg-surface-container-lowest shadow-[0_2px_0_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-between border-b border-outline-variant bg-[#F1F5F9] p-md">
              <h3 className="font-headline-md text-headline-md text-on-surface">Edit Transaction</h3>
              <button onClick={closeEditModal} className="text-on-surface-variant hover:text-on-surface">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex max-h-[65vh] flex-col gap-md overflow-y-auto p-md">
              <div className="flex flex-col gap-xs">
                <label className="font-label-bold text-label-bold text-on-surface">Time</label>
                <input
                  type="text"
                  readOnly
                  value={formatDateTime(selectedTransaction.timestamp)}
                  className="h-[56px] rounded-DEFAULT border border-outline-variant bg-surface-bright px-sm font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-sm">
                <label className="font-label-bold text-label-bold text-on-surface">Items</label>
                {editItems.map((item, index) => {
                  const exists = products.some((product) => product.id === item.productId);
                  return (
                    <div key={`${item.productId}-${index}`} className="flex items-center gap-sm">
                      {exists ? (
                        <select
                          value={item.productId}
                          onChange={(event) => changeEditProduct(index, event.target.value)}
                          className="h-[56px] flex-1 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest px-sm font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none"
                        >
                          {products.map((product) => (
                            <option key={product.id} value={product.id}>
                              {product.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          readOnly
                          value={item.name}
                          className="h-[56px] flex-1 rounded-DEFAULT border border-outline-variant bg-surface-bright px-sm font-body-md text-body-md text-on-surface"
                        />
                      )}
                      <div className="flex items-center rounded-DEFAULT border border-outline-variant">
                        <button
                          onClick={() => updateEditQuantity(index, item.quantity - 1)}
                          className="flex h-[56px] w-[48px] items-center justify-center border-r border-outline-variant text-on-surface hover:bg-surface-container"
                        >
                          <span className="material-symbols-outlined">remove</span>
                        </button>
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={item.quantity}
                          onChange={(event) => updateEditQuantity(index, Number(event.target.value))}
                          className="h-[56px] w-[60px] appearance-none border-none bg-surface-container-lowest text-center font-body-md text-body-md text-on-surface focus:ring-0"
                        />
                        <button
                          onClick={() => updateEditQuantity(index, item.quantity + 1)}
                          className="flex h-[56px] w-[48px] items-center justify-center border-l border-outline-variant text-on-surface hover:bg-surface-container"
                        >
                          <span className="material-symbols-outlined">add</span>
                        </button>
                      </div>
                      <button
                        onClick={() => removeEditItem(index)}
                        className="flex h-[56px] w-[56px] items-center justify-center rounded-DEFAULT border-2 border-error text-error transition-colors hover:bg-error-container"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  );
                })}

                <button
                  onClick={addEditItem}
                  disabled={products.length === 0}
                  className="flex h-[56px] w-full items-center justify-center gap-xs rounded-DEFAULT border-2 border-dashed border-outline-variant font-label-bold text-label-bold text-on-surface-variant transition-colors hover:border-outline hover:bg-surface-container disabled:opacity-50"
                >
                  <span className="material-symbols-outlined">add_circle</span>
                  Add Item
                </button>
                {error && <p className="rounded bg-error-container p-sm font-body-md text-body-md text-on-error-container">{error}</p>}
              </div>
            </div>

            <div className="flex justify-end gap-sm border-t border-outline-variant bg-[#F1F5F9] p-md">
              <button
                onClick={closeEditModal}
                className="rounded-DEFAULT border-2 border-outline px-md h-[56px] font-label-bold text-label-bold uppercase tracking-wider text-on-surface transition-colors hover:bg-surface-container"
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                className="rounded-DEFAULT bg-secondary px-md h-[56px] font-label-bold text-label-bold uppercase tracking-wider text-on-secondary transition-colors hover:bg-[#1a5a30]"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
