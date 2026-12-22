import type { SignalType } from '../types/lesson'

export interface SignalMeta {
  label: string
  cssVar: string
  bgCssVar: string
  badgeClass: string
  dotClass: string
  hex: string
}

export const SIGNAL_META: Record<SignalType, SignalMeta> = {
  request: {
    label: 'Request',
    cssVar: 'var(--signal-request)',
    bgCssVar: 'var(--signal-request-bg)',
    badgeClass:
      'border-[var(--accent-border)] bg-[var(--signal-request-bg)] text-[var(--signal-request)]',
    dotClass: 'bg-[var(--signal-request)]',
    hex: '#F6E39C',
  },
  response: {
    label: 'Response',
    cssVar: 'var(--signal-response)',
    bgCssVar: 'var(--signal-response-bg)',
    badgeClass:
      'border-[#4EC0B6]/40 bg-[var(--signal-response-bg)] text-[var(--signal-response)]',
    dotClass: 'bg-[var(--signal-response)]',
    hex: '#4EC0B6',
  },
  success: {
    label: 'Success',
    cssVar: 'var(--signal-success)',
    bgCssVar: 'var(--signal-success-bg)',
    badgeClass:
      'border-[#65B995]/40 bg-[var(--signal-success-bg)] text-[var(--signal-success)]',
    dotClass: 'bg-[var(--signal-success)]',
    hex: '#65B995',
  },
  error: {
    label: 'Error / Failure',
    cssVar: 'var(--signal-error)',
    bgCssVar: 'var(--signal-error-bg)',
    badgeClass:
      'border-[#E16C66]/45 bg-[var(--signal-error-bg)] text-[var(--signal-error)]',
    dotClass: 'bg-[var(--signal-error)]',
    hex: '#E16C66',
  },
  async: {
    label: 'Background / Async',
    cssVar: 'var(--signal-async)',
    bgCssVar: 'var(--signal-async-bg)',
    badgeClass:
      'border-[#AD8DF0]/40 bg-[var(--signal-async-bg)] text-[var(--signal-async)]',
    dotClass: 'bg-[var(--signal-async)]',
    hex: '#AD8DF0',
  },
}

export const SIGNAL_ORDER: SignalType[] = [
  'request',
  'response',
  'success',
  'error',
  'async',
]
