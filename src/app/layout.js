import "./globals.css";

export const metadata = {
  title: "Ranti - Productor",
  description: "Gestión de productos de Ranti para productores locales",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className="h-full antialiased"
    >
      <body className="min-h-full flex items-center justify-center bg-slate-900 text-foreground p-0 sm:p-4 md:p-6 overflow-hidden">
        {/* Mobile Mock Container */}
        <div className="w-full max-w-[420px] h-screen sm:h-[840px] max-h-screen sm:max-h-[92vh] bg-background sm:rounded-[40px] sm:border-[8px] sm:border-zinc-800 sm:shadow-2xl overflow-hidden flex flex-col relative sm:ring-4 sm:ring-zinc-700/20">
          
          {/* Camera Notch & Status Bar for Desktop */}
          <div className="hidden sm:flex justify-between items-center px-6 pt-4 pb-2 bg-background text-muted-custom text-[11px] font-medium select-none border-b border-border-custom relative z-10">
            <span>10:21</span>
            <div className="w-24 h-4 bg-black rounded-full absolute left-1/2 -translate-x-1/2 top-2"></div>
            <div className="flex items-center gap-1.5">
              <span>5G</span>
              <div className="w-5 h-2.5 border border-muted-custom rounded-sm p-0.5 flex items-center">
                <div className="w-full h-full bg-muted-custom rounded-[1px]"></div>
              </div>
            </div>
          </div>
          
          {/* Scrollable app screen content */}
          <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar relative">
            {children}
          </div>
          
          {/* Home indicator for Desktop */}
          <div className="hidden sm:flex justify-center items-center py-2 bg-background border-t border-border-custom z-10">
            <div className="w-28 h-1 bg-stone-300 dark:bg-stone-700 rounded-full"></div>
          </div>
        </div>
      </body>
    </html>
  );
}
