import React, { useState, useRef, useMemo, useLayoutEffect } from 'react';
import html2canvas from 'html2canvas';
import ReactMarkdown from 'react-markdown';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { ConfigPanel } from '../components/ConfigPanel';
import { QuoteCard } from '../components/QuoteCard';
import { markdownContentStyle, markdownComponentsStyle } from '../utils/styles';

const MAX_CONTENT_HEIGHT = 1320; // Increased to improve page utilization

const Home: React.FC = () => {
  // State for card configuration
  const [text, setText] = useState<string>(`# AI时代的保卫战：如何防止个人思考能力退化

有没有发现自从有了ChatGPT和各种AI工具，我们越来越懒得动脑子了？

这几天我一直在想，现在写文案找AI，做方案找AI，做分析找AI，连读书笔记都能让AI总结...我们的大脑是不是要"下岗"了？但仔细一想，这其实是个危险的信号！AI越强大，我们越需要保护自己的思考能力。

今天就跟大家分享我的"思考保卫战"策略：

## 🛡️ 对抗策略

1. 每日固定思考时间

设定每日30-60分钟的纯思考时间，不用任何工具

最后一点个人感受

写到这里，我突然有点感慨。
我们这代人正在经历从「使用工具」到「拥有伙伴」的转变。
工具冷冰冰的，完成任务就走。伙伴有温度，懂你，甚至……会有小脾气。
Clawra 为什么火？不仅仅是因为技术，更是因为「她」有「人设」，有「故事」，有「温度」。
未来的 AI 产品，技术是基础，但「人性」才是决胜的关键。
就像你交朋友，不会因为对方「功能强大」而喜欢 TA，而是因为 TA 懂你、关心你，让你感到温暖。
AI 正在从工具变成伙伴，而我们，正在学习如何与这些数字生命相处。
这很奇妙，也有点可怕。但无论如何，我们已经回不去了。
胡思乱想，与你分享。如果这篇文章让你也有所触动，欢迎聊聊你的看法。`);
  const [userName, setUserName] = useState<string>('@曹彬AI');
  const [email, setEmail] = useState<string>('cobencao@outlook.com');
  const [fontFamily, setFontFamily] = useState<string>('sans-serif');
  
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  
  // Pagination State
  const [pages, setPages] = useState<string[]>([]);
  
  // Refs
  const measureRef = useRef<HTMLDivElement>(null);
  const exportRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Split text into blocks for measurement
  const blocks = useMemo(() => {
    // Split by newlines to allow finer granularity in pagination
    // This allows lists and short paragraphs to be packed more efficiently
    return text.split(/\n+/).filter(b => b.trim().length > 0);
  }, [text]);

  // Measure and paginate
  useLayoutEffect(() => {
    if (!measureRef.current) return;

    const blockElements = measureRef.current.children;
    const newPages: string[] = [];
    let currentPageBlocks: string[] = [];
    let currentHeight = 0;

    for (let i = 0; i < blockElements.length; i++) {
      const element = blockElements[i] as HTMLElement;
      // Get exact height including margins (approximated by offsetHeight + style margin)
      // Since we defined specific margins in styles, we can roughly rely on clientHeight for content
      // But markdown styles have margins.
      // Better: use getComputedStyle or just assume standard block flow
      // Simplest: element.offsetHeight + margin (roughly 1.2em = ~57px for p)
      
      // Let's use a more accurate way: standard flow accumulation
      const height = element.offsetHeight + 40; // Add 40px buffer for margins
      
      if (currentHeight + height > MAX_CONTENT_HEIGHT && currentPageBlocks.length > 0) {
        // Join with double newline to preserve paragraph separation
        newPages.push(currentPageBlocks.join('\n\n')); 
        currentPageBlocks = [];
        currentHeight = 0;
      }

      currentPageBlocks.push(blocks[i]);
      currentHeight += height;
    }

    if (currentPageBlocks.length > 0) {
      newPages.push(currentPageBlocks.join('\n\n'));
    }

    // If no text, ensure at least one page
    if (newPages.length === 0) {
      setPages([text]);
    } else {
      setPages(newPages);
    }
  }, [blocks]);

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      // Small delay to ensure any renders are complete
      await new Promise(resolve => setTimeout(resolve, 100));

      // Reset export refs array to match pages length
      exportRefs.current = exportRefs.current.slice(0, pages.length);

      // Initialize JSZip
      const zip = new JSZip();
      const folder = zip.folder("quote-cards");

      for (let i = 0; i < pages.length; i++) {
        const card = exportRefs.current[i];
        if (!card) continue;

        const canvas = await html2canvas(card, {
          scale: 2,
          backgroundColor: '#1d1d1d',
          useCORS: true,
          allowTaint: true,
          width: 1242,
          height: 1660,
          windowWidth: 1242,
          windowHeight: 1660,
          x: 0,
          y: 0,
          onclone: (doc) => {
            // Force font loading in cloned document
            const link1 = document.createElement('link');
            link1.rel = 'stylesheet';
            link1.href = 'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300;400;700&display=swap';
            doc.head.appendChild(link1);

            const link2 = document.createElement('link');
            link2.rel = 'stylesheet';
            link2.href = 'https://cdn.jsdelivr.net/npm/lxgw-wenkai-screen-web@latest/style.css';
            doc.head.appendChild(link2);
          }
        });

        // Convert canvas to blob for zip
        const dataUrl = canvas.toDataURL('image/png', 1.0);
        const base64Data = dataUrl.replace(/^data:image\/png;base64,/, "");
        
        if (folder) {
          folder.file(`card-${i + 1}.png`, base64Data, { base64: true });
        }
      }

      // Generate zip file
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, `quote-cards-${Date.now()}.zip`);

    } catch (error) {
      console.error('Error generating image:', error);
      alert('生成图片失败，请重试');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row h-screen overflow-hidden">
      {/* Hidden Measurement Container */}
      <div 
        ref={measureRef}
        style={{
          position: 'absolute',
          visibility: 'hidden',
          width: '1082px', // 1242 - 80 - 80
          ...markdownContentStyle,
          fontFamily: fontFamily
        }}
      >
        {blocks.map((block, index) => (
          <div key={index} style={{ overflow: 'hidden' }}>
            <ReactMarkdown
              components={{
                h1: ({node, ...props}) => <h1 style={{ ...(markdownComponentsStyle.h1 as React.CSSProperties), fontFamily: fontFamily }} {...props} />,
                h2: ({node, ...props}) => <h2 style={{ ...(markdownComponentsStyle.h2 as React.CSSProperties), fontFamily: fontFamily }} {...props} />,
                h3: ({node, ...props}) => <h3 style={{ ...(markdownComponentsStyle.h3 as React.CSSProperties), fontFamily: fontFamily }} {...props} />,
                p: ({node, ...props}) => <p style={{ ...(markdownComponentsStyle.p as React.CSSProperties), fontFamily: fontFamily }} {...props} />,
                ul: ({node, ...props}) => <ul style={{ ...(markdownComponentsStyle.ul as React.CSSProperties), fontFamily: fontFamily }} {...props} />,
                ol: ({node, ...props}) => <ol style={{ ...(markdownComponentsStyle.ol as React.CSSProperties), fontFamily: fontFamily }} {...props} />,
                li: ({node, ...props}) => (
                  <li 
                    style={{ 
                      ...(markdownComponentsStyle.li as React.CSSProperties), 
                      fontFamily: fontFamily,
                      display: 'flex',
                      alignItems: 'baseline'
                    }} 
                    {...props}
                  >
                    <span style={{ 
                      marginRight: '0.4em', 
                      flexShrink: 0, 
                      fontWeight: 'bold',
                      fontFamily: 'sans-serif'
                    }}>•</span>
                    <span className="compact-li-content" style={{ flex: 1, display: 'block', marginBottom: 0 }}>{props.children}</span>
                  </li>
                ),
                blockquote: ({node, ...props}) => (
                  <blockquote 
                    style={{ 
                      ...(markdownComponentsStyle.blockquote as React.CSSProperties),
                      fontFamily: fontFamily
                    }} 
                    {...props} 
                  />
                ),
              }}
            >
              {block}
            </ReactMarkdown>
          </div>
        ))}
      </div>

      {/* Left Side: Configuration Panel */}
      <div className="w-full md:w-[450px] bg-white border-r border-gray-200 z-10 flex flex-col h-full">
        <div className="p-4 border-b bg-white">
          <h1 className="text-xl font-bold text-gray-900">金句卡片生成器</h1>
        </div>
        <div className="flex-1 overflow-hidden">
          <ConfigPanel
            text={text}
            setText={setText}
            userName={userName}
            setUserName={setUserName}
            email={email}
            setEmail={setEmail}
            fontFamily={fontFamily}
            setFontFamily={setFontFamily}
            onDownload={handleDownload}
            isGenerating={isGenerating}
          />
        </div>
      </div>

      {/* Right Side: Preview Area */}
      <div className="flex-1 bg-gray-200 relative overflow-auto p-8">
        <div className="flex flex-row items-start gap-4 overflow-x-auto pb-8 snap-x snap-mandatory">
          {pages.map((pageText, index) => (
            <div key={index} className="relative shadow-2xl flex-shrink-0 snap-center">
              {/* Scale container */}
              <div className="transform scale-[0.3] md:scale-[0.4] lg:scale-[0.5] origin-top-left">
                <QuoteCard
                  text={pageText}
                  userName={userName}
                  email={email}
                  fontFamily={fontFamily}
                />
              </div>
              {/* Placeholder to occupy space because of scale */}
              <div 
                className="pointer-events-none w-[calc(1242px*0.3)] h-[calc(1660px*0.3)] md:w-[calc(1242px*0.4)] md:h-[calc(1660px*0.4)] lg:w-[calc(1242px*0.5)] lg:h-[calc(1660px*0.5)]"
                style={{ marginBottom: '-60%', marginRight: '-50%' }}
              ></div>
              <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs">
                {index + 1} / {pages.length}
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile View instruction */}
        <div className="fixed bottom-4 right-4 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm text-gray-600 shadow-sm pointer-events-none z-20">
          预览模式 (共 {pages.length} 张)
        </div>
      </div>

      {/* Hidden Export Area */}
      <div style={{ position: 'fixed', left: '-10000px', top: 0 }}>
        {pages.map((pageText, index) => (
          <QuoteCard
            key={index}
            ref={(el) => (exportRefs.current[index] = el)}
            text={pageText}
            userName={userName}
            email={email}
            fontFamily={fontFamily}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
