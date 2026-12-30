import { Doc, UndoManager } from "yjs";
import { WebrtcProvider } from "y-webrtc";

export interface IStroke {
    id: string;
    tool: "brush" | "eraser";
    color: string;
    brushSize: number;
    points: number[];
}

export interface ICollaborator {
    name: string;
    color: string;
}

export interface ICursorPosition {
    x: number,
    y: number,
}

export function createRoom(roomId: string) {
    const doc = new Doc();

    const provider = new WebrtcProvider(
        `my-drawing-app-${roomId}`,
        doc,
        {
            signaling: ["ws://localhost:4444"]
            // signaling: ["https://y-webrtc-signaling-2q8s.onrender.com"]
        }
    );

    /* context of current user */
    let awareness = provider.awareness;
    const colors = [
        "#910951",
        "#f897ca",
        "#4c042a",
        "#7f3b63",
        "#a57692",
        "#7c4dff",
        "#b388ff",
    ];

    const getUsername = localStorage.getItem("lets-draw-username");

    let user: ICollaborator = {
        name: getUsername && getUsername.length > 0 ? getUsername : "",
        color: colors[Math.floor(Math.random() * colors.length)]
    }

    awareness.setLocalStateField("user", user);

    const messages = doc.getArray<string>("test-messages");
    const strokes = doc.getArray<IStroke>("drawing-strokes");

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
        awareness,
        user,
        updateUser(userDetail: ICollaborator) {
            user = userDetail;
        },
        destroy() {
            undoManager.destroy();
            provider.destroy();
            doc.destroy();
        }
    };
}