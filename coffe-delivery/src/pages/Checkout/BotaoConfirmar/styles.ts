import { styled } from "styled-components";

export const BotaoConfirmarContainer = styled.button`
    margin-top: 1rem;
    width: 95%;
    background-color: ${(props) => props.theme["yellow-500"]};
    border: none;
    color: ${(props) => props.theme["white"]};
    border-radius: 9px;
    height: 3rem;

    &:hover {
        background-color: ${(props) => props.theme["yellow-500"]};
        border: 1px solid ${(props) => props.theme["yellow-700"]};
        cursor: pointer;
    }
`

export const BotaoConfirmarLabel = styled.span`
    font-size: 1.4rem;
`