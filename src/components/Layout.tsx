import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { useAppContext } from '../context/AppContext';

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { name: '初期設定', path: '/settings', icon: 'settings' },
  { name: '商品管理', path: '/products', icon: 'inventory_2' },
  { name: 'レジ', path: '/', icon: 'point_of_sale' },
  { name: '売上履歴', path: '/history', icon: 'history' },
  { name: '商品別分析', path: '/analysis', icon: 'analytics' },
];

export function Layout({ children }: LayoutProps) {
  const { config } = useAppContext();

  return (
    <div className="flex min-h-screen bg-background text-on-background">
      {/* Sidebar */}
      <nav className="fixed left-0 top-0 flex h-full w-[280px] flex-col border-r-2 border-slate-800 bg-[#0F172A] z-40">
        <div className="flex h-[80px] shrink-0 flex-col items-start justify-center border-b-2 border-slate-800 px-6">
          <h1 className="text-2xl font-black tracking-tighter text-white">FesRegi</h1>
          <p className="font-['Work_Sans'] text-sm font-bold uppercase tracking-wider text-emerald-600">
            Industrial POS
          </p>
        </div>
        <div className="flex flex-col py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-4 border-l-4 px-6 py-4 font-body-lg text-body-lg transition-colors duration-150',
                  isActive
                    ? 'border-emerald-400 bg-emerald-700 text-white font-bold'
                    : 'border-transparent text-slate-400 hover:bg-slate-800 hover:text-white'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className={clsx('material-symbols-outlined', isActive && 'filled')}>
                    {item.icon}
                  </span>
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Top App Bar */}
      <header className="fixed left-[280px] top-0 z-30 flex h-[80px] w-[calc(100%-280px)] items-center justify-between border-b-2 border-slate-200 bg-white px-8">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-black text-slate-900 font-['Work_Sans']">{config.storeName || '-'}</h2>
          <span className="text-slate-300">|</span>
          <span className="font-['Work_Sans'] text-lg font-semibold text-emerald-700">{config.eventName || '-'}</span>
        </div>
        <div className="flex items-center gap-6">
          <button className="flex items-center justify-center rounded p-2 text-slate-500 transition-colors hover:bg-slate-50">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="flex items-center justify-center rounded p-2 text-slate-500 transition-colors hover:bg-slate-50">
            <span className="material-symbols-outlined">sync</span>
          </button>
          <button className="flex items-center justify-center rounded p-2 text-slate-500 transition-colors hover:bg-slate-50">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-[280px] mt-[80px] flex-1">
        {children}
      </main>
    </div>
  );
}
