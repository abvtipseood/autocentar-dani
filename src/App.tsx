/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Phone, MapPin, Wrench, Clock, Star, Droplets, Menu, X, ChevronRight, ShieldCheck, Car, AlertTriangle, Camera, Truck } from 'lucide-react';
import { useState, useEffect } from 'react';

const PHONE_NUMBER = "0878 103 077";
const PHONE_HREF = "tel:+359878103077";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-zinc-950 border-b border-zinc-800 py-4">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-br from-rose-600 to-red-500 text-white p-2 rounded-lg group-hover:bg-rose-500 transition-colors">
            <Car size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold leading-none tracking-tight text-white">Автоцентър <span className="text-rose-500">Дани</span></h1>
            <p className="text-[10px] text-zinc-400 uppercase tracking-wider font-medium mt-1">Ихтиман & Региона</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Услуги</a>
          <a href="#benefits" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Предимства</a>
          <a href="#gallery" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Галерия</a>
          <a href="#contact" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Контакти</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a href={PHONE_HREF} className="flex items-center gap-2 text-white font-bold hover:text-rose-400 transition-colors">
            <Phone size={18} className="text-rose-500" />
            {PHONE_NUMBER}
          </a>
          <a href={PHONE_HREF} className="bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:shadow-[0_0_25px_rgba(225,29,72,0.5)] flex items-center gap-2">
            <AlertTriangle size={16} />
            Спешен сервиз
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-zinc-300 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-zinc-900 border-b border-zinc-800 absolute top-full left-0 right-0 overflow-hidden"
        >
          <div className="flex flex-col p-4 gap-4">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-300 hover:text-white py-2 border-b border-zinc-800">Услуги</a>
            <a href="#benefits" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-300 hover:text-white py-2 border-b border-zinc-800">Предимства</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-300 hover:text-white py-2 border-b border-zinc-800">Галерия</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-zinc-300 hover:text-white py-2 border-b border-zinc-800">Контакти</a>
            <a href={PHONE_HREF} className="flex items-center justify-center gap-2 bg-gradient-to-r from-rose-600 to-red-500 text-white px-5 py-3 rounded-lg font-bold text-lg mt-2">
              <Phone size={20} />
              Обади се сега
            </a>
          </div>
        </motion.div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[80vh] md:min-h-[90vh] flex items-center pt-32 pb-12 md:pb-0 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504222490345-c075b6008014?q=80&w=2070&auto=format&fit=crop" 
          alt="Смяна на гуми" 
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
              Денонощен мобилен сервиз
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
              Бърза смяна на гуми в Ихтиман и региона – <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-red-500">дори на място!</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed">
              Закъсали сте на пътя? Ние сме вашият надежден партньор. Мобилен сервиз за гуми, автомивка и денонощна пътна помощ. Реакция до минути в радиус от 50 км.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a href={PHONE_HREF} className="bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-[0_0_30px_rgba(225,29,72,0.4)] hover:shadow-[0_0_40px_rgba(225,29,72,0.6)] flex items-center justify-center gap-3 group">
                <Phone size={22} className="group-hover:animate-bounce" />
                Обади се сега
              </a>
              <a href="#services" className="bg-zinc-800/80 hover:bg-zinc-700 backdrop-blur-sm border border-zinc-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                Виж услугите
                <ChevronRight size={20} />
              </a>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-12 pb-4 flex flex-wrap items-center gap-6 text-sm text-zinc-400 font-medium">
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-rose-500" />
                <span>Бърза реакция</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-rose-500" />
                <span>До 50 км радиус</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const benefits = [
    { icon: <Clock size={32} />, title: "Бърза реакция", desc: "Пристигаме максимално бързо при спешни случаи на пътя." },
    { icon: <MapPin size={32} />, title: "Обслужване на място", desc: "Мобилен сервиз, който идва директно при вашия автомобил." },
    { icon: <Wrench size={32} />, title: "Професионално оборудване", desc: "Разполагаме с модерна техника за качествен ремонт и баланс." },
    { icon: <Star size={32} />, title: "Коректно обслужване", desc: "Прозрачни цени и честно отношение към всеки клиент." },
    { icon: <Droplets size={32} />, title: "Автомивка на място", desc: "Цялостно почистване на автомобила във физическия ни обект." },
    { icon: <Truck size={32} />, title: "Пътна помощ 24/7", desc: "Денонощно репатриране и транспорт на автомобили до сервиз." },
  ];

  return (
    <section id="benefits" className="py-12 md:py-20 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-bold mb-6">Защо да изберете нас?</motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-400 text-lg">Ние разбираме колко е важно автомобилът ви да е в движение. Предлагаме безкомпромисно качество и бързина.</motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              className={`bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl hover:bg-zinc-900 transition-colors group ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="bg-zinc-800 w-16 h-16 rounded-xl flex items-center justify-center text-rose-500 mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-rose-500/10">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{benefit.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      title: "Смяна и ремонт на гуми",
      desc: "Бърза и надеждна смяна на гуми, прецизен компютърен баланс и качествен ремонт на спукани гуми с професионални машини във физическия ни сервиз.",
      image: "https://i.ibb.co/gLRQ84jb/image.png",
      features: ["Монтаж и демонтаж", "Компютърен баланс", "Вулканизация и лепене", "Проверка на налягане"]
    },
    {
      title: "Мобилен сервиз за гуми",
      desc: "Аварийна смяна и ремонт на гуми директно на пътя. Покриваме град Ихтиман и радиус от 50 км. Идваме при вас до минути, за да продължите пътя си безопасно.",
      image: "https://i.ibb.co/mrjgJ1wN/viber-2026-03-24-19-27-05-358.jpg",
      features: ["Реакция до минути", "Обслужване на магистрала Тракия", "Напълно оборудван бус", "Смяна на резервна гума"],
      highlight: true
    },
    {
      title: "Автомивка",
      desc: "Цялостно външно измиване и вътрешно почистване на вашия автомобил с висококачествени препарати, щадящи боята и интериора.",
      image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=2069&auto=format&fit=crop",
      features: ["Външно безконтактно измиване", "Вътрешно прахосмучене", "Почистване на стъкла", "Подхранване на табло и гуми"]
    },
    {
      title: "Пътна помощ",
      desc: "Денонощна пътна помощ за леки и лекотоварни автомобили. Транспортиране до сервиз или адрес при повреда, катастрофа или друг проблем на пътя.",
      image: "https://i.ibb.co/Vpcwj6rg/viber-2026-03-24-19-27-05-549.jpg",
      features: ["Денонощно обслужване 24/7", "Транспорт до сервиз", "Репатриране на автомобили", "Подаване на ток"]
    },
    {
      title: "Пране на килими и мека мебел",
      desc: "Професионално пране и освежаване на килими, дивани, фотьойли и матраци с екстракторни машини и щадящи препарати за дълбоко почистване.",
      image: "https://i.ibb.co/YF87PDpD/image.png",
      features: ["Дълбоко екстракторно пране", "Премахване на петна и миризми", "Щадящи препарати", "Освежаване на цветове и тъкани"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-zinc-900 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-bold mb-6">Нашите Услуги</motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-400 text-lg">Всичко необходимо за вашите гуми и чистотата на автомобила ви на едно място.</motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              className={`flex flex-col bg-zinc-950 rounded-3xl overflow-hidden border ${service.highlight ? 'border-rose-500/50 shadow-[0_0_30px_rgba(225,29,72,0.15)] relative' : 'border-zinc-800'}`}
            >
              {service.highlight && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-rose-600 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10 uppercase tracking-wider">
                  Най-търсено
                </div>
              )}
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent z-10"></div>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-zinc-400 mb-8 flex-1 leading-relaxed">{service.desc}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <ShieldCheck size={20} className="text-rose-500 shrink-0 mt-0.5" />
                      <span className="text-zinc-300 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href={PHONE_HREF} className={`w-full py-4 rounded-xl font-bold text-center transition-colors flex items-center justify-center gap-2 ${service.highlight ? 'bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white' : 'bg-zinc-800 hover:bg-zinc-700 text-white'}`}>
                  <Phone size={18} />
                  Запази час
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="gallery" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-bold mb-6">В действие</motion.h2>
          <motion.p variants={fadeInUp} className="text-zinc-400 text-lg">Вижте как се справяме с предизвикателствата на пътя и се грижим за чистотата на вашия автомобил.</motion.p>
        </motion.div>

        <div className="space-y-24">
          {/* Mobile Service Section */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative bg-zinc-900 border-2 border-zinc-800 rounded-3xl aspect-[4/3] flex flex-col items-center justify-center text-zinc-500 overflow-hidden group">
                <img 
                  src="https://i.ibb.co/CpD4PN5P/viber-2026-03-24-19-10-40-335.jpg" 
                  alt="Мобилен сервиз в действие" 
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300"
                  onLoad={(e) => e.currentTarget.classList.remove('opacity-0')}
                />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-semibold mb-6">
                На пътя
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white">Смяна на гума в реални условия</h3>
              <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                Нашият мобилен екип е оборудван с всичко необходимо за бърза и безопасна смяна на гуми, независимо къде се намирате. Справяме се с всякакви ситуации директно на пътя, за да продължите пътуването си без излишно забавяне.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-zinc-300"><ShieldCheck size={20} className="text-rose-500" /> Професионални крикове и инструменти</li>
                <li className="flex items-center gap-3 text-zinc-300"><ShieldCheck size={20} className="text-rose-500" /> Обезопасяване на мястото</li>
                <li className="flex items-center gap-3 text-zinc-300"><ShieldCheck size={20} className="text-rose-500" /> Бързина и ефективност</li>
              </ul>
            </motion.div>
          </div>

          {/* Roadside Assistance Section */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative bg-zinc-900 border-2 border-zinc-800 rounded-3xl aspect-[4/3] flex flex-col items-center justify-center text-zinc-500 overflow-hidden group">
                <img 
                  src="https://i.ibb.co/fGCD782k/viber-2026-03-24-19-11-38-874.jpg" 
                  alt="Пътна помощ в действие" 
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300"
                  onLoad={(e) => e.currentTarget.classList.remove('opacity-0')}
                />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold mb-6">
                Денонощно
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white">Надеждна пътна помощ 24/7</h3>
              <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                Когато автомобилът ви откаже, ние сме насреща. Предлагаме бързо и сигурно репатриране на леки и лекотоварни автомобили до наш сервиз или избран от вас адрес по всяко време на денонощието.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-zinc-300"><ShieldCheck size={20} className="text-orange-500" /> Реакция по всяко време</li>
                <li className="flex items-center gap-3 text-zinc-300"><ShieldCheck size={20} className="text-orange-500" /> Сигурно транспортиране</li>
                <li className="flex items-center gap-3 text-zinc-300"><ShieldCheck size={20} className="text-orange-500" /> Изваждане от канавки и преспи</li>
              </ul>
            </motion.div>
          </div>

          {/* Car Wash Section */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2"
            >
              <div className="relative bg-zinc-900 border-2 border-zinc-800 rounded-3xl aspect-[4/3] flex flex-col items-center justify-center text-zinc-500 overflow-hidden group">
                <img 
                  src="https://i.ibb.co/9HXn3gY9/viber-2026-03-24-19-08-00-108.jpg" 
                  alt="Автомивка" 
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300"
                  onLoad={(e) => e.currentTarget.classList.remove('opacity-0')}
                />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-semibold mb-6">
                Детайлно почистване
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white">Безупречна чистота за вашия автомобил</h3>
              <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                Използваме само висококачествени препарати, които предпазват боята и възстановяват блясъка на автомобила ви. Внимание към всеки детайл – отвън и отвътре, за да се чувствате комфортно на пътя.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-zinc-300"><ShieldCheck size={20} className="text-blue-500" /> Безконтактно измиване</li>
                <li className="flex items-center gap-3 text-zinc-300"><ShieldCheck size={20} className="text-blue-500" /> Дълбоко почистване на интериора</li>
                <li className="flex items-center gap-3 text-zinc-300"><ShieldCheck size={20} className="text-blue-500" /> Защитни покрития</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-600 to-red-600"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1615906655593-ad0386982a0f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Закъсали сте на пътя? <br className="hidden md:block" />Не губете време!
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-rose-100 mb-10 max-w-2xl mx-auto font-medium">
            Нашият мобилен екип е в готовност да реагира веднага. Обадете се сега и ние ще дойдем при вас в рамките на минути.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={PHONE_HREF} className="w-full sm:w-auto bg-white text-rose-600 hover:bg-zinc-100 px-10 py-5 rounded-2xl font-extrabold text-xl transition-all shadow-xl flex items-center justify-center gap-3 group">
              <Phone size={24} className="group-hover:animate-bounce" />
              {PHONE_NUMBER}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-zinc-950 pt-20 pb-28 md:pb-10 border-t border-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="bg-gradient-to-br from-rose-600 to-red-500 text-white p-2 rounded-lg">
                <Car size={24} />
              </div>
              <div>
                <span className="text-2xl font-bold text-white">Автоцентър <span className="text-rose-500">Дани</span></span>
              </div>
            </a>
            <p className="text-zinc-400 max-w-md mb-8 leading-relaxed">
              Вашият доверен партньор за гуми и чистота на автомобила в Ихтиман и региона. Бързина, качество и коректност на едно място.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders if needed */}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Контакти</h4>
            <ul className="space-y-4">
              <li>
                <a href={PHONE_HREF} className="flex items-center gap-3 text-zinc-400 hover:text-rose-500 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </div>
                  <span className="font-medium text-white">{PHONE_NUMBER}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-zinc-400">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <span className="mt-2">гр. Ихтиман<br/>България</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Работно време</h4>
            <ul className="space-y-3 text-zinc-400">
              <li className="flex justify-between border-b border-zinc-800 pb-2">
                <span>Понеделник - Неделя</span>
                <span className="text-white font-medium">08:00 - 20:00</span>
              </li>
              <li className="flex justify-between pt-2">
                <span className="text-rose-500 font-medium">Мобилен сервиз / Пътна помощ</span>
                <span className="text-rose-500 font-bold">24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
            <p className="text-zinc-500 text-sm">
              &copy; {new Date().getFullYear()} Автоцентър Дани. Всички права запазени.
            </p>
            <p className="text-zinc-600 text-sm">
              Изработено от <a href="https://www.estudio.bg/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-rose-500 transition-colors">eStudio.bg</a>
            </p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-3 text-sm text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Политика за поверителност</a>
            <a href="#" className="hover:text-white transition-colors">Условия за ползване</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-rose-500 selection:text-white relative">
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <Services />
        <Showcase />
        <CTA />
      </main>
      <Footer />

      {/* Floating Phone Button for Mobile */}
      <motion.a 
        href={PHONE_HREF}
        className="md:hidden fixed bottom-6 right-6 z-50 bg-rose-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center"
        animate={{ 
          scale: [1, 1.1, 1],
          boxShadow: [
            "0px 0px 0px 0px rgba(225,29,72,0.7)",
            "0px 0px 0px 15px rgba(225,29,72,0)",
            "0px 0px 0px 0px rgba(225,29,72,0)"
          ]
        }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          repeatDelay: 3.5 
        }}
      >
        <Phone size={24} />
      </motion.a>
    </div>
  );
}
