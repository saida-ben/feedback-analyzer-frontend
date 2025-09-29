import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes'; // 👈 Tu vas créer ce fichier
import '@syncfusion/ej2-base/styles/material.css';
import '@syncfusion/ej2-buttons/styles/material.css';
import '@syncfusion/ej2-react-grids/styles/material.css';

const App = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

export default App;
