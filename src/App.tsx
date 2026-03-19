/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Zap, 
  Users, 
  BookOpen, 
  Star, 
  ArrowRight, 
  AlertCircle, 
  Layout, 
  FileText, 
  HeartPulse,
  Mail,
  Lock,
  ChevronRight,
  ChevronDown,
  Phone,
  Dumbbell,
  Calendar,
  MapPin,
  Trophy,
  Handshake,
  Accessibility,
  GraduationCap,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
interface Testimonial {
  name: string;
  location: string;
  text: string;
  image: string;
}

interface Notification {
  id: number;
  message: string;
}

export default function App() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [timeLeft, setTimeLeft] = useState(1620); // 27 minutes in seconds
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showPrivacy, setShowPrivacy] = useState(false);

  // Timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Notification simulation logic
  useEffect(() => {
    const names = [
      'Erich', 'Juliana', 'Maria', 'Carlos', 'Ricardo', 'Ana', 'Paulo', 'Beatriz', 'Fernanda', 'Marcos',
      'Gustavo', 'Letícia', 'Rafael', 'Camila', 'Bruno', 'Aline', 'Thiago', 'Patrícia', 'Felipe', 'Vanessa',
      'André', 'Renata', 'Lucas', 'Larissa', 'Gabriel', 'Isabela', 'Daniel', 'Priscila', 'Marcelo', 'Tatiane',
      'Rodrigo', 'Mônica', 'Eduardo', 'Cláudia', 'Vinícius', 'Sueli', 'Sérgio', 'Cristiane', 'Alexandre', 'Eliana'
    ];
    const cities = [
      'Caetanópolis - MG', 'Taió - SC', 'Ponta Grossa - PR', 'Ibirama - SC', 'Passos - MG', 'Sobral - CE',
      'Caxias do Sul - RS', 'Franca - SP', 'Anápolis - GO', 'Caruaru - PE', 'Dourados - MS', 'Sinop - MT',
      'Ji-Paraná - RO', 'Santana - AP', 'Arapiraca - AL', 'Juazeiro - BA', 'Crato - CE', 'Linhares - ES',
      'Rio Verde - GO', 'Imperatriz - MA', 'Três Lagoas - MS', 'Rondonópolis - MT', 'Marabá - PA',
      'Campina Grande - PB', 'Parnaíba - PI', 'Maringá - PR', 'Macaé - RJ', 'Mossoró - RN',
      'Canoas - RS', 'Lages - SC', 'São José dos Campos - SP', 'Aracaju - SE', 'Palmas - TO',
      'Uberlândia - MG', 'Joinville - SC', 'Londrina - PR', 'Blumenau - SC', 'Juiz de Fora - MG',
      'Feira de Santana - BA', 'Vitória da Conquista - BA', 'Campinas - SP', 'Ribeirão Preto - SP'
    ];
    
    const interval = setInterval(() => {
      const name = names[Math.floor(Math.random() * names.length)];
      const city = cities[Math.floor(Math.random() * cities.length)];
      const minutes = Math.floor(Math.random() * 25) + 1;
      const id = Date.now();
      
      setNotifications([{ id, message: `${name} de ${city} comprou a ${minutes} minutos` }]);
      
      setTimeout(() => {
        setNotifications([]);
      }, 5000);
    }, 30000); // Exibe uma notificação a cada 30 segundos

    return () => clearInterval(interval);
  }, []);

  const testimonials: Testimonial[] = [
    { 
      name: "Fernanda", 
      location: "São Paulo/SP", 
      text: "Minhas aulas mudaram da água para o vinho. Não perco mais horas planejando e os alunos estão amando as novas dinâmicas!",
      image: "https://picsum.photos/seed/fernanda/100/100"
    },
    { 
      name: "Marcos", 
      location: "Belo Horizonte/MG", 
      text: "Material excelente e muito organizado. As atividades para espaço reduzido me salvaram nos dias de chuva.",
      image: "https://picsum.photos/seed/marcos/100/100"
    },
    { 
      name: "Juliana", 
      location: "PONTA GROSSA/PR", 
      text: "Sou professora iniciante e estava muito insegura. Esse material me deu a confiança que eu precisava para encarar a turma.",
      image: "https://picsum.photos/seed/juliana/100/100"
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-500 selection:text-white">
      
      {/* Sticky Top Bar - Scarcity */}
      <div className="sticky top-0 z-50 bg-red-600 border-b border-red-700/30 text-white py-2 px-4 text-center text-sm font-medium">
        <p className="flex items-center justify-center gap-2">
          <Clock size={16} className="animate-pulse" />
          OFERTA POR TEMPO LIMITADO <span className="font-bold text-yellow-400 ml-1">{formatTime(timeLeft)}</span>
        </p>
      </div>

      {/* Hero Section */}
      <header className="relative bg-white text-slate-900 pt-0 pb-8 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full mb-10"
        >
          <img 
            src="https://i.ibb.co/VcJyc8Zv/Benner-LP.png" 
            alt="Banner AtivaPro" 
            className="w-full h-auto"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_#3b82f622,_transparent)]"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* VSL Container */}
            <div className="max-w-[350px] mx-auto mb-10 aspect-[9/16] bg-blue-950 rounded-2xl border-4 border-white shadow-2xl relative overflow-hidden">
              <iframe 
                src="https://streamable.com/e/fuxs1h?autoplay=0" 
                frameBorder="0" 
                width="100%" 
                height="100%" 
                allowFullScreen 
                className="absolute inset-0 w-full h-full"
              ></iframe>
            </div>
            
            <a 
              href="https://info-ltda.pay.yampi.com.br/r/GOMLVHPDM2" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-brand-green hover:bg-brand-green-hover text-white font-bold py-5 px-10 rounded-xl text-xl transition-all transform hover:scale-105 shadow-xl shadow-brand-green/20 group uppercase"
            >
              Liberar meu acesso
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-400 max-w-md mx-auto">
              <span className="flex items-center gap-1"><ShieldCheck size={16} /> Pagamento 100% Seguro</span>
              <span className="flex items-center gap-1"><Zap size={16} /> Acesso Instantâneo</span>
              <span className="flex items-center gap-1"><Users size={16} /> +5.000 Professores</span>
              <span className="flex items-center gap-1"><Lock size={16} /> Garantia de 7 dias</span>
            </div>
          </motion.div>
        </div>
      </header>

      <div className="w-full h-px bg-slate-100 max-w-4xl mx-auto"></div>

      {/* What you will receive Section */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">O que você vai receber</h2>
            <p className="text-slate-500">Um guia completo e organizado para transformar suas aulas</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Dumbbell size={24} />, title: <span className="text-blue-500">+500 Atividades</span>, desc: "O maior acervo de atividades do Brasil na palma da sua mão." },
              { icon: <Calendar size={24} />, title: "Separadas por faixa etária", desc: "Conteúdo organizado para facilitar sua busca e aplicação." },
              { icon: <MapPin size={24} />, title: "Quadra, sala e espaço reduzido", desc: "Nunca mais fique sem aula por falta de espaço ou chuva." },
              { icon: <Trophy size={24} />, title: "Jogos cooperativos e competitivos", desc: "Equilíbrio perfeito para o desenvolvimento dos alunos." },
              { icon: <Handshake size={24} />, title: "Dinâmicas de integração", desc: "Ferramentas para melhorar o clima e a união da turma." },
              { icon: <Accessibility size={24} />, title: "Esportes adaptados", desc: "Inclusão real para todos os perfis de alunos." },
              { icon: <GraduationCap size={24} />, title: "Atividades do Fundamental ao Médio", desc: "Conteúdo completo para todas as etapas da vida escolar." }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 p-5 rounded-xl border border-blue-100 bg-blue-50/50">
                <div className="text-blue-600 shrink-0">{item.icon}</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <div className="w-full h-px bg-slate-100 max-w-4xl mx-auto"></div>
      <section id="checkout" className="pb-12 pt-12 px-6 bg-blue-50/30 text-slate-900">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white text-slate-900 rounded-[2rem] overflow-hidden shadow-2xl">
            <div className="bg-red-600 text-white py-3 text-center font-bold uppercase tracking-widest text-xs">
              Oferta Especial de Lançamento
            </div>
            
            <div className="p-6 md:p-10 text-center">
              <h3 className="text-2xl font-bold mb-2 tracking-tight text-blue-500">+500 Atividades para professores de educação física</h3>
              <p className="text-slate-500 mb-6 text-sm">Acesso imediato ao material completo</p>
              
              <div className="flex flex-row items-center justify-center gap-4 md:gap-12 mb-10 max-w-2xl mx-auto">
                <div className="flex-1 flex justify-end">
                  <img 
                    src="https://i.ibb.co/prfNZCZy/Logo-do-produto.png" 
                    alt="Logo AtivaPro" 
                    className="h-32 md:h-52 w-auto drop-shadow-2xl object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 flex flex-col items-start text-left">
                  <span className="text-slate-400 line-through text-base md:text-xl">De R$ 27,90</span>
                  <div className="flex flex-col items-start">
                    <span className="text-lg md:text-2xl font-bold text-slate-700 -mb-2 md:-mb-4 z-10">Por apenas R$</span>
                    <span className="text-6xl md:text-9xl font-black text-blue-600 tracking-tighter leading-none">10,00</span>
                  </div>
                  <span className="bg-green-100 text-green-700 px-3 md:px-5 py-1 rounded-full text-[10px] md:text-sm font-bold mt-3 md:mt-6 whitespace-nowrap">
                    ECONOMIA DE 64%
                  </span>
                </div>
              </div>
              


              {/* Compact Bonus Block */}
              <div className="bg-yellow-50 border-2 border-dashed border-yellow-200 rounded-2xl p-5 mb-6 text-left">
                <h4 className="font-bold text-yellow-800 mb-3 flex items-center gap-2 text-[10px] uppercase tracking-wider">
                  <Star size={14} fill="currentColor" /> Bônus Inclusos (Somente Hoje)
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "+200 Dinâmicas",
                    "Guia Prep. de Aula",
                    "Modelo Planejamento",
                    "Checklist Aula Perfeita"
                  ].map((bonus, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[10px] font-medium text-yellow-900">
                      <div className="w-1 h-1 bg-yellow-400 rounded-full"></div>
                      {bonus}
                    </div>
                  ))}
                </div>
              </div>



              <a 
                href="https://info-ltda.pay.yampi.com.br/r/GOMLVHPDM2"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-brand-green hover:bg-brand-green-hover text-white text-center font-black py-4 rounded-xl text-xl transition-all transform hover:scale-[1.01] shadow-xl shadow-brand-green/30 mb-4 uppercase tracking-tight"
              >
                Liberar meu acesso
              </a>
              
              <div className="flex flex-col items-center mt-12 pb-6">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-3">Formas de pagamento</p>
                <img 
                  src="https://i.ibb.co/4RVbhY7F/Logo-pix.png" 
                  alt="Formas de Pagamento" 
                  className="h-8 md:h-10 w-auto opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>





      {/* Social Proof Section */}
      <div className="w-full h-px bg-slate-100 max-w-4xl mx-auto"></div>
      <section className="py-12 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Quem já usa, aprova!</h2>
            <div className="flex justify-center gap-1 text-yellow-400 mb-2">
              {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <p className="text-slate-500">Mais de 5.000 professores transformados</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-blue-100 italic text-slate-700 relative">
                <div className="flex gap-0.5 text-yellow-400 mb-3 not-italic">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="mb-6 leading-relaxed">"{t.text}"</p>
                <div className="not-italic flex items-center gap-3">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <p className="font-bold text-slate-900 leading-tight">{t.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </section>

      {/* Guarantee Section */}
      <div className="w-full h-px bg-slate-100 max-w-4xl mx-auto"></div>
      <section className="py-12 px-6 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="shrink-0">
            <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center border-4 border-blue-100">
              <ShieldCheck size={50} className="text-blue-600" />
            </div>
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-3">Garantia Incondicional de 7 Dias</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Fique tranquilo! Se por qualquer motivo você achar que o material não é para você, basta nos enviar um e-mail em até 7 dias e devolveremos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo nosso.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-bold text-slate-900">
              <span className="flex items-center gap-1"><Lock size={14} className="text-green-600" /> Pagamento 100% Seguro</span>
              <span className="flex items-center gap-1"><Zap size={14} className="text-blue-600" /> Acesso Imediato</span>
              <span className="flex items-center gap-1"><Lock size={14} className="text-blue-600" /> Garantia de 7 dias</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div className="w-full h-px bg-slate-100 max-w-4xl mx-auto"></div>
      <section className="py-10 px-6 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl font-bold text-center mb-6">Dúvidas Frequentes</h2>
          <div className="space-y-2">
            {[
              { q: "Como recebo o material?", a: "O acesso é imediato no seu e-mail após a confirmação do pagamento." },
              { q: "O pagamento é seguro?", a: "Sim, utilizamos criptografia de ponta a ponta para garantir sua segurança total." },
              { q: "Serve para qual idade?", a: "As atividades são planejadas para alunos do Ensino Fundamental e Médio." },
              { q: "Tem suporte?", a: "Sim, oferecemos suporte via e-mail e WhatsApp para qualquer dúvida sobre o material." }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-blue-100 overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-blue-50 transition-colors"
                >
                  <span className="font-bold text-slate-900 text-sm">{faq.q}</span>
                  <ChevronDown 
                    size={16} 
                    className={`text-blue-400 transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`} 
                  />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-4 pb-4 text-xs text-slate-600 border-t border-slate-50 pt-2">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="w-full h-px bg-slate-100 max-w-4xl mx-auto"></div>
      <footer className="bg-white py-6 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center md:items-end text-center md:text-right gap-6">
            <div className="w-full">
              <h4 className="font-bold text-slate-900 mb-3">Suporte ao Aluno</h4>
              <div className="flex flex-col items-center md:items-end gap-2">
                <a 
                  href="https://wa.me/5535998220791" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-blue-600 hover:underline flex items-center gap-2"
                >
                  <Phone size={16} /> 35 998220791
                </a>
                <a href="mailto:SuporteAtivaPro@gmail.com" className="text-blue-600 hover:underline flex items-center gap-2">
                  <Mail size={16} /> SuporteAtivaPro@gmail.com
                </a>
                
                <div className="text-slate-400 text-[10px] mt-4 max-w-sm">
                  <span className="font-bold block mb-1">AtivaPro Educação</span>
                  Ajudando professores de Educação Física a terem mais tempo livre e aulas mais dinâmicas através de materiais pedagógicos de alta qualidade.
                </div>

                <div className="text-slate-400 text-[10px] mt-2">
                  CNPJ: 23.574.555/0001-42
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-6 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 uppercase tracking-widest">
            <div className="flex gap-6">
              <button onClick={() => setShowPrivacy(true)} className="hover:text-slate-900 transition-colors uppercase">Política de Privacidade</button>
              <button onClick={() => setShowPrivacy(true)} className="hover:text-slate-900 transition-colors uppercase">Termos de Uso</button>
            </div>
            <p>© 2026 AtivaPro Educação - Todos os direitos reservados</p>
          </div>
          
          <div className="mt-6 text-[10px] text-slate-400 text-center max-w-2xl mx-auto leading-tight">
            AVISO: Este produto é um material digital. O acesso é enviado por e-mail imediatamente após a confirmação do pagamento. Os resultados podem variar de acordo com a aplicação individual de cada profissional.
          </div>
          <div className="mt-6 text-center text-[10px] text-slate-300 flex items-center justify-center gap-1">
            🛡️ Política de privacidade
          </div>
        </div>
        {/* Space for sticky button */}
        <div className="h-24 md:h-28"></div>
      </footer>

      {/* Privacy Modal */}
      <AnimatePresence>
        {showPrivacy && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPrivacy(false)}
              className="absolute inset-0 bg-blue-950/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-2xl max-h-[80vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-4 border-b border-blue-100 flex items-center justify-between bg-white sticky top-0 z-10">
                <h3 className="font-bold text-blue-900">Política de Privacidade e Termos</h3>
                <button 
                  onClick={() => setShowPrivacy(false)}
                  className="p-2 hover:bg-blue-50 rounded-full transition-colors text-slate-400 hover:text-blue-600"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 md:p-8 overflow-y-auto text-sm text-slate-600 leading-relaxed space-y-4">
                <h4 className="text-lg font-bold text-slate-900">Política Privacidade</h4>
                <p>A sua privacidade é importante para nós. É política do AtivaPro Educação respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site AtivaPro Educação, e outros sites que possuímos e operamos.</p>
                <p>Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.</p>
                <p>Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.</p>
                <p>Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.</p>
                <p>O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.</p>
                <p>Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados.</p>
                <p>O uso continuado de nosso site será considerado como aceitação de nossas práticas em torno de privacidade e informações pessoais. Se você tiver alguma dúvida sobre como lidamos com dados do usuário e informações pessoais, entre em contacto connosco.</p>
                
                <h4 className="text-lg font-bold text-slate-900 pt-4">Compromisso do Usuário</h4>
                <p>O usuário se compromete a fazer uso adequado dos conteúdos e da informação que o AtivaPro Educação oferece no site e com caráter enunciativo, mas não limitativo:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>A) Não se envolver em atividades que sejam ilegais ou contrárias à boa fé a à ordem pública;</li>
                  <li>B) Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, jogos de sorte ou azar, qualquer tipo de pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</li>
                  <li>C) Não causar danos aos sistemas físicos (hardwares) e lógicos (softwares) do AtivaPro Educação, de seus fornecedores ou terceiros, para introduzir ou disseminar vírus informáticos ou quaisquer outros sistemas de hardware ou software que sejam capazes de causar danos anteriormente mencionados.</li>
                </ul>
                
                <h4 className="text-lg font-bold text-slate-900 pt-4">Mais informações</h4>
                <p>Esperemos que esteja esclarecido e, como mencionado anteriormente, se houver algo que você não tem certeza se precisa ou não, geralmente é mais seguro deixar os cookies ativados, caso interaja com um dos recursos que você usa em nosso site.</p>
                <p className="text-xs text-slate-400 pt-6">Esta política é efetiva a partir de 28 February 2026 15:48</p>
              </div>
              <div className="p-4 border-t border-blue-100 bg-blue-50/30 flex justify-end">
                <button 
                  onClick={() => setShowPrivacy(false)}
                  className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Entendi
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Purchase Notifications */}
      <AnimatePresence>
        {notifications.map((notif) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -20, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="fixed top-20 left-4 z-[60] bg-white rounded-lg p-2 shadow-xl border border-blue-100 flex items-center gap-2 max-w-[200px]"
          >
            <div className="bg-blue-50 p-1.5 rounded-full text-blue-500 shrink-0">
              <Users size={14} />
            </div>
            <div>
              <p className="text-[10px] font-medium text-slate-800 leading-tight">{notif.message}</p>
              <p className="text-[8px] text-slate-400 mt-0.5 uppercase font-bold tracking-tighter">Compra verificada ✓</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-6 left-0 right-0 z-[50] px-4 pointer-events-none">
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="max-w-md mx-auto pointer-events-auto"
        >
          <a 
            href="https://info-ltda.pay.yampi.com.br/r/GOMLVHPDM2" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center bg-brand-green hover:bg-brand-green-hover text-white font-black py-4 px-8 rounded-full text-lg md:text-xl transition-all transform hover:scale-105 active:scale-95 shadow-[0_10px_40px_rgba(34,197,94,0.5)] uppercase w-full overflow-hidden text-center"
          >
            <span className="relative z-10 flex items-center gap-2">
              Liberar meu acesso <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <motion.div 
              animate={{ 
                x: ['-100%', '200%'],
              }}
              transition={{ 
                duration: 2.5, 
                repeat: Infinity, 
                ease: "linear",
                repeatDelay: 1
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12"
            />
          </a>
        </motion.div>
      </div>

    </div>
  );
}
