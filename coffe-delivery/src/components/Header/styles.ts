import styled from 'styled-components'

export const HeaderContainer = styled.header`
    height: 6.5rem;
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-left: 10rem;
    padding-right: 10rem;
`

export const BaseLocationLabel = styled.div`
    font-size: 1.4rem;
    line-height: 1.6rem;
    display: flex;
    align-items: center;
    padding: 0.5rem 1rem;
    border-radius: 6px;
`

export const LocationLabel = styled(BaseLocationLabel)`
    color: ${(props) => props.theme['purple-700']};
    border: 1px solid ${(props) => props.theme['purple-200']};
    background-color: ${(props) => props.theme['purple-200']};
`

export const ShoppingCartLabel = styled(BaseLocationLabel)`
margin-left: 1rem;
border: 1px solid ${(props) => props.theme['yellow-200']};
background-color: ${(props) => props.theme['yellow-200']};

`
