import { Link } from "react-router-dom";
import { Shield, Users, Award, Target, CheckCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";

const AboutPage = () => {
  const stats = [
    { value: "5+", label: "Năm kinh nghiệm" },
    { value: "10K+", label: "Khách hàng" },
    { value: "50K+", label: "Đơn hàng" },
    { value: "99%", label: "Khách hài lòng" },
  ];

  const values = [
    {
      icon: Shield,
      title: "Chất lượng",
      description: "Cam kết cung cấp sản phẩm chất lượng cao nhất thị trường",
    },
    {
      icon: Users,
      title: "Khách hàng là trọng tâm",
      description: "Luôn lắng nghe và đáp ứng nhu cầu của khách hàng",
    },
    {
      icon: Award,
      title: "Uy tín",
      description: "Xây dựng niềm tin qua từng giao dịch thành công",
    },
    {
      icon: Target,
      title: "Đổi mới",
      description: "Liên tục cập nhật xu hướng và công nghệ mới",
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
              <Link to="/" className="hover:text-primary transition-colors">
                Trang chủ
              </Link>
              <span>/</span>
              <span className="text-foreground">Giới thiệu</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold">
              Về <span className="text-gradient-gold">MMO Store</span>
            </h1>
          </div>
        </div>

        {/* Hero */}
        <section className="py-20 relative overflow-hidden gradient-hero">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Đối tác tin cậy cho hành trình{" "}
                <span className="text-gradient-gold">kiếm tiền online</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                MMO Store là nhà cung cấp nguyên liệu MMO uy tín hàng đầu Việt Nam. 
                Với hơn 5 năm kinh nghiệm, chúng tôi tự hào đã đồng hành cùng hàng 
                nghìn khách hàng trên con đường kiếm tiền online.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl font-bold text-gradient-gold mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-3xl font-bold mb-6">
                  Câu chuyện của <span className="text-gradient-gold">chúng tôi</span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    MMO Store được thành lập từ năm 2019 với sứ mệnh cung cấp các nguồn 
                    nguyên liệu chất lượng cao cho cộng đồng làm MMO tại Việt Nam.
                  </p>
                  <p>
                    Từ một team nhỏ với đam mê về digital marketing, chúng tôi đã phát 
                    triển thành một trong những nhà cung cấp lớn nhất với đầy đủ các 
                    loại tài khoản, proxy, VPS và công cụ hỗ trợ.
                  </p>
                  <p>
                    Chúng tôi hiểu rõ những khó khăn mà người làm MMO phải đối mặt, 
                    vì vậy luôn nỗ lực mang đến những sản phẩm và dịch vụ tốt nhất.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
                    alt="Team"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 gradient-gold rounded-2xl opacity-20 blur-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl font-bold mb-4">
                Giá trị <span className="text-gradient-gold">cốt lõi</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Những giá trị định hướng mọi hoạt động của chúng tôi
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="p-6 rounded-xl glass text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Us */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-display text-3xl font-bold mb-8 text-center">
                Tại sao chọn <span className="text-gradient-gold">MMO Store</span>?
              </h2>
              <div className="space-y-4">
                {[
                  "Sản phẩm chất lượng cao, đã được kiểm tra kỹ lưỡng",
                  "Giá cả cạnh tranh, nhiều ưu đãi hấp dẫn",
                  "Giao hàng tức thì 24/7, không cần chờ đợi",
                  "Đội ngũ hỗ trợ chuyên nghiệp, tận tâm",
                  "Chính sách bảo hành rõ ràng, minh bạch",
                  "Hệ thống thanh toán an toàn, tiện lợi",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 p-4 rounded-lg glass"
                  >
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default AboutPage;
