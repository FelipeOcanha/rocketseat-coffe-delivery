import background from '../../assets/images/background.svg';
import { defaultTheme } from '../../styles/themes/default';
import {OutdoorContainer, BackgroundImage, TitleContainer, SubtitleContainer, CoffeLabel, TimerLabel, PackageLabel, ShoppingLabel, IcoLabel, IcoContainer, CoffeTitleContainer, CardsContainer} from './styles'
import {ShoppingCart, Timer, Package, Coffee } from 'phosphor-react'
import { useContext } from 'react';
import { OrderContext } from '../../contexts/OrderContext';
import { CardMenu } from './CardMenu';


export function Home() 
{
    const { menu} = useContext(OrderContext);

    return (
        <>
            <OutdoorContainer>
                <div>
                    <TitleContainer>Encontre o café perfeito para qualquer hora do dia</TitleContainer>
                    <SubtitleContainer>Com o Coffe Delivery, você recebe seu café onde estiver, a qualquer hora</SubtitleContainer>
                    
                    <IcoContainer>
                        <ShoppingLabel><ShoppingCart size={25} color={defaultTheme['white']} weight="fill"/></ShoppingLabel><IcoLabel>Compra simples e segura</IcoLabel>
                        <PackageLabel><Package       size={25} color={defaultTheme['white']} weight="fill"/></PackageLabel><IcoLabel>Embalagem mantém o café intacto</IcoLabel>
                    </IcoContainer>

                    <IcoContainer>
                        <TimerLabel><Timer  size={25} color={defaultTheme['white']} weight="fill"/></TimerLabel><IcoLabel>Entrega rápida e rastreada</IcoLabel>
                        <CoffeLabel><Coffee size={25} color={defaultTheme['white']} weight="fill"/></CoffeLabel><IcoLabel>O café chega fresquinho até você</IcoLabel>
                    </IcoContainer>
                    
                </div>
            
            <BackgroundImage src={background} alt="Café" />
            </OutdoorContainer>
            
            <OutdoorContainer>
                <div>
                    <CoffeTitleContainer>Nossos Cafés</CoffeTitleContainer>    
                    &nbsp;
                </div>
                <div>&nbsp;</div>
                <div>&nbsp;</div>
                <div>&nbsp;</div>
            </OutdoorContainer>

            <CardsContainer>
                {menu.map(item => {
                    return <CardMenu key={item.id} {...item} />
                })}
            </CardsContainer>

        </>
    )
}