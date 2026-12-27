import React from 'react';

import StarRating, { StarRatingSizes } from '../StarRating/StarRating';
import Frame from './Frame';

export default {
  title: 'Screenshots/StarRating',
  args: { disabled: false },
};

export const Default = () => (
  <Frame hasDisabledState={false}>
    <StarRating id="stars-empty" name="stars-empty" />
    <StarRating
      id="stars-rated"
      name="stars-rated"
      initialRating={3.5}
      enableHalfRatings
      displayNumber
      displayTextRatings
      size={StarRatingSizes.Medium}
    />
  </Frame>
);
