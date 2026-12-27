import { useEffect, useState } from "react";
import { HexColorPicker } from "react-colorful";

import NavBar from "../NavBar/NavBar";
import MusicPlayer from "../MusicPlayer/MusicPlayer";

import { useDrawing } from "../../context/DrawingContext";
import { useCollaboration } from "../../context/CollaborationContext";

import { ToolBarStyled } from "./ToolBarStyled.styled";

const ToolBar = () => {
    const {
        selectedTool,
        setSelectedTool,
        selectedColor,
        setSelectedColor,
        brushSize,
        setBrushSize
    } = useDrawing();

    const room = useCollaboration();

    const [canUndo, setCanUndo] = useState(false);

    useEffect(() => {
        if (!room) {
            setCanUndo(false);
            return;
        }

        const updateUndoState = () => {
            setCanUndo(room.undoManager.undoStack.length > 0);
        };

        room.undoManager.on("stack-item-added", updateUndoState);
        room.undoManager.on("stack-item-popped", updateUndoState);
        room.undoManager.on("stack-cleared", updateUndoState);

        updateUndoState();

        return () => {
            room.undoManager.off("stack-item-added", updateUndoState);
            room.undoManager.off("stack-item-popped", updateUndoState);
            room.undoManager.off("stack-cleared", updateUndoState);
        };
    }, [room]);

    return (
        <ToolBarStyled className="box-shadow">
            <NavBar />
            <HexColorPicker color={selectedColor} onChange={setSelectedColor} className="padding-25" />
            <div className="toolbar-selections">
                <input type="range" className="slider" min="0" max="100" value={brushSize} onChange={(e) => setBrushSize(e.target.valueAsNumber)} />
                <select
                    className="padding-25 cute-button"
                    value={selectedTool}
                    onChange={e => setSelectedTool(e.target.value)}
                >
                    <option value="brush">Brush</option>
                    <option value="eraser">Eraser</option>
                </select>

                <button
                    className="padding-25 cute-button"
                    onClick={() => room?.undoManager.undo()}
                    disabled={!canUndo}
                >
                    Undo
                </button>
            </div>

            <MusicPlayer />
        </ToolBarStyled>
    );
};

export default ToolBar;