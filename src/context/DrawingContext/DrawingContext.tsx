import { createContext, ReactNode, useContext, useState } from "react";

interface IDrawingContext {
    selectedTool: string,
    setSelectedTool: (tool: string) => void,
    selectedColor: string,
    setSelectedColor: (color: string) => void,
    brushSize: number,
    setBrushSize: (size: number) => void,
    undo: () => void,
    setUndo: (undo: () => void) => void,
}

const DrawingContext = createContext<IDrawingContext | undefined>(undefined);

export const DrawingProvider = ({ children }: { children: ReactNode }) => {
    const [selectedTool, setSelectedTool] = useState<string>("brush");
    const [selectedColor, setSelectedColor] = useState<string>("#ff6dce");
    const [brushSize, setBrushSize] = useState<number>(5);
    const [undo, setUndo] = useState<() => void>(() => () => { });

    return (
        <DrawingContext.Provider
            value={{
                selectedTool,
                setSelectedTool,
                selectedColor,
                setSelectedColor,
                brushSize,
                setBrushSize,
                undo,
                setUndo,
            }}
        >
            {children}
        </DrawingContext.Provider>
    )
}

export const useDrawing = () => {
    const context = useContext(DrawingContext);

    if (!context) {
        throw new Error("useDrawing must be used within a DrawingProvider");
    }

    return context;
}