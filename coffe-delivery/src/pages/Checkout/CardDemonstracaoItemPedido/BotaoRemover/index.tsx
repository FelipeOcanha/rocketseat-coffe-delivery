import { Trash } from "phosphor-react";
import { BotaoRemoverContainer } from "./styles";
import { defaultTheme } from "../../../../styles/themes/default";

export function BotaoRemover({ onClick }: { onClick: () => void }) {
    return (
        <BotaoRemoverContainer onClick={onClick}>
            <Trash size={24} color={defaultTheme['purple-500']} weight="thin" />
            REMOVER
        </BotaoRemoverContainer>
    );
}
    