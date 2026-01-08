import { CategoryCard } from "@/components/CategoryCard";
import { categories } from "@/data/products";

export const CategoriesSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Danh mục <span className="text-gradient-gold">sản phẩm</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Khám phá đa dạng các loại nguyên liệu MMO chất lượng cao, 
            phục vụ mọi nhu cầu kiếm tiền online của bạn
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
