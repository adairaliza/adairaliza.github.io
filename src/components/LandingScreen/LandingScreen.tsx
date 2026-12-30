import { useEffect, useState } from "react";

import ToolBar from "../ToolBar/ToolBar";
import DrawingPad from "../DrawingPad/DrawingPad";
import UserModal from "../UserModal/UserModal";

import { useCollaboration } from "../../context/CollaborationContext"

import { LandingScreenStyled } from "./LandingScreen.styled";

const LandingScreen = () => {
    const room = useCollaboration();
    const [username, setUsername] = useState<string>("");

    useEffect(() => {
        if (!room || username) return;
        const userState = room.awareness.getLocalState()?.user.name;
        if (userState) setUsername(userState);
    }, [room]);

    return (
        <LandingScreenStyled>
            {username ? (
                <>
                    <ToolBar />
                    <DrawingPad />
                </>

            ) : <UserModal />}
        </LandingScreenStyled>
    )
}

export default LandingScreen;