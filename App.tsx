
import React, { useState, useMemo } from 'react';
import Navigation from './components/Navigation';
import QuoteCard from './components/QuoteCard';
import AIChat from './components/AIChat';
import { QUOTES, TRANSCRIPTS, THEME_STATS } from './data';
import { Category } from './types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [quoteFilter, setQuoteFilter] = useState<Category | '全部'>('全部');
  const [quoteSearch, setQuoteSearch] = useState('');

  const filteredQuotes = useMemo(() => {
    return QUOTES.filter(q => {
      const matchesCategory = quoteFilter === '全部' || q.category === quoteFilter;
      const matchesSearch = q.text.toLowerCase().includes(quoteSearch.toLowerCase()) || 
                           q.translation.includes(quoteSearch);
      return matchesCategory && matchesSearch;
    });
  }, [quoteFilter, quoteSearch]);

  const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#64748b'];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <section className="relative h-64 md:h-96 rounded-3xl overflow-hidden bg-zinc-900 flex items-center justify-center text-center p-8">
              <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/musk/1200/800')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter">马斯克完整档案库</h2>
                <p className="text-lg text-zinc-300">深度收录埃隆·马斯克从 1995 年至今的每一条核心语录与访谈记录。</p>
              </div>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-blue-500/50 transition-all">
                <h3 className="text-3xl font-bold text-blue-500 mb-2">{QUOTES.length}+</h3>
                <p className="text-zinc-400 font-medium">经典语录归档</p>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-red-500/50 transition-all">
                <h3 className="text-3xl font-bold text-red-500 mb-2">{TRANSCRIPTS.length}</h3>
                <p className="text-zinc-400 font-medium">深度访谈录</p>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-emerald-500/50 transition-all">
                <h3 className="text-3xl font-bold text-emerald-500 mb-2">1995-2025</h3>
                <p className="text-zinc-400 font-medium">时间跨度</p>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl hover:border-purple-500/50 transition-all">
                <h3 className="text-3xl font-bold text-purple-500 mb-2">100%</h3>
                <p className="text-zinc-400 font-medium">原文对照</p>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
              <h3 className="text-2xl font-bold mb-8">最新入库记录</h3>
              <div className="space-y-6">
                {TRANSCRIPTS.slice(0, 4).map(t => (
                  <div key={t.id} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-zinc-950 border border-zinc-800 rounded-2xl hover:border-zinc-700 cursor-pointer transition-all" onClick={() => setActiveTab('transcripts')}>
                    <div>
                      <span className="text-[10px] uppercase font-mono text-zinc-500 mb-1 block">{t.date}</span>
                      <h4 className="text-lg font-bold text-zinc-100">{t.title}</h4>
                      <p className="text-sm text-zinc-400 mt-1">{t.summary}</p>
                    </div>
                    <div className="flex space-x-2 mt-4 md:mt-0">
                      {t.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-[10px] text-zinc-400">#{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'quotes':
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold mb-2">经典名言库</h2>
                  <p className="text-zinc-400">从数千行推文、演讲和访谈中精选出的核心思想。</p>
                </div>
                <div className="relative w-full md:w-64">
                  <input 
                    type="text" 
                    placeholder="搜索名言..." 
                    value={quoteSearch}
                    onChange={(e) => setQuoteSearch(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                  <svg className="absolute right-3 top-2.5 w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['全部', ...Object.values(Category)].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setQuoteFilter(cat as any)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      quoteFilter === cat 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                        : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredQuotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredQuotes.map(quote => (
                  <QuoteCard key={quote.id} quote={quote} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-zinc-900/20 rounded-3xl border border-zinc-800 border-dashed">
                <p className="text-zinc-500">未找到相关名言</p>
              </div>
            )}
          </div>
        );

      case 'transcripts':
        return (
          <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
            <div className="flex flex-col space-y-4">
               <h2 className="text-3xl font-bold">完整访谈与演讲记录</h2>
               <div className="flex flex-wrap gap-2">
                 {TRANSCRIPTS.map(t => (
                   <button 
                     key={t.id} 
                     onClick={() => {
                        const el = document.getElementById(t.id);
                        el?.scrollIntoView({ behavior: 'smooth' });
                     }}
                     className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] text-zinc-400 hover:text-white transition-colors"
                   >
                     {t.date}
                   </button>
                 ))}
               </div>
            </div>
            {TRANSCRIPTS.map(t => (
              <article key={t.id} id={t.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl scroll-mt-20">
                <div className="p-8 border-b border-zinc-800">
                  <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-mono">
                    <span>{t.date}</span>
                    <span>•</span>
                    <span>{t.host ? `主持人: ${t.host}` : '官方场合'}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">{t.title}</h2>
                  <div className="flex flex-wrap gap-2">
                    {t.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-zinc-800 text-zinc-300 rounded-full text-xs">#{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="p-8 bg-zinc-950 font-mono text-sm text-zinc-300 whitespace-pre-wrap leading-relaxed">
                  {t.content}
                </div>
              </article>
            ))}
          </div>
        );

      case 'stats':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-500">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-6">语录主题分布</h3>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={THEME_STATS}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {THEME_STATS.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                      itemStyle={{ color: '#e4e4e7' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {THEME_STATS.map((entry, index) => (
                  <div key={entry.name} className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                    <span className="text-xs text-zinc-400">{entry.name} ({entry.value}%)</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-6">平台与来源分析</h3>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={THEME_STATS}>
                    <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{ fill: '#27272a' }}
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {THEME_STATS.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-6 text-sm text-zinc-500 italic text-center">数据已同步至 2025 年 1 月 9 日最新档案。</p>
            </div>
          </div>
        );

      case 'ai':
        return (
          <div className="max-w-5xl mx-auto h-full animate-in fade-in duration-500 overflow-hidden">
            <AIChat />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen overflow-hidden">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className={`flex-1 ${activeTab === 'ai' ? 'overflow-hidden' : 'overflow-y-auto'} p-4 md:p-10 pb-24 md:pb-10 bg-black transition-all`}>
        <header className="flex items-center justify-between mb-10 md:hidden">
          <h1 className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-red-500">
            马斯克档案库
          </h1>
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </header>
        
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
