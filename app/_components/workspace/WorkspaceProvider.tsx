"use client";

import { chatTransport } from "@/lib/server-chat-transport";
import { useChat } from "@ai-sdk/react";
import { generateImage } from "ai";
import { usePathname } from "next/navigation";
import { getChatTurns } from "@/lib/chat-messages";
import { generateAssistntImage } from "@/app/actions";
import { createContext, useContext, useState, type PropsWithChildren } from "react";

const WorkspaceContext = createContext<Workspace | null>(null);

export const useWorkspaceContext = () => useContext(WorkspaceContext)!;

export const WorkspaceProvider = ({ children }: PropsWithChildren) => {
    const isImagePage = usePathname() === "/generate-image";

    const [ image, setImage ] = useState<GeneratedImage | null>(null);
    const [ isGeneratingImage, setIsGeneratingImage ] = useState(false);
    
    const { messages, sendMessage,status } = useChat({ transport: chatTransport});

    const isChatBusy = status === "submitted" || status === "streaming";
    const pending = isImagePage ? isGeneratingImage : isChatBusy;

    const turns= getChatTurns(messages)

    const send = async (rawPropmt: string): Promise<boolean> => {
        const prompt = rawPropmt.trim();
        
        try {
            if (isImagePage) {
                setIsGeneratingImage(true);
                const generatedImage = await generateAssistntImage(prompt);
                setIsGeneratingImage(false);
                setImage(generatedImage);
            }else {
            }

            return true;
        }catch {
            return false;
        }
    };

    const workspace: Workspace = {
        turns,
        pending,
        image,
        send
    };

    return<WorkspaceContext.Provider value={workspace}>{children}</WorkspaceContext.Provider>;
}
