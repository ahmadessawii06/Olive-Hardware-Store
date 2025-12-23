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
          const newQuantity = Math.max(1, (item.quantity ?? 0) + change);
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
    <div className="min-h-screen text-gray-800 bg-gradient-to-b from-gray-50 to-gray-100">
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
              className="flex items-center space-x-2 transition-colors text-white/90 hover:text-white"
            >
              <ArrowLeft size={20} />
              <span>العودة للتسوق</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="container px-4 py-8 mx-auto">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="p-6 bg-white shadow-lg rounded-2xl">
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
                    <div className="w-full h-32 overflow-hidden bg-gray-100 md:w-32 rounded-xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="object-cover w-full h-full"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="flex items-center gap-1 px-3 py-1 text-sm font-medium text-green-700 bg-green-100 rounded-full">
                              <CheckCircle size={14} />
                              متوفر
                            </span>
                          </div>
                          <h3 className="mb-2 text-xl font-bold text-gray-800">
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
                            <div className="flex items-center overflow-hidden border border-gray-300 rounded-lg">
                              <button
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-3 transition-colors hover:bg-gray-100"
                                disabled={item.quantity <= 1}
                              >
                                <Minus size={18} />
                              </button>
                              <span className="px-4 py-2 min-w-[60px] text-center font-bold">
                                {item.quantity ?? 0}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-3 transition-colors hover:bg-gray-100"
                              >
                                <Plus size={18} />
                              </button>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => removeItem(item.id)}
                                className="p-3 text-red-500 transition-colors rounded-lg hover:bg-red-50"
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
            <div className="sticky p-6 bg-white shadow-lg rounded-2xl top-6">
              <h3 className="mb-6 text-2xl font-bold text-gray-800">
                ملخص الطلب
              </h3>

              <div className="mb-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">المجموع الفرعي</span>
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex items-center justify-between">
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

                <div className="flex items-center justify-between">
                  <span className="text-gray-600">الضريبة (8%)</span>
                  <span className="font-bold">${tax.toFixed(2)}</span>
                </div>

                <div className="pt-4 border-t border-gray-300">
                  <div className="flex items-center justify-between text-xl font-bold">
                    <span>الإجمالي</span>
                    <span className="text-2xl text-[#7c8b5f]">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">
                    شامل الضرائب والرسوم
                  </p>
                </div>
              </div>

              <button className="w-full py-4 mb-4 bg-gradient-to-r from-[#7c8b5f] to-[#8a9a6d] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2">
                <CreditCard size={20} />
                المتابعة إلى الدفع
                <ChevronRight size={20} />
              </button>

              <div className="pt-6 space-y-4 border-t border-gray-200">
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

            <div className="p-6 bg-white shadow-lg rounded-2xl">
              <h4 className="mb-4 text-lg font-bold text-gray-800">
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
          </div>
        </div>
      </div>

      <div className="container px-4 py-8 mx-auto">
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
