import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, CartProvider, BookingsProvider, SearchProvider } from "@/contexts/AppContext";
import "@/lib/i18n";
import Index from "./pages/Index";
import HotelsPage from "./pages/HotelsPage";
import BusesPage from "./pages/BusesPage";
import CabsPage from "./pages/CabsPage";
import BookingsPage from "./pages/BookingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <BookingsProvider>
          <SearchProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/hotels" element={<HotelsPage />} />
                  <Route path="/buses" element={<BusesPage />} />
                  <Route path="/cabs" element={<CabsPage />} />
                  <Route path="/bookings" element={<BookingsPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
            </TooltipProvider>
          </SearchProvider>
        </BookingsProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
