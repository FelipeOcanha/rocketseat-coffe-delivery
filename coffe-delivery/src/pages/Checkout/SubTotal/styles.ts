import { styled } from "styled-components";

export const SubTotalContainer = styled.div`
    display: flex;
    justify-content: space-between;
    padding-right: 4rem;
    margin-top: 0.5rem;
`;

export const LabelBaseContainer = styled.span`
    color: ${(props) => props.theme["brown-700"]};
`;

export const LabelBoldContainer = styled(LabelBaseContainer)`
    font-weight: bolder;
    font-size: 1.4rem;
`;

export const LabelTotalizadorContainer = styled(LabelBaseContainer)`
    font-weight: lighter;
    font-size: 1.2rem;
`
