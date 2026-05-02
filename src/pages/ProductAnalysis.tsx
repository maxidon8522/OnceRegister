import { useAppContext } from '../context/AppContext';
import clsx from 'clsx';

export function ProductAnalysis() {
  const { products } = useAppContext();

  // Mock data for analysis based on existing products
  const analysisData = products.map((product) => ({
    name: product.name,
    unitsSold: Math.floor(Math.random() * 500),
    currentStock: product.stock,
    price: product.price,
  })).sort((a, b) => b.unitsSold - a.unitsSold);

  const totalSales = analysisData.reduce((sum, item) => sum + item.unitsSold * item.price, 0);
  const totalUnitsSold = analysisData.reduce((sum, item) => sum + item.unitsSold, 0);

  const topProducts = analysisData.slice(0, 4);
  const maxUnits = Math.max(...topProducts.map((p) => p.unitsSold));

  return (
    <div className="min-h-[calc(100vh-80px)] bg-background p-md">
      <div className="mx-auto max-w-container_max_width">
        <div className="mb-lg">
          <h2 className="font-headline-lg text-headline-lg text-on-background">商品別分析</h2>
        </div>

        {/* KPI Cards */}
        <div className="mb-lg grid grid-cols-1 gap-md md:grid-cols-2">
          <div className="flex min-h-[120px] flex-col justify-center rounded-lg border border-outline-variant bg-surface-container-lowest p-md shadow-sm">
            <span className="mb-xs font-label-bold text-label-bold uppercase tracking-wider text-on-surface-variant">
              Total Sales
            </span>
            <span className="font-display-price text-display-price text-on-surface">
              ¥{totalSales.toLocaleString()}
            </span>
          </div>
          <div className="flex min-h-[120px] flex-col justify-center rounded-lg border border-outline-variant bg-surface-container-lowest p-md shadow-sm">
            <span className="mb-xs font-label-bold text-label-bold uppercase tracking-wider text-on-surface-variant">
              Total Units Sold
            </span>
            <span className="font-display-price text-display-price text-on-surface">
              {totalUnitsSold.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-md lg:grid-cols-3">
          {/* Table Section */}
          <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest shadow-sm lg:col-span-2">
            <div className="border-b border-outline-variant bg-surface-container px-md py-sm">
              <h3 className="font-headline-md text-headline-md text-on-surface">Product Performance</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-outline-variant bg-[#F1F5F9]">
                    <th className="p-sm font-label-bold text-label-bold text-on-surface-variant">Name</th>
                    <th className="p-sm text-right font-label-bold text-label-bold text-on-surface-variant">
                      Units Sold
                    </th>
                    <th className="p-sm text-right font-label-bold text-label-bold text-on-surface-variant">
                      Total Revenue
                    </th>
                    <th className="p-sm text-right font-label-bold text-label-bold text-on-surface-variant">
                      Current Stock
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {analysisData.map((item) => {
                    const isLowStock = item.currentStock <= 5;
                    return (
                      <tr
                        key={item.name}
                        className="border-b border-outline-variant transition-colors hover:bg-surface-bright"
                      >
                        <td className="p-sm font-body-md text-body-md font-semibold text-on-surface">{item.name}</td>
                        <td className="p-sm text-right font-body-md text-body-md text-on-surface">
                          {item.unitsSold}
                        </td>
                        <td className="p-sm text-right font-body-md text-body-md text-on-surface">
                          ¥{(item.unitsSold * item.price).toLocaleString()}
                        </td>
                        <td className="p-sm text-right font-body-md text-body-md">
                          <span
                            className={clsx(
                              'inline-block rounded px-2 py-1 font-label-sm text-label-sm',
                              isLowStock ? 'bg-[#ffdad6] text-[#93000a]' : 'bg-[#a4f1b2] text-[#24703e]'
                            )}
                          >
                            {item.currentStock}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Visualization Section */}
          <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-md shadow-sm">
            <h3 className="mb-md font-headline-md text-headline-md text-on-surface">Units Sold (Top 4)</h3>
            <div className="space-y-4">
              {topProducts.map((product, index) => {
                const percentage = (product.unitsSold / maxUnits) * 100;
                // Fade opacity for lower items
                const opacityClasses = [
                  'opacity-100',
                  'opacity-80',
                  'opacity-60',
                  'opacity-40',
                ];

                return (
                  <div key={product.name}>
                    <div className="mb-1 flex justify-between">
                      <span className="font-label-bold text-label-bold text-on-surface">{product.name}</span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        {product.unitsSold}
                      </span>
                    </div>
                    <div className="h-4 w-full rounded-full bg-surface-container-high">
                      <div
                        className={clsx('h-4 rounded-full bg-secondary', opacityClasses[index])}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
