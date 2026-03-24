import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  Calendar, 
  Users, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu, 
  X,
  MessageSquare,
  LayoutDashboard,
  CreditCard,
  Award
} from 'lucide-react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { cn } from './lib/utils';
import { Barber, Service, Booking, QueueItem } from './types';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className="fixed top-0 w-full z-50 bg-charcoal/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center">
              <Scissors className="text-charcoal w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-bold tracking-tighter">GROOMED & CO.</span>
          </Link>
          
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/services" className="text-sm font-medium hover:text-gold transition-colors">Services</Link>
            <Link to="/barbers" className="text-sm font-medium hover:text-gold transition-colors">Barbers</Link>
            <Link to="/queue" className="text-sm font-medium hover:text-gold transition-colors">Live Queue</Link>
            <Link to="/admin" className="text-sm font-medium hover:text-gold transition-colors">Admin</Link>
            <Link to="/chat" className="text-sm font-medium hover:text-gold transition-colors">
              <MessageSquare className="w-4 h-4" />
            </Link>
            <Link to="/booking" className="gold-gradient text-charcoal px-6 py-2.5 rounded-full text-sm font-bold hover:scale-105 transition-transform">
              Book Now
            </Link>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-charcoal border-b border-white/10 px-4 py-6 space-y-4"
          >
            <Link to="/services" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Services</Link>
            <Link to="/barbers" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Barbers</Link>
            <Link to="/queue" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Live Queue</Link>
            <Link to="/booking" className="block gold-gradient text-charcoal px-6 py-3 rounded-xl text-center font-bold" onClick={() => setIsOpen(false)}>
              Book Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ServicesPage = () => {
  const services: Service[] = [
    { id: 'classic-cut', name: 'Classic Haircut', price: 35, duration: 30, description: 'Traditional cut with hot towel finish, straight razor neck shave, and premium styling.' },
    { id: 'beard-groom', name: 'Beard Sculpting', price: 25, duration: 20, description: 'Precision shaping, length reduction, and straight razor line-up with beard oil treatment.' },
    { id: 'vip-package', name: 'The VIP Experience', price: 85, duration: 75, description: 'The ultimate grooming session. Includes signature cut, beard sculpting, charcoal facial, and scalp massage.' },
    { id: 'kids-cut', name: 'Young Gent Cut', price: 25, duration: 25, description: 'Stylish cuts for the younger generation (under 12).' },
    { id: 'color', name: 'Grey Blending', price: 45, duration: 45, description: 'Natural-looking color treatment to subtly blend grey hair.' },
  ];

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <div className="mb-16 text-center">
        <h2 className="text-5xl font-display font-bold mb-4">OUR SERVICES</h2>
        <p className="text-white/40 max-w-xl mx-auto">Premium grooming solutions tailored to your unique style and needs.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <motion.div 
            key={service.id}
            whileHover={{ scale: 1.02 }}
            className="glass-card p-8 flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 gold-gradient rounded-xl flex items-center justify-center">
                <Scissors className="text-charcoal w-6 h-6" />
              </div>
              <span className="text-3xl font-display font-bold text-gold">${service.price}</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">{service.name}</h3>
            <p className="text-white/60 mb-8 flex-grow">{service.description}</p>
            <div className="flex items-center text-white/40 text-sm mb-8">
              <Clock className="w-4 h-4 mr-2" />
              <span>{service.duration} Minutes</span>
            </div>
            <Link to={`/booking?service=${service.id}`} className="w-full gold-gradient text-charcoal py-4 rounded-xl font-bold text-center">
              Book This Service
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [stats, setStats] = useState({ revenue: 0, customers: 0, satisfaction: 98 });

  useEffect(() => {
    fetch('/api/bookings').then(res => res.json()).then(data => {
      setBookings(data);
      const total = data.reduce((acc: number, curr: any) => acc + 35, 0); // Mock price
      setStats(prev => ({ ...prev, revenue: total, customers: data.length }));
    });
  }, []);

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-display font-bold">MANAGER DASHBOARD</h2>
          <p className="text-white/40">Real-time business analytics and booking management.</p>
        </div>
        <div className="flex space-x-4">
          <button className="bg-white/5 border border-white/10 px-6 py-2 rounded-xl text-sm font-bold">Export Report</button>
          <button className="gold-gradient text-charcoal px-6 py-2 rounded-xl text-sm font-bold">Manage Staff</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Today\'s Revenue', value: `$${stats.revenue}`, icon: CreditCard },
          { label: 'Total Bookings', value: stats.customers, icon: Calendar },
          { label: 'Active Queue', value: bookings.length, icon: Users },
          { label: 'Satisfaction', value: `${stats.satisfaction}%`, icon: Award },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6">
            <stat.icon className="w-6 h-6 text-gold mb-4" />
            <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-3xl font-display font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h3 className="font-bold">Recent Bookings</h3>
          <div className="flex space-x-2">
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-xs text-white/40 uppercase font-bold tracking-widest">Live Updates</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-white/40 text-xs uppercase tracking-widest border-b border-white/10">
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium">{booking.customerName}</td>
                  <td className="px-6 py-4 text-white/60">{booking.serviceId}</td>
                  <td className="px-6 py-4 text-white/60">{booking.time}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-500/10 text-green-500 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gold hover:underline text-sm font-bold">Details</button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-white/20">No bookings found for today.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ChatPage = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to Groomed & Co.! How can we help you today?", sender: 'bot' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages([...messages, { id: Date.now(), text: input, sender: 'user' }]);
    setInput('');
    
    // Mock bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        text: "Thanks for your inquiry! One of our master barbers will be with you shortly. You can also book directly through the app.", 
        sender: 'bot' 
      }]);
    }, 1000);
  };

  return (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 h-[90vh] flex flex-col">
      <div className="glass-card flex-grow flex flex-col overflow-hidden">
        <div className="p-6 border-b border-white/10 flex items-center space-x-4">
          <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
            <MessageSquare className="text-charcoal w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold">Style Consultation</h3>
            <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Online</p>
          </div>
        </div>
        
        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={cn(
              "max-w-[80%] p-4 rounded-2xl",
              msg.sender === 'user' 
                ? "ml-auto bg-gold text-charcoal font-medium" 
                : "bg-white/5 border border-white/10"
            )}>
              {msg.text}
            </div>
          ))}
        </div>
        
        <form onSubmit={handleSend} className="p-6 border-t border-white/10 flex space-x-4">
          <input 
            type="text" 
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask about a style or service..."
            className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 outline-none focus:border-gold transition-all"
          />
          <button type="submit" className="gold-gradient text-charcoal px-6 py-3 rounded-xl font-bold">Send</button>
        </form>
      </div>
    </div>
  );
};

