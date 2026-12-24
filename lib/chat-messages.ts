import { UIMessage } from "ai";

export const getChatTurns = (messages: UIMessage[]):ChatTurn[] => {
    const chatTurns = messages.map((message): ChatTurn =>{

        return{
            id:message.id
        }

    })
};