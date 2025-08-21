import { styled } from "styled-components";

export const OutdoorContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    
    margin-top: 6rem;
`

export const CardsContainer = styled.div`
    display: flex;
    width: 70%;
    align-items: center;
    margin: 0 auto;
    
    gap: 3.5rem;
    flex-wrap: wrap;
`

export const BackgroundImage = styled.img`
    width: 39.75rem;
    height: 32.5rem;
    
`

export const TitleContainer = styled.h1`
    font-weight: bolder;
    width: 40rem;
    font-size: 3rem;
`

export const CoffeTitleContainer = styled.h2`
    display: flex;
    align-items: flex-start;
    font-weight: bolder;
    font-size: 3rem;
    color: ${(props) => props.theme['brown-700']};
    width: 38rem;
`

export const SubtitleContainer = styled.h6`
    font-weight: 400;
    font-size: 1.25rem;
    width: 30rem;
`
export const BaseLocationLabel = styled.div`
    font-size: 1.4rem;
    line-height: 1.6rem;
    display: flex;
    align-items: center;
    padding: 0.5rem ;
    border-radius: 40px;
`

export const CoffeLabel = styled(BaseLocationLabel)`
    border: 1px solid ${(props) => props.theme['purple-500']};
    background-color: ${(props) => props.theme['purple-500']};
`

export const PackageLabel = styled(BaseLocationLabel)`
    border: 1px solid ${(props) => props.theme['brown-500']};
    background-color: ${(props) => props.theme['brown-500']};
`

export const TimerLabel = styled(BaseLocationLabel)`
    border: 1px solid ${(props) => props.theme['yellow-500']};
    background-color: ${(props) => props.theme['yellow-500']};
`

export const ShoppingLabel = styled(BaseLocationLabel)`
    border: 1px solid ${(props) => props.theme['yellow-700']};
    background-color: ${(props) => props.theme['yellow-700']};
`
export const IcoContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1rem;
`
export const IcoLabel = styled.div`
    margin-left: 1rem;
    font-family: 'Roboto', sans-serif;
    margin-right: 4rem;
`
