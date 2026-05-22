import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { WatchlistProvider } from './context/WatchlistContext.tsx'
import { BrowserRouter } from 'react-router-dom'
import {
  QueryClient,
  QueryClientProvider,
  useQuery
} from '@tanstack/react-query'
import { fetchFilms, filmsQueryKey } from './api/films'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000
    }
  }
})

const AppWithProviders = () => {
  const { data } = useQuery({
    queryKey: filmsQueryKey,
    queryFn: fetchFilms
  })

  return (
    <WatchlistProvider initialFilms={data ?? []}>
      <App />
    </WatchlistProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppWithProviders />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
)
