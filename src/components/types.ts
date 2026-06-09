import React from "react";

export type ViewMode = "pdf" | "markdown" | "translation" | "mermaid";

export interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    fileName?: string;
}

export interface PageData {
    id: number;
    label: string;
    lines: number[];
}

export default {} as React.FC;
