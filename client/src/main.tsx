
import { createRoot } from 'react-dom/client'
import {QueryClient, QueryClientProvider} from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux';
const queryClient = new QueryClient()
createRoot(document.getElementById('root')!).render(
    <Provider> 
        <QueryClientProvider client = {queryClient}>
            <App />
        </QueryClientProvider>
    </Provider>
)
