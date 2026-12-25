import styled from "styled-components";

export const NavBarStyled = styled.div`
    display: flex;
    height: 25px;
    background: linear-gradient(to right, #BCA4E3, #ecdcff);
    width: 100%;
    padding-left: .5rem;
    border-radius: 6px 6px 0px 0px;

    div {
        display: flex;
        align-items: center;
        justify-content: end;
        width: 100%;
        margin-left: auto;

        button {
            width: 1.25rem;
            border-radius: 10px;
            margin-right: .5rem;
            background-color: #DAB1DA;
            border: 1px solid pink;
            color: white;
        }
    }

`;