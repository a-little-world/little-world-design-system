import React from 'react';
import { renderWithUser, screen } from '../../testUtils';
import { CheckboxButton } from './Checkbox';

test('CheckboxButton toggles once when its label is clicked', async () => {
  const onCheckedChange = jest.fn();
  const { user } = renderWithUser(
    <CheckboxButton
      id="option"
      label="Option"
      onCheckedChange={onCheckedChange}
    />,
  );

  await user.click(screen.getByText('Option'));

  expect(onCheckedChange).toHaveBeenCalledTimes(1);
  expect(onCheckedChange).toHaveBeenCalledWith(true);
});
