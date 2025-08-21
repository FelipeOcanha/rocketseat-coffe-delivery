import { useLocation } from "react-router-dom";
import { FinalizacaoPedidoContainer, FinalizacaoPedidoContent, FinalizacaoPedidoContentRow, SubTituloContainer, TituloExibicaoContainer } from "./styles";
import  backgroundImage from '../../assets/images/order-ongoing.svg';
import { QuadroFinalizacao } from "./QuadroFinalizacao";

export function FinalizacaoPedido() {    
    return (
        <>
            <FinalizacaoPedidoContainer>
                <FinalizacaoPedidoContent>
                    <TituloExibicaoContainer>Uhu! Pedido confirmado</TituloExibicaoContainer>
                    <SubTituloContainer>Agora é só aguardar que logo o café chegará até você</SubTituloContainer>
                    <FinalizacaoPedidoContentRow>
                        <QuadroFinalizacao />
                        <img src={backgroundImage} alt="Background" />
                    </FinalizacaoPedidoContentRow>
                </FinalizacaoPedidoContent>

            </FinalizacaoPedidoContainer>
            
        </>
    )
}