import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  Cpu, 
  Network, 
  Globe, 
  Server, 
  BookOpen, 
  Briefcase, 
  Award, 
  Phone, 
  Mail, 
  MapPin, 
  Download, 
  ChevronRight, 
  Menu, 
  X, 
  Maximize2, 
  Minimize2, 
  CheckCircle2, 
  Send,
  Wifi,
  Database,
  Layers,
  Code,
  Sparkles,
  Sun,
  Moon
} from 'lucide-react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  
  // Terminal State
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'input', text: 'system-init --user="Rosmaniar Roslan"' },
    { type: 'output', text: 'Menginisialisasi profil Taruna Jaringan PNUP...' },
    { type: 'output', text: 'Koneksi terjalin dengan sukses! Ketik "help" untuk daftar perintah.' }
  ]);
  const terminalEndRef = useRef(null);

  // Selected topology node state for interactive projects
  const [selectedNode, setSelectedNode] = useState('router');

  // Interactive Terminal Commands handler
  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const command = terminalInput.trim().toLowerCase();
    if (!command) return;

    let newHistory = [...terminalHistory, { type: 'input', text: command }];

    switch (command) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: 'Perintah yang tersedia:\n  about          - Informasi singkat tentang Rosmaniar\n  skills         - Tampilkan keahlian teknis & non-teknis\n  projects       - Tampilkan ringkasan proyek jaringan\n  certs          - Tampilkan sertifikasi profesional\n  ping rosmaniar - Tes latensi koneksi ke profil saya\n  clear          - Bersihkan layar terminal'
        });
        break;
      case 'about':
        newHistory.push({
          type: 'output',
          text: 'Rosmaniar Roslan - Mahasiswa D4 Teknik Komputer dan Jaringan di Politeknik Negeri Ujung Pandang (PNUP). Berfokus pada konfigurasi jaringan, manajemen server, dan optimasi Wi-Fi 6.'
        });
        break;
      case 'skills':
        newHistory.push({
          type: 'output',
          text: '--- SKILLS & TOOLS ---\n[Jaringan] Routing, OSPF, BGP, NAT, DNS, DHCP, Cisco Packet Tracer, MikroTik\n[SysAdmin] Linux Debian, Windows Server, Web Server, FTP, File Server\n[WebDev] PHP, Python, HTML, CSS, MySQL'
        });
        break;
      case 'projects':
        newHistory.push({
          type: 'output',
          text: '--- DAFTAR PROYEK UTAMA ---\n1. Wireless MAN PtP PT Tritama Nusantara (3.5 km)\n2. Wi-Fi 6 Gedung Administrasi Niaga PNUP (1.44 Gbps)\n3. Infrastruktur Jaringan Lab Sipil PNUP (Cisco Router + Aruba Switch)\n4. Web Tracer Study Alumni TKJ PNUP'
        });
        break;
      case 'certs':
        newHistory.push({
          type: 'output',
          text: 'Sertifikasi:\n- Junior Network Administrator (VSGA 2023 & 2025)\n- Asisten Tutor - TKJCLUB Makassar (2022)'
        });
        break;
      case 'ping rosmaniar':
        newHistory.push({ type: 'output', text: 'PING rosmaniarroslan.net (10.20.23.25) 56(84) bytes of data.' });
        newHistory.push({ type: 'output', text: '64 bytes from 10.20.23.25: icmp_seq=1 ttl=64 time=0.45 ms' });
        newHistory.push({ type: 'output', text: '64 bytes from 10.20.23.25: icmp_seq=2 ttl=64 time=0.38 ms' });
        newHistory.push({ type: 'output', text: '--- rosmaniarroslan.net ping statistics ---' });
        newHistory.push({ type: 'output', text: '2 packets transmitted, 2 received, 0% packet loss, time 1001ms\nrtt min/avg/max/mdev = 0.380/0.415/0.450/0.035 ms' });
        break;
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      default:
        newHistory.push({
          type: 'output',
          text: `Perintah tidak dikenal: "${command}". Ketik "help" untuk bantuan.`
        });
    }

    setTerminalHistory(newHistory);
    setTerminalInput('');
  };

  // Scroll terminal to bottom
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  // Projects database matching interactive topology
  const projects = {
    router: {
      title: "Infrastruktur Jaringan Gedung Lab Teknik Sipil PNUP",
      year: "2025",
      type: "Project Based Learning",
      description: "Merancang infrastruktur jaringan kabel dan nirkabel serta topologi kampus menggunakan perangkat enterprise kelas tinggi.",
      tech: ["Cisco Router", "Aruba Switch", "Wi-Fi 6 AP", "VLAN", "IP Allocation"],
      details: [
        "Merancang topologi star terdistribusi menggunakan Cisco Router sebagai core gateway.",
        "Mengimplementasikan switch Aruba untuk segmentasi VLAN yang aman bagi dosen, staf, dan mahasiswa.",
        "Alokasi IP subnetting efisien dan perhitungan bandwidth mencapai ±2 Gbps untuk kehandalan akses data laboratorium."
      ]
    },
    wireless: {
      title: "Perancangan Jaringan Wireless MAN PtP",
      year: "2024",
      type: "Studi Kasus: PT Tritama Nusantara Haromain",
      description: "Mendesain jaringan wireless Point-to-Point berjarak jauh untuk menghubungkan kantor cabang utama ke pusat operasional.",
      tech: ["MikroTik", "Wireless PtP", "VLAN", "CCTV & POS Integration"],
      details: [
        "Mendesain link wireless Point-to-Point stabil sejauh ±3.5 km menggunakan frekuensi nirkabel outdoor.",
        "Melakukan kalkulasi Link Budget, Fresnel Zone, dan tinggi tower penunjang guna menghindari interferensi.",
        "Mengimplementasikan VLAN untuk memisahkan traffic POS (Point of Sales) kasir, operasional kantor, dan CCTV streaming secara realtime."
      ]
    },
    wifi: {
      title: "Desain Wi-Fi 6 Gedung Administrasi Niaga PNUP",
      year: "2025",
      type: "Project Based Learning",
      description: "Merancang dan mengoptimalisasi jaringan Wi-Fi cerdas untuk menghindari masalah blank spot pada lingkungan padat perangkat.",
      tech: ["Wi-Fi 6", "Bandwidth Planning", "5 GHz Channeling", "Access Point Placement"],
      details: [
        "Menganalisis dan menempatkan Access Point (AP) cerdas di 8 ruang kelas besar agar bebas area tanpa sinyal (blank spot).",
        "Menghitung kebutuhan kapasitas bandwidth tinggi hingga ±1.44 Gbps demi menampung aktivitas simultan dari ±400 perangkat.",
        "Melakukan optimasi overlapping channel pada pita frekuensi 5 GHz guna menjamin latensi super rendah."
      ]
    },
    server: {
      title: "Website Tracer Study Alumni TKJ PNUP",
      year: "2024",
      type: "Project Based Learning",
      description: "Sistem aplikasi web modern untuk melacak karir dan sebaran alumni program studi Teknik Komputer dan Jaringan PNUP.",
      tech: ["PHP", "MySQL", "Web Development", "Data Visualization", "Bootstrap"],
      details: [
        "Membangun struktur database relasional MySQL untuk mengelola profil, tahun kelulusan, dan status pekerjaan alumni.",
        "Membuat visualisasi grafik statistik persentase pekerjaan alumni secara realtime.",
        "Merancang antarmuka administrator yang responsif untuk kemudahan pengolahan data program studi."
      ]
    }
  };

  // Contact form submission state
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email && contactForm.message) {
      setContactSubmitted(true);
      setTimeout(() => {
        setContactForm({ name: '', email: '', subject: '', message: '' });
        setContactSubmitted(false);
      }, 5000);
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Header / Navigation */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors ${darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold shadow-md shadow-emerald-500/20">
              <Network className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-wider">ROSMANIAR</span>
              <span className="text-emerald-500 font-semibold block text-xs -mt-1">NETWORK ENGINEER PORTFOLIO</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {['home', 'about', 'topology', 'projects', 'contact'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm font-medium capitalize transition-colors duration-200 ${
                  activeTab === tab 
                    ? 'text-emerald-500 border-b-2 border-emerald-500 pb-1' 
                    : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab === 'topology' ? 'Simulasi Jaringan' : tab === 'home' ? 'Beranda' : tab === 'projects' ? 'Proyek' : tab === 'contact' ? 'Hubungi' : 'Tentang'}
              </button>
            ))}
            
            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-200 text-slate-800 hover:bg-slate-300'}`}
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </nav>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-200 text-slate-800'}`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className={`md:hidden px-4 pt-2 pb-4 space-y-1 shadow-lg ${darkMode ? 'bg-slate-900 border-b border-slate-800' : 'bg-white border-b border-slate-200'}`}>
            {['home', 'about', 'topology', 'projects', 'contact'].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-md text-base font-medium capitalize ${
                  activeTab === tab 
                    ? 'bg-emerald-500/10 text-emerald-500' 
                    : darkMode ? 'text-slate-300 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {tab === 'topology' ? 'Simulasi Jaringan' : tab === 'home' ? 'Beranda' : tab === 'projects' ? 'Proyek' : tab === 'contact' ? 'Hubungi' : 'Tentang'}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* HERO SECTION */}
        {activeTab === 'home' && (
          <section className="space-y-12 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Profile Bio */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center space-x-2 bg-emerald-500/10 text-emerald-500 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>Ready to Connect & Build Networks</span>
                </div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
                  Halo, Saya <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Rosmaniar Roslan</span>
                </h1>
                
                <p className={`text-lg sm:text-xl leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Mahasiswa D4 <strong className="text-emerald-500">Teknik Komputer dan Jaringan</strong> di Politeknik Negeri Ujung Pandang. 
                  Saya berfokus pada perancangan infrastruktur jaringan korporat, optimasi Wi-Fi 6, konfigurasi server berbasis Linux Debian, serta perancangan link nirkabel Point-to-Point.
                </p>

                {/* Badges Info */}
                <div className="flex flex-wrap gap-3">
                  <span className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 ${darkMode ? 'bg-slate-900 border border-slate-800' : 'bg-slate-100 border border-slate-200'}`}>
                    <Award className="w-4 h-4 text-amber-500" />
                    Junior NetAdmin (VSGA)
                  </span>
                  <span className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 ${darkMode ? 'bg-slate-900 border border-slate-800' : 'bg-slate-100 border border-slate-200'}`}>
                    <Network className="w-4 h-4 text-emerald-500" />
                    Cisco & MikroTik Config
                  </span>
                  <span className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 ${darkMode ? 'bg-slate-900 border border-slate-800' : 'bg-slate-100 border border-slate-200'}`}>
                    <Server className="w-4 h-4 text-blue-500" />
                    Linux & Server Admin
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button 
                    onClick={() => setActiveTab('topology')}
                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-emerald-500/20 hover:from-emerald-600 hover:to-teal-700 transition duration-300 flex items-center justify-center gap-2"
                  >
                    <Network className="w-5 h-5" />
                    Lihat Simulasi Jaringan
                  </button>
                  <button 
                    onClick={() => setActiveTab('contact')}
                    className={`px-6 py-3 font-semibold rounded-lg border transition duration-300 flex items-center justify-center gap-2 ${
                      darkMode 
                        ? 'border-slate-700 hover:bg-slate-900 text-slate-200' 
                        : 'border-slate-300 hover:bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Phone className="w-5 h-5" />
                    Kontak Saya
                  </button>
                </div>
              </div>

              {/* Decorative Console / Avatar */}
              <div className="lg:col-span-5 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-2xl blur-2xl opacity-20 animate-pulse"></div>
                <div className={`relative rounded-2xl border overflow-hidden shadow-2xl ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  {/* Top Bar window */}
                  <div className={`px-4 py-3 border-b flex items-center justify-between ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
                    <div className="flex items-center space-x-2">
                      <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
                      <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
                      <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
                    </div>
                    <span className="text-xs font-mono font-medium tracking-wide">rosmaniar_host_ping.sh</span>
                    <Terminal className="w-4 h-4 text-emerald-500" />
                  </div>
                  
                  {/* Visual content inside window */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-500 shadow-md bg-slate-800 shrink-0">
                        <img 
                          src="WhatsApp Image 2026-06-18 at 20.17.44.jpeg" 
                          alt="Rosmaniar Roslan" 
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">Rosmaniar Roslan</h3>
                        <p className="text-xs text-emerald-500 font-mono">D4 TKJ - PNUP 2023</p>
                        <p className="text-xs text-slate-400">Makassar, Indonesia</p>
                      </div>
                    </div>

                    <div className={`p-4 rounded-lg font-mono text-xs space-y-2 ${darkMode ? 'bg-slate-950 text-slate-300' : 'bg-slate-50 text-slate-700'}`}>
                      <p className="text-emerald-500">$ curl -s https://api.rosmaniar.net/status</p>
                      <p className="text-blue-400">{"{"}</p>
                      <p className="pl-4">"role": "D4 Network & Computer Engineering Student",</p>
                      <p className="pl-4">"college": "Politeknik Negeri Ujung Pandang",</p>
                      <p className="pl-4">"is_seeking_internship": true,</p>
                      <p className="pl-4">"location": "Makassar, ID",</p>
                      <p className="pl-4">"current_gpa": "A-Grade Equivalent",</p>
                      <p className="pl-4">"key_projects": 4</p>
                      <p className="text-blue-400">{"}"}</p>
                    </div>

                    <div className={`p-3 rounded-lg border flex items-center justify-between ${darkMode ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-emerald-200 bg-emerald-50/50'}`}>
                      <div className="flex items-center space-x-3">
                        <Wifi className="w-5 h-5 text-emerald-500" />
                        <div>
                          <p className="text-xs font-bold">VSGA JUNIOR NETADMIN</p>
                          <p className="text-[10px] text-slate-400">BNSP Certified - 2023 & 2025</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-500 text-[9px] text-white font-semibold">ACTIVE</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* INTERACTIVE TERMINAL CLI */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-5 h-5 text-emerald-500" />
                  <h2 className="text-xl font-bold">Terminal Interaktif Portofolio</h2>
                </div>
                <button 
                  onClick={() => setTerminalOpen(!terminalOpen)}
                  className={`text-xs font-semibold px-3 py-1 rounded transition-all ${
                    terminalOpen 
                      ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' 
                      : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                  }`}
                >
                  {terminalOpen ? 'Sembunyikan Konsol' : 'Tampilkan Konsol'}
                </button>
              </div>

              {terminalOpen && (
                <div className={`rounded-xl border shadow-2xl overflow-hidden font-mono text-sm transition-all duration-300 ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-950 border-slate-900 text-slate-200'
                }`}>
                  {/* Terminal Header */}
                  <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-red-500 inline-block"></span>
                      <span className="w-3.5 h-3.5 rounded-full bg-yellow-500 inline-block"></span>
                      <span className="w-3.5 h-3.5 rounded-full bg-green-500 inline-block"></span>
                      <span className="text-xs text-slate-400 font-semibold pl-2">rosmaniar@pnup-network-router:~</span>
                    </div>
                    <span className="text-xs text-slate-500">Cisco SSH Connection v2</span>
                  </div>

                  {/* Terminal Log */}
                  <div className="p-4 h-64 overflow-y-auto space-y-2 bg-slate-950/95 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                    {terminalHistory.map((item, index) => (
                      <div key={index} className="whitespace-pre-wrap leading-relaxed">
                        {item.type === 'input' ? (
                          <p className="text-emerald-400">
                            <span className="text-blue-400">rosmaniar@pnup:~$</span> {item.text}
                          </p>
                        ) : (
                          <p className="text-slate-300 pl-4">{item.text}</p>
                        )}
                      </div>
                    ))}
                    <div ref={terminalEndRef} />
                  </div>

                  {/* Quick Command Buttons */}
                  <div className="p-3 bg-slate-900 border-t border-slate-800 flex flex-wrap gap-2 items-center">
                    <span className="text-xs text-slate-400 font-bold mr-2">Shortcut Perintah:</span>
                    {['help', 'about', 'skills', 'projects', 'certs', 'ping rosmaniar'].map((cmd) => (
                      <button
                        key={cmd}
                        onClick={() => {
                          setTerminalInput(cmd);
                          // Auto trigger submission
                          setTimeout(() => {
                            const e = { preventDefault: () => {} };
                            setTerminalInput(cmd);
                            // We can build simulated submit easily
                            let newHistory = [...terminalHistory, { type: 'input', text: cmd }];
                            if (cmd === 'help') {
                              newHistory.push({ type: 'output', text: 'Perintah yang tersedia:\n  about          - Informasi singkat tentang Rosmaniar\n  skills         - Tampilkan keahlian teknis & non-teknis\n  projects       - Tampilkan ringkasan proyek jaringan\n  certs          - Tampilkan sertifikasi profesional\n  ping rosmaniar - Tes latensi koneksi ke profil saya\n  clear          - Bersihkan layar terminal' });
                            } else if (cmd === 'about') {
                              newHistory.push({ type: 'output', text: 'Rosmaniar Roslan - Mahasiswa D4 Teknik Komputer dan Jaringan di Politeknik Negeri Ujung Pandang (PNUP). Berfokus pada konfigurasi jaringan, manajemen server, dan optimasi Wi-Fi 6.' });
                            } else if (cmd === 'skills') {
                              newHistory.push({ type: 'output', text: '--- SKILLS & TOOLS ---\n[Jaringan] Routing, OSPF, BGP, NAT, DNS, DHCP, Cisco Packet Tracer, MikroTik\n[SysAdmin] Linux Debian, Windows Server, Web Server, FTP, File Server\n[WebDev] PHP, Python, HTML, CSS, MySQL' });
                            } else if (cmd === 'projects') {
                              newHistory.push({ type: 'output', text: '--- DAFTAR PROYEK UTAMA ---\n1. Wireless MAN PtP PT Tritama Nusantara (3.5 km)\n2. Wi-Fi 6 Gedung Administrasi Niaga PNUP (1.44 Gbps)\n3. Infrastruktur Jaringan Lab Sipil PNUP (Cisco Router + Aruba Switch)\n4. Web Tracer Study Alumni TKJ PNUP' });
                            } else if (cmd === 'certs') {
                              newHistory.push({ type: 'output', text: 'Sertifikasi:\n- Junior Network Administrator (VSGA 2023 & 2025)\n- Asisten Tutor - TKJCLUB Makassar (2022)' });
                            } else if (cmd === 'ping rosmaniar') {
                              newHistory.push({ type: 'output', text: 'PING rosmaniarroslan.net (10.20.23.25) 56(84) bytes of data.' });
                              newHistory.push({ type: 'output', text: '64 bytes from 10.20.23.25: icmp_seq=1 ttl=64 time=0.45 ms' });
                              newHistory.push({ type: 'output', text: '--- rosmaniarroslan.net ping statistics ---' });
                              newHistory.push({ type: 'output', text: '1 packets transmitted, 1 received, 0% packet loss, time 0ms' });
                            }
                            setTerminalHistory(newHistory);
                            setTerminalInput('');
                          }, 50);
                        }}
                        className="text-xs bg-slate-950 hover:bg-slate-800 border border-slate-800 text-emerald-400 font-semibold px-2 py-1 rounded transition duration-200"
                      >
                        {cmd}
                      </button>
                    ))}
                    <button 
                      onClick={() => setTerminalHistory([])}
                      className="text-xs bg-red-950/20 hover:bg-red-950/40 border border-red-900/40 text-red-400 px-2.5 py-1 rounded ml-auto"
                    >
                      Clear
                    </button>
                  </div>

                  {/* Manual Input Form */}
                  <form onSubmit={handleTerminalSubmit} className="flex bg-slate-950 p-2 border-t border-slate-800">
                    <span className="text-blue-400 pl-2 self-center mr-2 font-bold">rosmaniar@pnup:~$</span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="Ketik perintah di sini (contoh: help, about, skills)..."
                      className="flex-1 bg-transparent border-0 outline-none focus:ring-0 text-slate-100 placeholder-slate-600 font-mono text-sm py-1"
                    />
                    <button type="submit" className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold">
                      Kirim
                    </button>
                  </form>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ABOUT & SKILLS */}
        {activeTab === 'about' && (
          <section className="space-y-12 animate-fade-in">
            {/* Bio & Education */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                  <Cpu className="w-6 h-6 text-emerald-500" />
                  Tentang Saya
                </h2>
                
                <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                  <div className="w-32 h-44 rounded-xl overflow-hidden border-2 border-emerald-500 shrink-0 shadow-lg bg-slate-800">
                    <img 
                      src="WhatsApp Image 2026-06-18 at 20.17.44.jpeg" 
                      alt="Rosmaniar Roslan Formal Portrait" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="space-y-4 flex-1">
                    <p className={`leading-relaxed text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      Saya adalah mahasiswa aktif di Program Studi <strong className="text-emerald-500">D4 Teknik Komputer dan Jaringan</strong> di <strong className="text-emerald-500">Politeknik Negeri Ujung Pandang</strong>. 
                      Memiliki ketertarikan tinggi pada arsitektur sistem jaringan komputer, otomatisasi server, dan sistem distribusi data.
                    </p>
                    <p className={`leading-relaxed text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      Dengan latar belakang pendidikan vokasi, saya terbiasa belajar secara intensif berbasis projek (Project-Based Learning), 
                      menangani troubleshooting perangkat jaringan enterprise, serta berkolaborasi aktif dalam tim kerja atau organisasi himpunan mahasiswa (HIMATIK PNUP).
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 border-t border-slate-800 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Domisili</span>
                    <span className="font-semibold">Makassar, Sulawesi Selatan</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Alamat</span>
                    <span className="font-semibold">Perintis Kemerdekaan 7</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Institusi</span>
                    <span className="font-semibold">Politeknik Negeri Ujung Pandang</span>
                  </div>
                </div>
              </div>

              {/* Pendidikan & Organisasi */}
              <div className="space-y-6">
                <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
                    <BookOpen className="w-6 h-6 text-blue-500" />
                    Pendidikan
                  </h2>
                  <div className="relative pl-6 border-l-2 border-emerald-500 space-y-4">
                    <div className="relative">
                      <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-950"></span>
                      <h4 className="font-bold text-lg">D4 Teknik Komputer dan Jaringan</h4>
                      <p className="text-sm text-emerald-500 font-semibold">Politeknik Negeri Ujung Pandang</p>
                      <p className="text-xs text-slate-400">2023 - Sekarang (Aktif)</p>
                    </div>
                  </div>
                </div>

                <div className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <h2 className="text-2xl font-bold flex items-center gap-2 mb-4">
                    <Briefcase className="w-6 h-6 text-purple-500" />
                    Organisasi & Kepemimpinan
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-emerald-500 text-sm">Sekretaris Departemen PDP | 2025 - Sekarang</h4>
                      <p className="text-xs text-slate-400">HIMATIK PNUP (Himpunan Mahasiswa Teknik Informatika dan Komputer)</p>
                      <p className="text-sm text-slate-300 mt-1">Mengelola administrasi persuratan dan arsip dokumentasi kegiatan strategis departemen.</p>
                    </div>
                    <div className="border-t border-slate-800 pt-3">
                      <h4 className="font-bold text-emerald-500 text-sm">Screening Committee (SC) | 2025</h4>
                      <p className="text-xs text-slate-400">Musyawarah Besar (MUBES) III HIMATIK PNUP</p>
                      <p className="text-sm text-slate-300 mt-1">Mengawasi jalannya kegiatan sidang pleno dan mendukung kelancaran operasional musyawarah.</p>
                    </div>
                    <div className="border-t border-slate-800 pt-3">
                      <h4 className="font-bold text-emerald-500 text-sm">Staff Departemen Pundi Kreatif | 2024</h4>
                      <p className="text-xs text-slate-400">HIMATIK PNUP</p>
                      <p className="text-sm text-slate-300 mt-1">Berkontribusi aktif dalam penyusunan dan eksekusi program kerja departemen terkait kewirausahaan mandiri mahasiswa.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SKILLS DISPLAY */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Peta Keahlian & Teknologi</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Jaringan & Cisco */}
                <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                      <Network className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base">Infrastruktur & Jaringan</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex justify-between">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Konfigurasi Routing (OSPF, BGP, NAT)</span>
                      <span className="text-emerald-500 font-semibold">Ekspertise</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Cisco Packet Tracer / Aruba CLI</span>
                      <span className="text-emerald-500 font-semibold">Tinggi</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Setting Access Point & WiFi 6</span>
                      <span className="text-emerald-500 font-semibold">Tinggi</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Subnetting & VLAN Allocation</span>
                      <span className="text-emerald-500 font-semibold">Ekspertise</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>MikroTik RouterOS Basics</span>
                      <span className="text-blue-500 font-semibold">Menengah</span>
                    </li>
                  </ul>
                </div>

                {/* System Admin & Server */}
                <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-500">
                      <Server className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base">Manajemen Server & OS</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex justify-between">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Linux Debian Administration</span>
                      <span className="text-emerald-500 font-semibold">Tinggi</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Web Server (Apache, Nginx)</span>
                      <span className="text-emerald-500 font-semibold">Tinggi</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>FTP / SFTP Server Setup</span>
                      <span className="text-emerald-500 font-semibold">Tinggi</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Windows Server & Client OS</span>
                      <span className="text-blue-500 font-semibold">Menengah</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Virtualization (VirtualBox / Proxmox)</span>
                      <span className="text-emerald-500 font-semibold">Tinggi</span>
                    </li>
                  </ul>
                </div>

                {/* Web & Database */}
                <div className={`p-5 rounded-xl border ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 rounded bg-purple-500/10 flex items-center justify-center text-purple-500">
                      <Code className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base">Web Dev & Database</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex justify-between">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>PHP Development</span>
                      <span className="text-blue-500 font-semibold">Menengah</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>MySQL / MariaDB SQL Database</span>
                      <span className="text-blue-500 font-semibold">Menengah</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Python (Scripting)</span>
                      <span className="text-blue-500 font-semibold">Dasar</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>HTML & CSS Tailwind</span>
                      <span className="text-blue-500 font-semibold">Menengah</span>
                    </li>
                    <li className="flex justify-between border-t border-slate-800/60 pt-2">
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>API Integration & JSON</span>
                      <span className="text-blue-500 font-semibold">Dasar</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>

            {/* CERTIFICATIONS */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
                <Award className="w-6 h-6 text-amber-500 animate-bounce" />
                Sertifikasi Profesional
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Cert 1 */}
                <div className={`p-5 rounded-xl border flex flex-col justify-between ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="space-y-2">
                    <div className="text-xs font-semibold px-2 py-1 bg-amber-500/10 text-amber-500 rounded inline-block">
                      BNSP VSGA 2025
                    </div>
                    <h3 className="font-bold text-lg">Junior Network Administrator</h3>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Sertifikasi nasional administrasi jaringan komputer skala junior dari Digital Talent Scholarship VSGA.</p>
                  </div>
                  <div className="border-t border-slate-800 mt-4 pt-3 flex justify-between items-center text-xs">
                    <span className="text-emerald-500 font-bold">Kredensial Aktif</span>
                    <span className="text-slate-500">2025</span>
                  </div>
                </div>

                {/* Cert 2 */}
                <div className={`p-5 rounded-xl border flex flex-col justify-between ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="space-y-2">
                    <div className="text-xs font-semibold px-2 py-1 bg-amber-500/10 text-amber-500 rounded inline-block">
                      BNSP VSGA 2023
                    </div>
                    <h3 className="font-bold text-lg">Junior Network Administrator</h3>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Sertifikasi pertama penentu dasar kompetensi operasional router, switch, dan troubleshooting jaringan.</p>
                  </div>
                  <div className="border-t border-slate-800 mt-4 pt-3 flex justify-between items-center text-xs">
                    <span className="text-emerald-500 font-bold">Kredensial Aktif</span>
                    <span className="text-slate-500">2023</span>
                  </div>
                </div>

                {/* Cert 3 */}
                <div className={`p-5 rounded-xl border flex flex-col justify-between ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="space-y-2">
                    <div className="text-xs font-semibold px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded inline-block">
                      Tutor PKL
                    </div>
                    <h3 className="font-bold text-lg">Asisten Tutor - TKJ CLUB</h3>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Sertifikat keasistenan atas bimbingan konfigurasi server berbasis VirtualBox dan Linux Debian di TKJ CLUB Makassar.</p>
                  </div>
                  <div className="border-t border-slate-800 mt-4 pt-3 flex justify-between items-center text-xs">
                    <span className="text-emerald-500 font-bold">Terverifikasi</span>
                    <span className="text-slate-500">2022</span>
                  </div>
                </div>

              </div>
            </div>
          </section>
        )}

        {/* INTERACTIVE TOPOLOGY SECTION */}
        {activeTab === 'topology' && (
          <section className="space-y-8 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-3xl font-bold">Simulasi Jaringan Interaktif</h2>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Klik salah satu perangkat jaringan di bawah ini untuk mensimulasikan koneksi dan menampilkan proyek real-world yang bersangkutan!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Interactive Topology SVG Board */}
              <div className={`lg:col-span-7 p-6 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-emerald-500">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
                  Topologi Live Lab Rosmaniar
                </h3>

                <div className={`relative w-full h-80 rounded-xl flex items-center justify-center p-4 border overflow-hidden ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
                  {/* SVG Network Connections and Nodes */}
                  <svg viewBox="0 0 600 350" className="w-full h-full">
                    {/* Animated Packets/Lines */}
                    {/* Router to Point-to-Point */}
                    <line x1="300" y1="120" x2="150" y2="230" stroke={darkMode ? "#334155" : "#cbd5e1"} strokeWidth="3" />
                    {selectedNode === 'wireless' && (
                      <line x1="300" y1="120" x2="150" y2="230" stroke="#10b981" strokeWidth="3" strokeDasharray="10, 5" strokeDashoffset="20" className="animate-[dash_1s_linear_infinite]" />
                    )}

                    {/* Router to Switch (Lab Sipil) */}
                    <line x1="300" y1="120" x2="300" y2="230" stroke={darkMode ? "#334155" : "#cbd5e1"} strokeWidth="3" />
                    {selectedNode === 'router' && (
                      <line x1="300" y1="120" x2="300" y2="230" stroke="#10b981" strokeWidth="3" strokeDasharray="10, 5" strokeDashoffset="20" className="animate-[dash_1s_linear_infinite]" />
                    )}

                    {/* Router to Wi-Fi Access Point */}
                    <line x1="300" y1="120" x2="450" y2="230" stroke={darkMode ? "#334155" : "#cbd5e1"} strokeWidth="3" />
                    {selectedNode === 'wifi' && (
                      <line x1="300" y1="120" x2="450" y2="230" stroke="#10b981" strokeWidth="3" strokeDasharray="10, 5" strokeDashoffset="20" className="animate-[dash_1s_linear_infinite]" />
                    )}

                    {/* Cloud to Router */}
                    <line x1="300" y1="40" x2="300" y2="120" stroke={darkMode ? "#334155" : "#cbd5e1"} strokeWidth="3" />
                    <line x1="300" y1="40" x2="300" y2="120" stroke="#3b82f6" strokeWidth="3" strokeDasharray="5, 5" className="animate-[dash_2s_linear_infinite]" />

                    {/* Switch/Lab Sipil Node directly to Database Server */}
                    <path d="M 300 230 Q 300 300 450 300" fill="transparent" stroke={darkMode ? "#334155" : "#cbd5e1"} strokeWidth="2" />
                    {selectedNode === 'server' && (
                      <path d="M 300 230 Q 300 300 450 300" fill="transparent" stroke="#10b981" strokeWidth="2" strokeDasharray="5, 5" className="animate-[dash_1s_linear_infinite]" />
                    )}

                    {/* NODES GRAPHIC */}
                    {/* Node Cloud/WAN */}
                    <g className="cursor-pointer" onClick={() => setSelectedNode('wireless')}>
                      <rect x="250" y="10" width="100" height="40" rx="20" fill="#3b82f6" className="transition duration-300 hover:fill-blue-600" />
                      <text x="300" y="34" fill="#ffffff" fontSize="11" textAnchor="middle" fontWeight="bold">INTERNET / WAN</text>
                    </g>

                    {/* Node Core Router (Cisco) */}
                    <g className="cursor-pointer" onClick={() => setSelectedNode('router')}>
                      <circle cx="300" cy="120" r="30" fill={selectedNode === 'router' ? '#10b981' : '#1e293b'} stroke="#10b981" strokeWidth="2" className="transition-all duration-300" />
                      <text x="300" y="124" fill={selectedNode === 'router' ? '#ffffff' : '#10b981'} fontSize="10" textAnchor="middle" fontWeight="bold">Router-CORE</text>
                    </g>

                    {/* Node PtP Wireless (MikroTik) */}
                    <g className="cursor-pointer" onClick={() => setSelectedNode('wireless')}>
                      <circle cx="150" cy="230" r="28" fill={selectedNode === 'wireless' ? '#10b981' : '#1e293b'} stroke="#10b981" strokeWidth="2" className="transition-all duration-300" />
                      <text x="150" y="234" fill={selectedNode === 'wireless' ? '#ffffff' : '#10b981'} fontSize="9" textAnchor="middle" fontWeight="bold">PtP Wireless</text>
                    </g>

                    {/* Node AP (Wi-Fi 6) */}
                    <g className="cursor-pointer" onClick={() => setSelectedNode('wifi')}>
                      <circle cx="450" cy="230" r="28" fill={selectedNode === 'wifi' ? '#10b981' : '#1e293b'} stroke="#10b981" strokeWidth="2" className="transition-all duration-300" />
                      <text x="450" y="234" fill={selectedNode === 'wifi' ? '#ffffff' : '#10b981'} fontSize="9" textAnchor="middle" fontWeight="bold">WiFi 6 AP</text>
                    </g>

                    {/* Node Tracer Study DB Server */}
                    <g className="cursor-pointer" onClick={() => setSelectedNode('server')}>
                      <rect x="400" y="280" width="100" height="35" rx="5" fill={selectedNode === 'server' ? '#10b981' : '#1e293b'} stroke="#10b981" strokeWidth="2" className="transition-all duration-300" />
                      <text x="450" y="302" fill={selectedNode === 'server' ? '#ffffff' : '#10b981'} fontSize="9" textAnchor="middle" fontWeight="bold">Tracer Study DB</text>
                    </g>
                  </svg>
                  
                  {/* Legend Overlay */}
                  <div className="absolute bottom-2 left-2 flex flex-col space-y-1 text-[10px] bg-slate-950/80 p-2 rounded border border-slate-800">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full inline-block"></span>
                      <span>Node Aktif (Klik untuk memilih)</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="w-2.5 h-2.5 bg-blue-500 rounded-full inline-block"></span>
                      <span>Koneksi WAN Internet</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                  <button 
                    onClick={() => setSelectedNode('router')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
                      selectedNode === 'router' ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" /> Router-CORE (Sipil PNUP)
                  </button>
                  <button 
                    onClick={() => setSelectedNode('wireless')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
                      selectedNode === 'wireless' ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" /> PtP Wireless (PT Tritama)
                  </button>
                  <button 
                    onClick={() => setSelectedNode('wifi')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
                      selectedNode === 'wifi' ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    <Wifi className="w-3.5 h-3.5" /> Wi-Fi 6 (Gedung Niaga PNUP)
                  </button>
                  <button 
                    onClick={() => setSelectedNode('server')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${
                      selectedNode === 'server' ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    <Database className="w-3.5 h-3.5" /> Web Server (Tracer Study)
                  </button>
                </div>
              </div>

              {/* Dynamic Project Details matching Selected Node */}
              <div className="lg:col-span-5 space-y-6">
                <div className={`p-6 rounded-2xl border transition-all ${
                  darkMode ? 'bg-slate-900 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.05)]' : 'bg-white border-emerald-500/20 shadow-lg'
                }`}>
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-emerald-500 uppercase tracking-widest">{projects[selectedNode].type}</span>
                    <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded font-mono font-semibold">{projects[selectedNode].year}</span>
                  </div>
                  
                  <h3 className="text-xl font-extrabold mt-2 leading-tight">{projects[selectedNode].title}</h3>
                  <p className={`text-sm mt-3 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{projects[selectedNode].description}</p>
                  
                  <div className="mt-4 border-t border-slate-800 pt-4 space-y-3">
                    <h4 className="text-xs font-bold uppercase text-slate-400">Implementasi Utama & Detail Teknis:</h4>
                    <ul className="space-y-2">
                      {projects[selectedNode].details.map((detail, index) => (
                        <li key={index} className="text-xs flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800">
                    <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Stack / Teknologi Terlibat:</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {projects[selectedNode].tech.map((t) => (
                        <span key={t} className="text-[10px] bg-slate-950 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Simulated Network Statistics Block */}
                <div className={`p-4 rounded-xl border font-mono text-xs space-y-2 ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-700'}`}>
                  <div className="flex justify-between border-b border-slate-800 pb-1.5">
                    <span>HOST IP ADDRESS</span>
                    <span className="text-emerald-500 font-bold">10.20.23.25 /24</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-1.5">
                    <span>BANDWIDTH CAP</span>
                    <span className="text-blue-400 font-bold">±2 Gbps (Max)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GATEWAY PING RTT</span>
                    <span className="text-yellow-500 font-bold">0.415 ms</span>
                  </div>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* PROJECTS TIMELINE */}
        {activeTab === 'projects' && (
          <section className="space-y-8 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-3xl font-bold">Rekam Jejak Proyek Jaringan</h2>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Rincian komparatif proyek rekayasa jaringan & perangkat lunak yang pernah dibangun mandiri maupun tim.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Project 1 */}
              <div className={`p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-xs font-bold">PT Tritama Nusantara Haromain</span>
                    <span className="text-xs text-slate-400 font-mono">2024</span>
                  </div>
                  <h3 className="text-xl font-bold">Perancangan Jaringan Wireless MAN PtP</h3>
                  <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    Mendesain link wireless Point-to-Point stabil berjarak ±3.5 km menggunakan perangkat router MikroTik dan perangkat nirkabel outdoor berkecepatan tinggi.
                  </p>
                  <ul className="space-y-1.5 text-xs">
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Menganalisis kebutuhan bandwidth POS kasir & CCTV operasional.
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Mengimplementasikan alokasi IP Address dan VLAN keamanan.
                    </li>
                  </ul>
                </div>
                <div className="border-t border-slate-800 mt-6 pt-4 flex flex-wrap gap-1.5">
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">MikroTik</span>
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">PtP Link</span>
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">VLANs</span>
                </div>
              </div>

              {/* Project 2 */}
              <div className={`p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-xs font-bold">Gedung Adm. Niaga PNUP</span>
                    <span className="text-xs text-slate-400 font-mono">2025</span>
                  </div>
                  <h3 className="text-xl font-bold">Perancangan & Implementasi Jaringan Wi-Fi 6</h3>
                  <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    Merancang penempatan Access Point berstandar teknologi Wi-Fi 6 di 8 ruang kelas besar demi meredam terjadinya blank spot yang mengganggu perkuliahan.
                  </p>
                  <ul className="space-y-1.5 text-xs">
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Kapasitas bandwidth terencana tinggi hingga ±1.44 Gbps untuk ±400 perangkat.
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Konfigurasi frekuensi 5 GHz & optimasi penetapan channel kelas.
                    </li>
                  </ul>
                </div>
                <div className="border-t border-slate-800 mt-6 pt-4 flex flex-wrap gap-1.5">
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">WiFi-6 AP</span>
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">5GHz Bands</span>
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">Bandwidth Planning</span>
                </div>
              </div>

              {/* Project 3 */}
              <div className={`p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-xs font-bold">Lab Teknik Sipil PNUP</span>
                    <span className="text-xs text-slate-400 font-mono">2025</span>
                  </div>
                  <h3 className="text-xl font-bold">Infrastruktur Jaringan Lab Sipil</h3>
                  <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    Desain infrastruktur kabel utp dan nirkabel berskala gedung teknik sipil PNUP dengan menggunakan kombinasi hardware enterprise kelas dunia.
                  </p>
                  <ul className="space-y-1.5 text-xs">
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Integrasi Core Router Cisco, Switch Distribusi Aruba, dan AP Wi-Fi 6.
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Alokasi bandwidth andal mencapai ±2 Gbps demi akses data lab berat.
                    </li>
                  </ul>
                </div>
                <div className="border-t border-slate-800 mt-6 pt-4 flex flex-wrap gap-1.5">
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">Cisco Router</span>
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">Aruba Switch</span>
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">VLAN Config</span>
                </div>
              </div>

              {/* Project 4 */}
              <div className={`p-6 rounded-2xl border flex flex-col justify-between ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-xs font-bold">Tracer Study Alumni TKJ</span>
                    <span className="text-xs text-slate-400 font-mono">2024</span>
                  </div>
                  <h3 className="text-xl font-bold">Website Tracer Study TKJ PNUP</h3>
                  <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    Merancang dan mengembangkan sistem web fungsional pelacakan sebaran karir alumni TKJ PNUP yang interaktif berbasis backend web terintegrasi.
                  </p>
                  <ul className="space-y-1.5 text-xs">
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Mendukung visualisasi data chart statistik secara realtime.
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                      Pengelolaan database relasional MySQL yang bersih dan optimal.
                    </li>
                  </ul>
                </div>
                <div className="border-t border-slate-800 mt-6 pt-4 flex flex-wrap gap-1.5">
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">PHP Stack</span>
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">MySQL DB</span>
                  <span className="text-[10px] bg-slate-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">Web System</span>
                </div>
              </div>

            </div>
          </section>
        )}

        {/* CONTACT & GET IN TOUCH */}
        {activeTab === 'contact' && (
          <section className="space-y-8 animate-fade-in">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-3xl font-bold">Hubungi Saya</h2>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Ingin berkolaborasi, merekrut, atau sekadar berdiskusi seputar networking & Cisco CLI? Hubungi saya kapan saja!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Contact Info */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Mail */}
                <div className={`p-5 rounded-2xl border flex items-center space-x-4 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="w-12 h-12 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-400">EMAIL RESMI</h4>
                    <a href="mailto:rosmaniarroslan@gmail.com" className="text-base font-semibold hover:text-emerald-500 transition duration-200">
                      rosmaniarroslan@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className={`p-5 rounded-2xl border flex items-center space-x-4 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="w-12 h-12 rounded bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-400">TELEPON / WHATSAPP</h4>
                    <p className="text-base font-semibold">
                      +62 859-4547-1406
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className={`p-5 rounded-2xl border flex items-center space-x-4 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                  <div className="w-12 h-12 rounded bg-purple-500/10 flex items-center justify-center text-purple-500">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-400">LOKASI SEKARANG</h4>
                    <p className="text-base font-semibold">
                      Perintis Kemerdekaan 7, Makassar, Sulawesi Selatan, Indonesia
                    </p>
                  </div>
                </div>

                {/* Network Status Badge */}
                <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900 border-emerald-500/10 bg-emerald-500/5' : 'bg-white border-emerald-500/20'}`}>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="w-3 h-3 bg-emerald-500 rounded-full animate-ping"></span>
                    <h4 className="font-bold text-sm text-emerald-500">KONEKSI ONLINE</h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Sistem siap menerima tawaran magang, kontrak, maupun project based learning di area Makassar maupun remote nasional.
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div className={`lg:col-span-7 p-6 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Send className="w-5 h-5 text-emerald-500" />
                  Kirim Pesan Langsung
                </h3>

                {contactSubmitted ? (
                  <div className="p-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h4 className="font-bold text-lg text-emerald-500">Pesan Berhasil Terkirim!</h4>
                    <p className="text-xs text-slate-400">
                      Terima kasih telah menghubungi saya. Paket data pesan Anda sudah didekapsulasi dan diterima di Inbox Rosmaniar.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">Nama Lengkap</label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Contoh: John Doe"
                          className={`w-full p-2.5 rounded-lg border outline-none text-sm transition focus:border-emerald-500 ${
                            darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-400 uppercase">Email</label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="nama@email.com"
                          className={`w-full p-2.5 rounded-lg border outline-none text-sm transition focus:border-emerald-500 ${
                            darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Subjek Pesan</label>
                      <input
                        type="text"
                        required
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        placeholder="Contoh: Tawaran Magang / Project"
                        className={`w-full p-2.5 rounded-lg border outline-none text-sm transition focus:border-emerald-500 ${
                          darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Pesan Anda</label>
                      <textarea
                        required
                        rows="4"
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Tulis pesan lengkap Anda di sini..."
                        className={`w-full p-2.5 rounded-lg border outline-none text-sm transition focus:border-emerald-500 ${
                          darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition duration-200 flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Kirim Pesan (POST)
                    </button>
                  </form>
                )}
              </div>

            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer className={`border-t py-8 mt-12 transition-colors ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-sm">
            © 2026 <span className="font-bold text-emerald-500">Rosmaniar Roslan</span>. D4 Teknik Komputer dan Jaringan PNUP.
          </p>
          <div className="flex justify-center space-x-4 text-xs font-mono">
            <span>Ping Latency: 0.415ms</span>
            <span>•</span>
            <span>Status: Connected</span>
            <span>•</span>
            <span>Theme: SSH Cyber Dark</span>
          </div>
        </div>
      </footer>

    </div>
  );
}