import { ReactNode } from 'react';

import { TextTypes } from './Text';

export interface AccordionItemProps {
  content: string | ReactNode;
  disabled?: boolean;
  header: string;
}

export interface AccordionBaseProps {
  headerType?: TextTypes;
  headerColor?: string;
  items: AccordionItemProps[];
}
