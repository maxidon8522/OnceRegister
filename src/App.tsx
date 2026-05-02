import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Register } from './pages/Register';
import { InitialSettings } from './pages/InitialSettings';
import { ProductManagement } from './pages/ProductManagement';
import { SalesHistory } from './pages/SalesHistory';
import { ProductAnalysis } from './pages/ProductAnalysis';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Register />} />
            <Route path="/settings" element={<InitialSettings />} />
            <Route path="/products" element={<ProductManagement />} />
            <Route path="/history" element={<SalesHistory />} />
            <Route path="/analysis" element={<ProductAnalysis />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
