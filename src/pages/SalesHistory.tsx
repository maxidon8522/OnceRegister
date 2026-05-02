import { useState } from 'react';

// Mock data
const mockHistory = [
  { id: '1', time: '10:05', itemsText: '焼きそば x2, ラムネ x1', total: 1200 },
  { id: '2', time: '10:12', itemsText: 'たこ焼き x1, ビール x2', total: 1800 },
  { id: '3', time: '10:18', itemsText: '焼きそば x1', total: 500 },
];

export function SalesHistory() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);

  const openEditModal = (transaction: any) => {
    setSelectedTransaction(transaction);
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedTransaction(null);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background p-md">
      <div className="mx-auto max-w-container_max_width">
        {/* Page Header */}
        <div className="mb-lg">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">売上履歴</h2>
        </div>

        {/* Summary Cards */}
        <div className="mb-lg grid grid-cols-1 gap-md md:grid-cols-2">
          <div className="flex flex-col gap-xs rounded-DEFAULT border border-outline-variant bg-surface-container-lowest p-md">
            <span className="font-label-bold text-label-bold uppercase tracking-wider text-on-surface-variant">
              Total Sales
            </span>
            <span className="font-display-price text-display-price text-on-surface">¥145,200</span>
          </div>
          <div className="flex flex-col gap-xs rounded-DEFAULT border border-outline-variant bg-surface-container-lowest p-md">
            <span className="font-label-bold text-label-bold uppercase tracking-wider text-on-surface-variant">
              Total Transaction Count
            </span>
            <span className="font-display-price text-display-price text-on-surface">128</span>
          </div>
        </div>

        {/* History Table Area */}
        <div className="overflow-hidden rounded-DEFAULT border border-outline-variant bg-surface-container-lowest">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant bg-[#F1F5F9]">
                  <th className="p-sm font-label-bold text-label-bold text-on-surface-variant">Time</th>
                  <th className="p-sm font-label-bold text-label-bold text-on-surface-variant">Items</th>
                  <th className="p-sm text-right font-label-bold text-label-bold text-on-surface-variant">Total</th>
                  <th className="w-[120px] p-sm text-center font-label-bold text-label-bold text-on-surface-variant">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="font-body-md text-body-md text-on-surface">
                {mockHistory.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b border-outline-variant transition-colors hover:bg-surface-bright"
                  >
                    <td className="whitespace-nowrap p-sm">{transaction.time}</td>
                    <td className="p-sm">{transaction.itemsText}</td>
                    <td className="p-sm text-right font-bold">¥{transaction.total.toLocaleString()}</td>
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

      {/* Edit Modal Mockup */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/50 p-md">
          <div className="flex w-full max-w-md flex-col rounded-DEFAULT border border-outline-variant bg-surface-container-lowest shadow-[0_2px_0_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-between border-b border-outline-variant bg-[#F1F5F9] p-md">
              <h3 className="font-headline-md text-headline-md text-on-surface">Edit Transaction</h3>
              <button onClick={closeEditModal} className="text-on-surface-variant hover:text-on-surface">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="flex flex-col gap-md p-md">
              <div className="flex flex-col gap-xs">
                <label className="font-label-bold text-label-bold text-on-surface">Time</label>
                <input
                  type="text"
                  readOnly
                  value={selectedTransaction?.time}
                  className="h-[56px] rounded-DEFAULT border border-outline-variant bg-surface-bright px-sm font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-sm">
                <label className="font-label-bold text-label-bold text-on-surface">Items</label>
                {/* Static Mock Items */}
                <div className="flex items-center gap-sm">
                  <input
                    type="text"
                    defaultValue="焼きそば"
                    className="flex-1 rounded-DEFAULT border border-outline-variant bg-surface-container-lowest h-[56px] px-sm font-body-md text-body-md text-on-surface focus:border-2 focus:border-primary focus:outline-none"
                  />
                  <div className="flex items-center rounded-DEFAULT border border-outline-variant">
                    <button className="flex h-[56px] w-[48px] items-center justify-center border-r border-outline-variant text-on-surface hover:bg-surface-container">
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <input
                      type="number"
                      defaultValue={2}
                      className="h-[56px] w-[60px] appearance-none border-none bg-surface-container-lowest text-center font-body-md text-body-md text-on-surface focus:ring-0"
                    />
                    <button className="flex h-[56px] w-[48px] items-center justify-center border-l border-outline-variant text-on-surface hover:bg-surface-container">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  <button className="flex h-[56px] w-[56px] items-center justify-center rounded-DEFAULT border-2 border-error text-error transition-colors hover:bg-error-container">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
                
                <button className="flex h-[56px] w-full items-center justify-center gap-xs rounded-DEFAULT border-2 border-dashed border-outline-variant font-label-bold text-label-bold text-on-surface-variant transition-colors hover:border-outline hover:bg-surface-container">
                  <span className="material-symbols-outlined">add_circle</span>
                  Add Item
                </button>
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
                onClick={closeEditModal}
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
