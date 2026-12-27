import React, { useEffect, useRef } from 'react';

import {
  MenuContentLayout,
  NavigationMenu,
  NavigationMenuCallout,
  NavigationMenuContent,
  NavigationMenuContentItem,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from '../NavigationMenu/NavigationMenu';
import { withMemoryRouter } from '../../storybook/helpers';
import Frame from './Frame';

export default {
  title: 'Screenshots/NavigationMenu',
  args: { disabled: false },
  decorators: [withMemoryRouter],
};

const Menu = () => (
  <NavigationMenu withShadow>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Callout With List</NavigationMenuTrigger>
      <NavigationMenuContent layout={MenuContentLayout.calloutWithList}>
        <NavigationMenuCallout
          heading="New to Little World"
          description="Find out how to get started with your first match."
          link="/"
        />
        <NavigationMenuContentItem href="/" title="Profile" active>
          Set up your profile and interests.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem href="/" title="Matching">
          Learn how we find your conversation partner.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem href="/" title="Calls">
          Tips for your first video call.
        </NavigationMenuContentItem>
      </NavigationMenuContent>
    </NavigationMenuItem>

    <NavigationMenuItem>
      <NavigationMenuTrigger>Callout</NavigationMenuTrigger>
      <NavigationMenuContent layout={MenuContentLayout.callout}>
        <NavigationMenuCallout
          heading="New to Little World"
          description="Find out how to get started with your first match."
          link="/"
        />
      </NavigationMenuContent>
    </NavigationMenuItem>

    <NavigationMenuItem>
      <NavigationMenuTrigger>One Column</NavigationMenuTrigger>
      <NavigationMenuContent layout={MenuContentLayout.oneColumn}>
        <NavigationMenuContentItem title="Introduction" href="/">
          What Little World is about.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Getting started" href="/">
          A quick tour to get you up and running.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Safety" href="/">
          How we keep conversations safe.
        </NavigationMenuContentItem>
      </NavigationMenuContent>
    </NavigationMenuItem>

    <NavigationMenuItem>
      <NavigationMenuTrigger>Two Columns</NavigationMenuTrigger>
      <NavigationMenuContent layout={MenuContentLayout.twoColumns}>
        <NavigationMenuContentItem title="Introduction" href="/">
          What Little World is about.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Getting started" href="/">
          A quick tour to get you up and running.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Safety" href="/">
          How we keep conversations safe.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Community" href="/">
          Events and groups near you.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Help" href="/">
          Answers to common questions.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Releases" href="/">
          What's new on the platform.
        </NavigationMenuContentItem>
      </NavigationMenuContent>
    </NavigationMenuItem>

    <NavigationMenuItem>
      <NavigationMenuTrigger>Three Columns</NavigationMenuTrigger>
      <NavigationMenuContent layout={MenuContentLayout.threeColumns}>
        <NavigationMenuContentItem title="Introduction" href="/">
          What Little World is about.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Getting started" href="/">
          A quick tour to get you up and running.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Safety" href="/">
          How we keep conversations safe.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Community" href="/">
          Events and groups near you.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Help" href="/">
          Answers to common questions.
        </NavigationMenuContentItem>
        <NavigationMenuContentItem title="Releases" href="/">
          What's new on the platform.
        </NavigationMenuContentItem>
      </NavigationMenuContent>
    </NavigationMenuItem>

    <NavigationMenuItem>
      <NavigationMenuLink href="/" active>
        Link
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenu>
);

// NavigationMenu exposes no open/value prop
const OpenMenu = ({ triggerIndex }: { triggerIndex: number }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const triggers = containerRef.current?.querySelectorAll('button');
      triggers?.[triggerIndex]?.click();
    });
    return () => window.clearTimeout(timeout);
  }, [triggerIndex]);

  return (
    <Frame hasDisabledState={false} capture="viewport" width={860}>
      <div ref={containerRef}>
        <Menu />
      </div>
    </Frame>
  );
};

export const Closed = () => (
  <Frame hasDisabledState={false} width={860}>
    <Menu />
  </Frame>
);

export const OpenCalloutWithList = () => <OpenMenu triggerIndex={0} />;

export const OpenCallout = () => <OpenMenu triggerIndex={1} />;

export const OpenOneColumn = () => <OpenMenu triggerIndex={2} />;

export const OpenTwoColumns = () => <OpenMenu triggerIndex={3} />;

export const OpenThreeColumns = () => <OpenMenu triggerIndex={4} />;
