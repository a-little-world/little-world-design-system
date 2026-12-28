import React from 'react';

import TextArea, { TextAreaSize } from '../TextArea/TextArea';
import Frame from './Frame';

export default {
  title: 'Screenshots/TextArea',
  args: { disabled: false },
};

const noop = () => null;

export const Small = ({ disabled }) => (
  <Frame width={540}>
    <TextArea
      id="ta-small-value"
      label="About you"
      value="I love hiking and learning new languages."
      onChange={noop}
      disabled={disabled}
    />
    <TextArea
      id="ta-small-placeholder"
      label="Your hobbies"
      placeholder="Tell us about your hobbies"
      disabled={disabled}
    />
  </Frame>
);

export const MediumAndLarge = ({ disabled }) => (
  <Frame width={540}>
    <TextArea
      id="ta-medium"
      label="Medium"
      size={TextAreaSize.Medium}
      value="I love hiking and learning new languages."
      onChange={noop}
      disabled={disabled}
    />
    <TextArea
      id="ta-large"
      label="Large"
      size={TextAreaSize.Large}
      placeholder="Write a few sentences about yourself"
      disabled={disabled}
    />
  </Frame>
);

export const MessageBox = ({ disabled }) => (
  <Frame width={540}>
    <TextArea
      id="ta-message-placeholder"
      size={TextAreaSize.Xsmall}
      aria-label="Message"
      expandable
      placeholder="Write a message"
      disabled={disabled}
    />
    <TextArea
      id="ta-message-value"
      size={TextAreaSize.Xsmall}
      aria-label="Message"
      expandable
      value="Hi! Are you free for a call tomorrow?"
      onChange={noop}
      disabled={disabled}
    />
  </Frame>
);

export const WithCounter = ({ disabled }) => (
  <Frame width={540}>
    <TextArea
      id="ta-counter"
      label="Short bio"
      maxLength={200}
      value="I love hiking and learning new languages."
      onChange={noop}
      disabled={disabled}
    />
  </Frame>
);

export const WithError = ({ disabled }) => (
  <Frame width={540}>
    <TextArea
      id="ta-error-value"
      label="About you"
      value="Hi"
      onChange={noop}
      error="Please write at least 20 characters"
      disabled={disabled}
    />
    <TextArea
      id="ta-error-placeholder"
      label="Your hobbies"
      placeholder="Tell us about your hobbies"
      error="This field is required"
      required
      disabled={disabled}
    />
  </Frame>
);
