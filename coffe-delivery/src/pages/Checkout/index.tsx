import { OrderContext } from "../../contexts/OrderContext";
import { FormaPagamento, type IEnderecoEntrega } from "../../reducers/order/reducer";
import { defaultTheme } from "../../styles/themes/default";
import { CardDemonstracaoItemPedido } from "./CardDemonstracaoItemPedido";
import { CardFormaPagamento } from "./CardFormaPagamento";
import { CheckoutTitleLabel, DivisorContainer, ExibicaoItemPedidoContainer, FixedBottomContainer, HeaderPageContainer, InputFormContainer, InputTextContainer, MapPinLineLabelContainer, MapPinLineSubLabelContainer, PanelAutoHeightContainer, PanelContainer, SubTitleContainer } from "./styles";
import { Bank, CurrencyDollar, MapPinLine, Money } from "phosphor-react";
import React, { useContext, useState } from "react";
import { SubTotal } from "./SubTotal";
import { BotaoConfirmar } from "./BotaoConfirmar";
import { useNavigate } from "react-router-dom";

export function Checkout() {

    const {orders, saveAddress, savePaymentMethod} =  useContext(OrderContext);

    const [cep, setCep] = useState("");
    const [complemento, setComplemento] = useState("");
    const [numero, setNumero] = useState("");
    const [rua, setRua] = useState("");
    const [bairro, setBairro] = useState("");
    const [cidade, setCidade] = useState("");
    const [uf, setUf] = useState("");
    const [selectedPayment, setSelectedPayment] = useState<FormaPagamento>(FormaPagamento.Nenhum);

    let enderecoEntrega : IEnderecoEntrega = {
        cep,
        rua,
        numero: Number(numero),
        complemento,
        bairro,
        cidade,
        estado: uf
    };


    function handlePaymentChange(payment: FormaPagamento) {
        if (payment !== selectedPayment) {
            setSelectedPayment(payment);
        }
        else {
            setSelectedPayment(FormaPagamento.Nenhum);
        }
    }

    function calculateTotal() {
        return orders.reduce((acc, item) => acc + item.price * item.quantity, 0) as number;
    }

    function applyMask(value: string, mask: string): string {
        let onlyDigits = value.replace(/\D/g, '');
        let masked = '';
        let digitIndex = 0;

        for (let i = 0; i < mask.length; i++) {
          if (mask[i] === 'x') {
            if (digitIndex < onlyDigits.length) {
              masked += onlyDigits[digitIndex];
              digitIndex++;
            } else {
              break;
            }
          } else {
            masked += mask[i];
          }
        }
        return masked;
    }


    const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const masked = applyMask(e.target.value, 'xxxxx-xxx');
        setCep(masked);

    };

    const navigate = useNavigate();

    function getAddressData() {
        const addressData: IEnderecoEntrega = {
            cep,
            rua,
            numero: Number(numero),
            complemento,
            bairro,
            cidade,
            estado: uf
        };
        return addressData;
    }

    function handleConfirmarPedido() {
        enderecoEntrega = getAddressData();

        saveAddress(enderecoEntrega);
        savePaymentMethod(selectedPayment);

        navigate("/FinalizacaoPedido", { state: { enderecoEntrega: enderecoEntrega, formaPagamento: selectedPayment } });
    }

    return (
        <>
        <HeaderPageContainer>
            <CheckoutTitleLabel marginLeft={5.5}>Complete seu pedido</CheckoutTitleLabel>
            <CheckoutTitleLabel marginLeft={1}>Cafés selecionados</CheckoutTitleLabel>
        </HeaderPageContainer>

        <HeaderPageContainer>
            <PanelContainer width={46} height={29}>
                <SubTitleContainer>
                    <MapPinLine size={32} color={defaultTheme['yellow-700']} />
                    <MapPinLineLabelContainer>Endereço de Entrega</MapPinLineLabelContainer>
                </SubTitleContainer>
                    <MapPinLineSubLabelContainer>Informe o endereço onde deseja receber seu pedido</MapPinLineSubLabelContainer>
                <InputFormContainer>
                    <InputTextContainer placeholder="CEP" width={30} onChange={handleCepChange} value={cep}></InputTextContainer>

                    <InputTextContainer placeholder="Rua" width={90} value={rua} onChange={(e) => setRua(e.target.value)}></InputTextContainer>

                    <InputTextContainer placeholder="Número" width={10} value={numero} onChange={(e) => setNumero(e.target.value)}></InputTextContainer>
                    <InputTextContainer placeholder="Complemento" width={77} value={complemento} onChange={(e) => setComplemento(e.target.value)}></InputTextContainer>

                    <InputTextContainer placeholder="Bairro" width={44} value={bairro} onChange={(e) => setBairro(e.target.value)}></InputTextContainer>
                    <InputTextContainer placeholder="Cidade" width={30} value={cidade} onChange={(e) => setCidade(e.target.value)}></InputTextContainer>
                    <InputTextContainer placeholder="UF" width={10} value={uf} onChange={(e) => setUf(e.target.value)}></InputTextContainer>
                </InputFormContainer>
            </PanelContainer>
            
            

            <PanelAutoHeightContainer width={40}>   
                <ExibicaoItemPedidoContainer>
                    {orders.map(item => {
                        return  (
                            <>
                                <CardDemonstracaoItemPedido key={item.id} {...item} />
                                <DivisorContainer />
                            </>
                        )
                    })}
                    <FixedBottomContainer>
                        <SubTotal total={calculateTotal()} />
                        <BotaoConfirmar onClick={handleConfirmarPedido} />
                    </FixedBottomContainer>
                </ExibicaoItemPedidoContainer>
            </PanelAutoHeightContainer>

            <PanelContainer width={47} height={15} marginTop={0.5}>
                <SubTitleContainer>
                    <CurrencyDollar  size={32} color={defaultTheme['purple-500']} />
                    <MapPinLineLabelContainer>Pagamento</MapPinLineLabelContainer>
                </SubTitleContainer>
                    <MapPinLineSubLabelContainer>O pagamento é feito na entrega. Escolha a forma que deseja pagar</MapPinLineSubLabelContainer>
                <InputFormContainer>
                    <CardFormaPagamento
                        title="Cartão de Crédito"
                        ico={<CurrencyDollar size={30} color={defaultTheme['purple-500']} />}
                        isClicked={selectedPayment === FormaPagamento.CartaoCredito}
                        onClick={() => handlePaymentChange(FormaPagamento.CartaoCredito)}
                    />
                    <CardFormaPagamento
                        title="Cartão de Débito"
                        ico={<Bank size={30} color={defaultTheme['purple-500']} />}
                        isClicked={selectedPayment === FormaPagamento.CartaoDebito}
                        onClick={() => handlePaymentChange(FormaPagamento.CartaoDebito)}
                    />
                    <CardFormaPagamento
                        title="Dinheiro"
                        ico={<Money size={30} color={defaultTheme['purple-500']} />}
                        isClicked={selectedPayment === FormaPagamento.Dinheiro}
                        onClick={() => handlePaymentChange(FormaPagamento.Dinheiro)}
                    />
                </InputFormContainer>

            </PanelContainer>

        </HeaderPageContainer>
        </>
    )
}