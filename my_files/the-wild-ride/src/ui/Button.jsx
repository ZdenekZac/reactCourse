import styled, { css } from "styled-components";

const sizes = {
  small: css`
    font-size: 1.2rem;
    padding: 0.4rem 0.8rem;
    text-transform: uppercase;
    font-weight: 600;
    text-align: center;
  `,

  medium: css`
    font-size: 1.4rem;
    padding: 1.2rem 1.6rem;
    font-weight: 500;
  `,

  large: css`
    font-size: 1.6rem;
    padding: 1.2rem 2.4rem;
    font-weight: 500;
  `,
};

const variations = {
  primary: css`
    color: var(--color-emerald-600);
    background-color: var(--color-amber-400);
    border: 1px solid var(--color-grey-400);

    &:hover {
      background-color: var(--color-amber-200);
    }
  `,
  secondary: css`
    color: var(--color-emerald-600);
    background-color: var(--color-amber-400);
    border: 1px solid var(--color-grey-400);
    padding: 0.6rem;

    &:hover {
      background-color: var(--color-amber-200);
    }
  `,
  third: css`
    color: var(--color-emerald-600);
    background-color: var(--color-grey-200);
    border: 1px solid var(--color-grey-400);
    padding: 0.6rem;

    &:hover {
      background-color: var(--color-grey-50);
    }
  `,
  danger: css`
    color: var(--color-grey-200);
    background-color: var(--color-red-700);
    border: 1px solid var(--color-grey-400);
    padding: 0.6rem;

    &:hover {
      background-color: var(--color-red-500);
      color: var(--color-emerald-600);
    }
  `,
};

const Button = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);
  box-shadow: var(--shadow-sm);

  ${(props) => sizes[props.$size]}
  ${(props) => variations[props.$variation]}
`;

export default Button;
