import styled from "styled-components";

export const DrawingPadStyled = styled.section<{ width: number }>`
    width: ${({ width }) => width}px;
`;

export const CanvasStyled = styled.article<{ height: number }>`
    height: ${({ height }) => height}px;
    border: 5px solid #E7DDFF;
    overflow: hidden;
    background-color: #FFF;
    cursor: crosshair;
`;