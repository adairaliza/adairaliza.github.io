import styled from "styled-components";

export const UserModalStyled = styled.section`
    height: 100%;
    width: 100%;
    border: 4px solid pink;
    border-radius: 5px;

    form {
        position: fixed;
        top: 50%;
        right: 50%;
        
        input {
            background: #FFF;
            color: purple;
            margin-right: .5rem
        }
    }
`;