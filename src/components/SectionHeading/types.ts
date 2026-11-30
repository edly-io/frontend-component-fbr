import { ReactNode } from 'react';

export interface SectionHeadingProps {
  children: ReactNode;
  /** Heading level; defaults to 3. */
  level?: 2 | 3 | 4;
}
