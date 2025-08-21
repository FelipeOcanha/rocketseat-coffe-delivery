import { styled } from "styled-components";

export const QuadroFinalizacaoContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 2rem;
    width: 30rem;
    height: 15rem;
    border-radius: 0 50px 0 50px;
    background: 
        linear-gradient(white, white) padding-box, /* conteúdo */
        linear-gradient(90deg, #DBAC2C, #8047F8) border-box; /* borda */
    border: 2px solid transparent;
    margin-top: 4rem;
`

export const BaseLocationLabel = styled.div`
    font-size: 1.4rem;
    line-height: 1.6rem;
    display: flex;
    align-items: center;
    padding: 0.5rem ;
    border-radius: 40px;
`

export const LocationLabel = styled(BaseLocationLabel)`
    border: 1px solid ${(props) => props.theme['purple-500']};
    background-color: ${(props) => props.theme['purple-500']};
`

export const TimerLabel = styled(BaseLocationLabel)`
    border: 1px solid ${(props) => props.theme['yellow-500']};
    background-color: ${(props) => props.theme['yellow-500']};
`

export const MoneyLabel = styled(BaseLocationLabel)`
    border: 1px solid ${(props) => props.theme['yellow-700']};
    background-color: ${(props) => props.theme['yellow-700']};
`

export const IcoContainer = styled.span`
    display: flex;
    align-items: center;
    margin-top: 1rem;
    gap: 1rem;
`

export const LabelBase = styled.span`
    font-size: 1.4rem;
    display: inline-block;
    color: ${(props) => props.theme['brown-700']};
    width: 100%;
`

export const LabelContainer = styled(LabelBase)`
    font-weight: 700;
`

export const DivBase = styled.div`
    width: 100%;
`