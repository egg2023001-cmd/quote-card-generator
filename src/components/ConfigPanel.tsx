import React from 'react';
import { Download, Loader2 } from 'lucide-react';
import { ConfigPanelProps } from '../types';

export const ConfigPanel: React.FC<ConfigPanelProps> = ({
  text,
  setText,
  userName,
  setUserName,
  email,
  setEmail,
  fontFamily,
  setFontFamily,
  onDownload,
  isGenerating
}) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg h-full overflow-y-auto w-full max-w-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">配置卡片</h2>
      
      <div className="space-y-6">
        {/* Text Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">金句内容</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            placeholder="请输入想要分享的文字..."
          />
        </div>

        {/* Font Selection */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">字体选择</label>
          <div className="flex gap-2">
            <button
              onClick={() => setFontFamily('sans-serif')}
              className={`flex-1 py-2 px-3 rounded-md border text-sm transition-colors ${
                fontFamily === 'sans-serif'
                  ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
              style={{ fontFamily: 'sans-serif' }}
            >
              默认黑体
            </button>
            <button
              onClick={() => setFontFamily('"Noto Serif SC", serif')}
              className={`flex-1 py-2 px-3 rounded-md border text-sm transition-colors ${
                fontFamily.includes('Noto Serif')
                  ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
              style={{ fontFamily: '"Noto Serif SC", serif' }}
            >
              思源宋体
            </button>
            <button
              onClick={() => setFontFamily('"LXGW WenKai Screen", "LXGW WenKai", sans-serif')}
              className={`flex-1 py-2 px-3 rounded-md border text-sm transition-colors ${
                fontFamily.includes('LXGW')
                  ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium'
                  : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
              style={{ fontFamily: '"LXGW WenKai Screen", "LXGW WenKai", sans-serif' }}
            >
              霞鹜文楷
            </button>
          </div>
        </div>

        {/* User Info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">个人信息</h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">用户名</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                placeholder="用户名"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">邮箱</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                placeholder="邮箱"
              />
            </div>
          </div>
        </div>

        {/* Download Button */}
        <button
          onClick={onDownload}
          disabled={isGenerating}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-8"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              生成中...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              生成并下载图片
            </>
          )}
        </button>
      </div>
    </div>
  );
};
