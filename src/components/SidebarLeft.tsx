import {FileText, FileCode2, Languages, GitFork, FileUp, BookOpen} from "lucide-react";
import type {ViewMode, PageData} from "./types";
import PageThumbnail from "./PageThumbnail";
// React import not required with the new JSX transform

interface SidebarLeftProps {
    isPdfUploaded: boolean;
    pages: PageData[];
    activePage: number | null;
    selectedPages: number[];
    viewMode: ViewMode;
    onActivatePage: (id: number) => void;
    onSelectPage: (id: number) => void;
    onViewModeChange: (mode: ViewMode) => void;
    collapsed?: boolean;
    onToggleCollapse?: () => void;
}

export default function SidebarLeft({
    isPdfUploaded,
    pages,
    activePage,
    selectedPages,
    viewMode,
    onActivatePage,
    onSelectPage,
    onViewModeChange,
    collapsed,
    onToggleCollapse,
}: SidebarLeftProps) {
    const modeButtons: {mode: ViewMode; icon: React.ReactNode; label: string}[] = [
        {mode: "pdf", icon: <FileText size={15} />, label: "PDF"},
        {mode: "markdown", icon: <FileCode2 size={15} />, label: "Markdown"},
        {mode: "translation", icon: <Languages size={15} />, label: "Traduzione"},
        {mode: "mermaid", icon: <GitFork size={15} />, label: "Mappa"},
    ];

    return (
        <aside
            className={`flex flex-col border-r bg-slate-50/50 panel-bg h-full ${collapsed ? "w-11" : "w-72"} border-slate-200 dark:border-slate-700 dark:bg-slate-900`}>
            <div className="px-2 py-2 border-b border-slate-200 flex items-center">
                <div className="flex items-center gap-2">
                    <BookOpen size={15} className="text-slate-500" />
                    {!collapsed && <span className="text-xs font-semibold text-slate-600 dark:text-slate-200 uppercase tracking-wider">Pagine</span>}
                    {isPdfUploaded && !collapsed && (
                        <span className="ml-2 text-[10px] font-medium text-slate-400 dark:text-slate-300 bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded-full">
                            {pages.length}
                        </span>
                    )}
                </div>
                <div className="ml-auto">
                    <button
                        onClick={onToggleCollapse}
                        title={collapsed ? "Apri" : "Comprimi"}
                        className="w-8 h-8 rounded-md flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d={collapsed ? "M8 5v14l11-7L8 5z" : "M16 5v14L5 12l11-7z"} fill="currentColor" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2 scrollbar-thin">
                {!isPdfUploaded ? (
                    <div className="flex flex-col items-center justify-center h-full text-center px-4 py-8">
                        <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center mb-3">
                            <FileUp size={18} className="text-slate-400" />
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">Carica un PDF per visualizzare le pagine</p>
                    </div>
                ) : (
                    pages.map((page) => (
                        <PageThumbnail
                            key={page.id}
                            page={page}
                            isActive={activePage === page.id}
                            isSelected={selectedPages.includes(page.id)}
                            onSelect={onSelectPage}
                            onActivate={onActivatePage}
                        />
                    ))
                )}
            </div>

            <div className="border-t border-slate-200 p-3">
                <div className="flex items-center gap-1.5">
                    {modeButtons.map(({mode, icon, label}) => (
                        <button
                            key={mode}
                            title={label}
                            disabled={!isPdfUploaded}
                            onClick={() => onViewModeChange(mode)}
                            className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md text-xs font-medium transition-colors duration-150 border
                ${
                    viewMode === mode && isPdfUploaded
                        ? "bg-slate-900 text-white border-slate-900"
                        : isPdfUploaded
                          ? "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:border-slate-300"
                          : "bg-white text-slate-300 border-slate-200 cursor-not-allowed"
                }`}>
                            {icon}
                        </button>
                    ))}
                </div>
                <div className="flex gap-1.5 mt-1">
                    {modeButtons.map(({mode, label}) => (
                        <span key={mode} className="flex-1 text-center text-[9px] text-slate-400 truncate">
                            {label}
                        </span>
                    ))}
                </div>
            </div>
        </aside>
    );
}
