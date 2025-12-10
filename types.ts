import React from 'react';

export interface ServiceCard {
  id: number;
  title: string;
  icon: React.ReactNode;
  shortDescription: string;
  fullDescription: string;
}

export interface StatMetric {
  label: string;
  value: string;
  trend?: string;
  color: string;
}

export interface ContactFormState {
  name: string;
  company: string;
  email: string;
  file: File | null;
}