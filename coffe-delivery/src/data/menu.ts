import { v4 as uuidv4 } from 'uuid';

export interface CoffeMenu {
    id: string,
    price: number,
    name: string,
    image: string
    tags: string[],
    quantity: number,
    description?: string
}

export const coffeData : CoffeMenu[] = [
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Expresso Tradicional',
        image: '/src/assets/images/Coffe-Expresso.svg',
        tags: ['Tradicional'],
        quantity: 0,
        description: 'O tradicional café feito com água quente e grãos moídos'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Expresso Americano',
        image: '/src/assets/images/Coffe-Americano.svg',
        tags: ['Tradicional'],
        quantity: 0,
        description: 'Expresso diluído, menos intenso que o tradicional'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Expresso Cremoso',
        image: '/src/assets/images/Coffe-Expresso-Cremoso.svg',
        tags: ['Tradicional'],
        quantity: 0,
        description: 'Café expresso tradicional com espuma cremosa'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Expresso Gelado',
        image: '/src/assets/images/Coffe-Gelado.svg',
        tags: ['Tradicional', 'Gelado'],
        quantity: 0,
        description: 'Bebida preparada com café expresso e cubos de gelo'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Café com Leite',
        image: '/src/assets/images/Coffe-Leite.svg',
        tags: ['Tradicional', 'Com Leite'],
        quantity: 0,
        description: 'Meio a meio de expresso tradicional com leite vaporizado'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Latte',
        image: '/src/assets/images/Coffe-Latte.svg',
        tags: ['Tradicional', 'Com Leite'],
        quantity: 0,
        description: 'Uma dose de café expresso com o dobro de leite e espuma cremosa'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Capuccino',
        image: '/src/assets/images/Coffe-Capuccino.svg',
        tags: ['Tradicional', 'Com Leite'],
        quantity: 0,
        description: 'Bebida com canela feita de doses iguais de café, leite e espuma'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Macchiato',
        image: '/src/assets/images/Coffe-Macchiato.svg',
        tags: ['Tradicional', 'Com Leite'],
        quantity: 0,
        description: 'Café expresso misturado com um pouco de leite quente e espuma'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Mocaccino',
        image: '/src/assets/images/Coffe-Mochaccino.svg',
        tags: ['Tradicional', 'Com Leite'],
        quantity: 0,
        description: 'Café expresso com calda de chocolate, pouco leite e espuma'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Chocolate Quente',
        image: '/src/assets/images/Coffe-Chocolate-Quente.svg',
        tags: ['Tradicional', 'Com Leite'],
        quantity: 0,
        description: 'Bebida feita com chocolate dissolvido no leite quente e café'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Cubano',
        image: '/src/assets/images/Coffe-Cubano.svg',
        tags: ['Tradicional', 'Com Leite', 'Alcoólico'],
        quantity: 0,
        description: 'Drink gelado de café expresso com rum, creme de leite e hortelã'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Havaiano',
        image: '/src/assets/images/Coffe-Havaiano.svg',
        tags: ['Especial'],
        quantity: 0,
        description: 'Bebida adocicada preparada com café e leite de coco'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Árabe',
        image: '/src/assets/images/Coffe-Arabe.svg',
        tags: ['Especial'],
        quantity: 0,
        description: 'Bebida preparada com grãos de café árabe e especiarias'
    },
    {
        id: uuidv4(),
        price: 9.9,
        name: 'Irlandês',
        image: '/src/assets/images/Coffe-Irlandes.svg',
        tags: ['Especial', 'Alcoólico'],
        quantity: 0,
        description: 'Bebida a base de café, uísque irlandês, açúcar e chantilly'
    }
]