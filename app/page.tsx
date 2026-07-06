'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  ShoppingCart, 
  ShieldCheck, 
  Truck, 
  Warehouse, 
  MapPin, 
  Phone, 
  MessageSquare, 
  Menu, 
  X, 
  ChevronRight, 
  CheckCircle2, 
  Layers, 
  Info,
  Clock,
  ExternalLink,
  ChevronDown
} from 'lucide-react';

// Product Catalog Data
interface Product {
  id: string;
  name: string;
  pcsPerSqm: number;
  features: string[];
  description: string;
  densityText: string;
  imageUrl: string;
  tag: string;
  priceText: string;
}

const PRODUCTS: Product[] = [
  {
    id: 'mantili',
    name: 'Genteng Mantili Super',
    pcsPerSqm: 25,
    features: ['Produk terlaris (Best Seller)', 'Presisi tingkat tinggi', 'Tampilan klasik & estetis'],
    description: 'Genteng Mantili Super merupakan pilihan utama masyarakat untuk atap rumah yang kuat dan berwibawa. Memiliki bentuk presisi dengan warna tanah liat alami yang tahan lama dan tidak mudah retak.',
    densityText: 'Kebutuhan: 25 pcs / m²',
    imageUrl: 'https://picsum.photos/seed/mantili/600/400',
    tag: 'BEST SELLER',
    priceText: 'Mulai Rp 1.XXX'
  },
  {
    id: 'magase',
    name: 'Genteng Magase Super',
    pcsPerSqm: 25,
    features: ['Desain modern & elegan', 'Bahan tebal premium', 'Ketahanan cuaca ekstrem'],
    description: 'Genteng Magase Super dirancang khusus untuk konsep hunian modern minimalis. Terbuat dari formulasi tanah liat pilihan yang lebih tebal, memberikan perlindungan ekstra terhadap cuaca hujan deras maupun panas terik.',
    densityText: 'Kebutuhan: 25 pcs / m²',
    imageUrl: 'https://picsum.photos/seed/magase/600/400',
    tag: 'PREMIUM',
    priceText: 'Mulai Rp 2.XXX'
  },
  {
    id: 'slumpring',
    name: 'Genteng Slumpring',
    pcsPerSqm: 28,
    features: ['Sangat ekonomis', 'Gaya tradisional otentik', 'Daya tahan tinggi'],
    description: 'Genteng Slumpring menawarkan solusi atap berkualitas dengan harga yang sangat terjangkau. Memiliki tampilan tradisional yang khas, ringan namun sangat kokoh, cocok untuk berbagai jenis bangunan.',
    densityText: 'Kebutuhan: 28 pcs / m²',
    imageUrl: 'https://picsum.photos/seed/slumpring/600/400',
    tag: 'EKONOMIS',
    priceText: 'Mulai Rp 1.XXX'
  }
];

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Calculator States
  const [selectedGentengId, setSelectedGentengId] = useState('mantili');
  const [luasAtap, setLuasAtap] = useState<number | ''>('');

  // Derived state (calculated during render to prevent synchronous state update in effect)
  const calcActiveProduct = PRODUCTS.find(p => p.id === selectedGentengId) || PRODUCTS[0];
  
  const cleanRequirement = (typeof luasAtap === 'number' && luasAtap > 0)
    ? Math.ceil(luasAtap * calcActiveProduct.pcsPerSqm)
    : null;
    
  const safetyRecommendation = cleanRequirement
    ? Math.ceil(cleanRequirement * 1.05)
    : null;

  // General WA details
  const waNumber = '6285852836180';
  const generalWaMsg = 'Halo UD. Genteng Mas Winong, saya ingin berkonsultasi mengenai kebutuhan genteng untuk rumah saya.';
  const generalWaUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(generalWaMsg)}`;

  const handleLuasChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '') {
      setLuasAtap('');
    } else {
      const num = parseFloat(val);
      setLuasAtap(isNaN(num) || num < 0 ? '' : num);
    }
  };

  // Generate WA Url for active calculator result
  const getCalculatorWaUrl = () => {
    if (!calcActiveProduct || !luasAtap || !cleanRequirement || !safetyRecommendation) return '';
    const message = `Halo UD. Genteng Mas Winong, saya tertarik melakukan pemesanan dengan rincian perhitungan kalkulator berikut:

