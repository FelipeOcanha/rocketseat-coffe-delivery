import { styled } from "styled-components";

export const CheckoutTitleLabel = styled.span<{ marginLeft?: number }>`
    color: ${(props) => props.theme['brown-700']};
    font-size: 1.8rem;
    font-weight: bolder;
    margin-left: ${(props) =>  (props.marginLeft || 0)}rem;
    margin-top: 2rem;
    flex: 1;
    position: relative;
`

export const HeaderPageContainer = styled.span`
    display: flex;
    flex-direction: row;
    gap: 1rem;
    margin-top: 1rem;
    
    flex-wrap: wrap;
`

export const PanelContainerBase = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 2rem;
`

export const PanelContainer = styled(PanelContainerBase)<{ width: number, height: number, marginTop?: number }>`
    background-color: ${(props) => props.theme['grey-300']};
    border-radius: 8px;
    width: ${(props) => props.width}%;
    height: ${(props) => props.height}rem;
    margin-left: 5rem;
    margin-top: ${(props) => props.marginTop || 0}rem;
`

export const PanelAutoHeightContainer = styled(PanelContainerBase)<{  width: number }>`
    background-color: ${(props) => props.theme['grey-300']};
    border-radius: 8px;
    width: ${(props) => props.width}%;
    height: auto;
`

export const SubTitleContainer = styled.span`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`

export const MapPinLineLabelContainer = styled.h2`
    font-size: 1.4rem;
    font-weight: 500;
`

export const MapPinLineSubLabelContainer = styled.p`
    font-size: 1.2rem;
    font-weight: 400;
    margin-top: -1.6rem;
    margin-left: 2.7rem;
    color: ${(props) => props.theme['brown-500']};
`

export const InputTextContainer = styled.input<{width?: number}>`
    width: ${(props) => (props.width ? `${props.width}%` : '100%')};
    outline: none;
    border: 1px solid ${(props) => props.theme['brown-200']};
    background-color: ${(props) => props.theme['grey-400']};
    height: 3rem;
    padding-left: 1rem;
`

export const InputFormContainer = styled.span`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1rem;
`

export const ExibicaoItemPedidoContainer = styled.div`
    display: inline-block;
    max-height: 500px;
    overflow-y: auto;
`

export const DivisorContainer = styled.div`
    width: 95%;
    border: 1px solid ${(props) => props.theme['brown-200']};
    margin-top: 1rem;
    margin-bottom: 1rem;
    height: 0.02;
`
export const FixedBottomContainer = styled.div`
    position: sticky;
    bottom: 0;
    background: ${(props) => props.theme['grey-300']};
    padding-top: 1rem;
    padding-bottom: 1rem;
    z-index: 1;
`
