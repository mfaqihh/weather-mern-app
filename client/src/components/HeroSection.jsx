import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import SpotlightCard from './SpotlightCard';
import { Button } from "@/components/ui/button"; 
import { CloudRain, Zap, Globe2, ArrowRight, Map } from 'lucide-react'; 

const HeroSection = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.fromTo(titleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
      .fromTo(subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(ctaRef.current.children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.1 },
        '-=0.3'
      )
      .fromTo(cardsRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.15 },
        '-=0.2'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: 'Real-time Precision',
      description: 'Data cuaca ultra-akurat dengan latensi milidetik untuk lokasi manapun di bumi.'
    },
    {
      icon: <CloudRain className="w-8 h-8 text-cyan-400" />,
      title: 'Smart Forecasting',
      description: 'Prediksi berbasis AI untuk curah hujan, kelembaban, dan potensi badai 7 hari ke depan.'
    },
    {
      icon: <Map className="w-8 h-8 text-emerald-400" />,
      title: 'Interactive Radar',
      description: 'Peta visualisasi 3D yang memukau untuk memantau pergerakan awan dan suhu global.'
    }
  ];

  return (
    <div ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-20 overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        


        <h1 
          ref={subtitleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight leading-tight"
        >
          <span className="bg-linear-to-b from-white to-white/70 bg-clip-text text-transparent">
            Predict the
          </span>
          <br />
          <span className="bg-linear-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Unpredictable
          </span>
        </h1>

        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Platform cuaca cerdas yang menggabungkan data satelit global dengan <i>Machine Learning</i>. Akurat, cepat, dan didesain untuk Anda.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
          <Button 
            size="lg" 
            className="rounded-full px-8 h-12 bg-white text-black hover:bg-zinc-200 font-bold transition-all hover:scale-105 flex items-center gap-2"
          >
            Mulai Sekarang
            <ArrowRight className="w-4 h-4" />
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            className="rounded-full px-8 h-12 border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white transition-all flex items-center gap-2"
          >
            <Globe2 className="w-4 h-4" />
            Live Demo
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {features.map((feature, index) => (
            <div key={index} ref={el => cardsRef.current[index] = el}>
              <SpotlightCard 
                spotlightColor="rgba(56, 189, 248, 0.2)" 
                className="h-full border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 transition-colors"
              >
                <div className="mb-6 p-3 bg-zinc-800/50 w-fit rounded-lg border border-zinc-700/50">
                    {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default HeroSection;