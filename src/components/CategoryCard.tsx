import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Category } from "@/types/product";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard = ({ category }: CategoryCardProps) => {
  return (
    <Link
      to={`/products?category=${category.slug}`}
      className="group relative rounded-xl overflow-hidden aspect-[4/3] block"
    >
      {/* Background Image */}
      <img
        src={category.image}
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      
      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="transform transition-transform duration-300 group-hover:translate-y-[-8px]">
          <h3 className="font-display text-xl font-bold text-foreground mb-1">
            {category.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {category.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-primary font-medium">
              {category.productCount} sản phẩm
            </span>
            <span className="flex items-center gap-1 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Xem thêm <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-1 gradient-gold" />
      </div>
    </Link>
  );
};
