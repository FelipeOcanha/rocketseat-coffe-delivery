import { styled } from "styled-components";

export const FinalizacaoPedidoContainer = styled.span`
    display: flex;
    flex-direction: row;
    gap: 1rem;
    align-items: center;
    justify-content: flex-start;

    padding-left: 30rem;
    padding-right: 30rem;
`

export const FinalizacaoPedidoContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`
export const FinalizacaoPedidoContentRow = styled.div`
    display: flex;
    flex-direction: row;
    gap: 15rem;
    align-items: flex-end;
`
export const TituloExibicaoContainer = styled.div`
    font-size: 2.6rem;
    font-weight: bolder;
    color: ${props => props.theme['yellow-700']};

`
export const SubTituloContainer = styled.div`
    font-size: 1.6rem;
    font-weight: normal;
    color: ${props => props.theme['brown-700']};
`