import './index.css';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { stores } from './store/stores.ts';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(<>
    <Provider store={stores}>
        <App />
    </Provider>
</>);
