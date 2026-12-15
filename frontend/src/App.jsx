import { Routes, Route } from 'react-router-dom';
import Navigacija from './components/Navigacija';
import Pocetna from './pages/Pocetna';

function App() {
  return (
    <>
      <Navigacija />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Pocetna />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
