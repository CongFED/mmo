import { Shield, Zap, Headphones, Award, Clock, CreditCard } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Chất lượng đảm bảo",
    description: "Tất cả sản phẩm đều được kiểm tra kỹ lưỡng trước khi giao đến tay khách hàng",
  },
  {
    icon: Zap,
    title: "Giao hàng tức thì",
    description: "Nhận sản phẩm ngay lập tức sau khi thanh toán thành công, 24/7",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ tận tâm",
    description: "Đội ngũ support chuyên nghiệp, sẵn sàng hỗ trợ bạn mọi lúc",
  },
  {
    icon: Award,
    title: "Uy tín hàng đầu",
    description: "Hơn 10,000 khách hàng tin tưởng và đánh giá 5 sao",
  },
  {
    icon: Clock,
    title: "Bảo hành dài hạn",
    description: "Chính sách bảo hành rõ ràng, đổi trả trong 7 ngày",
  },
  {
    icon: CreditCard,
    title: "Thanh toán linh hoạt",
    description: "Hỗ trợ nhiều phương thức thanh toán tiện lợi",
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Tại sao chọn <span className="text-gradient-gold">MMO Store</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Chúng tôi cam kết mang đến cho bạn trải nghiệm mua sắm tốt nhất
            với chất lượng sản phẩm và dịch vụ hàng đầu
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-xl glass border border-border/50 hover:border-primary/30 transition-all duration-500 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-gold">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