- Jenis Genteng: ${calcActiveProduct.name}
- Luas Atap: ${luasAtap} m²
- Kebutuhan Bersih: ${cleanRequirement} biji
- Total Rekomendasi (Termasuk Cadangan 5%): ${safetyRecommendation} biji

Apakah stok tersedia dan bisa dikirim ke lokasi saya? Mohon informasikan harga total dan ongkos kirimnya. Terima kasih.`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  };

  // Generate WA Url for specific products
  const getProductWaUrl = (productName: string) => {
    const message = `Halo UD. Genteng Mas Winong, saya tertarik dengan produk ${productName}. Apakah stok saat ini tersedia?`;
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
  };

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-orange-200 selection:text-orange-900">
      
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo/Title */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <div className="w-11 h-11 bg-orange-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-orange-600/20">
                <Warehouse className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-xl font-bold text-slate-900 tracking-tight font-display">UD. Genteng Mas Winong</span>
                <span className="block text-xs font-medium text-orange-600 tracking-wider uppercase">Maospati, Magetan</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('features')}
                className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors"
              >
                Keunggulan
              </button>
              <button 
                onClick={() => scrollToSection('catalog')}
                className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors"
              >
                Katalog Produk
              </button>
              <button 
                onClick={() => scrollToSection('calculator')}
                className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors flex items-center gap-1.5"
              >
                <Calculator className="w-4 h-4 text-orange-600" />
                Kalkulator Genteng
              </button>
              <button 
                onClick={() => scrollToSection('location')}
                className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors"
              >
                Alamat Pabrik
              </button>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <a 
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-orange-600 text-white text-sm font-semibold hover:bg-orange-700 transition-all duration-200 shadow-lg shadow-orange-600/15"
                id="header-cta-wa"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Hubungi Kami
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
                id="mobile-menu-btn"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-b border-slate-100 bg-white overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                <button 
                  onClick={() => scrollToSection('features')}
                  className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600 transition-all"
                >
                  Keunggulan Kami
                </button>
                <button 
                  onClick={() => scrollToSection('catalog')}
                  className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600 transition-all"
                >
                  Katalog Digital Produk
                </button>
                <button 
                  onClick={() => scrollToSection('calculator')}
                  className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600 transition-all flex items-center gap-2"
                >
                  <Calculator className="w-5 h-5 text-orange-600" />
                  Kalkulator Kebutuhan Genteng
                </button>
                <button 
                  onClick={() => scrollToSection('location')}
                  className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-orange-600 transition-all"
                >
                  Lokasi Pabrik & Kontak
                </button>
                <div className="pt-2">
                  <a 
                    href={generalWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full px-4 py-3 rounded-xl bg-orange-600 text-white font-semibold text-center hover:bg-orange-700 transition-all"
                    id="mobile-drawer-cta-wa"
                  >
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Hubungi WhatsApp Toko
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-orange-50/50 via-white to-slate-50/30 pt-10 pb-20 md:py-28">
        {/* Soft Decorative Background Radial Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#f97316_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-[0.12] pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Hero Text Content */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              {/* Badges Stack */}
              <div className="flex flex-wrap gap-2.5 justify-center lg:justify-start">
                <span className="px-3 py-1 bg-white border border-amber-200 text-amber-700 text-[10px] font-bold rounded-full shadow-sm">
                  🛡️ GARANSI 5 TAHUN
                </span>
                <span className="px-3 py-1 bg-white border border-orange-200 text-orange-700 text-[10px] font-bold rounded-full shadow-sm">
                  🚛 MELAYANI COD (BAYAR DI TEMPAT)
                </span>
                <span className="px-3 py-1 bg-white border border-slate-200 text-slate-700 text-[10px] font-bold rounded-full shadow-sm">
                  🧱 PENGRAJIN LANGSUNG
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight font-display">
                  UD. Genteng Mas <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">
                    Winong Maospati
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
                  Produsen Tangan Pertama Genteng Kualitas Super Asli Winong, Maospati. Menyediakan genteng berkualitas tinggi langsung dari tempat produksi kami untuk hunian idaman Anda.
                </p>
              </div>

              {/* Area Coverages / Target Audience Banner */}
              <div className="bg-slate-100/70 backdrop-blur-sm border border-slate-200/60 rounded-2xl p-4 max-w-xl mx-auto lg:mx-0">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center lg:text-left mb-2">
                  📍 Area Layanan Utama
                </p>
                <p className="text-sm font-medium text-slate-700 text-center lg:text-left">
                  Menerima pengiriman langsung & COD untuk wilayah <span className="text-orange-600 font-semibold">Magetan, Madiun, Ponorogo, Ngawi</span>, dan sekitarnya.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button 
                  onClick={() => scrollToSection('calculator')}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-orange-600 text-white font-bold hover:bg-orange-700 transition-all duration-200 shadow-lg shadow-orange-600/20 group cursor-pointer"
                  id="hero-cta-calc"
                >
                  <Calculator className="w-5 h-5 mr-2.5 transition-transform group-hover:rotate-12" />
                  Kalkulator Genteng
                </button>
                <button 
                  onClick={() => scrollToSection('catalog')}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white text-slate-800 font-bold border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-200 shadow-sm cursor-pointer"
                  id="hero-cta-catalog"
                >
                  Lihat Katalog Produk
                  <ChevronRight className="w-5 h-5 ml-1.5 text-slate-400" />
                </button>
              </div>
            </div>

            {/* Hero Visual Block */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Decorative glow shapes */}
                <div className="absolute -inset-2 bg-gradient-to-r from-orange-600 to-amber-500 rounded-2xl opacity-20 blur-xl"></div>
                
                {/* Main Visual Card */}
                <div className="relative bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl">
                  <div className="space-y-6">
                    {/* Visual Badge Header */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600">
                          <Warehouse className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="block font-bold text-slate-900 text-sm">Pabrik UD. Genteng Mas</span>
                          <span className="block text-xs text-slate-400">Pekerjaan Manual & Presisi Tinggi</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-amber-100 text-amber-800">
                        100% Original
                      </span>
                    </div>

                    {/* Highly stylized custom graphic illustrating clay tiles structure */}
                    <div className="h-48 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl relative overflow-hidden flex flex-col justify-end p-6 text-white group">
                      <div className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay" style={{ backgroundImage: `url('https://picsum.photos/seed/roofing/600/400')` }}></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                      
                      {/* Grid representation of clay tiles */}
                      <div className="absolute top-4 right-4 flex space-x-1.5">
                        <div className="w-3 h-7 bg-orange-600 rounded-sm transform skew-x-12 rotate-12 shadow-md"></div>
                        <div className="w-3 h-7 bg-orange-600 rounded-sm transform skew-x-12 rotate-12 shadow-md"></div>
                        <div className="w-3 h-7 bg-orange-600 rounded-sm transform skew-x-12 rotate-12 shadow-md"></div>
                      </div>

                      <div className="relative space-y-1">
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-orange-600/90 text-white">
                          Pabrik Winong
                        </span>
                        <h4 className="font-bold text-lg leading-tight">Teknologi Press Hidrolik Modern</h4>
                        <p className="text-xs text-slate-300">Menjamin kepadatan tanah liat maksimal bebas rembes.</p>
                      </div>
                    </div>

                    {/* Features checklist inside the block */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                        <div>
                          <span className="block text-xs font-bold text-slate-800">Pembakaran Matang</span>
                          <span className="block text-[10px] text-slate-500">Lebih keras & nyaring</span>
                        </div>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                        <div>
                          <span className="block text-xs font-bold text-slate-800">Bebas Lumut</span>
                          <span className="block text-[10px] text-slate-500">Finishing halus</span>
                        </div>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                        <div>
                          <span className="block text-xs font-bold text-slate-800">Ukuran Konsisten</span>
                          <span className="block text-[10px] text-slate-500">Pemasangan cepat</span>
                        </div>
                      </div>
                      <div className="flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                        <div>
                          <span className="block text-xs font-bold text-slate-800">Siap Kirim Cepat</span>
                          <span className="block text-[10px] text-slate-500">Armada sendiri</span>
                        </div>
                      </div>
                    </div>

                    <a 
                      href={generalWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-3 rounded-xl bg-orange-50 text-orange-700 font-bold text-xs hover:bg-orange-100 transition-all border border-orange-100"
                      id="hero-floating-wa"
                    >
                      <MessageSquare className="w-4 h-4 mr-1.5" />
                      Konsultasi Gratis Stok Sekarang
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Features Value Props Section */}
      <section id="features" className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold text-orange-600 tracking-widest uppercase">UD. GENTENG MAS WINONG</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight font-display">
              Mengapa Memilih Genteng Produksi Kami?
            </h2>
            <p className="text-base text-slate-500">
              Sebagai pengrajin langsung tangan pertama di Winong, kami selalu menjaga standar pembuatan untuk kepuasan pelanggan jangka panjang.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature Card 1 */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-600/5 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">Garansi Kualitas 5 Tahun</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Kami menjamin keawetan dan ketangguhan genteng kami. Jika terjadi kerusakan/rembes fatal akibat cacat produksi dalam jangka waktu 5 tahun, kami siap memberikan jaminan solusi.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-600/5 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">Layanan Bayar di Tempat (COD)</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Transaksi aman dan tanpa khawatir. Kami melayani sistem COD (Bayar di Tempat) setelah genteng sampai di lokasi rumah atau proyek Anda dan diturunkan dengan selamat oleh kurir kami.
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-600/5 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mb-6">
                <Warehouse className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">Pengrajin Langsung (Tangan Pertama)</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Membeli langsung dari produsen berarti Anda mendapatkan harga terbaik tanpa perantara. Kami juga mengontrol setiap tahap pembuatan mulai dari pemilihan lempung hingga proses pembakaran.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Catalog Section */}
      <section id="catalog" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-3">
              <span className="text-xs font-bold text-orange-600 tracking-widest uppercase">KATALOG DIGITAL</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
                Pilihan Genteng Kualitas Super
              </h2>
              <p className="text-slate-600 max-w-xl">
                Temukan variasi tipe genteng tanah liat yang sesuai dengan rancangan arsitektur dan anggaran pembangunan rumah Anda.
              </p>
            </div>
            
            <button 
              onClick={() => scrollToSection('calculator')}
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-orange-50 text-orange-700 font-bold hover:bg-orange-100 transition-all border border-orange-100 text-sm cursor-pointer"
            >
              Mulai Kalkulasi Kebutuhan
              <ChevronRight className="w-4 h-4 ml-1.5" />
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <div 
                key={product.id}
                className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
              >
                {/* Product Image Panel */}
                <div className="w-full aspect-[4/3] bg-slate-100 rounded-2xl mb-4 overflow-hidden relative shrink-0">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                  <div className="absolute top-3 left-3 flex space-x-1">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wide text-white shadow-sm ${
                      product.id === 'mantili' ? 'bg-amber-500' : product.id === 'magase' ? 'bg-blue-600' : 'bg-emerald-600'
                    }`}>
                      {product.tag}
                    </span>
                  </div>
                </div>

                {/* Card Info */}
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 font-display group-hover:text-orange-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {product.description}
                    </p>

                    {/* Features list */}
                    <div className="border-t border-slate-100 pt-3 space-y-1.5">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Keunggulan Utama:</span>
                      {product.features.map((feature, i) => (
                        <div key={i} className="flex items-center text-xs text-slate-700 space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="font-medium text-slate-600">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price and Density Specs Row */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <span className="text-orange-600 font-bold text-sm">{product.priceText}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{product.densityText}</span>
                    </div>
                  </div>

                  {/* Actions inside product card */}
                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    <a 
                      href={getProductWaUrl(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition-all duration-200 shadow-md shadow-orange-600/10 cursor-pointer"
                      id={`catalog-wa-${product.id}`}
                    >
                      <MessageSquare className="w-4 h-4 mr-2 shrink-0" />
                      Tanya Stok via WhatsApp
                    </a>
                    
                    <button
                      onClick={() => {
                        setSelectedGentengId(product.id);
                        scrollToSection('calculator');
                      }}
                      className="flex items-center justify-center w-full py-2.5 px-4 text-slate-600 hover:text-orange-600 hover:bg-slate-100/50 font-bold text-xs transition-all cursor-pointer bg-slate-50 border border-slate-200 rounded-lg"
                    >
                      Gunakan di Kalkulator Atap
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Notice Banner */}
          <div className="mt-12 bg-orange-50 border border-orange-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start space-x-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0 mx-auto sm:mx-0">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-slate-900 text-sm">Butuh Sampel Fisik Genteng?</span>
                <span className="block text-xs text-slate-500">Kami bisa menunjukkan sampel fisik jika Anda ingin melihat langsung kualitas bahan produksi kami.</span>
              </div>
            </div>
            <a 
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-white text-orange-700 border border-orange-200 font-bold text-xs rounded-xl shadow-sm hover:bg-orange-100/50 transition-colors shrink-0"
              id="catalog-request-sample"
            >
              Minta Sampel Via WA
            </a>
          </div>

        </div>
      </section>

      {/* Interactive Tile Calculator Section */}
      <section id="calculator" className="py-20 bg-white relative overflow-hidden">
        {/* Soft Background Accent Elements */}
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-orange-100/30 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
        <div className="absolute top-12 right-0 w-72 h-72 bg-amber-100/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          <div className="text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              Sistem Estimasi Presisi
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
              Kalkulator Kebutuhan Genteng
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto text-sm">
              Gunakan formulir interaktif di bawah untuk menghitung perkiraan kebutuhan genteng bersih beserta cadangan kerusakan secara instan.
            </p>
          </div>

          {/* Calculator Card Container */}
          <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-10 shadow-xl shadow-slate-100">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              
              {/* Input Panel */}
              <div className="space-y-6">
                <div>
                  <label htmlFor="genteng-select" className="block text-sm font-bold text-slate-700 mb-2">
                    1. Pilih Jenis Genteng
                  </label>
                  <div className="relative">
                    <select
                      id="genteng-select"
                      value={selectedGentengId}
                      onChange={(e) => setSelectedGentengId(e.target.value)}
                      className="w-full pl-4 pr-10 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all appearance-none cursor-pointer"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.pcsPerSqm} pcs/m²)
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="luas-input" className="block text-sm font-bold text-slate-700 mb-2">
                    2. Masukkan Luas Atap Rumah (m²)
                  </label>
                  <div className="relative rounded-xl shadow-sm">
                    <input
                      type="number"
                      id="luas-input"
                      value={luasAtap}
                      onChange={handleLuasChange}
                      placeholder="Contoh: 120"
                      min="1"
                      className="w-full pl-4 pr-16 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <span className="text-sm font-bold text-slate-400">m²</span>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-400 leading-normal">
                    *Tip: Untuk luas atap miring, Anda bisa menghitung (panjang x lebar atap) / cosinus sudut kemiringan atap.
                  </p>
                </div>

                {/* Dynamic Density Specs Info */}
                {calcActiveProduct && (
                  <div className="p-4 rounded-xl bg-orange-50/50 border border-orange-100 flex items-start space-x-3">
                    <Info className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" />
                    <div className="text-xs text-slate-600 leading-relaxed">
                      <span className="font-bold text-slate-800 block mb-0.5">{calcActiveProduct.name}</span>
                      Satu meter persegi membutuhkan sekitar <span className="font-bold text-orange-700">{calcActiveProduct.pcsPerSqm} lembar</span> genteng. Kami merekomendasikan penambahan cadangan 5% untuk menutupi resiko pecah saat pemasangan atau pengiriman.
                    </div>
                  </div>
                )}
              </div>

              {/* Display Result Panel */}
              <div className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full space-y-6">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Estimasi Hasil</h3>
                  
                  <AnimatePresence mode="wait">
                    {cleanRequirement && safetyRecommendation ? (
                      <motion.div
                        key="results"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-6"
                      >
                        {/* Natural Tones styling for results */}
                        <div className="p-5 bg-orange-50 border border-orange-100 rounded-2xl space-y-4">
                          <div className="flex justify-between items-center pb-3 border-b border-orange-100/60">
                            <span className="text-xs font-bold text-orange-800">Kebutuhan Bersih Pas:</span>
                            <span className="text-base font-extrabold text-orange-900">{cleanRequirement.toLocaleString('id-ID')} Pcs</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-orange-800">Rekomendasi (+5% Cadangan):</span>
                            <span className="text-2xl font-black text-orange-600">{safetyRecommendation.toLocaleString('id-ID')} Pcs</span>
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal text-center">
                          *Sudah termasuk cadangan aman sebanyak {Math.ceil(cleanRequirement * 0.05)} lembar genteng untuk mengantisipasi resiko retak/patah.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="placeholder"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-10 text-center flex flex-col items-center justify-center text-slate-400 space-y-3"
                      >
                        <Calculator className="w-10 h-10 text-slate-300 stroke-[1.5]" />
                        <div className="text-xs max-w-[200px] leading-relaxed">
                          Masukkan luas atap rumah Anda di samping untuk melihat estimasi jumlah genteng.
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* CTA Action in results */}
                <div>
                  {cleanRequirement && safetyRecommendation ? (
                    <a
                      href={getCalculatorWaUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-all duration-200 shadow-md shadow-emerald-600/10 cursor-pointer"
                      id="calc-wa-btn"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Pesan {safetyRecommendation.toLocaleString('id-ID')} Pcs via WA
                    </a>
                  ) : (
                    <a
                      href={generalWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-4 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-600 font-bold text-sm transition-colors cursor-pointer"
                      id="calc-wa-general"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Konsultasikan via WhatsApp
                    </a>
                  )}
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Direct Contact & Location Map Section */}
      <section id="location" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Factory Address and Contact details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold text-orange-600 tracking-widest uppercase">KONTAK & LOKASI PABRIK</span>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight font-display">
                  Kunjungi Pabrik Kami Secara Langsung
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Kami membuka pintu lebar-lebar bagi Anda yang ingin berkunjung untuk mengecek langsung proses pembuatan genteng, melihat ketersediaan stok, atau melakukan transaksi pembayaran di tempat.
                </p>
              </div>

              {/* Direct Address Cards */}
              <div className="space-y-4">
                
                {/* Physical Location Detail */}
                <div className="p-5 bg-white border border-slate-200/60 rounded-2xl flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="block font-bold text-slate-900 text-sm">Alamat Lengkap Pabrik</span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Jl. Mangga RT 24 / RW 04, Desa Winong (Gulun), Maospati, Magetan, Jawa Timur
                    </p>
                    <a 
                      href="https://maps.google.com/?q=Desa+Winong+Maospati+Magetan" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs font-bold text-orange-600 hover:text-orange-700 mt-2.5"
                    >
                      Buka di Google Maps
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  </div>
                </div>

                {/* Telephone Detail */}
                <div className="p-5 bg-white border border-slate-200/60 rounded-2xl flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="block font-bold text-slate-900 text-sm">Kontak Telepon / WhatsApp</span>
                    <p className="text-xs text-slate-600 leading-normal">
                      +62 858-5283-6180 (UD. Genteng Mas Winong)
                    </p>
                    <a 
                      href={generalWaUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs font-bold text-orange-600 hover:text-orange-700 mt-2.5"
                    >
                      Kirim Pesan WhatsApp Langsung
                      <ChevronRight className="w-3 h-3 ml-0.5" />
                    </a>
                  </div>
                </div>

                {/* Operational Hour */}
                <div className="p-5 bg-white border border-slate-200/60 rounded-2xl flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="block font-bold text-slate-900 text-sm">Jam Operasional Pabrik</span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Senin - Minggu: 07:00 - 17:00 WIB<br />
                      Menerima pertanyaan & konsultasi via WhatsApp 24 Jam.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Google Map Embedded Screen */}
            <div className="lg:col-span-7 h-full min-h-[400px] relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-orange-600/10 to-amber-500/10 rounded-3xl blur-lg"></div>
              <div className="relative w-full h-[450px] bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg">
                {/* Embed an actual, helpful descriptive visual or interactive map showing location */}
                {/* Standard Google Map IFrame for Maospati Winong Gulun area */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15814.184288075677!2d111.42851949168923!3d-7.624240728956976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e799580fc1f3499%3A0xa1ea14115c54fa2f!2sWinong%2C%20Maospati%2C%20Magetan%20Regency%2C%20East%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Peta Lokasi Winong Maospati"
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Floating WhatsApp Quick Action Button */}
      <a 
        href={generalWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 bg-emerald-600 text-white rounded-full shadow-2xl hover:bg-emerald-700 transition-all duration-300 flex items-center justify-center hover:scale-110 active:scale-95 group"
        id="floating-whatsapp-action"
        aria-label="Contact WhatsApp"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 ease-out text-sm font-bold whitespace-nowrap">
          Konsultasi WhatsApp
        </span>
      </a>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-auto border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
            {/* Brand details */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-2.5 text-white">
                <Warehouse className="w-6 h-6 text-orange-500" />
                <span className="text-lg font-bold font-display">UD. Genteng Mas Winong</span>
              </div>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Produsen tangan pertama genteng super lempung berkualitas di Winong, Maospati, Magetan. Berpengalaman melayani kebutuhan atap kuat, presisi, tahan bocor dan bergaransi selama bertahun-tahun.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <span className="block text-xs font-bold text-white uppercase tracking-wider">Navigasi Cepat</span>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => scrollToSection('hero')} className="hover:text-white transition-colors">
                    Beranda
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">
                    Keunggulan Kami
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('catalog')} className="hover:text-white transition-colors">
                    Katalog Produk
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('calculator')} className="hover:text-white transition-colors">
                    Kalkulator Atap
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('location')} className="hover:text-white transition-colors">
                    Lokasi Pabrik
                  </button>
                </li>
              </ul>
            </div>

            {/* Location Specs */}
            <div className="md:col-span-4 space-y-3 text-xs">
              <span className="block text-xs font-bold text-white uppercase tracking-wider">Lokasi Produksi</span>
              <p className="leading-relaxed">
                Desa Winong RT 24 / RW 04 (Dekat Gulun), Kecamatan Maospati, Kabupaten Magetan, Jawa Timur, Indonesia.
              </p>
              <div className="pt-2">
                <span className="block text-[10px] text-slate-500 font-bold uppercase mb-1">Hubungi Langsung:</span>
                <span className="font-bold text-white text-sm">+62 858-5283-6180</span>
              </div>
            </div>

          </div>

          {/* Copyright banner */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>
              &copy; {new Date().getFullYear()} UD. Genteng Mas Winong. Hak Cipta Dilindungi Undang-Undang.
            </p>
            <p className="text-slate-600">
              Pengrajin Tangan Pertama &bull; Winong, Maospati
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
