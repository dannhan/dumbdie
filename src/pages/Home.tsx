import { Button } from "@/components/ui/button";

interface HomeProps {
  onShopClick: () => void;
}

export function Home({ onShopClick }: HomeProps) {
  return (
    <div className="flex flex-col gap-0 pb-24">
      {/* <div className="h-20 bg-[#B2B2B2] w-screen" /> */}

      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden flex flex-col justify-end pb-24 md:pb-32 px-4 md:px-12">
        <img
          src="/hero.png"
          alt="Editorial Hero"
          className="w-full h-full object-contain grayscale brightness-[0.5] contrast-125"
        // className="w-full h-full object-contain invert"
        />

        {/* Background Image */}
        <div className="absolute inset-0 z-0 hidden">
          <img
            src="/hero.png"
            alt="Editorial Hero"
            // className="w-full h-[100%] object-contain grayscale brightness-[0.7] contrast-125"
            className="w-full h-full object-contain invert"
          />
          {/* <div className="absolute inset-0 bg-black/30 mix-blend-multiply" /> */}
          {/* <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" /> */}
        </div>

        {/* Content */}
        <div className="hidden relative z-10 w-full max-w-7xl mx-auto flex-col items-start gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter uppercase leading-[0.8] text-white mix-blend-difference">
            Dumb<br />Die
          </h1>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 w-full border-t border-white/20 pt-6">
            <p className="text-white/80 text-sm tracking-[0.2em] uppercase max-w-xs font-medium">
              Volume 01 <br />
              Mid-Century Gothic
            </p>
            <Button
              size="lg"
              className="bg-white text-black hover:bg-white/90 rounded-none uppercase tracking-widest px-8 h-12 text-xs font-black"
              onClick={onShopClick}
            >
              Shop Collection
            </Button>
          </div>
        </div>
      </section>

      {/* Editorial / Lookbook */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 w-full py-24 space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-border/40 pb-4">
          <h2 className="text-4xl font-black uppercase tracking-tighter">Lookbook</h2>
          <span className="text-xs tracking-widest text-muted-foreground">Volume 01 / 2026</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-150">
          <div className="h-full bg-neutral-950 flex items-center justify-center text-neutral-900 font-black text-[12rem] overflow-hidden relative group">
            <span className="group-hover:text-neutral-800 transition-colors duration-500">DUMB</span>
          </div>
          <div className="h-full bg-neutral-100 flex items-center justify-center text-neutral-200 font-black text-[12rem] overflow-hidden relative group">
            <span className="group-hover:text-neutral-300 transition-colors duration-500">DIE</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 h-100">
          <div className="h-full bg-muted relative group overflow-hidden">
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            <div className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-widest">Outfit 01</div>
          </div>
          <div className="h-full bg-foreground relative group overflow-hidden text-background">
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
            <div className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-widest">Outfit 02</div>
          </div>
          <div className="h-full bg-muted relative group overflow-hidden">
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            <div className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-widest">Outfit 03</div>
          </div>
        </div>
      </section>
    </div>
  );
}
