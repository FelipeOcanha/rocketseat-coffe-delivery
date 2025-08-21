import styled from 'styled-components'

export const ShopCountItemContainer = styled.span`
    background-color: ${props => props.theme['yellow-700']};
    width: 1.4rem;
    height: 1.4rem;
    border-radius: 20px;

    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;

    font-size: 1.3rem;
    color: ${props => props.theme['white']};

    position: absolute;
    margin-top: -3.2rem;
    margin-left: 2.3rem;
    padding-right: 0;
`