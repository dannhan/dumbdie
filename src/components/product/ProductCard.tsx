import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Product {
  id: string;
  name: string;
  price: string;
  imageColor: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="border-0 shadow-none rounded-none bg-transparent group overflow-hidden">
      <CardContent className="p-0 relative aspect-3/4 overflow-hidden bg-muted">
        <div
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${product.imageColor}`}
        />
        {/* Placeholder text overlay */}
        <div className="absolute inset-0 flex items-center justify-center mix-blend-overlay opacity-30 pointer-events-none">
          <span className="text-6xl font-black uppercase text-foreground/50 rotate-90 tracking-tighter">
            Dumbdie
          </span>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col items-start p-4 px-0 gap-1">
        <div className="flex justify-between w-full items-baseline">
          <h3 className="font-medium tracking-wide uppercase text-sm">{product.name}</h3>
          <span className="text-sm text-muted-foreground tabular-nums">{product.price}</span>
        </div>
        <Button variant="outline" size="sm" className="w-full mt-2 opacity-0 -translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 uppercase text-[10px] tracking-widest font-bold h-8">
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
