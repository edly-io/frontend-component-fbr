import React from 'react';
import { SectionHeadingProps } from './types';
import './SectionHeading.scss';

const SectionHeading = ({ children, level = 3 }: SectionHeadingProps) => {
  const Tag = `h${level}` as 'h2' | 'h3' | 'h4';
  return <Tag className="fbr-section-heading">{children}</Tag>;
};

export default SectionHeading;
