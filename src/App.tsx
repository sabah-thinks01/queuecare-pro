import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "./pages/LandingPage";
import GenerateTokenPage from "./pages/GenerateTokenPage";
import LiveQueuePage from "./pages/LiveQueuePage";
import AdminDashboard from "./pages/AdminDashboard";
import DisplayScreen from "./pages/DisplayScreen";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/generate" element={<GenerateTokenPage />} />
          <Route path="/queue" element={<LiveQueuePage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/display" element={<DisplayScreen />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
