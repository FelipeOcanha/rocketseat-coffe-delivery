import { BotaoConfirmarContainer, BotaoConfirmarLabel } from "./styles";

export function BotaoConfirmar({ onClick }: { onClick: () => void }) {
    return (
        <BotaoConfirmarContainer onClick={onClick}>
            <BotaoConfirmarLabel>Confirmar Pedido</BotaoConfirmarLabel>
        </BotaoConfirmarContainer>
    )
} 