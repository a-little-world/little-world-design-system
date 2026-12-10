import styled, { css } from 'styled-components';

import {
  ButtonAppearance,
  ButtonSizes,
  ButtonVariations,
} from '@a-little-world/little-world-design-system-core';
import { LINK_HOVER_CSS } from '../Link/styles';
import {
  FORCED_COLORS_BUTTON_CSS,
  FORCED_COLORS_BUTTON_RESET_CSS,
  FORCED_COLORS_ICON_BUTTON_CSS,
  FORCED_COLORS_LINK_BUTTON_CSS,
  FORCED_COLORS_OUTLINED_BUTTON_CSS,
} from '../../utils/styles';

export const STACKED_BUTTON_CSS = css<{
  $appearance?: ButtonAppearance;
  $backgroundColor?: string;
  $color?: string;
}>`
  font-family: 'DM Sans', sans-serif;
  background: ${({ $backgroundColor, theme }) =>
    $backgroundColor || theme.color.surface.secondary};
  border: 1px solid ${({ theme }) => theme.color.border.subtle};
  color: ${({ $color, theme }) => $color || theme.color.text.primary};
  border-radius: 15px;
  font-weight: 700;
  width: 100%;
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: ${({ theme }) => theme.spacing.xsmall};
  gap: ${({ theme }) => theme.spacing.xxxsmall};
  max-width: 144px;
  align-items: center;
  justify-content: center;
  font-weight: normal;
  flex-shrink: 0;
  min-height: 69px;

  &:not(:disabled):hover {
    filter: brightness(95%);
    cursor: pointer;
    box-shadow:
      0 0 10px 1px rgb(0 0 0 / 11%),
      0 0 8px 3px rgb(255 255 255 / 15%);
  }

  ${({ $appearance, $backgroundColor, $color, theme }) =>
    $appearance === ButtonAppearance.Secondary &&
    css`
      color: ${$color || theme.color.text.button};
      background: ${$backgroundColor || theme.color.gradient.blue10};
    `}

  ${({ $appearance }) =>
    $appearance === ButtonAppearance.Secondary
      ? FORCED_COLORS_BUTTON_CSS
      : FORCED_COLORS_OUTLINED_BUTTON_CSS}
`;

const OptionButtonCss = css<{
  $borderColor?: string;
  $backgroundColor?: string;
  $color?: string;
  $size?: ButtonSizes;
}>`
  min-height: 49px;
  padding: ${({ theme }) => theme.spacing.small};
  border-radius: ${({ theme }) => theme.radius.small};
  border: 2px solid
    ${({ theme, $borderColor }) => {
      return $borderColor || theme.color.border.subtle;
    }};

  background: ${({ theme, $backgroundColor }) => {
    return $backgroundColor || theme.color.surface.secondary;
  }};

  color: ${({ theme, $color }) => $color || theme.color.text.primary};
  transition: all 160ms ease;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.medium};
  text-align: left;
  max-width: 480px;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => {
      return theme.color.border.selected;
    }};
    transform: translateY(-2px);
    box-shadow: 0 1px 10px rgba(0, 0, 0, 0.08);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  ${({ $size, theme }) => {
    if ($size === ButtonSizes.Small || !$size) {
      return `
        min-width: 110px;
      `;
    }

    if ($size === ButtonSizes.Medium) {
      return `min-width: 160px;`;
    }

    if ($size === ButtonSizes.Large) {
      return `
        font-size: 1.125rem;
        width: 100%;
        max-width: 100%;
        padding: ${theme.spacing.medium} ${theme.spacing.large};
      `;
    }

    if ($size === ButtonSizes.Stretch) {
      return `
        width: 100%;
        max-width: 100%;
        padding: ${theme.spacing.small};
    
        @media (min-width: ${theme.breakpoints.medium}) {
          padding: ${theme.spacing.medium};
        }
      `;
    }
  }}

  ${FORCED_COLORS_OUTLINED_BUTTON_CSS}
`;

