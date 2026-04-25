import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import GlitterCursor from "@/components/portfolio/GlitterCursor";
import ThemeToggle from "@/components/portfolio/ThemeToggle";
import Index from "./pages/Index.tsx";
import ProjectBrightMinds from "./pages/ProjectBrightMinds";
import ProjectBugScrubAutomation from "./pages/ProjectBugScrubAutomation";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ThemeToggle />
      <GlitterCursor />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projects/bright-minds" element={<ProjectBrightMinds />} />
          <Route path="/projects/bug-scrub-automation" element={<ProjectBugScrubAutomation />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
