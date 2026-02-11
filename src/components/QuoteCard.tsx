import React, { forwardRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { QuoteCardProps } from '../types';
import { cardContentStyle, markdownContentStyle, markdownComponentsStyle } from '../utils/styles';

export const QuoteCard = forwardRef<HTMLDivElement, QuoteCardProps>(({
  text,
  userName,
  email,
  fontFamily
}, ref) => {
  const currentFontFamily = fontFamily || 'sans-serif';
  
  return (
    <div 
      ref={ref}
      className="card-container flex flex-col relative box-border overflow-hidden"
      style={{
        ...cardContentStyle,
        fontFamily: currentFontFamily
      }}
    >
      {/* Main Quote Content - Centered */}
      <div className="flex-1 flex flex-col justify-center items-start w-full relative">
        {/* Top Separator */}
        <div className="w-full h-[1px] bg-[#e7d9b5]/20 mb-12"></div>
        
        <div 
          className="text-content w-full prose prose-invert prose-lg max-w-none"
          style={{
            ...markdownContentStyle,
            fontFamily: currentFontFamily // Ensure markdown content also inherits font
          }}
        >
          <ReactMarkdown
            components={{
              h1: ({node, ...props}) => <h1 style={{ ...(markdownComponentsStyle.h1 as React.CSSProperties), fontFamily: currentFontFamily }} {...props} />,
              h2: ({node, ...props}) => <h2 style={{ ...(markdownComponentsStyle.h2 as React.CSSProperties), fontFamily: currentFontFamily }} {...props} />,
              h3: ({node, ...props}) => <h3 style={{ ...(markdownComponentsStyle.h3 as React.CSSProperties), fontFamily: currentFontFamily }} {...props} />,
              p: ({node, ...props}) => <p style={{ ...(markdownComponentsStyle.p as React.CSSProperties), fontFamily: currentFontFamily }} {...props} />,
              ul: ({node, ...props}) => <ul style={{ ...(markdownComponentsStyle.ul as React.CSSProperties), fontFamily: currentFontFamily }} {...props} />,
              ol: ({node, ...props}) => <ol style={{ ...(markdownComponentsStyle.ol as React.CSSProperties), fontFamily: currentFontFamily }} {...props} />,
              li: ({node, ...props}) => <li style={{ ...(markdownComponentsStyle.li as React.CSSProperties), fontFamily: currentFontFamily }} {...props} />,
              blockquote: ({node, ...props}) => (
                <blockquote 
                  style={{ 
                    ...(markdownComponentsStyle.blockquote as React.CSSProperties),
                    fontFamily: currentFontFamily
                  }} 
                  {...props} 
                />
              ),
            }}
          >
            {text || "请输入您想要分享的金句内容..."}
          </ReactMarkdown>
        </div>

        {/* Bottom Separator */}
        <div className="w-full h-[1px] bg-[#e7d9b5]/20 mt-12"></div>
      </div>

      {/* Footer: Personal Info (Horizontal & Centered) */}
      <div className="flex items-center justify-center gap-4 mt-8 border-t-0 border-[#e7d9b5]/20 pt-4">
        <h2 className="text-2xl font-light tracking-widest opacity-90" style={{ fontFamily: currentFontFamily }}>{userName}</h2>
        <span className="text-[#e7d9b5]/30 text-xl pb-1">|</span>
        <p className="text-2xl opacity-70 font-light tracking-wider" style={{ fontFamily: currentFontFamily }}>{email}</p>
      </div>
    </div>
  );
});

QuoteCard.displayName = 'QuoteCard';
