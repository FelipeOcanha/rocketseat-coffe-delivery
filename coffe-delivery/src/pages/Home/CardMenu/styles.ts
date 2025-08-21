import { styled } from "styled-components";

export const CardMenuContainer = styled.div`
    width: 20rem;
    height: 19.375rem;
    background-color: ${props => props.theme['grey-200']};
    display: flex;
    border-radius: 0px 50px 0px 50px;
    justify-content: center;
    align-items: center;
    flex-direction: column;
`

export const PhotoContainer = styled.img`
    margin-top: -5rem;
`

export const TitleContainer = styled.h3`
    font-weight: 900;
`

export const TagsBodyContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
`

export const TagContainer = styled.span`
    font-size: 0.75rem;
    margin-top: 0.8rem;
    background-color: ${props => props.theme['yellow-200']};
    border-radius: 100px;
    color: ${props => props.theme['yellow-700']};
    padding: 0.25rem 0.5rem;   
`

export const DescriptionContainer = styled.div`
    color: ${props => props.theme['brown-300']};
    padding-right: 3rem;
    padding-left: 3rem;
    text-align: center;
`

export const FooterContainer = styled.footer`
    bottom: -3.5rem;
    position: relative;
    display: flex;
    align-items: center;
        
`
export const PriceContainer = styled.div`
    color: ${props => props.theme['brown-500']};
    
    font-weight: bolder;
    font-size: 1.9rem;
    
`

export const PriceLabelContainer = styled.div`
    margin-left: -3rem;
    margin-right: 0.5rem;
`

export const BaseLocationLabel = styled.div`
    font-size: 1.4rem;
    line-height: 1.6rem;
    display: flex;
    align-items: center;
    padding: 0.5rem ;
    border-radius: 4px;
    margin-top: 0.6rem;
`

export const ShoppingLabel = styled(BaseLocationLabel)`
    border: 1px solid ${(props) => props.theme['purple-700']};
    background-color: ${(props) => props.theme['purple-700']};
    margin-left: 14rem;
    display: flex;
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
export const AddCartButton = styled.button`
    all: unset;
    cursor: pointer;
`