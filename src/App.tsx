import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/pages/Home";
import { ProductList } from "@/pages/ProductList";

export function App() {
  const [view, setView] = useState<"home" | "products">("home");

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-foreground selection:text-background flex flex-col">
      <Navbar currentView={view} onNavigate={setView} />
      
      <main className="flex-1 w-full flex flex-col pt-24">
        {view === "home" ? (
          <Home onShopClick={() => setView("products")} />
        ) : (
          <ProductList />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;