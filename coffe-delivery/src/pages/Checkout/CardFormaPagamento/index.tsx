import type { JSX } from "react";
import { CardContainer, CardSelectedContainer, CardTitle } from "./styles";

export function CardFormaPagamento({title, ico, isClicked, onClick}: {title: string, ico: JSX.Element, isClicked: boolean, onClick: () => void}) {
    return (
        <>
        {!isClicked && 
            <CardContainer onClick={onClick}>
                {ico}
                <CardTitle>{title}</CardTitle>
            </CardContainer>
        }  
        {isClicked && 
            <CardSelectedContainer onClick={onClick}>
                {ico}
                <CardTitle>{title}</CardTitle>
            </CardSelectedContainer>
        }
        </>
    );
}
