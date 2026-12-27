import styled from "styled-components";

export const DrawingPadStyled = styled.section<{ width: number }>`
    width: ${({ width }) => width}px;

    #canvas-wrapper {
        width: ${({ width }) => width}px;
        overflow: scroll;
        background-color: #FFF;
        border: 5px solid #E7DDFF;
    }
`;

export const CanvasStyled = styled.article<{ height: number }>`
    height: ${({ height }) => height}px;
    cursor: crosshair;
`;