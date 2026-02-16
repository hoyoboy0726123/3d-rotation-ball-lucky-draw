
import React, { useState, useEffect } from 'react';
import { X, Save, Key, Trash2, ExternalLink } from 'lucide-react';

interface ApiKeyModalProps {
  currentKey: string;
  onSave: (key: string) => void;
  onClose: () => void;
}

const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ currentKey, onSave, onClose }) => {
  const [inputKey, setInputKey] = useState(currentKey);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setInputKey(currentKey);
  }, [currentKey]);

  const handleSave = () => {
    onSave(inputKey.trim());
    onClose();
  };

  const handleClear = () => {
    setInputKey('');
    onSave('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-zinc-900 border border-yellow-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-gradient-to-r from-yellow-900/20 to-transparent">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Key className="w-5 h-5 text-yellow-400" />
            </div>
            <h2 className="text-lg font-bold text-gray-100">API Key 設定</h2>
          </div>
          <button onClick={onClose} className="hover:bg-white/5 p-2 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 block">
              Google Gemini API Key
            </label>
            <div className="relative">
              <input
                type={isVisible ? "text" : "password"}
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="貼上您的 API Key..."
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all font-mono text-sm"
              />
              <button 
                onClick={() => setIsVisible(!isVisible)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-gray-300 px-2 py-1 rounded"
              >
                {isVisible ? '隱藏' : '顯示'}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed">
              若未設定 Key，系統將使用瀏覽器內建的語音合成功能 (Web Speech API)。
              <br/>
              設定 Key 後可啟用更自然的 Gemini AI 語音播報。
            </p>
            <a 
              href="https://aistudio.google.com/app/apikey" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 mt-1 transition-colors"
            >
              取得免費的 Gemini API Key <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-white/5 flex gap-3 border-t border-white/10">
          {currentKey && (
            <button
              onClick={handleClear}
              className="px-4 py-2.5 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
            >
              <Trash2 className="w-4 h-4" />
              清除
            </button>
          )}
          <div className="flex-1"></div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 transition-colors text-gray-300 text-sm font-medium"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-black font-bold shadow-lg shadow-yellow-500/20 transition-all text-sm flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            儲存
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;
