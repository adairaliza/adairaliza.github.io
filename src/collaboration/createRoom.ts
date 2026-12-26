import { Doc, UndoManager } from "yjs";
import { WebrtcProvider } from "y-webrtc";

export interface Stroke {
    id: string;
    tool: "brush" | "eraser";
    color: string;
    brushSize: number;
    points: number[];
}

export function createRoom(roomId: string) {
    const doc = new Doc();

    const provider = new WebrtcProvider(
        `my-drawing-app-${roomId}`,
        doc,
        {
            signaling: [
                "https://y-webrtc-signaling-2q8s.onrender.com"
            ]
        }
    );

    const messages = doc.getArray<string>("test-messages");
    const strokes = doc.getArray<Stroke>("drawing-strokes");

    const undoOrigin = {};

    const undoManager = new UndoManager(strokes, {
        trackedOrigins: new Set([undoOrigin])
    });

    provider.on("status", (event) => {
        console.log("Connection status:", event);
    });

    provider.on("peers", (event) => {
        console.log("Peer update:", event);
    });

    return {
        doc,
        provider,
        messages,
        strokes,
        undoManager,
        undoOrigin,

        destroy() {
            undoManager.destroy();
            provider.destroy();
            doc.destroy();
        }
    };
}