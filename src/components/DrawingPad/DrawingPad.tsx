import { useEffect, useRef, useState } from 'react';
import { Layer, Line, Stage } from 'react-konva';
import { useDrawing } from '../../context/DrawingContext/DrawingContext';
import { DrawingPadStyled, CanvasStyled } from './DrawingPad.styled';
import NavBar from '../NavBar/NavBar';

const DrawingPad = () => {
    const { selectedTool, selectedColor, brushSize, setUndo } = useDrawing();
    const [lines, setLines] = useState<any[]>([]);
    const isDrawing = useRef(false);

    useEffect(() => {
        setUndo(() => () => {
            setLines((prevLines) => prevLines.slice(0, -1));
        });
    }, [setUndo]);

    const handleMouseDown = (event: any) => {
        isDrawing.current = true;
        const pos = event.target.getStage().getPointerPosition();
        setLines([
            ...lines,
            {
                tool: selectedTool,
                color: selectedColor,
                brushSize: brushSize,
                points: [pos.x, pos.y]
            }
        ]);
    };

    const handleMouseMove = (event: any) => {
        if (!isDrawing.current) return;

        event.evt.preventDefault(); // prevents scrolling on touch devices

        const stage = event.target.getStage();
        const point = stage.getPointerPosition();

        let lastLine = lines[lines.length - 1];
        lastLine.points = lastLine.points.concat([point.x, point.y]);

        lines.splice(lines.length - 1, 1, lastLine);
        setLines(lines.concat());
    };

    const handleMouseUp = () => {
        isDrawing.current = false;
    };

    return (
        <DrawingPadStyled className="box-shadow" width={window.innerWidth * .75} >

            <NavBar />
            <CanvasStyled height={window.innerHeight * .85}>
                <Stage
                    width={window.innerWidth}
                    height={window.innerHeight}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseup={handleMouseUp}
                    onTouchStart={handleMouseDown}
                    onTouchMove={handleMouseMove}
                    onTouchEnd={handleMouseUp}
                >
                    <Layer>
                        {lines.map((line, i) => (
                            <Line
                                key={i}
                                points={line.points}
                                stroke={line.tool === "eraser" ? "#fff" : line.color}
                                strokeWidth={brushSize}
                                tension={0.5}
                                lineCap="round"
                                lineJoin="round"
                                globalCompositeOperation={
                                    line.tool === 'eraser' ? 'destination-out' : 'source-over'
                                }
                            />
                        ))}
                    </Layer>
                </Stage>
            </CanvasStyled>
        </DrawingPadStyled>
    )
}


export default DrawingPad;