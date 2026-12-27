import { Link } from 'react-router-dom';
import styled, { css } from 'styled-components';

import { ButtonAppearance, ButtonSizes } from '../Button/Button';
import { PrimaryButtonCss, SecondaryButtonCss } from '../Button/styles';
import { StyledElement } from '../Text/styles';
import { DISABLED_CSS } from '../../utils/styles';

export const LINK_HOVER_CSS = css`
  transition: all 0.3s ease-in-out;
  background: transparent;

  // underline hover effect
  &::before {
    content: '';
    background: currentColor;
    display: block;
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 0;
    height: 1px;
    transition: all 0.3s ease-in-out;
  }
`;

const LINK_CSS = css<{
  $backgroundColor?: string;
  $color?: string;
  $buttonAppearance?: ButtonAppearance;
  $textDecoration: boolean;
}>`
  position: relative;
  display: inline-flex;
  text-decoration: none;
  border: none;

  > span {
    color: currentColor;
  }

  ${({ theme, $buttonAppearance, $color, $textDecoration }) =>
    $buttonAppearance
      ? css`
          ${$buttonAppearance === ButtonAppearance.Primary
            ? PrimaryButtonCss
            : SecondaryButtonCss}
          box-sizing: border-box;
          align-items: center;
          justify-content: center;

          &[aria-disabled='true'] {
            ${DISABLED_CSS}
          }
        `
      : css`
          color: ${$color || theme.color.text.link};

          ${$textDecoration && LINK_HOVER_CSS}

          &:hover {
            cursor: pointer;
            background-position: 0;

            &::before {
              width: 100%;
            }
          }

          &[aria-disabled='true'] {
            color: ${theme.color.text.disabled};
          }
        `}

  &[aria-disabled='true'] {
    pointer-events: none;
  }
`;

export const RouterLink = styled(Link)<{
  $active?: boolean;
  $backgroundColor?: string;
  $color?: string;
  $buttonAppearance?: ButtonAppearance;
  $size?: keyof typeof ButtonSizes;
  $textDecoration: boolean;
}>`
  ${LINK_CSS}
`;

export const Anchor = styled.a<{
  $active?: boolean;
  $backgroundColor?: string;
  $color?: string;
  $buttonAppearance?: ButtonAppearance;
  $size?: keyof typeof ButtonSizes;
  $textDecoration: boolean;
}>`
  ${LINK_CSS}
`;

export const AnchorText = styled(StyledElement)``;
