/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Navigation, 
  Smartphone, 
  Leaf, 
  Zap, 
  ShieldCheck, 
  CreditCard, 
  Star,
  ChevronRight,
  Phone,
  Facebook,
  Globe
} from "lucide-react";

export default function App() {
  const scrollToDiscount = () => {
    document.getElementById('discount-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const downloadLink = "https://www.xanhsm.com/download";

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white selection:bg-brand-soft selection:text-brand">
      {/* SECTION 0: ANNOUNCEMENT BAR */}
      <div className="bg-brand text-white py-2 px-4 text-center text-sm font-bold tracking-widest uppercase relative z-[60]">
        🎉 Chào đón 2027 - Nhập mã XANH2027 giảm ngay 27% cho mọi chuyến xe 🎉
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Xanh_SM_logo.svg/120px-Xanh_SM_logo.svg.png" 
                alt="Xanh SM Logo" 
                className="h-10 object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="font-medium hover:text-brand transition-colors">Trang chủ</a>
              <a href="#services" className="font-medium hover:text-brand transition-colors">Dịch vụ</a>
              <a href="#benefits" className="font-medium hover:text-brand transition-colors">Lợi ích</a>
              <a 
                href={downloadLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand text-white px-6 py-2.5 rounded-full font-semibold hover:bg-brand-hover transition-all shadow-lg shadow-brand-glow active:scale-95"
              >
                Tải ứng dụng
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* SECTION 1: HERO SECTION (Attention) */}
      <header className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden bg-gradient-to-br from-brand-soft via-white to-accent-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* TAGS */}
              <div className="flex flex-wrap gap-3 mb-6">
                <motion.button
                  onClick={scrollToDiscount}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="bg-accent text-white px-5 py-2 rounded-full text-sm font-bold shadow-lg shadow-accent-glow flex items-center cursor-pointer hover:scale-105 transition-transform"
                >
                  🎊 Chúc mừng Năm Mới 2027
                </motion.button>
                <motion.button
                  onClick={scrollToDiscount}
                  animate={{ x: [-2, 2, -2] }}
                  transition={{ repeat: Infinity, duration: 0.5 }}
                  className="bg-brand text-white px-4 py-2 rounded-full text-sm font-bold shadow-md shadow-brand-glow flex items-center cursor-pointer hover:scale-105 transition-transform"
                >
                  🚀 Giảm 27% toàn bộ chuyến xe - Đi ngay
                </motion.button>
              </div>

              <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mb-6 text-slate-900">
                Tết Dương Lịch <br />
                <span className="text-brand">Khởi đầu Xanh</span> mới
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
                Đón năm mới 2027 với những chuyến đi êm ái, an toàn và tràn đầy năng lượng xanh cùng Xanh SM.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={downloadLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand text-white text-center px-8 py-4 rounded-2xl font-bold text-lg hover:bg-brand-hover transition-all shadow-xl shadow-brand-glow flex items-center justify-center gap-2 active:scale-95"
                >
                  Tải ứng dụng ngay <ChevronRight size={20} />
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mt-16 lg:mt-0 relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white group">
                <img 
                  src="https://media.vietnamplus.vn/images/7255a701687d11cb8c6bbc58a6c80785e0ef8021e26be50b6739ed9af354cc794d4a08fcdcb81f2121aa82bbfe7c0b703baf0aa24dfd57111e811a4b44265e78/Xanh_SM_Bike171.jpg" 
                  alt="Xanh SM New Year" 
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent rounded-full opacity-20 blur-3xl animate-pulse"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand rounded-full opacity-20 blur-3xl animate-pulse"></div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* SECTION 2: DỊCH VỤ (Interest) */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold mb-6">Dịch vụ của Xanh SM</h2>
            <p className="text-lg text-slate-600">
              Trải nghiệm di chuyển hiện đại, xanh và thông minh với đa dạng lựa chọn phù hợp cho mọi nhu cầu.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Xanh SM Taxi",
                desc: "Dịch vụ taxi điện tiêu chuẩn với xe VinFast VF e34 và VF 5 Plus.",
                icon: <Zap className="text-brand" size={32} />,
                img: "https://media-cdn-v2.laodong.vn/storage/newsportal/2025/9/20/1577658/Anh-2.JPG"
              },
              {
                title: "Xanh SM Luxury",
                desc: "Trải nghiệm taxi cao cấp với dòng xe VinFast VF 8 sang trọng.",
                icon: <Star className="text-brand" size={32} />,
                img: "https://photo.znews.vn/w660/Uploaded/rohuoct/2025_06_16/edit_19e3059d_21f3_453a_bb59_309f8f2bee7b71b51cb5_1750055715096659876675_1750057349559_17500573536821854830879.jpeg"
              },
              {
                title: "Xanh SM Bike",
                desc: "Dịch vụ gọi xe máy điện VinFast nhanh chóng và tiện lợi.",
                icon: <Smartphone className="text-brand" size={32} />,
                img: "https://daklak24h.com.vn/images/news/2023/4/20/taxi.jpg"
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
              >
                <div className="mb-6 overflow-hidden rounded-2xl aspect-video">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="w-16 h-16 bg-brand-soft rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: ƯU ĐÃI (Desire) */}
      <section id="discount-section" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[3rem] p-8 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
            <div className="relative z-10 lg:w-1/2">
              <span className="text-accent font-bold tracking-widest uppercase mb-4 block">Ưu đãi Tết 2027</span>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">Chào năm mới rực rỡ cùng Xanh SM</h2>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 mb-8">
                <p className="text-white/80 mb-2 font-medium">Mã ưu đãi đặc biệt:</p>
                <div className="text-4xl lg:text-6xl font-black text-accent mb-4 tracking-wider">XANH2027</div>
                <ul className="text-white space-y-3 font-medium">
                  <li className="flex items-center gap-2">✨ Giảm 27% cho mỗi chuyến xe</li>
                  <li className="flex items-center gap-2">✨ Tối đa 50.000 VNĐ</li>
                  <li className="flex items-center gap-2">✨ Áp dụng từ 01/01/2027</li>
                </ul>
              </div>
              <motion.a 
                href={downloadLink}
                target="_blank"
                rel="noopener noreferrer"
                animate={{ x: [-2, 2, -2] }}
                transition={{ repeat: Infinity, duration: 0.5 }}
                className="inline-block bg-accent hover:bg-accent-hover text-white px-10 py-5 rounded-2xl font-black text-xl transition-all shadow-xl shadow-accent-glow active:scale-95"
              >
                Đặt xe ngay để nhận ưu đãi
              </motion.a>
            </div>
            <div className="lg:w-1/2">
               <img 
                src="https://cdncongly.giaiphapmoipro.com/w1200/uploaded/images/2026/01/12/757e6c59-ecd1-455a-a976-e8a8a3bc8c6f.jpg" 
                alt="Promotion" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Xanh_SM_logo.svg/120px-Xanh_SM_logo.svg.png" 
                alt="Xanh SM" 
                className="h-8 mb-6 object-contain"
                referrerPolicy="no-referrer"
              />
              <p className="text-slate-500 font-bold">GSM – Green and Smart Mobility</p>
              <p className="text-slate-500 mb-6">Kiến tạo tương lai xanh bền vững.</p>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/XanhSMOfficial" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200 text-slate-600 hover:bg-brand hover:text-white transition-all shadow-sm">
                  <Facebook size={20} />
                </a>
                <a href="https://www.xanhsm.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-200 text-slate-600 hover:bg-brand hover:text-white transition-all shadow-sm">
                  <Globe size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Liên hệ</h4>
              <ul className="space-y-4 text-slate-600">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-brand" />
                  <a href="tel:19002088" className="hover:text-brand font-bold">1900 2088</a>
                </li>
                <li className="flex items-center gap-3">
                  <Globe size={18} className="text-brand" />
                  <a href="https://www.xanhsm.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand">www.xanhsm.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Facebook size={18} className="text-brand" />
                  <a href="https://www.facebook.com/XanhSMOfficial" target="_blank" rel="noopener noreferrer" className="hover:text-brand">Xanh SM Official</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 text-center text-slate-500 text-sm font-medium">
            © 2027 GSM. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
