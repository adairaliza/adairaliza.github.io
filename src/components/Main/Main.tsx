import { CollaborationProvider } from "../../context/CollaborationContext";
import { DrawingProvider } from "../../context/DrawingContext";
import DrawingPad from "../DrawingPad/DrawingPad";
import ToolBar from "../ToolBar/ToolBar";
import { MainStyled } from "./Main.styled";

const Main = () => {

    return (
        <MainStyled>
            <CollaborationProvider>
                <DrawingProvider>
                    <ToolBar />
                    <DrawingPad />
                </DrawingProvider>
            </CollaborationProvider>
        </MainStyled>
    )
}

export default Main;