import { useState } from 'react';
import lessons, { Lesson } from './data/lessons';

// Header Component
function Header({ activeSection, setActiveSection }: { activeSection: string; setActiveSection: (s: string) => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = [
    { id: 'home', label: 'Bosh sahifa' },
    { id: 'course', label: 'Kurs' },
    { id: 'lessons', label: 'Darslar' },
    { id: 'practice', label: 'Amaliyot' },
    { id: 'projects', label: 'Loyihalar' },
    { id: 'exam', label: 'Imtihon' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveSection('home')}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center">
              <span className="text-xl sm:text-2xl">🐼</span>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-[#00ff88] to-[#00d4ff] bg-clip-text text-transparent">
                Saddam Teacher
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-400">Pandas Full Course</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? 'bg-white/10 text-[#00ff88]'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Telegram Button */}
          <div className="flex items-center gap-3">
            <a
              href="https://t.me/saddamtg"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#00ff88]/20 to-[#00d4ff]/20 border border-[#00ff88]/30 text-[#00ff88] font-medium text-sm hover:from-[#00ff88]/30 hover:to-[#00d4ff]/30 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
              </svg>
              @saddamtg
            </a>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/5">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-4 py-3 rounded-xl text-left font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-white/10 text-[#00ff88]'
                      : 'text-gray-300 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a
                href="https://t.me/saddamtg"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#00ff88]/20 to-[#00d4ff]/20 text-[#00ff88] font-medium"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
                @saddamtg
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

// Hero Section
function HeroSection({ setActiveSection }: { setActiveSection: (s: string) => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00ff88]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00d4ff]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#00ff88]/10 to-[#00d4ff]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Floating Panda */}
        <div className="mb-8 animate-float">
          <div className="inline-flex items-center justify-center w-32 h-32 sm:w-40 sm:h-40 rounded-3xl glass animate-pulse-glow">
            <span className="text-6xl sm:text-8xl">🐼</span>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
            Pandas
          </span>
          <br />
          <span className="bg-gradient-to-r from-[#00ff88] via-[#00d4ff] to-[#00ff88] bg-clip-text text-transparent gradient-animate">
            from Zero to Professional
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl text-gray-400 mb-4 max-w-2xl mx-auto">
          Real Pandas. Real Data. Real Skills.
        </p>
        <p className="text-base sm:text-lg text-gray-500 mb-10 max-w-xl mx-auto">
          Saddam Teacher bilan Pandas kutubxonasini noldan professional darajagacha o'rganing
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveSection('course')}
            className="btn-primary text-base sm:text-lg px-8 py-4 w-full sm:w-auto"
          >
            Kursni boshlash →
          </button>
          <a
            href="https://t.me/saddamtg"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass text-base sm:text-lg px-8 py-4 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
            </svg>
            Telegram: @saddamtg
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { value: '21', label: 'Darslar' },
            { value: '100+', label: 'Kod misollari' },
            { value: '5+', label: 'Mini loyihalar' },
            { value: '∞', label: "Bilim" }
          ].map((stat, i) => (
            <div key={i} className="glass-card p-4 sm:p-6">
              <div className="text-2xl sm:text-3xl font-bold text-[#00ff88] mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}

// Code Editor Component with proper syntax highlighting
function CodeEditor({ code, title = "Python" }: { code: string; title?: string }) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Tokenize and highlight code properly
  const renderHighlightedCode = (sourceCode: string) => {
    const keywords = ['import', 'from', 'as', 'def', 'class', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or', 'True', 'False', 'None', 'lambda', 'with', 'try', 'except', 'finally', 'raise', 'is', 'pass', 'break', 'continue', 'yield', 'global', 'nonlocal', 'assert', 'del'];
    const builtins = ['print', 'len', 'range', 'str', 'int', 'float', 'list', 'dict', 'set', 'tuple', 'type', 'sum', 'min', 'max', 'round', 'abs', 'open', 'sorted', 'enumerate', 'zip', 'map', 'filter', 'format', 'input', 'isinstance', 'hasattr', 'getattr', 'setattr'];
    const pandasWords = ['pd', 'df', 'np', 'DataFrame', 'Series'];

    const lines = sourceCode.split('\n');
    
    return lines.map((line, lineIdx) => {
      const tokens: React.ReactNode[] = [];
      let i = 0;
      let tokenKey = 0;

      while (i < line.length) {
        // Check for comment
        if (line[i] === '#') {
          tokens.push(<span key={tokenKey++} className="text-gray-500">{line.slice(i)}</span>);
          break;
        }

        // Check for f-string
        if ((line[i] === 'f' || line[i] === 'F') && (line[i+1] === '"' || line[i+1] === "'")) {
          const quote = line[i+1];
          let j = i + 2;
          while (j < line.length && line[j] !== quote) {
            if (line[j] === '\\') j++;
            j++;
          }
          tokens.push(<span key={tokenKey++} className="text-amber-400">{line.slice(i, j + 1)}</span>);
          i = j + 1;
          continue;
        }

        // Check for string (single or double quotes)
        if (line[i] === '"' || line[i] === "'") {
          const quote = line[i];
          let j = i + 1;
          while (j < line.length) {
            if (line[j] === '\\') {
              j += 2;
              continue;
            }
            if (line[j] === quote) {
              j++;
              break;
            }
            j++;
          }
          tokens.push(<span key={tokenKey++} className="text-amber-400">{line.slice(i, j)}</span>);
          i = j;
          continue;
        }

        // Check for number
        if (/\d/.test(line[i]) && (i === 0 || !/[a-zA-Z_]/.test(line[i-1]))) {
          let j = i;
          while (j < line.length && /[\d.e\-+]/.test(line[j])) j++;
          tokens.push(<span key={tokenKey++} className="text-orange-400">{line.slice(i, j)}</span>);
          i = j;
          continue;
        }

        // Check for word (identifier or keyword)
        if (/[a-zA-Z_]/.test(line[i])) {
          let j = i;
          while (j < line.length && /[a-zA-Z_0-9]/.test(line[j])) j++;
          const word = line.slice(i, j);
          
          let className = "text-gray-300";
          if (keywords.includes(word)) {
            className = "text-purple-400";
          } else if (builtins.includes(word)) {
            className = "text-blue-400";
          } else if (pandasWords.includes(word)) {
            className = "text-[#00ff88]";
          }
          
          tokens.push(<span key={tokenKey++} className={className}>{word}</span>);
          i = j;
          continue;
        }

        // Check for method call (dot followed by identifier)
        if (line[i] === '.' && i + 1 < line.length && /[a-zA-Z_]/.test(line[i + 1])) {
          let j = i + 1;
          while (j < line.length && /[a-zA-Z_0-9]/.test(line[j])) j++;
          tokens.push(<span key={tokenKey++} className="text-cyan-400">{line.slice(i, j)}</span>);
          i = j;
          continue;
        }

        // Other characters (operators, brackets, etc.)
        tokens.push(<span key={tokenKey++} className="text-gray-300">{line[i]}</span>);
        i++;
      }

      return (
        <div key={lineIdx} style={{ minHeight: '1.5em' }}>
          {tokens.length > 0 ? tokens : '\u00A0'}
        </div>
      );
    });
  };

  return (
    <div className="code-editor my-6">
      <div className="code-editor-header">
        <div className="mac-dot mac-dot-red"></div>
        <div className="mac-dot mac-dot-yellow"></div>
        <div className="mac-dot mac-dot-green"></div>
        <span className="ml-4 text-sm text-gray-400">{title}</span>
        <button
          onClick={copyCode}
          className="ml-auto text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-1"
        >
          {copied ? (
            <>
              <svg className="w-4 h-4 text-[#00ff88]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Nusxalandi!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Nusxalash
            </>
          )}
        </button>
      </div>
      <div className="p-4 sm:p-6 overflow-x-auto text-sm sm:text-base font-mono leading-relaxed">
        {renderHighlightedCode(code)}
      </div>
    </div>
  );
}

// Lesson Card Component
function LessonCard({ lesson, onClick }: { lesson: Lesson; onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="glass-card p-6 cursor-pointer group"
    >
      <div className="flex items-start gap-4">
        <div className="module-badge shrink-0 group-hover:scale-110 transition-transform">
          {lesson.id}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-2xl mb-2">{lesson.icon}</div>
          <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-[#00ff88] transition-colors">
            {lesson.titleUz}
          </h3>
          <p className="text-sm text-gray-500">{lesson.title}</p>
          <p className="text-sm text-gray-400 mt-2 line-clamp-2">{lesson.description}</p>
        </div>
        <svg className="w-5 h-5 text-gray-500 group-hover:text-[#00ff88] group-hover:translate-x-1 transition-all shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
}

// Course Section
function CourseSection({ setSelectedLesson }: { setSelectedLesson: (lesson: Lesson) => void }) {
  const modules = [
    { name: "Asoslar", range: [1, 7], color: "from-emerald-500/20 to-teal-500/20" },
    { name: "Ma'lumotlar bilan ishlash", range: [8, 12], color: "from-blue-500/20 to-cyan-500/20" },
    { name: "Tahlil va guruhlash", range: [13, 17], color: "from-purple-500/20 to-pink-500/20" },
    { name: "Amaliyot va imtihon", range: [18, 21], color: "from-orange-500/20 to-red-500/20" }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#00ff88] to-[#00d4ff] bg-clip-text text-transparent">
              Kurs tarkibi
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            21 ta dars, 4 ta modul. Noldan professional darajagacha Pandas o'rganish uchun to'liq yo'l xaritasi.
          </p>
        </div>

        {/* Modules */}
        {modules.map((module, moduleIndex) => (
          <div key={moduleIndex} className="mb-12">
            <div className={`inline-flex items-center gap-3 px-5 py-2 rounded-full bg-gradient-to-r ${module.color} border border-white/10 mb-6`}>
              <span className="text-sm font-semibold text-white">Modul {moduleIndex + 1}</span>
              <span className="text-sm text-gray-400">{module.name}</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lessons
                .filter(l => l.id >= module.range[0] && l.id <= module.range[1])
                .map(lesson => (
                  <LessonCard 
                    key={lesson.id} 
                    lesson={lesson} 
                    onClick={() => setSelectedLesson(lesson)}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Lesson Detail View
function LessonDetail({ lesson, onBack }: { lesson: Lesson; onBack: () => void }) {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Barcha darslarga qaytish
        </button>

        {/* Lesson Header */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="module-badge text-xl">{lesson.id}</div>
            <div>
              <span className="text-4xl">{lesson.icon}</span>
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
            {lesson.titleUz}
          </h1>
          <p className="text-lg text-[#00ff88]">{lesson.title}</p>
          <p className="text-gray-400 mt-4">{lesson.description}</p>
        </div>

        {/* Lesson Content */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <span className="text-[#00ff88]">📖</span> Nazariya
          </h2>
          <div className="prose prose-invert max-w-none">
            {lesson.content.split('\n').map((line, i) => {
              if (line.startsWith('**') && line.endsWith('**')) {
                return <h3 key={i} className="text-lg font-semibold text-[#00ff88] mt-6 mb-3">{line.replace(/\*\*/g, '')}</h3>;
              }
              if (line.startsWith('- ')) {
                return (
                  <div key={i} className="flex items-start gap-2 text-gray-300 my-2">
                    <span className="text-[#00ff88] mt-1">•</span>
                    <span>{line.substring(2)}</span>
                  </div>
                );
              }
              if (line.trim() === '') {
                return <div key={i} className="h-4"></div>;
              }
              return <p key={i} className="text-gray-300 my-2">{line}</p>;
            })}
          </div>
        </div>

        {/* Code Section */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <span className="text-[#00ff88]">💻</span> Amaliy kod
          </h2>
          <CodeEditor code={lesson.code} title={`${lesson.title}.py`} />
        </div>

        {/* Telegram CTA */}
        <div className="glass-card p-6 sm:p-8 mt-12 text-center">
          <h3 className="text-xl font-semibold text-white mb-4">Savollaringiz bormi?</h3>
          <p className="text-gray-400 mb-6">Telegram orqali bog'laning - barcha savollarga javob beramiz!</p>
          <a
            href="https://t.me/saddamtg"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
            </svg>
            @saddamtg
          </a>
        </div>
      </div>
    </section>
  );
}

// Practice Section
function PracticeSection() {
  const practiceItems = [
    {
      title: "1-mashq: Series yaratish",
      difficulty: "Oson",
      task: "10 ta talabaning baholarini saqlaydigan Series yarating va o'rtacha bahoni hisoblang.",
      hint: "pd.Series() va .mean() metodlaridan foydalaning"
    },
    {
      title: "2-mashq: DataFrame filtrlash",
      difficulty: "Orta",
      task: "Xodimlar jadvalidan maoshi 5,000,000 dan yuqori va yoshi 30 dan kichik bo'lganlarni toping.",
      hint: "Boolean indexing va & operatoridan foydalaning"
    },
    {
      title: "3-mashq: GroupBy",
      difficulty: "Orta",
      task: "Sotuvlar jadvalini shahar bo'yicha guruhlang va har bir shahar uchun jami sotuvni hisoblang.",
      hint: "groupby() va sum() metodlaridan foydalaning"
    },
    {
      title: "4-mashq: Ma'lumotlarni tozalash",
      difficulty: "Qiyin",
      task: "NaN qiymatlarni aniqlang, dublikatlarni o'chiring va stringlarni tozalang.",
      hint: "isna(), dropna(), fillna(), drop_duplicates(), str.strip() metodlaridan foydalaning"
    },
    {
      title: "5-mashq: Jadvallarni birlashtirish",
      difficulty: "Qiyin",
      task: "Xodimlar va bo'limlar jadvallarini LEFT JOIN bilan birlashtiring.",
      hint: "pd.merge() funksiyasidan how='left' parametri bilan foydalaning"
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#00ff88] to-[#00d4ff] bg-clip-text text-transparent">
              Amaliy mashqlar
            </span>
          </h2>
          <p className="text-lg text-gray-400">
            O'rganilgan bilimlarni mustahkamlash uchun mashqlar
          </p>
        </div>

        <div className="space-y-6">
          {practiceItems.map((item, i) => (
            <div key={i} className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  item.difficulty === 'Oson' ? 'bg-green-500/20 text-green-400' :
                  item.difficulty === 'Orta' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {item.difficulty}
                </span>
              </div>
              <p className="text-gray-300 mb-4">{item.task}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>💡</span>
                <span>{item.hint}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card p-8 mt-12 text-center">
          <p className="text-gray-400 mb-4">
            Yechimlarni tekshirish uchun Telegramga yuboring:
          </p>
          <a
            href="https://t.me/saddamtg"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
            </svg>
            @saddamtg
          </a>
        </div>
      </div>
    </section>
  );
}

// Projects Section
function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      title: "Talabalar bazasi tahlili",
      description: "Talabalar ma'lumotlarini yuklang, tozalang va tahlil qiling.",
      skills: ["DataFrame", "Filtrlash", "GroupBy", "Statistika"],
      icon: "🎓",
      fullDescription: "Bu loyihada siz talabalar bazasini toliq tahlil qilishni organasiz. Talabalar malumotlarini DataFrame ga yuklash, baholarni tahlil qilish va eng yaxshi talabalarni aniqlash.",
      code: `import pandas as pd

# Talabalar malumotlarini yaratish
talabalar = pd.DataFrame({
    'id': range(1, 16),
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina',
            'Bobur', 'Dilnoza', 'Jasur', 'Nodira', 'Sardor',
            'Gulnora', 'Rustam', 'Shaxnoza', 'Bekzod', 'Lola'],
    'guruh': ['IT-21', 'IT-21', 'IT-22', 'IT-21', 'IT-22',
              'IT-22', 'IT-21', 'IT-22', 'IT-21', 'IT-22',
              'IT-21', 'IT-22', 'IT-21', 'IT-22', 'IT-21'],
    'matematika': [85, 92, 78, 95, 88, 72, 90, 68, 82, 75, 88, 79, 94, 71, 86],
    'fizika': [80, 88, 82, 90, 85, 78, 92, 70, 86, 80, 84, 76, 91, 69, 83],
    'dasturlash': [95, 90, 85, 88, 92, 80, 85, 75, 90, 82, 87, 81, 93, 73, 89]
})

# Ortacha bahoni hisoblash
fanlar = ['matematika', 'fizika', 'dasturlash']
talabalar['ortacha'] = talabalar[fanlar].mean(axis=1).round(2)

print("Talabalar jadvali:")
print(talabalar)

# TOP 5 talaba
print("\\nTOP 5 TALABA:")
print(talabalar.nlargest(5, 'ortacha')[['ism', 'guruh', 'ortacha']])

# Guruh boyicha statistika
print("\\nGURUH BOYICHA ORTACHA:")
guruh_stat = talabalar.groupby('guruh')['ortacha'].agg(['mean', 'min', 'max'])
print(guruh_stat.round(2))`
    },
    {
      title: "Dokon inventarizatsiyasi",
      description: "Mahsulotlar royxatini boshqaring. Kam qolgan mahsulotlarni aniqlang.",
      skills: ["CSV", "Filtrlash", "Apply", "Hisobot"],
      icon: "🏪",
      fullDescription: "Bu loyihada elektron dokonning inventar tizimini yaratishni organasiz. Mahsulotlar bazasini yaratish, kam qolgan tovarlarni aniqlash va buyurtma royxatini shakllantirish.",
      code: `import pandas as pd

# Mahsulotlar inventari
inventar = pd.DataFrame({
    'mahsulot_id': range(1, 11),
    'mahsulot': ['MacBook Pro', 'iPhone 15', 'iPad Air', 'AirPods Pro', 'Apple Watch',
                 'Samsung S24', 'Galaxy Tab', 'Galaxy Buds', 'Dell XPS', 'HP Pavilion'],
    'kategoriya': ['Laptop', 'Telefon', 'Planshet', 'Aksessuar', 'Soat',
                   'Telefon', 'Planshet', 'Aksessuar', 'Laptop', 'Laptop'],
    'narx': [25000000, 15000000, 8000000, 3000000, 5000000,
             12000000, 6000000, 1500000, 18000000, 9000000],
    'soni': [3, 8, 5, 15, 10, 12, 6, 20, 2, 4],
    'min_soni': [5, 10, 5, 20, 8, 10, 5, 25, 5, 5]
})

# Umumiy qiymatni hisoblash
inventar['jami_qiymat'] = inventar['narx'] * inventar['soni']

print("INVENTAR ROYXATI:")
print(inventar)

# Kam qolgan mahsulotlar
print("\\nKAM QOLGAN MAHSULOTLAR:")
kam_qolgan = inventar[inventar['soni'] <= inventar['min_soni']]
print(kam_qolgan[['mahsulot', 'soni', 'min_soni']])

# Kategoriya boyicha statistika
print("\\nKATEGORIYA BOYICHA:")
kat_stat = inventar.groupby('kategoriya').agg({
    'mahsulot_id': 'count',
    'jami_qiymat': 'sum'
})
print(kat_stat)`
    },
    {
      title: "Xarajatlar kuzatuvi",
      description: "Shaxsiy xarajatlarni kuzating va oylik hisobot yarating.",
      skills: ["DateTime", "GroupBy", "Agregatsiya", "Tahlil"],
      icon: "💰",
      fullDescription: "Bu loyihada shaxsiy moliyaviy xarajatlaringizni kuzatish tizimini yaratishni organasiz.",
      code: `import pandas as pd

# Xarajatlar malumotlari
xarajatlar = pd.DataFrame({
    'sana': pd.date_range('2024-01-01', periods=20, freq='D'),
    'kategoriya': ['Oziq-ovqat', 'Transport', 'Oziq-ovqat', 'Kiyim', 'Transport',
                   'Oziq-ovqat', 'Kommunal', 'Transport', 'Oziq-ovqat', 'Boshqa',
                   'Oziq-ovqat', 'Transport', 'Oziq-ovqat', 'Kiyim', 'Transport',
                   'Oziq-ovqat', 'Kommunal', 'Transport', 'Oziq-ovqat', 'Boshqa'],
    'summa': [50000, 15000, 80000, 200000, 20000,
              45000, 300000, 18000, 60000, 100000,
              55000, 12000, 75000, 150000, 25000,
              40000, 250000, 22000, 70000, 80000]
})

print("XARAJATLAR:")
print(xarajatlar)

# Kategoriya boyicha tahlil
print("\\nKATEGORIYA BOYICHA:")
kat_stat = xarajatlar.groupby('kategoriya')['summa'].agg(['sum', 'mean', 'count'])
kat_stat.columns = ['Jami', 'Ortacha', 'Soni']
print(kat_stat.sort_values('Jami', ascending=False))

# Jami xarajat
print(f"\\nJAMI XARAJAT: {xarajatlar['summa'].sum():,} som")`
    },
    {
      title: "HR tahlil tizimi",
      description: "Xodimlar malumotlarini tahlil qiling. Maosh statistikasi.",
      skills: ["Merge", "GroupBy", "Apply", "Pivot"],
      icon: "👥",
      fullDescription: "Bu loyihada kompaniya HR bolimi uchun xodimlar tahlil tizimini yaratishni organasiz.",
      code: `import pandas as pd

# Xodimlar jadvali
xodimlar = pd.DataFrame({
    'xodim_id': range(1, 11),
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina',
            'Bobur', 'Dilnoza', 'Jasur', 'Nodira', 'Sardor'],
    'bolim_id': [1, 2, 1, 3, 2, 1, 3, 2, 1, 3],
    'lavozim': ['Senior Dev', 'Buxgalter', 'Junior Dev', 'Menejer', 'Moliyachi',
                'Team Lead', 'Menejer', 'Buxgalter', 'Middle Dev', 'Menejer'],
    'maosh': [12000000, 7000000, 5000000, 8000000, 7500000,
              15000000, 9000000, 6500000, 8000000, 7000000]
})

# Bolimlar jadvali
bolimlar = pd.DataFrame({
    'bolim_id': [1, 2, 3],
    'bolim_nomi': ['IT', 'Moliya', 'Marketing'],
    'budget': [80000000, 50000000, 40000000]
})

# Jadvallarni birlashtirish
df = pd.merge(xodimlar, bolimlar, on='bolim_id', how='left')

print("XODIMLAR ROYXATI:")
print(df[['ism', 'bolim_nomi', 'lavozim', 'maosh']])

# Bolim boyicha statistika
print("\\nBOLIM STATISTIKASI:")
bolim_stat = df.groupby('bolim_nomi')['maosh'].agg(['count', 'sum', 'mean'])
bolim_stat.columns = ['Xodimlar', 'Jami maosh', 'Ortacha']
print(bolim_stat)`
    },
    {
      title: "Sotuv tahlili dashboardi",
      description: "Sotuvlar malumotlarini yuklang va toliq biznes tahlili qiling.",
      skills: ["Barcha mavzular"],
      icon: "📊",
      fullDescription: "Bu loyiha barcha organilgan mavzularni qamrab oladi.",
      code: `import pandas as pd

# Sotuvlar malumotlari
sotuvlar = pd.DataFrame({
    'sana': pd.date_range('2024-01-01', periods=30, freq='D'),
    'mahsulot': ['Laptop', 'Telefon', 'Planshet', 'Monitor', 'Klaviatura'] * 6,
    'shahar': ['Toshkent', 'Samarqand', 'Buxoro', 'Andijon', 'Namangan'] * 6,
    'sotuvchi': ['Ali', 'Vali', 'Salim', 'Zarina', 'Bobur'] * 6,
    'miqdor': [2, 5, 3, 4, 10, 1, 3, 2, 6, 8,
               3, 4, 2, 5, 12, 2, 6, 4, 3, 7,
               4, 3, 5, 2, 9, 1, 4, 3, 5, 11],
    'narx': [8000000, 4000000, 3000000, 2500000, 500000] * 6
})

sotuvlar['daromad'] = sotuvlar['miqdor'] * sotuvlar['narx']

print("SOTUVLAR (birinchi 10 ta):")
print(sotuvlar.head(10))

# Umumiy korsatkichlar
print(f"\\nJami sotuvlar: {len(sotuvlar)}")
print(f"Jami daromad: {sotuvlar['daromad'].sum():,} som")

# Mahsulot boyicha
print("\\nMAHSULOT BOYICHA:")
mahsulot_stat = sotuvlar.groupby('mahsulot')['daromad'].sum().sort_values(ascending=False)
print(mahsulot_stat)

# Shahar boyicha
print("\\nSHAHAR BOYICHA:")
shahar_stat = sotuvlar.groupby('shahar')['daromad'].sum().sort_values(ascending=False)
print(shahar_stat)`
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#00ff88] to-[#00d4ff] bg-clip-text text-transparent">
              Mini loyihalar
            </span>
          </h2>
          <p className="text-lg text-gray-400">
            Haqiqiy loyihalar bilan tajribangizni oshiring.
          </p>
        </div>

        {selectedProject === null ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <div 
                key={i} 
                className="glass-card p-6 flex flex-col cursor-pointer"
                onClick={() => setSelectedProject(i)}
              >
                <div className="text-4xl mb-4">{project.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.skills.map((skill, j) => (
                    <span key={j} className="px-2 py-1 rounded-lg bg-[#00ff88]/10 text-[#00ff88] text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
                <button className="btn-primary w-full mt-auto">
                  Loyihani ochish →
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <button
              onClick={() => setSelectedProject(null)}
              className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Barcha loyihalarga qaytish
            </button>

            <div className="glass-card p-6 sm:p-8 mb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-5xl">{projects[selectedProject].icon}</div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    {projects[selectedProject].title}
                  </h2>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {projects[selectedProject].skills.map((skill, j) => (
                      <span key={j} className="px-2 py-1 rounded-lg bg-[#00ff88]/10 text-[#00ff88] text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300">{projects[selectedProject].fullDescription}</p>
            </div>

            <div className="glass-card p-6 sm:p-8 mb-8">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="text-[#00ff88]">💻</span> Loyiha kodi
              </h2>
              <CodeEditor code={projects[selectedProject].code} title={`${projects[selectedProject].title}.py`} />
            </div>

            <div className="glass-card p-8 text-center">
              <h3 className="text-xl font-semibold text-white mb-4">Yordam kerakmi?</h3>
              <p className="text-gray-400 mb-6">Telegramga yozing!</p>
              <a
                href="https://t.me/saddamtg"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                </svg>
                @saddamtg
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// Exam Section
function ExamSection() {
  const questions = [
    "DataFrame va Series ortasidagi farqni tushuntiring.",
    "NaN qiymatlarni tozalashning 3 ta usulini ayting.",
    "GroupBy qanday ishlashini misol bilan korsating.",
    "LEFT JOIN va INNER JOIN farqi nima?",
    "apply() va map() metodlari qachon ishlatiladi?",
    "Sana va vaqt bilan ishlashda dt accessor nima uchun kerak?",
    "pivot_table() funksiyasi nima uchun ishlatiladi?",
    "query() metodi bilan filtrlash qanday amalga oshiriladi?",
    "Dublikatlarni topish va ochirish usullarini ayting.",
    "agg() metodi bilan bir nechta agregatsiya qanday qilinadi?"
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#00ff88] to-[#00d4ff] bg-clip-text text-transparent">
              Yakuniy imtihon
            </span>
          </h2>
          <p className="text-lg text-gray-400">
            Organilgan bilimlarni tekshiring
          </p>
        </div>

        <div className="glass-card p-6 sm:p-8 mb-8">
          <h3 className="text-xl font-semibold text-white mb-6">Savollar</h3>
          <div className="space-y-4">
            {questions.map((q, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl bg-white/5">
                <span className="text-[#00ff88] font-bold">{i + 1}.</span>
                <span className="text-gray-300">{q}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-8 text-center">
          <h3 className="text-xl font-semibold text-white mb-4">Javoblarni yuboring</h3>
          <p className="text-gray-400 mb-6">
            Javoblaringizni Telegramga yuboring va sertifikat oling!
          </p>
          <a
            href="https://t.me/saddamtg"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
            </svg>
            @saddamtg - Javob yuborish
          </a>
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="glass border-t border-white/5 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00ff88] to-[#00d4ff] flex items-center justify-center">
              <span className="text-2xl">🐼</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Saddam Teacher</h3>
              <p className="text-sm text-gray-400">Pandas Full Course</p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-400 mb-2">Boglanish uchun:</p>
            <a
              href="https://t.me/saddamtg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#00ff88] hover:text-[#00d4ff] transition-colors text-lg font-medium"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
              </svg>
              @saddamtg
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2024 Saddam Teacher. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Made with 💚 for Pandas learners
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setActiveSection('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLessons = () => {
    setSelectedLesson(null);
    setActiveSection('course');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        {activeSection === 'home' && (
          <>
            <HeroSection setActiveSection={setActiveSection} />
            <CourseSection setSelectedLesson={handleLessonSelect} />
          </>
        )}
        
        {activeSection === 'course' && (
          <div className="pt-20">
            <CourseSection setSelectedLesson={handleLessonSelect} />
          </div>
        )}
        
        {activeSection === 'lessons' && (
          <div className="pt-20">
            <CourseSection setSelectedLesson={handleLessonSelect} />
          </div>
        )}
        
        {activeSection === 'lesson' && selectedLesson && (
          <LessonDetail lesson={selectedLesson} onBack={handleBackToLessons} />
        )}
        
        {activeSection === 'practice' && (
          <div className="pt-20">
            <PracticeSection />
          </div>
        )}
        
        {activeSection === 'projects' && (
          <div className="pt-20">
            <ProjectsSection />
          </div>
        )}
        
        {activeSection === 'exam' && (
          <div className="pt-20">
            <ExamSection />
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
