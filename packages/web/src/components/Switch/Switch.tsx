import * as RadixSwitch from '@radix-ui/react-switch';
import React, { useId } from 'react';

import InputError from '../InputError/InputError';
import Label from '../Label/Label';
import Text from '../Text/Text';
import {
  LabelContainer,
  SwitchContainer,
  SwitchRoot,
  SwitchThumb,
  SwitchWrapper,
} from './styles';

type Props = {
  cannotError?: boolean;
  className?: string;
  description?: string;
  error?: string;
  fullWidth?: boolean;
  label?: string;
  labelBold?: boolean;
  labelInline?: boolean;
  labelTooltip?: string;
  inputRef?: React.RefObject<HTMLButtonElement>;
} & RadixSwitch.SwitchProps;

const Switch: React.FC<Props> = ({
  cannotError = false,
  className,
  description,
  error,
  fullWidth,
  id,
  label,
  labelBold = true,
  labelInline,
  labelTooltip,
  inputRef,
  checked,
  onCheckedChange,
  required,
  value,
  ...rest
}: Props) => {
  const generatedId = useId();
  const switchId = id ?? generatedId;

  return (
    <SwitchWrapper
      className={className}
      $fullWidth={fullWidth}
      $labelInline={labelInline}
      $labelAndDescription={Boolean(label && description)}
    >
      {(label || description) && (
        <LabelContainer $inline={labelInline} $cannotError={cannotError}>
          {label && (
            <Label
              bold={labelBold}
              htmlFor={switchId}
              tooltipText={labelTooltip}
              marginBottom="0"
              required={required}
            >
              {label}
            </Label>
          )}
          {description && <Text>{description}</Text>}
        </LabelContainer>
      )}

      <SwitchContainer>
        <SwitchRoot
          ref={inputRef}
          id={switchId}
          checked={checked}
          value={value}
          name={label}
          required={required}
          onCheckedChange={onCheckedChange}
          $hasError={Boolean(error)}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error && id ? `${id}-error` : undefined}
          {...rest}
        >
          <SwitchThumb />
        </SwitchRoot>
        {!cannotError && (
          <InputError
            id={id ? `${id}-error` : undefined}
            visible={Boolean(error)}
            textAlign="left"
          >
            {error}
          </InputError>
        )}
      </SwitchContainer>
    </SwitchWrapper>
  );
};

export default Switch;