const StandardButtonCss = css<{ $size?: ButtonSizes }>`
  font-family: 'Signika Negative';
  font-weight: 700;
  border-radius: 90px;
  padding: ${({ theme }) => `${theme.spacing.xsmall} ${theme.spacing.small}`};
  height: 49px;
  max-width: 480px;
  gap: ${({ theme }) => theme.spacing.xxxxsmall};

  ${({ $size }) => {
    if ($size === ButtonSizes.Small || !$size) {
      return `min-width: 110px;`;
    }

    if ($size === ButtonSizes.Medium) {
      return `min-width: 160px;`;
    }

    if ($size === ButtonSizes.Large) {
      return `min-width: 240px;`;
    }

    if ($size === ButtonSizes.Stretch) {
      return `
       width: 100%;
       max-width: 100%;
      `;
    }
  }}
`;

const PrimaryButtonColorsCss = css<{ $backgroundColor?: string }>`
  color: ${({ theme }) => theme.color.text.button};
  border: none;
  background: ${({ theme, $backgroundColor }) =>
    $backgroundColor || theme.color.gradient.orange10};
  transition:
    background-color 0.5s ease,
    filter 0.5s ease,
    border-color 0.5s ease,
    color 0.5s ease,
    0.4s;

  &:not(:disabled):hover {
    filter: brightness(80%);
    transition:
      background-color 0.5s ease,
      filter 0.5s ease,
      border-color 0.5s ease,
      color 0.5s ease,
      0.4s;
  }

  ${FORCED_COLORS_BUTTON_CSS}
`;

const SecondaryButtonColorsCss = css<{
  $color?: string;
  $backgroundColor?: string;
}>`
  ${({ $color, $backgroundColor, theme }) => `
    border: 2px solid ${$color || theme.color.border.bold};
    background-color: ${$backgroundColor || 'transparent'};
    color: ${$color || theme.color.text.heading};
    transition: background-color 0.5s ease, filter 0.5s ease,
    border-color 0.5s ease, color 0.5s ease, 0.4s;

    &:not(:disabled):hover {
      background: ${$color || theme.color.text.heading};
      color: ${theme.color.text.control};
      border-color: ${$color || theme.color.border.bold};
      transition: background-color 0.5s ease, filter 0.5s ease,
      border-color 0.5s ease, color 0.5s ease, 0.4s;
    }
  `}

  ${FORCED_COLORS_OUTLINED_BUTTON_CSS}
`;

export const PrimaryButtonCss = css<{
  $backgroundColor?: string;
  $size?: ButtonSizes;
}>`
  ${StandardButtonCss}
  ${PrimaryButtonColorsCss}
`;

export const SecondaryButtonCss = css`
  ${StandardButtonCss}
  ${SecondaryButtonColorsCss}
`;

