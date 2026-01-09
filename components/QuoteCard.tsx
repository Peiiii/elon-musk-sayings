
import React from 'react';
import { Quote } from '../types';

interface QuoteCardProps {
  quote: Quote;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ quote }) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-all group relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <svg className="w-12 h-12 text-zinc-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017V14C19.017 11.7909 17.2261 10 15.017 10H14.017V8H15.017C18.3307 8 21.017 10.6863 21.017 14V21H14.017ZM3.017 21L3.017 18C3.017 16.8954 3.91241 16 5.017 16H8.017V14C8.017 11.7909 6.22608 10 4.017 10H3.017V8H4.017C7.33072 8 10.017 10.6863 10.017 14V21H3.017Z" />
        </svg>
      </div>
      
      <span className="inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-500 border border-zinc-800 rounded mb-4">
        {quote.category}
      </span>
      
      <p className="text-lg text-zinc-100 font-medium mb-4 leading-relaxed italic">
        "{quote.text}"
      </p>
      
      <p className="text-sm text-zinc-400 mb-4 border-l-2 border-zinc-700 pl-4">
        {quote.translation}
      </p>
      
      {quote.source && (
        <div className="text-[10px] text-zinc-600 uppercase font-mono mt-auto pt-4">
          来源: {quote.source}
        </div>
      )}
    </div>
  );
};

export default QuoteCard;
