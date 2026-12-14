export type ProjectStatus = 'ongoing' | 'completed';
export type ProjectFilter = 'all' | ProjectStatus;

export interface ProjectItem {
  id: string;
  title: string;
  pillar: string;
  status: ProjectStatus;
  location: string;
}

export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function getNextSlideIndex(current: number, total: number, delta: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((current + delta) % total + total) % total;
}

export function filterProjects<T extends { status: ProjectStatus }>(
  projects: readonly T[],
  filter: ProjectFilter,
): T[] {
  if (filter === 'all') {
    return [...projects];
  }
  return projects.filter((item) => item.status === filter);
}

export function validateEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateContactForm(payload: ContactPayload): ValidationResult {
  const errors: Record<string, string> = {};

  if (payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!validateEmail(payload.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (payload.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }
  if (payload.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatImpactValue(current: number, suffix: string): string {
  return `${Math.round(current)}${suffix}`;
}
