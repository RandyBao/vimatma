import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';
import { LangType } from '../utils/lang';

interface PWAInstallButtonProps {
  lang: LangType;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ lang, compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Hide when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop native install prompt
  if (isInstallable) {
    return (
      <button
        id="pwa-install-btn"
        type="button"
        onClick={() => {
          install().catch(() => {});
        }}
        className={`flex items-center gap-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-400 hover:text-emerald-300 font-bold transition-all cursor-pointer shrink-0 active-press ${
          compact ? 'h-7 md:h-8 px-2 text-[10px] md:text-[11px]' : 'px-3 py-1.5 text-xs'
        }`}
        title={lang === 'vi' ? 'Cài ứng dụng lên màn hình chính để chạy offline mượt mà' : 'Install app to home screen for smooth offline use'}
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span className="hidden sm:inline">{lang === 'vi' ? 'Cài App' : 'Install'}</span>
      </button>
    );
  }

  // iOS Safari guided Add-to-Home-Screen modal
  if (isIOS) {
    return (
      <>
        <button
          id="pwa-ios-install-btn"
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`flex items-center gap-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-400 hover:text-emerald-300 font-bold transition-all cursor-pointer shrink-0 active-press ${
            compact ? 'h-7 md:h-8 px-2 text-[10px] md:text-[11px]' : 'px-3 py-1.5 text-xs'
          }`}
          title={lang === 'vi' ? 'Cài đặt ứng dụng trên iPhone / iPad' : 'Install on iPhone / iPad'}
        >
          <Smartphone className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden sm:inline">{lang === 'vi' ? 'Cài iOS' : 'iOS App'}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-2xl text-left text-slate-200 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 p-1 cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-400">
                  <Smartphone className="h-5 w-5" />
                </div>
                <h3 className="text-base font-extrabold text-white">
                  {lang === 'vi' ? 'Cài đặt trên iPhone / iPad' : 'Install on iPhone / iPad'}
                </h3>
              </div>
              <ol className="space-y-2.5 text-xs text-slate-300 leading-relaxed list-decimal list-inside">
                <li>
                  {lang === 'vi'
                    ? 'Bấm vào nút Chia sẻ (biểu tượng mũi tên hướng lên) trên thanh công cụ Safari.'
                    : 'Tap the Share button (square with up arrow) in the Safari toolbar.'}
                </li>
                <li>
                  {lang === 'vi'
                    ? 'Cuộn xuống và chọn "Thêm vào MH chính" (Add to Home Screen).'
                    : 'Scroll down and tap "Add to Home Screen".'}
                </li>
                <li>
                  {lang === 'vi'
                    ? 'Bấm "Thêm" để mở ứng dụng toàn màn hình và dùng mượt mà 100% offline.'
                    : 'Tap "Add" to launch full-screen and use smoothly 100% offline.'}
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 py-2.5 text-xs font-extrabold text-slate-950 transition-colors cursor-pointer"
              >
                {lang === 'vi' ? 'Đã hiểu' : 'Got it'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC<{ lang: LangType }> = ({ lang }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      id="pwa-offline-banner"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-slate-900/95 border border-emerald-500/40 px-3 py-2 text-[11px] font-bold text-emerald-400 shadow-2xl backdrop-blur-md select-none"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0 animate-pulse" />
      <span>
        {lang === 'vi'
          ? 'Chế độ Offline — Dữ liệu mã hóa hoạt động bình thường'
          : 'Offline Mode — Encrypted vault ready locally'}
      </span>
    </div>
  );
};
