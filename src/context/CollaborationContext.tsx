import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { createRoom } from "../collaboration/createRoom";

type CollaborationRoom = ReturnType<typeof createRoom>;

const CollaborationContext = createContext<CollaborationRoom | null | undefined>(undefined);

export const CollaborationProvider = ({ children }: { children: ReactNode }) => {
    const [room, setRoom] = useState<CollaborationRoom | null>(null);

    useEffect(() => {
        const sharedRoom = createRoom("test-room-123");

        setRoom(sharedRoom);

        return () => {
            sharedRoom.destroy();
        };
    }, []);

    return (
        <CollaborationContext.Provider value={room}>
            {children}
        </CollaborationContext.Provider>
    );
};

export const useCollaboration = () => {
    const context = useContext(CollaborationContext);

    if (context === undefined) {
        throw new Error("useCollaboration must be used within a CollaborationProvider");
    }

    return context;
};