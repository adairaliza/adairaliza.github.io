import { useState } from "react";
import { UserModalStyled } from "./UserModal.styled";
import { useCollaboration } from "../../context/CollaborationContext";

const UserModal = () => {
    const room = useCollaboration();
    const [input, setInput] = useState<string>("");

    const saveUsername = () => {
        room?.awareness.setLocalStateField("user", {
            color: room.awareness.getLocalState()?.user.color,
            name: input
        });

        localStorage.setItem("lets-draw-username", input);
    }

    return (
        <UserModalStyled>
            <div>
                <form>
                    <input
                        type="text"
                        className="cute-input"
                        placeholder="Enter your username :)"
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button
                        onClick={() => saveUsername()}
                        className="cute-button"
                    >join</button>
                </form>
            </div>
        </UserModalStyled>
    )
}

export default UserModal;