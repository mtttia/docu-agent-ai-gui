// React import not required with the new JSX transform
import type {PageData} from "./types";

interface PageThumbnailProps {
    page: PageData;
    isActive: boolean;
    isSelected: boolean;
    onSelect: (id: number) => void;
    onActivate: (id: number) => void;
}

export default function PageThumbnail({page, isActive, isSelected, onSelect, onActivate}: PageThumbnailProps) {
    return (
        <div
            className={`relative rounded-lg border cursor-pointer transition-all duration-150 overflow-hidden select-none ${
                isActive
                    ? "border-slate-400 ring-2 ring-slate-300 shadow-sm dark:border-slate-500 dark:ring-slate-700"
                    : "border-slate-200 hover:border-slate-300 hover:shadow-sm dark:border-slate-700"
            } bg-white dark:bg-slate-900`}
            onClick={() => onActivate(page.id)}>
            <div className="p-2.5 pt-3 pb-7">
                <div className="space-y-1.5">
                    <div className="h-1.5 bg-slate-300 rounded-full w-3/4" />
                    {page.lines.map((w, i) => (
                        <div key={i} className="h-1 bg-slate-200 rounded-full" style={{width: `${w}%`}} />
                    ))}
                    <div className="h-8 bg-slate-100 rounded mt-1.5 border border-slate-200" />
                    <div className="h-1 bg-slate-200 rounded-full w-4/5" />
                    <div className="h-1 bg-slate-200 rounded-full w-2/3" />
                </div>
            </div>

            <div className="absolute bottom-1.5 right-2 text-[10px] font-medium text-slate-400">{page.id}</div>

            <div
                className="absolute bottom-1.5 left-2"
                onClick={(e) => {
                    e.stopPropagation();
                    onSelect(page.id);
                }}>
                <div
                    className={`w-4 h-4 rounded border-2 transition-colors duration-100 flex items-center justify-center ${
                        isSelected ? "bg-slate-800 border-slate-800" : "bg-white border-slate-300 hover:border-slate-500"
                    }`}>
                    {isSelected && (
                        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1.5 4L3 5.5L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    )}
                </div>
            </div>
        </div>
    );
}
