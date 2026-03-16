import { Button } from "@/components/ui/button";

interface NavbarProps {
  onNavigate: (view: "home" | "products") => void;
  currentView: "home" | "products";
}

export function Navbar({ onNavigate, currentView }: NavbarProps) {
  return (
    <nav className="fixed w-screen top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/40">
      <div className="flex items-center justify-between py-6 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div
          className="cursor-pointer select-none"
          onClick={() => onNavigate("home")}
        >
          <img src="/dumbdie.png" alt="Dumbdie" className="h-8 w-auto dark:invert scale-[3.0] object-contain" />
        </div>
        <div className="flex gap-4">
          <Button
            variant={currentView === "home" ? "default" : "ghost"}
            onClick={() => onNavigate("home")}
            className="uppercase tracking-widest text-xs font-bold"
            size="sm"
          >
            Home
          </Button>
          <Button
            variant={currentView === "products" ? "default" : "ghost"}
            onClick={() => onNavigate("products")}
            className="uppercase tracking-widest text-xs font-bold"
            size="sm"
          >
            Shop
          </Button>
        </div>
      </div></nav>
  );
}
