import { styled } from "styled-components";

export const CardBaseContainer = styled.button`
    border: none;
    display: flex;
    align-items: center;
    
    border-radius: 8px;
    padding: 1rem;
    margin-bottom: 1rem;
    width: 23rem;
    height: 4rem;

    cursor: pointer;

    &:hover {
        background-color: ${(props) => props.theme['purple-200']};
        border: 1px solid ${(props) => props.theme['purple-500']};
    }
`;

export const CardContainer = styled(CardBaseContainer)`
    background-color: ${(props) => props.theme['grey-400']};
`;

export const CardSelectedContainer = styled(CardBaseContainer)`
    background-color: ${(props) => props.theme['purple-200']};
    border: 1px solid ${(props) => props.theme['purple-500']};
`;

export const CardTitle = styled.span`
    font-size: 1rem;
    font-weight: 400;
    margin-left: 5rem
`;
