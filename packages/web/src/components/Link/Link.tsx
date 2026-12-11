import React, { forwardRef } from 'react';
import { LinkProps as RouterLinkProps } from 'react-router-dom';

import {
  LinkBaseProps,
  TextTypes,
} from '@a-little-world/little-world-design-system-core';
import { Anchor, AnchorText, RouterLink } from './styles';

export type LinkProps = Omit<RouterLinkProps, 'to'> & LinkBaseProps;

const Variants = {
  href: Anchor,
  to: RouterLink,
};

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      active,
      backgroundColor,
      bold,
      buttonAppearance,
      buttonSize,
      children,
      className,
      color,
      disabled,
      href,
      onClick,
      state,
      style,
      target,
      to,
      textType,
      textDecoration = true,
      ...props
    },
    ref,
  ) => {
    const Component = Variants[href ? 'href' : 'to'] as React.ElementType;

    return (
      <Component
        {...(href ? { href } : { to })}
        className={className}
        ref={ref}
        $active={active}
        $backgroundColor={backgroundColor}
        $color={color}
        onClick={
          disabled ? (e: React.MouseEvent) => e.preventDefault() : onClick
        }
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        $buttonAppearance={buttonAppearance}
        $size={buttonSize}
        state={state}
        style={style}
        target={target}
        $textDecoration={textDecoration}
        {...props}
      >
        <AnchorText
          as="span"
          $type={
            textType ??
            (buttonAppearance ? TextTypes.Heading7 : TextTypes.Body5)
          }
          $bold={Boolean(bold)}
          $center={false}
        >
          {children}
        </AnchorText>
      </Component>
    );
  },
);

export default Link;
