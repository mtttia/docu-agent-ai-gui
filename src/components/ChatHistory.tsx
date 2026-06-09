import {useRef, useEffect} from "react";
import type {Message} from "./types";
import ChatMessage from "./ChatMessage";

interface ChatHistoryProps {
    messages: Message[];
}

export default function ChatHistory({messages}: ChatHistoryProps) {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({behavior: "smooth"});
    }, [messages]);

    return (
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
            ))}
            <div ref={bottomRef} />
        </div>
    );
}
