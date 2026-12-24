type ChatTurn = {
    id: string;
    prompst: string;
    answer: string;
};

type GeneratedImage = {
    url: string;
    prompt: string;
};

type Workspace = {
    turns: Chatturn[];
    pendin: boolean;
    image: GeneratedImage | null;
    send: (prompt: string) => Promise<boolean>
};