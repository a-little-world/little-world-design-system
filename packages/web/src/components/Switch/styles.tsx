import * as Switch from '@radix-ui/react-switch';
import styled, { css } from 'styled-components';
import { coreColors } from '@a-little-world/little-world-design-system-core';

export const SwitchWrapper = styled.div<{
  $fullWidth?: boolean;
  $labelInline?: boolean;
  $labelAndDescription: boolean;
}>`
  ${({ theme, $fullWidth, $labelInline, $labelAndDescription }) =>
    $labelInline &&
    css`
      display: flex;
      gap: ${theme.spacing.small};
      align-items: ${$labelAndDescription ? 'flex-start' : 'center'};
      ${$fullWidth &&
      css`
        width: 100%;
        justify-content: space-between;
      `}
    `}

  &:has(button:disabled) {
    color: ${({ theme }) => theme.color.text.disabled};
  }
`;

export const LabelContainer = styled.div<{
  $inline?: boolean;
  $cannotError?: boolean;
}>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xxsmall};
  margin-bottom: ${({ theme, $inline, $cannotError }) => {
    if ($cannotError && $inline) return '0px';
    if ($inline) return theme.spacing.medium;
    return theme.spacing.xxsmall;
  }};
`;

export const SwitchRoot = styled(Switch.Root)<{ $hasError?: boolean }>`
  width: 56px;
  height: 32px;
  background-color: ${({ theme }) => theme.color.border.subtle};
  border: 1px solid ${coreColors.gray45};
  border-radius: 9999px;
  position: relative;
  -webkit-tap-highlight-color: transparent;

  &:focus {
    box-shadow: 0 0 0 2px ${({ theme }) => theme.color.border.minimal};
  }

  ${({ $hasError }) =>
    $hasError &&
    css`
      box-shadow: 0 0 0 2px ${({ theme }) => theme.color.border.error};

      &:focus {
        box-shadow: 0 0 0 2px ${({ theme }) => theme.color.border.error};
      }
    `}

  &[data-state='checked'] {
    background-color: ${coreColors.green35};
    border-color: ${coreColors.green35};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.color.surface.disabled};
    border-color: ${({ theme }) => theme.color.border.disabled};
    cursor: not-allowed;

    &[data-state='checked'] {
      background-color: color-mix(
        in srgb,
        ${coreColors.green35} 40%,
        ${({ theme }) => theme.color.surface.disabled}
      );
      border-color: transparent;
    }
  }
`;

export const SwitchContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xxsmall};
`;

export const SwitchThumb = styled(Switch.Thumb)`
  display: block;
  width: 24px;
  height: 24px;
  background-color: ${coreColors.white};
  border-radius: 9999px;
  box-shadow: 0 0 0 1px ${coreColors.gray45};
  transition: transform 100ms;
  transform: translateX(3px);
  will-change: transform;

  &[data-state='checked'] {
    box-shadow: 0 2px 2px rgba(0, 0, 0, 0.2);
    transform: translateX(27px);
  }

  &[data-disabled] {
    background-color: ${({ theme }) => theme.color.text.disabled};
    box-shadow: none;
  }
`;
