import {Paperclip, Send} from "lucide-react";
import type {Message} from "./types";
import ChatHistory from "./ChatHistory";

interface SidebarRightProps {
    messages: Message[];
    inputValue: string;
    onInputChange: (v: string) => void;
    onSend: () => void;
    onUpload: () => void;
    isPdfUploaded: boolean;
    isTyping: boolean;
    collapsed?: boolean;
    onToggleCollapse?: () => void;
}

export default function SidebarRight({
    messages,
    inputValue,
    onInputChange,
    onSend,
    onUpload,
    isPdfUploaded,
    isTyping,
    collapsed,
    onToggleCollapse,
}: SidebarRightProps) {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey && isPdfUploaded && inputValue.trim()) {
            e.preventDefault();
            onSend();
        }
    };

    return (
        <aside
            className={`flex flex-col border-l bg-slate-50/50 panel-bg h-full ${collapsed ? "w-11" : "w-96"} border-slate-200 dark:border-slate-700 dark:bg-slate-900`}>
            <div className="px-3 py-2 border-b border-slate-200 flex items-center">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center">
                        <span className="text-[8px] font-bold text-white">AI</span>
                    </div>
                    {!collapsed && <span className="text-xs font-semibold text-slate-600 dark:text-slate-200">Orchestratore</span>}
                </div>
                <div className="ml-auto flex items-center gap-2">
                    <div className="flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full ${isTyping ? "bg-amber-400 animate-pulse" : "bg-emerald-400"}`} />
                        {!collapsed && <span className="text-[10px] text-slate-400">{isTyping ? "Scrive..." : "Online"}</span>}
                    </div>
                    <button
                        onClick={onToggleCollapse}
                        title={collapsed ? "Apri" : "Comprimi"}
                        className="w-8 h-8 rounded-md flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                            <path d={collapsed ? "M16 5L5 12l11 7V5z" : "M8 5l11 7L8 19V5z"} fill="currentColor" />
                        </svg>
                    </button>
                </div>
            </div>

            <ChatHistory messages={messages} />

            {isTyping && (
                <div className="px-4 pb-1 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-800 dark:bg-slate-700 flex items-center justify-center">
                        <span className="text-[9px] font-bold text-white">AI</span>
                    </div>
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl rounded-bl-sm px-3 py-2 shadow-sm">
                        <div className="flex gap-1 items-center h-4">
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0ms]" />
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:150ms]" />
                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:300ms]" />
                        </div>
                    </div>
                </div>
            )}

            <div className="border-t border-slate-200 dark:border-slate-700 p-3 space-y-2 bg-white dark:bg-slate-900">
                <div className="flex items-center gap-2">
                    <button
                        onClick={onUpload}
                        title="Carica file"
                        className={`w-8 h-8 shrink-0 flex items-center justify-center rounded-md border transition-colors duration-150 ${
                            isPdfUploaded
                                ? "border-slate-200 text-slate-400 hover:bg-slate-100 hover:border-slate-300"
                                : "border-slate-300 text-slate-500 hover:bg-slate-100 hover:border-slate-400 hover:text-slate-700"
                        }`}>
                        <Paperclip size={14} />
                    </button>

                    <input
                        type="text"
                        disabled={!isPdfUploaded}
                        value={inputValue}
                        onChange={(e) => onInputChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={isPdfUploaded ? "Scrivi un messaggio..." : "Carica un PDF per iniziare"}
                        className="flex-1 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md px-3 py-1.5 text-slate-700 dark:text-slate-200 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                    />

                    <button
                        disabled={!isPdfUploaded || !inputValue.trim()}
                        onClick={onSend}
                        className="w-8 h-8 shrink-0 flex items-center justify-center rounded-md bg-slate-800 text-white border border-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-150">
                        <Send size={13} />
                    </button>
                </div>
                <p className="text-[10px] text-slate-300 text-center">
                    {isPdfUploaded ? "Premi Invio per inviare" : "Allega un PDF per abilitare la chat"}
                </p>
            </div>
        </aside>
    );
}
