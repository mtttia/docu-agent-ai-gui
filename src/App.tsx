import {useState, useEffect} from "react";
import SidebarLeft from "./components/SidebarLeft.tsx";
import CenterPreview from "./components/CenterPreview.tsx";
import SidebarRight from "./components/SidebarRight.tsx";
import type {ViewMode, Message, PageData} from "./components/types.ts";

// ─────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────
const MOCK_PAGES: PageData[] = [
    {id: 1, label: "Pagina 1", lines: [90, 70, 85, 60, 75]},
    {id: 2, label: "Pagina 2", lines: [80, 65, 90, 55, 70]},
    {id: 3, label: "Pagina 3", lines: [75, 80, 60, 85, 65]},
    {id: 4, label: "Pagina 4", lines: [85, 55, 75, 70, 80]},
];

// Sub-components have been split into `src/components/*` files.

// ─────────────────────────────────────────────
// MOCK CHAT RESPONSES
// ─────────────────────────────────────────────

const LLM_UPLOAD_RESPONSE =
    "Ho ricevuto e analizzato il documento. Il PDF contiene 4 pagine e tratta argomenti tecnici strutturati in sezioni. Puoi selezionare una pagina nella barra sinistra per visualizzarla, oppure chiedermi informazioni specifiche sul contenuto.";

const LLM_RESPONSES = [
    "Ho analizzato il contenuto della pagina selezionata. Posso fornirti un riassunto dettagliato o rispondere a domande specifiche.",
    "Ottima domanda! Basandomi sul documento caricato, posso elaborare questa informazione ulteriormente. Vuoi che generi anche la mappa concettuale?",
    "La traduzione di questa sezione è disponibile. Ho identificato i termini tecnici chiave e li ho contestualizzati nel glossario del documento.",
    "Il documento presenta una struttura chiara. La sezione che hai selezionato fa riferimento a concetti precedentemente introdotti nella pagina 1.",
];

// ─────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────

let msgCounter = 10;
const uid = () => String(++msgCounter);

export default function App() {
    const [isPdfUploaded, setIsPdfUploaded] = useState(false);
    const [activePage, setActivePage] = useState<number | null>(null);
    const [selectedPages, setSelectedPages] = useState<number[]>([]);
    const [viewMode, setViewMode] = useState<ViewMode>("pdf");
    const [isTyping, setIsTyping] = useState(false);
    const [inputValue, setInputValue] = useState("");

    // Resizable sidebars state
    const [leftWidth] = useState<number>(288); // w-72 (fixed)
    const [rightWidth] = useState<number>(384); // w-96 (fixed)
    const [leftCollapsed, setLeftCollapsed] = useState<boolean>(false);
    const [rightCollapsed, setRightCollapsed] = useState<boolean>(false);

    // collapsed width is represented by showing a floating button instead of a panel

    const toggleLeft = () => {
        setLeftCollapsed((s) => !s);
    };

    const toggleRight = () => {
        setRightCollapsed((s) => !s);
    };

    // Sync UI with system dark mode preference
    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return;
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const apply = (isDark: boolean) => {
            if (isDark) document.documentElement.classList.add("dark");
            else document.documentElement.classList.remove("dark");
        };
        apply(mq.matches);
        const handler = (e: MediaQueryListEvent) => apply(e.matches);
        try {
            mq.addEventListener("change", handler);
        } catch (err) {
            // Safari old API
            // @ts-ignore
            mq.addListener(handler);
        }
        return () => {
            try {
                mq.removeEventListener("change", handler);
            } catch (err) {
                // @ts-ignore
                mq.removeListener(handler);
            }
        };
    }, []);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "assistant",
            content: "Benvenuto. Per iniziare, allega un file PDF usando il pulsante di caricamento qui sotto.",
        },
    ]);

    const addMessage = (msg: Omit<Message, "id">) => {
        setMessages((prev) => [...prev, {...msg, id: uid()}]);
    };

    const handleUpload = () => {
        if (isPdfUploaded) return;

        const fakeFileName = "documento_ricerca_2024.pdf";

        addMessage({
            role: "user",
            content: "Ho caricato il file:",
            fileName: fakeFileName,
        });

        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            setIsPdfUploaded(true);
            addMessage({
                role: "assistant",
                content: LLM_UPLOAD_RESPONSE,
            });
        }, 1600);
    };

    const handleSend = () => {
        if (!inputValue.trim() || !isPdfUploaded) return;
        const text = inputValue.trim();
        setInputValue("");
        addMessage({role: "user", content: text});
        setIsTyping(true);
        setTimeout(
            () => {
                setIsTyping(false);
                addMessage({
                    role: "assistant",
                    content: LLM_RESPONSES[Math.floor(Math.random() * LLM_RESPONSES.length)],
                });
            },
            1200 + Math.random() * 800,
        );
    };

    const handleSelectPage = (id: number) => {
        setSelectedPages((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
    };

    const handleActivatePage = (id: number) => {
        setActivePage((prev) => (prev === id ? null : id));
    };

    return (
        <div className="h-screen w-screen flex overflow-hidden bg-white font-sans">
            {/* Left sidebar or floating opener */}
            {!leftCollapsed ? (
                <div style={{width: leftWidth}} className="shrink-0">
                    <SidebarLeft
                        isPdfUploaded={isPdfUploaded}
                        pages={MOCK_PAGES}
                        activePage={activePage}
                        selectedPages={selectedPages}
                        viewMode={viewMode}
                        onActivatePage={handleActivatePage}
                        onSelectPage={handleSelectPage}
                        onViewModeChange={setViewMode}
                        onToggleCollapse={toggleLeft}
                    />
                </div>
            ) : (
                <button
                    onClick={toggleLeft}
                    aria-label="Apri barra sinistra"
                    className="fixed left-2 top-1/2 z-50 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center shadow-lg hover:bg-slate-700">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            )}

            <CenterPreview isPdfUploaded={isPdfUploaded} activePage={activePage} viewMode={viewMode} pages={MOCK_PAGES} />

            {/* Right sidebar or floating opener */}
            {!rightCollapsed ? (
                <div style={{width: rightWidth}} className="shrink-0">
                    <SidebarRight
                        messages={messages}
                        inputValue={inputValue}
                        onInputChange={setInputValue}
                        onSend={handleSend}
                        onUpload={handleUpload}
                        isPdfUploaded={isPdfUploaded}
                        isTyping={isTyping}
                        onToggleCollapse={toggleRight}
                    />
                </div>
            ) : (
                <button
                    onClick={toggleRight}
                    aria-label="Apri barra destra"
                    className="fixed right-2 top-1/2 z-50 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center shadow-lg hover:bg-slate-700">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            )}
        </div>
    );
}
