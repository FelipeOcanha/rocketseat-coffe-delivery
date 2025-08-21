import { styled } from "styled-components";

export const BotaoRemoverContainer = styled.button`
    display: flex;
    background-color: ${(props) => props.theme['grey-400']};
    width: 8rem;
    height: 3rem;
    border-radius: 8px;
    border: none;
    margin-left: 2rem;
    justify-content: space-evenly;
    align-items: center;

    &:hover {
        background-color: ${(props) => props.theme['purple-200']};
        border: 1px solid ${(props) => props.theme['purple-700']};
        cursor: pointer;
    }

`