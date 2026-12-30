import { CollaborationProvider } from "../../context/CollaborationContext";
import { DrawingProvider } from "../../context/DrawingContext";
import LandingScreen from "../LandingScreen/LandingScreen";
import { MainStyled } from "./Main.styled";

const Main = () => {
    return (
        <MainStyled>
            <CollaborationProvider>
                <DrawingProvider>
                    <LandingScreen />
                </DrawingProvider>
            </CollaborationProvider>
        </MainStyled>
    )
}

export default Main;
