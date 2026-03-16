import { ProductCard } from "@/components/product/ProductCard";

const PRODUCTS = [
    { id: '1', name: 'Entropy Tee', price: '$45.00', imageColor: 'bg-neutral-200' },
    { id: '2', name: 'Void Hoodie', price: '$85.00', imageColor: 'bg-neutral-800' },
    { id: '3', name: 'Silence Cap', price: '$35.00', imageColor: 'bg-neutral-400' },
    { id: '4', name: 'Echo Longsleeve', price: '$55.00', imageColor: 'bg-neutral-300' },
    { id: '5', name: 'Monolith Tote', price: '$25.00', imageColor: 'bg-neutral-900' },
    { id: '6', name: 'Static Socks', price: '$15.00', imageColor: 'bg-neutral-100' },
    { id: '7', name: 'Null Jacket', price: '$120.00', imageColor: 'bg-neutral-600' },
    { id: '8', name: 'Zero Pants', price: '$95.00', imageColor: 'bg-neutral-700' },
    { id: '9', name: 'Abyss Scarf', price: '$40.00', imageColor: 'bg-neutral-500' },
];

export function ProductList() {
    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-baseline justify-between mb-12 border-b border-border/40 pb-4">
                <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">Collection</h2>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{PRODUCTS.length} Artifacts</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                {PRODUCTS.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
