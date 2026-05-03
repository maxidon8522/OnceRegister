import { useState } from 'react';
import { Currency, useAppContext } from '../context/AppContext';

export function InitialSettings() {
  const { config, setConfig } = useAppContext();
  const [shopName, setShopName] = useState(config.storeName);
  const [eventName, setEventName] = useState(config.eventName);
  const [currency, setCurrency] = useState<Currency>(config.currency);
  const [message, setMessage] = useState('');

  const saveConfig = () => {
    setConfig({ storeName: shopName, eventName, currency });
    setMessage('設定を保存しました。');
  };

  return (
    <div className="mx-auto w-full max-w-container_max_width p-md">
      <div className="mb-lg">
        <h2 className="font-headline-lg text-headline-lg text-on-background">初期設定</h2>
        <p className="mt-xs font-body-md text-body-md text-on-surface-variant">
          システムを利用開始するための基本情報を入力してください。
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-md xl:grid-cols-12">
        <div className="rounded border border-[#CBD5E1] bg-surface-container-lowest p-md xl:col-span-8">
          <form className="space-y-md">
            <div>
              <label htmlFor="shop_name" className="mb-xs block font-label-bold text-label-bold text-on-background">
                Shop Name
              </label>
              <input
                id="shop_name"
                type="text"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="h-14 w-full rounded border border-[#CBD5E1] bg-surface-container-lowest px-sm font-body-lg text-body-lg text-on-background transition-all focus:border-2 focus:border-primary-container focus:outline-none"
              />
            </div>
            
            <div>
              <label htmlFor="event_name" className="mb-xs block font-label-bold text-label-bold text-on-background">
                Event Name
              </label>
              <input
                id="event_name"
                type="text"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                className="h-14 w-full rounded border border-[#CBD5E1] bg-surface-container-lowest px-sm font-body-lg text-body-lg text-on-background transition-all focus:border-2 focus:border-primary-container focus:outline-none"
              />
            </div>
            
            <div>
              <label htmlFor="currency" className="mb-xs block font-label-bold text-label-bold text-on-background">
                Currency
              </label>
              <div className="relative">
                <select
                  id="currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as Currency)}
                  className="h-14 w-full cursor-pointer appearance-none rounded border border-[#CBD5E1] bg-surface-container-lowest px-sm font-body-lg text-body-lg text-on-background transition-all focus:border-2 focus:border-primary-container focus:outline-none"
                >
                  <option value="円">円</option>
                  <option value="元">元</option>
                  <option value="ドル">ドル</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-on-surface-variant">
                  <span className="material-symbols-outlined">expand_more</span>
                </div>
              </div>
            </div>
            
            <div className="pt-sm">
              <button
                type="button"
                onClick={saveConfig}
                className="h-[56px] w-full rounded bg-secondary font-headline-md text-headline-md text-on-secondary shadow-[0_2px_0_rgba(0,0,0,0.1)] transition-colors hover:bg-secondary-container hover:text-on-secondary-container active:translate-y-[2px] active:shadow-none"
              >
                設定を保存
              </button>
              {message && <p className="font-body-md text-body-md text-on-secondary-container">{message}</p>}
            </div>
          </form>
        </div>
        
        <div className="xl:col-span-4">
          <div className="flex h-full flex-col justify-between rounded border-2 border-primary-container bg-primary-container p-md text-on-primary-container shadow-[2px_2px_0_rgba(0,0,0,0.1)]">
            <div>
              <h3 className="mb-lg font-label-bold text-label-bold tracking-widest text-outline-variant uppercase">
                Preview
              </h3>
              <div className="mb-md">
                <span className="block font-label-sm text-label-sm uppercase text-outline-variant">Current Shop</span>
                <span className="mt-xs block font-headline-md text-headline-md text-surface-container-lowest">
                  {shopName || '-'}
                </span>
              </div>
              <div className="mb-md">
                <span className="block font-label-sm text-label-sm uppercase text-outline-variant">Active Event</span>
                <span className="mt-xs block font-headline-md text-headline-md text-surface-container-lowest">
                  {eventName || '-'}
                </span>
              </div>
            </div>
            <div className="mt-lg flex items-end justify-between border-t border-on-primary-fixed-variant pt-md">
              <span className="font-label-bold text-label-bold uppercase text-outline-variant">Base Currency</span>
              <span className="font-display-price text-display-price text-secondary-fixed">
                {currency === 'ドル' ? '$' : currency}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
