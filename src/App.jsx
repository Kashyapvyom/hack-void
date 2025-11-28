import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">SubmiTrack</Link>
        <nav className="hidden md:flex gap-4 items-center">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/features">Features</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/chat">Chat</NavLink>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} aria-label="toggle menu" className="p-2">☰</button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col p-4 gap-2">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/features" onClick={() => setOpen(false)}>Features</Link>
            <Link to="/about" onClick={() => setOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
            <Link to="/chat" onClick={() => setOpen(false)}>Chat</Link>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ to, children }) {
  return <Link to={to} className="px-3 py-2 rounded hover:bg-gray-100">{children}</Link>;
}

function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>© {new Date().getFullYear()} SubmiTrack. All rights reserved.</div>
        <div className="flex gap-4">
          <a href="#" aria-label="twitter">Twitter</a>
          <a href="#" aria-label="github">GitHub</a>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <section>
      <Hero />
      <FeaturesGrid />
      <CTA />
    </section>
  );
}

function Hero() {
  const navigate = useNavigate();
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg p-8 mb-8">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-extrabold">SubmiTrack — Smart Assignment Portal</h1>
          <p className="mt-3 text-lg">Centralized submissions, AI-assisted integrity checks, and streamlined grading.</p>
          <div className="mt-6 flex gap-3">
            <button onClick={() => navigate('/features')} className="bg-white text-indigo-700 px-4 py-2 rounded shadow">See features</button>
            <button onClick={() => navigate('/chat')} className="border border-white px-4 py-2 rounded">Try chat</button>
          </div>
        </div>
        <div className="flex-1">
          <div className="bg-white/10 p-6 rounded-md">
            <p className="text-sm">Example pricing</p>
            <div className="mt-4 text-2xl font-bold">Free • $0 / month</div>
            <ul className="mt-2 text-sm opacity-90">
              <li>Unlimited projects</li>
              <li>Email support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturesGrid() {
  const features = [
    { title: 'Routing', desc: 'React Router baked in for pages and deep links.' },
    { title: 'Tailwind', desc: 'Utility-first CSS for rapid UI building.' },
    { title: 'Forms', desc: 'Contact form with client-side validation.' },
    { title: 'Chat', desc: 'Mocked chatbot UI ready to connect to a backend.' },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {features.map((f) => (
        <div key={f.title} className="bg-white p-6 rounded shadow-sm">
          <h3 className="font-semibold">{f.title}</h3>
          <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
        </div>
      ))}
    </div>
  );
}

function CTA() {
  return (
    <div className="bg-white p-6 rounded shadow-sm text-center">
      <h3 className="text-xl font-bold">Ready to start?</h3>
      <p className="mt-2 text-sm text-gray-600">Clone the repo, edit content, and deploy to Vercel or Netlify.</p>
      <div className="mt-4">
        <Link to="/contact" className="inline-block px-4 py-2 bg-indigo-600 text-white rounded">Contact us</Link>
      </div>
    </div>
  );
}

function Features() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Features</h2>
      <p className="mb-4 text-gray-700">This starter includes everything you need to build and ship an app quickly.</p>
      <ul className="list-disc pl-5 text-gray-600">
        <li>Responsive design</li>
        <li>SEO-friendly semantic HTML</li>
        <li>Accessible forms and keyboard navigation</li>
      </ul>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">About</h2>
      <p className="text-gray-700">We build developer tools and templates that help teams move faster.</p>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ type: 'error', text: 'Please fill all fields.' });
      return;
    }
    setStatus({ type: 'sending', text: 'Sending...' });
    setTimeout(() => setStatus({ type: 'success', text: 'Message sent — we will reply soon.' }), 900);
  }

  return (
    <div className="max-w-xl">
      <h2 className="text-2xl font-bold mb-4">Contact us</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="w-full border rounded px-3 py-2" type="email" />
        </div>
        <div>
          <label className="block text-sm">Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} className="w-full border rounded px-3 py-2" rows={4} />
        </div>
        <div>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Send</button>
        </div>
        {status && <div className={`text-sm ${status.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{status.text}</div>}
      </form>
    </div>
  );
}

function Chat() {
  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Chat with our assistant</h2>
      <ChatWidget />
    </div>
  );
}

function ChatWidget() {
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hello! Ask me anything.' }]);
  const [input, setInput] = useState('');
  const scrollingRef = useRef();

  useEffect(() => { scrollingRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  async function sendMessage() {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.text }),
      });
      if (!res.ok) throw new Error('no backend');
      const data = await res.json();
      setMessages((m) => [...m, { from: 'bot', text: data.reply || 'No reply.' }]);
    } catch (err) {
      setTimeout(() => { setMessages((m) => [...m, { from: 'bot', text: `Simulated reply to: "${userMsg.text}"` }]); }, 700);
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="border rounded p-4 bg-white">
      <div className="max-h-64 overflow-auto space-y-3 p-2">
        {messages.map((m, i) => (
          <div key={i} className={`p-2 rounded ${m.from === 'bot' ? 'bg-gray-100 self-start' : 'bg-indigo-50 self-end'} max-w-[85%]`}>
            <div className="text-sm">{m.text}</div>
          </div>
        ))}
        <div ref={scrollingRef} />
      </div>
      <div className="mt-3 flex gap-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKey} rows={1} placeholder="Type a message..." className="flex-1 border rounded px-3 py-2" />
        <button onClick={sendMessage} className="px-4 py-2 bg-indigo-600 text-white rounded">Send</button>
      </div>
      <div className="mt-2 text-xs text-gray-500">Note: Chat uses /api/chat. If not available, the widget will simulate replies.</div>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h2 className="text-2xl font-bold">404 — Not found</h2>
      <p className="text-gray-600">Sorry, that page doesn't exist.</p>
    </div>
  );
}
