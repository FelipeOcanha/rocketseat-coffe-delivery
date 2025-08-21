import { styled } from "styled-components";

export const PhotoContainer = styled.img`
    
    width: 5rem;
    height: 5rem;
`

export const QuantityControlContainer = styled.div`
    background-color: ${props => props.theme['grey-400']};
    width: 7rem;
    height: 3rem;
    
    border-radius: 8px;
    display: flex;
    text-align: center;
    align-items: center;

    margin-left: 1rem;
`

export const QuantityButton = styled.button`
    background: none;
    border: none;
    color: ${(props) => props.theme['purple-500']};
    font-size: 1.5rem;
    cursor: pointer;
    width: 1rem;
    margin-left: 0.3rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s;

    &:hover {
        color: ${(props) => props.theme['purple-700']};
    }
`

export const QuantityValue = styled.span`
    margin-left: 1rem;
    margin-right: 1rem;
    font-weight: bold;
    color: ${(props) => props.theme['brown-700']};
    font-size: 1.2rem;
    min-width: 1.5rem;
    text-align: center;
    display: inline-block;
`


export const CardDemonstracaoItemPedidoContainer = styled.div`
    display: flex;
    align-items: center;
    
    padding: 1rem;
    border-radius: 8px;
    height: 6rem;
`;

export const InfoContainer = styled.div`
    display: flex;
    flex-direction: column;
    margin-left: 1rem;
    font-size: 1.4rem;
    margin-bottom: 0.5rem;
`;

export const PriceContainer = styled.span`
    margin-left: auto;
    font-weight: bold;
    font-size: 1.6rem;
    color: ${props => props.theme['brown-700']};
    margin-right: 2rem;
`;