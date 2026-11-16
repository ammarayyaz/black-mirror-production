import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  isAnchor?: boolean;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: LucideIcon | React.ComponentType<{ className?: string; strokeWidth?: number | string }>;
  label: string;
}

export type ProjectCategory =
  | 'DVC Commercial'
  | 'Brand Documentary'
  | 'Production Documentary'
  | 'Explainer'
  | 'Fashion Film'
  | 'Automotive DVC'
  | 'Luxury Estate';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  client: string;
  year: string;
  duration: string;
  videoSrc?: string;
  posterSrc: string;
  aspect: '16:9';
  description: string;
  cameraInfo?: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  timeline: string;
  idealFor: string;
  optics?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  service: string;
  budget?: string;
  message: string;
}

export interface StudioInfo {
  name: string;
  tagline: string;
  location: string;
  email: string;
  hours: string;
  standards: string[];
}
