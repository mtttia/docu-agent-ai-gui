// React import not required with the new JSX transform
import {FileText} from "lucide-react";
import type {Message} from "./types";

interface ChatMessageProps {
    message: Message;
}

export default function ChatMessage({message}: ChatMessageProps) {
    const isUser = message.role === "user";
    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            {!isUser && (
                <div className="w-6 h-6 rounded-full bg-slate-800 dark:bg-slate-700 flex items-center justify-center mr-2 mt-0.5 shrink-0">
                    <span className="text-[9px] font-bold text-white">AI</span>
                </div>
            )}
            <div
                className={`max-w-[78%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    isUser
                        ? "bg-slate-800 text-white rounded-br-sm"
                        : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-bl-sm shadow-sm"
                }`}>
                {message.fileName && (
                    <div className="flex items-center gap-1.5 mb-1.5 text-xs font-medium text-slate-300">
                        <FileText size={11} />
                        <span>{message.fileName}</span>
                    </div>
                )}
                {message.content}
            </div>
        </div>
    );
}
