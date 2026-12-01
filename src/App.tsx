import { HomePage } from './pages/HomePage';
import { MainLayout } from './layouts/MainLayout';

export default function App() {
  return <MainLayout><div id="main-content"><HomePage /></div></MainLayout>;
}
