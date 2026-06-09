import {useState, useRef, useEffect} from "react";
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
    const [leftWidth, setLeftWidth] = useState<number>(288); // w-72
    const [rightWidth, setRightWidth] = useState<number>(384); // w-96
    const [leftCollapsed, setLeftCollapsed] = useState<boolean>(false);
    const [rightCollapsed, setRightCollapsed] = useState<boolean>(false);
    const leftPrev = useRef<number>(leftWidth);
    const rightPrev = useRef<number>(rightWidth);
    const resizing = useRef<"left" | "right" | null>(null);
    const startX = useRef<number>(0);
    const startWidth = useRef<number>(0);

    const COLLAPSED_WIDTH = 44;
    const MIN_WIDTH = 160;
    const MAX_WIDTH = 800;

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!resizing.current) return;
            const delta = e.clientX - startX.current;
            if (resizing.current === "left") {
                let nw = startWidth.current + delta;
                nw = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, nw));
                setLeftWidth(nw);
                leftPrev.current = nw;
            } else if (resizing.current === "right") {
                let nw = startWidth.current - delta;
                nw = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, nw));
                setRightWidth(nw);
                rightPrev.current = nw;
            }
        };

        const handleMouseUp = () => {
            resizing.current = null;
            document.body.style.cursor = "";
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, []);

    const startResize = (side: "left" | "right") => (e: React.MouseEvent) => {
        e.preventDefault();
        resizing.current = side;
        startX.current = e.clientX;
        startWidth.current = side === "left" ? leftWidth : rightWidth;
        // if collapsed, expand to previous width on start
        if (side === "left" && leftCollapsed) {
            setLeftCollapsed(false);
            setLeftWidth(leftPrev.current || 288);
        }
        if (side === "right" && rightCollapsed) {
            setRightCollapsed(false);
            setRightWidth(rightPrev.current || 384);
        }
        document.body.style.cursor = "col-resize";
    };

    const toggleLeft = () => {
        if (!leftCollapsed) {
            leftPrev.current = leftWidth;
            setLeftCollapsed(true);
        } else {
            setLeftCollapsed(false);
            setLeftWidth(leftPrev.current || 288);
        }
    };

    const toggleRight = () => {
        if (!rightCollapsed) {
            rightPrev.current = rightWidth;
            setRightCollapsed(true);
        } else {
            setRightCollapsed(false);
            setRightWidth(rightPrev.current || 384);
        }
    };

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
            <div style={{width: leftCollapsed ? COLLAPSED_WIDTH : leftWidth}} className="shrink-0">
                <SidebarLeft
                    isPdfUploaded={isPdfUploaded}
                    pages={MOCK_PAGES}
                    activePage={activePage}
                    selectedPages={selectedPages}
                    viewMode={viewMode}
                    onActivatePage={handleActivatePage}
                    onSelectPage={handleSelectPage}
                    onViewModeChange={setViewMode}
                    collapsed={leftCollapsed}
                    onToggleCollapse={toggleLeft}
                />
            </div>

            {/* left resizer */}
            <div onMouseDown={startResize("left")} className="w-1 cursor-col-resize hover:bg-slate-200" />

            <CenterPreview isPdfUploaded={isPdfUploaded} activePage={activePage} viewMode={viewMode} pages={MOCK_PAGES} />

            {/* right resizer */}
            <div onMouseDown={startResize("right")} className="w-1 cursor-col-resize hover:bg-slate-200" />

            <div style={{width: rightCollapsed ? COLLAPSED_WIDTH : rightWidth}} className="shrink-0">
                <SidebarRight
                    messages={messages}
                    inputValue={inputValue}
                    onInputChange={setInputValue}
                    onSend={handleSend}
                    onUpload={handleUpload}
                    isPdfUploaded={isPdfUploaded}
                    isTyping={isTyping}
                    collapsed={rightCollapsed}
                    onToggleCollapse={toggleRight}
                />
            </div>
        </div>
    );
}
