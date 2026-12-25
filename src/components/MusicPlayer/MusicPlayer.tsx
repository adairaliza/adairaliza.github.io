import { useState } from "react";
import { MusicPlayerStyled } from "./MusicPlayerStyled.styled";

const MusicPlayer = () => {
    const [input, setInput] = useState<string>("");
    const [videoId, setVideoId] = useState<string>("");
    const [isHidden, setIsHidden] = useState<boolean>(false);

    const toggleVideo = () => {
        const videoPlayer = document.getElementById("videoPlayer");
        if (videoPlayer) {
            if (!isHidden)
                videoPlayer.style.display = "none";
            if (isHidden)
                videoPlayer.style.display = "block";

            setIsHidden(!isHidden);
        }
    }

    const playVideo = () => {
        const REGEX = /^https?:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\/.+$/i;
        if (REGEX.test(input.trim())) {
            const id = input.split("watch?v=");
            setVideoId(id[1]);
        }
        setInput("");
    }

    const handleKeyDown = (event: any) => {
        if (event.key === "Enter") {
            event.preventDefault();
            playVideo();
        }
    }

    return (
        <MusicPlayerStyled>
            <div>
                <input
                    className="cute-input padding-25"
                    type="text"
                    value={input}
                    onChange={(event: any) => setInput(event?.target?.value)}
                    onKeyDown={handleKeyDown}
                />
                <button
                    className="cute-button play-button"
                    onClick={() => playVideo()}
                >
                    play
                </button>
                <button
                    className="cute-button play-button"
                    onClick={() => toggleVideo()}
                >
                    ♥
                </button>
            </div>
            <iframe
                id="videoPlayer"
                src={`https://www.youtube.com/embed/${videoId}`}
                allow="autoplay; encrypted-media"
                title="video"
            />
        </MusicPlayerStyled>
    )

}

export default MusicPlayer;