import { useEffect, useRef, useState } from "react";
import { Group, Layer, Line, Stage, Text, Wedge } from "react-konva";

import NavBar from "../NavBar/NavBar";

import { useDrawing } from "../../context/DrawingContext";
import { useCollaboration } from "../../context/CollaborationContext";

import { IStroke } from "../../collaboration/createRoom";

import { DrawingPadStyled, CanvasStyled } from "./DrawingPad.styled";

interface IRemoteCursor {
    clientId: number;
    name: string;
    color: string;
    x: number;
    y: number;
}

const DrawingPad = () => {
    const {
        selectedTool,
        selectedColor,
        brushSize
    } = useDrawing();
    const room = useCollaboration();

    const HEIGHT = 2160;
    const WIDTH = 3840;

    const [lines, setLines] = useState<IStroke[]>([]);
    const [activeStroke, setActiveStroke] = useState<IStroke | null>(null);
    const [remoteCursors, setRemoteCursors] = useState<IRemoteCursor[]>([]);

    const isDrawing = useRef(false);

    useEffect(() => {
        if (!room) return;

        const syncStrokes = () => {
            setLines(room.strokes.toArray());
        };

        room.strokes.observe(syncStrokes);
        syncStrokes();

        return () => {
            room.strokes.unobserve(syncStrokes);
        };
    }, [room]);

    useEffect(() => {
        if (!room) return;

        const syncCursors = () => {
            const states = Array.from(room.awareness.getStates().entries());
            const cursors: IRemoteCursor[] = states.filter(([clientId, state]) => {
                return (
                    clientId !== room.awareness.clientID &&
                    state.user &&
                    state.cursor
                );
            }).map(([clientId, state]) => ({
                clientId,
                name: state.user.name,
                color: state.user.color,
                x: state.cursor.x,
                y: state.cursor.y
            }));
            setRemoteCursors(cursors);
        }

        room.awareness.on("change", syncCursors);
        syncCursors();

        return () => {
            room.awareness.off("change", syncCursors);
        }
    }, [room]);

    const handleMouseDown = (event: any) => {
        if (!room) return;

        const stage = event.target.getStage();
        const pos = stage.getPointerPosition();

        if (!pos) return;

        isDrawing.current = true;

        setActiveStroke({
            id: crypto.randomUUID(),
            tool: selectedTool as "brush" | "eraser",
            color: selectedColor,
            brushSize: brushSize,
            points: [pos.x, pos.y]
        });
    };

    const handleMouseMove = (event: any) => {
        if (!room) return;

        const stage = event.target.getStage();
        const point = stage.getPointerPosition();
        if (!point) return;

        room.awareness.setLocalStateField("cursor", {
            x: point.x,
            y: point.y
        });

        if (!isDrawing.current) return;

        event.evt.preventDefault();

        setActiveStroke((previousStroke) => {
            if (!previousStroke) return null;

            return {
                ...previousStroke,
                points: [
                    ...previousStroke.points,
                    point.x,
                    point.y
                ]
            };
        });
    };

    const handleMouseLeave = () => {
        handleMouseUp();
        if (room) {
            room.awareness.setLocalStateField("cursor", null);
        }
    }

    const handleMouseUp = () => {
        if (!isDrawing.current) return;

        isDrawing.current = false;

        if (activeStroke && room) {
            room.doc.transact(() => {
                room.strokes.push([activeStroke]);
            }, room.undoOrigin);
        }

        setActiveStroke(null);
    };

    const renderedLines = activeStroke
        ? [...lines, activeStroke]
        : lines;

    return (
        <DrawingPadStyled
            className="box-shadow"
        >
            <NavBar />
            <div id="canvas-wrapper">
                <CanvasStyled>
                    <Stage
                        width={WIDTH}
                        height={HEIGHT}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseLeave}
                        onTouchStart={handleMouseDown}
                        onTouchMove={handleMouseMove}
                        onTouchEnd={handleMouseUp}
                    >
                        <Layer>
                            {remoteCursors.map((cursor) => (
                                <Group
                                    key={cursor.clientId}
                                    x={cursor.x}
                                    y={cursor.y}
                                    listening={false}
                                >
                                    <Wedge
                                        x={0}
                                        y={0}
                                        radius={30}
                                        angle={55}
                                        rotation={15}
                                        fill={cursor.color}
                                        strokeWidth={2}
                                    />
                                    <Text
                                        x={25}
                                        y={25}
                                        text={cursor.name}
                                        fontSize={14}
                                        fontFamily="Arial"
                                        fill={cursor.color}
                                        strokeWidth={1}
                                        lineJoin="round"
                                    />
                                </Group>
                            ))}
                            {renderedLines.map((line) => (
                                <Line
                                    key={line.id}
                                    points={line.points}
                                    stroke={
                                        line.tool === "eraser"
                                            ? "#fff"
                                            : line.color
                                    }
                                    strokeWidth={line.brushSize}
                                    tension={0.5}
                                    lineCap="round"
                                    lineJoin="round"
                                    globalCompositeOperation={
                                        line.tool === "eraser"
                                            ? "destination-out"
                                            : "source-over"
                                    }
                                />
                            ))}
                        </Layer>
                    </Stage>
                </CanvasStyled>
            </div>
        </DrawingPadStyled>
    );
};

export default DrawingPad;