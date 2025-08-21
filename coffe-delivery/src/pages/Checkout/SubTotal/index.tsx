import { LabelBoldContainer, LabelTotalizadorContainer, SubTotalContainer } from "./styles";

export function SubTotal({total}: {total: number}) {
    return (
        <>
        <SubTotalContainer>
            <LabelTotalizadorContainer>Total de itens</LabelTotalizadorContainer>
            <LabelTotalizadorContainer>R$ {total.toFixed(2).replace('.', ',')}</LabelTotalizadorContainer>
        </SubTotalContainer>
         <SubTotalContainer>
            <LabelTotalizadorContainer>Entrega</LabelTotalizadorContainer>
            <LabelTotalizadorContainer>R$ 3,50</LabelTotalizadorContainer>
        </SubTotalContainer>
         <SubTotalContainer>
            <LabelBoldContainer>Subtotal</LabelBoldContainer>
            <LabelBoldContainer>R$ {(total + 3.5).toFixed(2).replace('.', ',')}</LabelBoldContainer>
        </SubTotalContainer>
        </>
    )
}