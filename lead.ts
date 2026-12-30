import type { CapturedData } from './types';

export function calculateLeadScore(data: Pick<CapturedData, 'name' | 'intent' | 'notes'>) {
  if (!data.intent.trim()) return 'Low';
  if (data.name.trim()) return 'Hot';
  return data.notes.trim() ? 'High' : 'Medium';
}