const HomePage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-40"
            alt="Barber Shop"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">Est. 2024</span>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-none mb-6 uppercase">
              YOUR HAIRCUT, <span className="text-gold">OUR GOAL.</span>
            </h1>
            <p className="text-xl text-white/60 mb-8 leading-relaxed">
              Experience premium grooming where tradition meets modern excellence. 
              Our master barbers are dedicated to the art of the perfect cut.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking" className="gold-gradient text-charcoal px-10 py-4 rounded-full font-bold text-lg text-center hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all">
                Book Appointment
              </Link>
              <Link to="/queue" className="bg-white/10 backdrop-blur-md border border-white/20 px-10 py-4 rounded-full font-bold text-lg text-center hover:bg-white/20 transition-all">
                View Live Queue
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Master Barbers', value: '12+' },
            { label: 'Happy Clients', value: '5k+' },
            { label: 'Style Awards', value: '15' },
            { label: 'Years Exp.', value: '25+' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl font-display font-bold text-gold mb-2">{stat.value}</div>
              <div className="text-white/40 uppercase tracking-widest text-xs font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const BarbersPage = () => {
  const [barbers, setBarbers] = useState<Barber[]>([]);

  useEffect(() => {
    fetch('/api/barbers').then(res => res.json()).then(setBarbers);
  }, []);

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
      <div className="mb-12">
        <h2 className="text-4xl font-display font-bold mb-4">OUR MASTER BARBERS</h2>
        <p className="text-white/60">Meet the artisans behind the chair.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {barbers.map((barber) => (
          <motion.div 
            key={barber.id}
            whileHover={{ y: -10 }}
            className="glass-card overflow-hidden group"
          >
            <div className="h-80 overflow-hidden relative">
              <img 
                src={barber.image} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                alt={barber.name}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1">
                <Star className="w-4 h-4 text-gold fill-gold" />
                <span className="text-sm font-bold">{barber.rating}</span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-1">{barber.name}</h3>
              <p className="text-gold text-sm font-medium mb-4">{barber.experience} Experience</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {barber.specialties.map(s => (
                  <span key={s} className="text-[10px] uppercase font-bold tracking-wider bg-white/10 px-2 py-1 rounded">
                    {s}
                  </span>
                ))}
              </div>
              <Link to={`/booking?barber=${barber.id}`} className="w-full block text-center border border-white/20 py-3 rounded-xl hover:bg-white hover:text-charcoal font-bold transition-all">
                Book with {barber.name.split(' ')[0]}
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const QueuePage = () => {
  const [queue, setQueue] = useState<QueueItem[]>([]);

  useEffect(() => {
    const socket = new WebSocket(`ws://${window.location.host}`);
    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'QUEUE_UPDATE') {
        setQueue(message.data);
      }
    };
    return () => socket.close();
  }, []);

  return (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-4">
      <div className="glass-card p-8 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Clock className="w-32 h-32" />
        </div>
        <h2 className="text-3xl font-display font-bold mb-2">LIVE QUEUE STATUS</h2>
        <p className="text-white/60 mb-6">Real-time wait times and current appointments.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <div className="text-white/40 text-xs font-bold uppercase mb-2">Currently Serving</div>
            <div className="text-2xl font-display font-bold text-gold">{queue.length > 0 ? '3' : '0'}</div>
          </div>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <div className="text-white/40 text-xs font-bold uppercase mb-2">Waiting</div>
            <div className="text-2xl font-display font-bold text-gold">{queue.length}</div>
          </div>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <div className="text-white/40 text-xs font-bold uppercase mb-2">Avg. Wait Time</div>
            <div className="text-2xl font-display font-bold text-gold">{queue.length * 15} min</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold px-2">UPCOMING APPOINTMENTS</h3>
        {queue.length === 0 ? (
          <div className="text-center py-20 text-white/20">No active bookings in the queue.</div>
        ) : (
          queue.map((item, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={item.id} 
              className="glass-card p-6 flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-bold text-gold">
                  {i + 1}
                </div>
                <div>
                  <div className="font-bold">{item.customerName}</div>
                  <div className="text-sm text-white/40">{item.serviceId}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-gold font-bold">~{item.waitTime} min</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">Est. Wait</div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

const BookingPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    customerName: '',
    serviceId: '',
    barberId: '',
    time: ''
  });
  const navigate = useNavigate();

  const services: Service[] = [
    { id: 'classic-cut', name: 'Classic Haircut', price: 35, duration: 30, description: 'Traditional cut with hot towel finish.' },
    { id: 'beard-groom', name: 'Beard Sculpting', price: 25, duration: 20, description: 'Precision shaping and straight razor line-up.' },
    { id: 'vip-package', name: 'The VIP Experience', price: 85, duration: 75, description: 'Cut, beard, facial, and premium grooming products.' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      navigate('/queue');
    }
  };

  return (
    <div className="pt-32 pb-20 max-w-2xl mx-auto px-4">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-display font-bold mb-4">BOOK YOUR CHAIR</h2>
        <div className="flex justify-center space-x-4">
          {[1, 2, 3].map(s => (
            <div key={s} className={cn(
              "w-3 h-3 rounded-full transition-all duration-500",
              step >= s ? "bg-gold scale-125" : "bg-white/10"
            )} />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass-card p-8">
        {step === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3 className="text-xl font-bold mb-6">Select a Service</h3>
            <div className="space-y-4">
              {services.map(service => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => { setFormData({ ...formData, serviceId: service.name }); setStep(2); }}
                  className={cn(
                    "w-full text-left p-6 rounded-2xl border transition-all",
                    formData.serviceId === service.name ? "border-gold bg-gold/10" : "border-white/10 hover:border-white/30"
                  )}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-lg">{service.name}</span>
                    <span className="text-gold font-bold">${service.price}</span>
                  </div>
                  <p className="text-sm text-white/40">{service.description}</p>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3 className="text-xl font-bold mb-6">Your Details</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.customerName}
                  onChange={e => setFormData({ ...formData, customerName: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Preferred Time</label>
                <input 
                  required
                  type="time" 
                  value={formData.time}
                  onChange={e => setFormData({ ...formData, time: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-gold outline-none transition-all"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setStep(1)} className="flex-1 py-4 border border-white/10 rounded-xl font-bold hover:bg-white/5">Back</button>
                <button type="submit" className="flex-[2] gold-gradient text-charcoal py-4 rounded-xl font-bold">Confirm Booking</button>
              </div>
            </div>
          </motion.div>
        )}
      </form>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/barbers" element={<BarbersPage />} />
            <Route path="/queue" element={<QueuePage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/services" element={<ServicesPage />} />
          </Routes>
        </main>
        
        <footer className="bg-black py-20 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 gold-gradient rounded flex items-center justify-center">
                  <Scissors className="text-charcoal w-4 h-4" />
                </div>
                <span className="text-xl font-display font-bold tracking-tighter">GROOMED & CO.</span>
              </div>
              <p className="text-white/40 max-w-sm">
                The ultimate grooming destination for the modern gentleman. 
                Precision, style, and excellence in every cut.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs">Navigation</h4>
              <ul className="space-y-4 text-white/40 text-sm">
                <li><Link to="/" className="hover:text-gold">Home</Link></li>
                <li><Link to="/barbers" className="hover:text-gold">Barbers</Link></li>
                <li><Link to="/booking" className="hover:text-gold">Book Now</Link></li>
                <li><Link to="/queue" className="hover:text-gold">Live Queue</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs">Contact</h4>
              <ul className="space-y-4 text-white/40 text-sm">
                <li>123 Luxury Ave, Style City</li>
                <li>+1 (555) 000-STYLE</li>
                <li>hello@groomedandco.com</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/5 text-center text-white/20 text-xs font-bold tracking-widest uppercase">
            © 2024 Groomed & Co. Premium Grooming.
          </div>
        </footer>

        {/* Floating Chat Button */}
        <button className="fixed bottom-8 right-8 w-16 h-16 gold-gradient rounded-full shadow-2xl flex items-center justify-center text-charcoal hover:scale-110 transition-transform z-50">
          <MessageSquare className="w-6 h-6" />
        </button>
      </div>
    </Router>
  );
}
