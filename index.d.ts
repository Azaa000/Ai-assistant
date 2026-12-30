type ChatTurn = {
    id: string;
    prompt: string;
    answer: string;
};

type GeneratedImage = {
    url: string;
    prompt: string;
};

type Workspace = {
    turns: Chatturn[];
    pending: boolean;
    image: GeneratedImage | null;
    send: (prompt: string) => Promise<boolean>
};