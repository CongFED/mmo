import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CreditCard, Wallet, Building, CheckCircle, ArrowLeft } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Đặt hàng thành công!",
      description: "Chúng tôi sẽ xử lý đơn hàng và liên hệ với bạn sớm nhất.",
    });
    clearCart();
    navigate("/");
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="font-display text-2xl font-bold mb-4">
              Không có sản phẩm
            </h1>
            <Button variant="gold" asChild>
              <Link to="/products">Tiếp tục mua sắm</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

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
              <Link to="/cart" className="hover:text-primary transition-colors">
                Giỏ hàng
              </Link>
              <span>/</span>
              <span className="text-foreground">Thanh toán</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold">
              Thanh toán <span className="text-gradient-gold">đơn hàng</span>
            </h1>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/cart">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Quay lại giỏ hàng
            </Link>
          </Button>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <div className="lg:col-span-2 space-y-8">
                {/* Customer Info */}
                <div className="p-6 rounded-xl glass">
                  <h2 className="font-display text-xl font-bold mb-6">
                    Thông tin khách hàng
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Họ và tên *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        className="bg-secondary/50"
                        placeholder="Nhập họ và tên"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        className="bg-secondary/50"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="phone">Số điện thoại *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                        className="bg-secondary/50"
                        placeholder="0123 456 789"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="p-6 rounded-xl glass">
                  <h2 className="font-display text-xl font-bold mb-6">
                    Phương thức thanh toán
                  </h2>
                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={setPaymentMethod}
                    className="space-y-4"
                  >
                    <label className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary cursor-pointer transition-colors">
                      <RadioGroupItem value="bank" id="bank" />
                      <Building className="w-6 h-6 text-primary" />
                      <div className="flex-1">
                        <div className="font-medium">Chuyển khoản ngân hàng</div>
                        <div className="text-sm text-muted-foreground">
                          Chuyển khoản trực tiếp đến tài khoản của chúng tôi
                        </div>
                      </div>
                    </label>
                    <label className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary cursor-pointer transition-colors">
                      <RadioGroupItem value="momo" id="momo" />
                      <Wallet className="w-6 h-6 text-primary" />
                      <div className="flex-1">
                        <div className="font-medium">Ví MoMo</div>
                        <div className="text-sm text-muted-foreground">
                          Thanh toán qua ví điện tử MoMo
                        </div>
                      </div>
                    </label>
                    <label className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary cursor-pointer transition-colors">
                      <RadioGroupItem value="card" id="card" />
                      <CreditCard className="w-6 h-6 text-primary" />
                      <div className="flex-1">
                        <div className="font-medium">Thẻ tín dụng/Ghi nợ</div>
                        <div className="text-sm text-muted-foreground">
                          Visa, Mastercard, JCB
                        </div>
                      </div>
                    </label>
                  </RadioGroup>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 p-6 rounded-xl glass">
                  <h2 className="font-display text-xl font-bold mb-6">
                    Đơn hàng của bạn
                  </h2>

                  {/* Items */}
                  <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm line-clamp-1">
                            {item.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            x{item.quantity}
                          </div>
                          <div className="text-sm font-bold text-primary">
                            {formatPrice(item.price * item.quantity)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="space-y-4 border-t border-border pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tạm tính</span>
                      <span>{formatPrice(totalPrice)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Phí xử lý</span>
                      <span className="text-green-500">Miễn phí</span>
                    </div>
                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between">
                        <span className="font-semibold">Tổng cộng</span>
                        <span className="text-xl font-bold text-gradient-gold">
                          {formatPrice(totalPrice)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full mt-6"
                  >
                    Xác nhận thanh toán
                  </Button>

                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Đơn hàng sẽ được xử lý ngay sau khi thanh toán
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default CheckoutPage;
