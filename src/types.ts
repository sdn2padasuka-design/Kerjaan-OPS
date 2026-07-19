/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ToolItem {
  id: string;
  name: string;
  url: string;
  category: 'core' | 'finance' | 'student' | 'academic' | 'staff';
  description: string;
  iconName: string;
  badge?: string;
}

export interface SchoolProfile {
  schoolName: string;
  npsn: string;
  operatorName: string;
  district: string;
  logoUrl?: string;
  kopHeader1?: string;
  kopHeader2?: string;
  kopEmail?: string;
  kopRightLogo?: string;
}

export interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
}

export interface AnnouncementTemplate {
  id: string;
  title: string;
  subject: string;
  placeholderText: string;
  body: string;
}
