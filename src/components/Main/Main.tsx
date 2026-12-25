import { DrawingProvider } from "../../context/DrawingContext/DrawingContext";
import DrawingPad from "../DrawingPad/DrawingPad";
import ToolBar from "../ToolBar/ToolBar";
import { MainStyled } from "./Main.styled";

const Main = () => {

    return (
        <MainStyled>
            <DrawingProvider>
                <ToolBar />
                <DrawingPad />
            </DrawingProvider>
        </MainStyled>
    )
}

export default Main;