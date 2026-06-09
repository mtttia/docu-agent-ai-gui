// React import not required with the new JSX transform
import {FileText, FileCode2, Languages, Download, ChevronRight, Map} from "lucide-react";
import type {ViewMode, PageData} from "./types";

interface CenterPreviewProps {
    isPdfUploaded: boolean;
    activePage: number | null;
    viewMode: ViewMode;
    pages: PageData[];
}

// Local mocks (small subset) to render content similar to original App
const MOCK_MARKDOWN: Record<number, {title: string; body: string[]}> = {
    1: {title: "## Introduzione al Documento", body: ["Paragrafo 1", "Paragrafo 2"]},
    2: {title: "## Metodologia", body: ["Paragrafo 1", "Paragrafo 2"]},
    3: {title: "## Risultati e Analisi", body: ["Paragrafo 1", "Paragrafo 2"]},
    4: {title: "## Conclusioni", body: ["Paragrafo 1", "Paragrafo 2"]},
};

const MOCK_TRANSLATIONS = MOCK_MARKDOWN;

function PdfPageMock({page}: {page: PageData}) {
    return (
        <div className="w-full h-full flex items-start justify-center pt-6 bg-slate-800 dark:bg-slate-900">
            <div className="w-105 min-h-130 bg-white rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm p-8 space-y-3">
                <div className="h-2 bg-slate-800 dark:bg-slate-200 rounded-full w-2/3 mb-4" />
                <div className="h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full w-full" />
                <div className="h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full w-5/6" />
                <div className="h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full w-4/5" />
                <div className="h-36 bg-slate-100 dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 my-4 flex items-center justify-center">
                    <span className="text-xs text-slate-300 dark:text-slate-400 font-medium">[ Figura {page.id} ]</span>
                </div>
                {page.lines.concat(page.lines).map((w, i) => (
                    <div key={i} className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full" style={{width: `${w}%`}} />
                ))}
                <div className="text-right pt-4">
                    <span className="text-[10px] text-slate-300 dark:text-slate-400">— {page.id} —</span>
                </div>
            </div>
        </div>
    );
}

function MarkdownMock({page, mode}: {page: PageData; mode: "markdown" | "translation"}) {
    const data = mode === "markdown" ? MOCK_MARKDOWN[page.id] : MOCK_TRANSLATIONS[page.id];
    return (
        <div className="w-full h-full flex items-start justify-center pt-6 bg-slate-800 dark:bg-slate-900">
            <div className="w-130 min-h-100 bg-white rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm p-8">
                <div className="mb-1 flex items-center gap-2">
                    {mode === "markdown" ? (
                        <FileCode2 size={14} className="text-slate-400 dark:text-slate-400" />
                    ) : (
                        <Languages size={14} className="text-slate-400 dark:text-slate-400" />
                    )}
                    <span className="text-[10px] font-medium text-slate-400 dark:text-slate-400 uppercase tracking-wider">
                        {mode === "markdown" ? "Markdown" : "Traduzione"} · Pagina {page.id}
                    </span>
                </div>
                <div className="border-t border-slate-100 dark:border-slate-700 pt-5 space-y-4">
                    <h2 className="text-base font-semibold text-slate-800 dark:text-slate-200">{data.title.replace("## ", "")}</h2>
                    {data.body.map((p, i) => (
                        <p key={i} className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {p}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}

function MermaidMock({page}: {page: PageData}) {
    return (
        <div className="w-full h-full flex items-start justify-center pt-6 bg-slate-800 dark:bg-slate-900">
            <div className="w-140 min-h-105 bg-white rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-700">
                    <Map size={14} className="text-slate-400 dark:text-slate-400" />
                    <span className="text-[10px] font-medium text-slate-400 dark:text-slate-400 uppercase tracking-wider">
                        Mappa concettuale · Pagina {page.id}
                    </span>
                </div>
                <div className="flex flex-col items-center gap-3 py-4">
                    <div className="px-4 py-2 bg-slate-800 text-white text-xs font-medium rounded-md">Documento PDF</div>
                    <div className="w-px h-5 bg-slate-300 dark:bg-slate-600" />
                    <div className="flex gap-6">
                        <div className="flex flex-col items-center gap-2">
                            <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs rounded-md">
                                Sezione A
                            </div>
                            <div className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
                            <div className="px-3 py-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 text-[11px] rounded">
                                Concetto 1.1
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs rounded-md">
                                Sezione B
                            </div>
                            <div className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
                            <div className="px-3 py-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 text-[11px] rounded">
                                Concetto 2.1
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs rounded-md">
                                Sezione C
                            </div>
                            <div className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
                            <div className="px-3 py-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 text-[11px] rounded">
                                Concetto 3.1
                            </div>
                        </div>
                    </div>
                    <div className="mt-2 px-4 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 text-[11px] rounded-md">
                        Sintesi Finale
                    </div>
                </div>
                <p className="text-center text-[10px] text-slate-300 dark:text-slate-400 mt-3 font-mono">PREVIEW DELLA MIND MAP CON MERMAID</p>
            </div>
        </div>
    );
}

export default function CenterPreview({isPdfUploaded, activePage, viewMode, pages}: CenterPreviewProps) {
    const page = pages.find((p) => p.id === activePage) ?? null;

    const showDownloadDoc = viewMode === "pdf";
    const showDownloadPage = viewMode === "pdf" || viewMode === "markdown" || viewMode === "translation";
    const showDownloadMap = viewMode === "mermaid";

    return (
        <main className="flex-1 flex flex-col panel-bg min-w-0 h-full">
            <div className="flex-1 overflow-y-auto relative">
                {!isPdfUploaded ? (
                    <div className="flex flex-col items-center justify-center h-full text-center px-8">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4">
                            <FileText size={22} className="text-slate-300" />
                        </div>
                        <p className="text-sm font-medium text-slate-400 dark:text-slate-200">Nessun documento caricato</p>
                        <p className="text-xs text-slate-300 dark:text-slate-400 mt-1">Carica un PDF dalla chat per iniziare</p>
                    </div>
                ) : !page ? (
                    <div className="flex flex-col items-center justify-center h-full text-center px-8">
                        <ChevronRight size={20} className="text-slate-300 mb-3" />
                        <p className="text-sm text-slate-400 dark:text-slate-300">Seleziona una pagina dalla barra sinistra</p>
                    </div>
                ) : viewMode === "pdf" ? (
                    <PdfPageMock page={page} />
                ) : viewMode === "markdown" || viewMode === "translation" ? (
                    <MarkdownMock page={page} mode={viewMode} />
                ) : (
                    <MermaidMock page={page} />
                )}
            </div>

            {isPdfUploaded && page && (
                <div className="border-t border-slate-100 dark:border-slate-700 px-4 py-2.5 flex items-center justify-end gap-2 bg-white dark:bg-slate-900">
                    {showDownloadDoc && (
                        <button className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 transition-colors duration-150">
                            <Download size={12} />
                            Scarica documento
                        </button>
                    )}
                    {showDownloadPage && (
                        <button className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 transition-colors duration-150">
                            <Download size={12} />
                            Scarica pagina
                        </button>
                    )}
                    {showDownloadMap && (
                        <button className="inline-flex items-center gap-1.5 text-xs font-medium text-white bg-slate-800 border border-slate-800 rounded-md px-3 py-1.5 hover:bg-slate-700 transition-colors duration-150">
                            <Download size={12} />
                            Scarica mappa
                        </button>
                    )}
                </div>
            )}
        </main>
    );
}