export const StyledButton = styled.button<{
  $appearance?: ButtonAppearance;
  $backgroundColor?: string;
  $borderColor?: string;
  $color?: string;
  $variation: ButtonVariations;
  $size?: ButtonSizes;
}>`
  cursor: pointer;
  position: relative;
  color: ${({ $color }) => $color || 'currentColor'};
  font-family: 'Signika Negative';
  font-size: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  transition:
    background-color 0.5s ease,
    filter 0.5s ease,
    border-color 0.5s ease,
    color 0.5s ease,
    0.4s;

  &:not(:disabled):hover {
    transition:
      background-color 0.5s ease,
      filter 0.5s ease,
      border-color 0.5s ease,
      color 0.5s ease,
      0.4s;
  }

  & > * {
    cursor: pointer;
  }

  ${FORCED_COLORS_BUTTON_RESET_CSS}

  &:disabled {
    background: ${({ theme }) => theme.color.surface.disabled};
    border-color: ${({ theme }) => theme.color.border.disabled};
    color: ${({ theme }) => theme.color.text.disabled};
    cursor: not-allowed;

    & > * {
      cursor: not-allowed;
    }
  }

  ${({ $appearance, $backgroundColor, $size, $variation, theme }) => {
    if ($variation === ButtonVariations.Basic) {
      if ($appearance === ButtonAppearance.Primary) return PrimaryButtonCss;
      if ($appearance === ButtonAppearance.Secondary) return SecondaryButtonCss;
    }

    if ($variation === ButtonVariations.Option) return OptionButtonCss;

    if ($variation === ButtonVariations.Stacked) return STACKED_BUTTON_CSS;

    let CIRCLE_DIMENSIONS;
    switch ($size) {
      case ButtonSizes.Small:
        CIRCLE_DIMENSIONS = css`
          width: 28px;
          height: 28px;
        `;
        break;
      case ButtonSizes.Medium:
        CIRCLE_DIMENSIONS = css`
          width: 36px;
          height: 36px;
        `;
        break;
      default:
      case ButtonSizes.Large:
        CIRCLE_DIMENSIONS = css`
          width: 44px;
          height: 44px;
        `;
        break;
    }

    if ($variation === ButtonVariations.Circle)
      return css`
        border-radius: ${theme.radius.half};
        padding: 0;
        transition: opacity 0.5s ease;
        flex-shrink: 0;

        &:not(:disabled):hover {
          transition: opacity 0.3s ease;
          opacity: 0.6;
        }

        ${$appearance === ButtonAppearance.Primary
          ? PrimaryButtonColorsCss
          : SecondaryButtonColorsCss};

        ${CIRCLE_DIMENSIONS}
      `;

    let ICON_DIMENSIONS;
    switch ($size) {
      case ButtonSizes.Small:
        ICON_DIMENSIONS = css`
          width: 16px;
          height: 16px;
        `;
        break;
      case ButtonSizes.Medium:
        ICON_DIMENSIONS = css`
          width: 24px;
          height: 24px;
        `;
        break;
      case ButtonSizes.Large:
        ICON_DIMENSIONS = css`
          width: 32px;
          height: 32px;
        `;
        break;
      default:
        break;
    }

    if ($variation === ButtonVariations.Icon) {
      return css`
        background: ${$backgroundColor || 'transparent'};
        border-radius: ${theme.radius.xxxsmall};
        width: auto;
        min-width: 0;
        height: fit-content;
        transition: background 0.5s ease;

        &:has(> svg:first-child) {
          width: fit-content;
          padding: ${!$size || $size === ButtonSizes.Small
            ? theme.spacing.xxxsmall
            : theme.spacing.xxsmall};
        }

        &:not(:disabled):has(> svg:first-child):hover {
          transition: background 0.3s ease;
          background: ${theme.color.surface.secondary};
        }

        &:not(:disabled):hover {
          svg {
            opacity: 0.5;
            transition: opacity 0.5s ease;
          }
        }

        svg {
          transition: opacity 0.5s ease;
          ${ICON_DIMENSIONS}
        }

        &:disabled {
          background: transparent;
        }

        ${FORCED_COLORS_ICON_BUTTON_CSS}
      `;
    }

    if ($variation === ButtonVariations.Inline)
      return css`
        display: inline-flex;
        border: none;
        border-radius: 0px;
        height: auto;
        width: auto;
        gap: ${({ theme }) => theme.spacing.xxxsmall};
        padding: ${({ theme }) => theme.spacing.xxxxsmall} 0;
        transition: all 0.3s ease-in-out;
        background: transparent;

        &:disabled {
          background: transparent;
        }

        ${LINK_HOVER_CSS}

        &:not(:disabled):hover {
          background-position: 0;

          &::before {
            width: 100%;
          }
        }

        ${FORCED_COLORS_LINK_BUTTON_CSS}
      `;
  }}
`;
