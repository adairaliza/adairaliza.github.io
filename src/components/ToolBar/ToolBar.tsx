import { useDrawing } from "../../context/DrawingContext/DrawingContext";
import { HexColorPicker } from "react-colorful";
import { ToolBarStyled } from "./ToolBarStyled.styled";
import NavBar from "../NavBar/NavBar";
import MusicPlayer from "../MusicPlayer/MusicPlayer";

const ToolBar = () => {
    const {
        selectedTool,
        setSelectedTool,
        selectedColor,
        setSelectedColor,
        undo
    } = useDrawing();

    return (
        <ToolBarStyled className="box-shadow">
            <NavBar />
            <HexColorPicker color={selectedColor} onChange={setSelectedColor} className="padding-25" />
            <div className="toolbar-selections">
                <select
                    className="padding-25 cute-button"
                    value={selectedTool}
                    onChange={(e => {
                        setSelectedTool(e.target.value);
                    })}
                >
                    <option value="brush">Brush</option>
                    <option value="eraser">Eraser</option>
                </select>
                <button className="padding-25 cute-button" onClick={undo}>
                    Undo
                </button>
            </div>

            <MusicPlayer />
        </ToolBarStyled>
    )
}

export default ToolBar;