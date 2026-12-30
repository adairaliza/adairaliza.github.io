import styled from "styled-components";
// todo: height/width constants / refs
export const DrawingPadStyled = styled.section`
    width: 75vw;
    height: 85vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;

    #canvas-wrapper {
        width: 100%;
        max-width: 3840px;
        max-height: 2160px;
        overflow: scroll;

        background-color: #FFF;
        border: 5px solid #E7DDFF;
    }
`;

export const CanvasStyled = styled.article`
    width: 3840px;
    height: 2160px;
    cursor: crosshair;

    canvas {
        display: block;
    }
`;