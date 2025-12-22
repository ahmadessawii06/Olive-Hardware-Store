import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  ArrowLeft,
  Shield,
  Truck,
  CreditCard,
  ChevronRight,
  Package,
  CheckCircle,
  AlertCircle,
  Heart,
  Cpu,
} from "lucide-react";

export default function Cart() {
  const [cartItems, setCartItems] = useState(() => {
    const items = localStorage.getItem("cart");
    return items ? JSON.parse(items) : [];
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
  const shipping = subtotal ? (subtotal > 1000 ? 0 : 24.99) : 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const updateQuantity = (id, change) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 text-gray-800">
      <div className="bg-gradient-to-r from-[#7c8b5f] to-[#8a9a6d] text-white py-6 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShoppingCart size={32} className="text-white/90" />
              <div>
                <h1 className="text-3xl font-bold">سلة التسوق</h1>
                <p className="text-white/80">أحدث قطع الكمبيوتر متوفرة لدينا</p>
              </div>
            </div>
            <Link
              to="/"
              className="flex items-center space-x-2 text-white/90 hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
              <span>العودة للتسوق</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  عناصر سلة التسوق ({cartItems.length})
                </h2>
                <div className="flex items-center space-x-2 text-[#7c8b5f]">
                  <Package size={20} />
                  <span className="font-medium">
                    شحن مجاني للطلبات فوق $1000
                  </span>
                </div>
              </div>

              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={crypto.randomUUID()}
                    className="flex flex-col md:flex-row items-start md:items-center gap-6 p-6 border border-gray-200 rounded-xl hover:border-[#7c8b5f]/30 transition-all duration-300"
                  >
                    <div className="w-full md:w-32 h-32 bg-gray-100 rounded-xl overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                              <CheckCircle size={14} />
                              متوفر
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-800 mb-2">
                            {item.name}
                          </h3>
                        </div>

                        <div className="flex flex-col items-end">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="text-right">
                              <p className="text-2xl font-bold text-gray-800">
                                ${item.price.toFixed(2)}
                              </p>
                              <div className="flex items-center gap-2">
                                <span className="text-lg text-gray-500 line-through">
                                  ${item.price.toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-3 hover:bg-gray-100 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <Minus size={18} />
                              </button>
                              <span className="px-4 py-2 min-w-[60px] text-center font-bold">
                                {item.quantity ?? 0}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-3 hover:bg-gray-100 transition-colors"
                              >
                                <Plus size={18} />
                              </button>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => removeItem(item.id)}
                                className="p-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                title="إزالة"
                              >
                                <Trash2 size={20} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                ملخص الطلب
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">المجموع الفرعي</span>
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">الشحن</span>
                  <div className="text-right">
                    {shipping === 0 ? (
                      <span className="font-bold text-green-600">مجاني</span>
                    ) : (
                      <span className="font-bold">${shipping.toFixed(2)}</span>
                    )}
                    {subtotal < 1000 && (
                      <p className="text-sm text-gray-500">
                        أضف ${(1000 - subtotal).toFixed(2)} لشحن مجاني
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">الضريبة (8%)</span>
                  <span className="font-bold">${tax.toFixed(2)}</span>
                </div>

                <div className="border-t border-gray-300 pt-4">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>الإجمالي</span>
                    <span className="text-2xl text-[#7c8b5f]">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    شامل الضرائب والرسوم
                  </p>
                </div>
              </div>

              <button className="w-full py-4 mb-4 bg-gradient-to-r from-[#7c8b5f] to-[#8a9a6d] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2">
                <CreditCard size={20} />
                المتابعة إلى الدفع
                <ChevronRight size={20} />
              </button>

              <div className="border-t border-gray-200 pt-6 space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <Shield className="text-[#7c8b5f]" size={20} />
                  <span className="text-sm">دفع آمن ومشفر</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Truck className="text-[#7c8b5f]" size={20} />
                  <span className="text-sm">شحن مجاني للطلبات فوق $1000</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <CheckCircle className="text-[#7c8b5f]" size={20} />
                  <span className="text-sm">
                    ضمان استرداد الأموال خلال 30 يوم
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h4 className="text-lg font-bold text-gray-800 mb-4">
                أكمل تسوقك
              </h4>
              <div className="space-y-4">
                <Link
                  to="/cpu"
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-[#7c8b5f] hover:bg-[#7c8b5f]/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#7c8b5f]/10 rounded-lg">
                      <Cpu className="text-[#7c8b5f]" size={20} />
                    </div>
                    <div>
                      <p className="font-medium">المعالجات</p>
                      <p className="text-sm text-gray-500">أحدث الجيل</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </Link>

                <Link
                  to="/gpu"
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-[#7c8b5f] hover:bg-[#7c8b5f]/5 transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#7c8b5f]/10 rounded-lg">
                      <Package className="text-[#7c8b5f]" size={20} />
                    </div>
                    <div>
                      <p className="font-medium">كرت الشاشة</p>
                      <p className="text-sm text-gray-500">Ray Tracing جاهز</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </Link>
              </div>
            </div>

            {cartItems.length === 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                <ShoppingCart
                  size={64}
                  className="mx-auto text-gray-300 mb-4"
                />
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  سلة التسوق فارغة
                </h4>
                <p className="text-gray-600 mb-6">
                  ابدأ بإضافة بعض المنتجات الرائعة إلى سلة التسوق
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#7c8b5f] to-[#8a9a6d] text-white font-bold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  <ArrowLeft size={20} />
                  تصفح المنتجات
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-[#7c8b5f]/10 to-[#8a9a6d]/10 border border-[#7c8b5f]/20 rounded-2xl p-6 text-center">
          <h4 className="text-lg font-bold text-[#5d6b47] mb-2">
            شحن سريع وموثوق
          </h4>
          <p className="text-gray-600">
            جميع الطلبات تشحن خلال 24-48 ساعة مع تتبع مباشر. ضمان استرداد
            الأموال خلال 30 يوم.
          </p>
        </div>
      </div>
    </div>
  );
}
