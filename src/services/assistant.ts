import { call } from './api'
import { requireAdmin } from './workspaceIdentity'
import { norm } from '@/composables/search'
import { publicDoc } from '@/data/publicContent'
import { persisted, refreshPersisted } from '@/stores/persist'
import { useAudit } from '@/stores/useAudit'

export const assistantSources = [
  { path: 'about', ar: 'عن المؤسسة', en: 'About the Foundation', terms: ['مؤسسة', 'المؤسسة', 'من انتم', 'foundation', 'about'] },
  { path: 'campaigns', ar: 'الحملات والتبرع', en: 'Campaigns and giving', terms: ['تبرع', 'زكاة', 'حملات', 'donate', 'donation', 'campaign', 'zakat'] },
  { path: 'khcc/patients', ar: 'خدمات المرضى', en: 'Patient services', terms: ['بوابة', 'مريض', 'زيارة', 'portal', 'patients', 'appointment', 'visit'] },
  { path: 'khcc/international', ar: 'المرضى الدوليون', en: 'International patients', terms: ['دولي', 'الخارج', 'السفر', 'international', 'ipo', 'abroad'] },
  { path: 'khcc/research', ar: 'البحث العلمي', en: 'Research', terms: ['بحث', 'تجارب', 'research', 'trial', 'studies'] },
  { path: 'khcc/academy', ar: 'أكاديمية التدريب', en: 'Training Academy', terms: ['تدريب', 'اكاديمية', 'training', 'academy', 'fellowship'] },
]

const settings = persisted('assistant-preview', { enabled: true, approved: assistantSources.map((source) => source.path) })
const sensitive = /(?:\d[\d\s+-]{8,}\d|[^\s@]+@[^\s@]+|كلمه المرور|رقمي الوطني|رقم المريض|رقم الهاتف|password|medical record|national id|phone number)/i
const clinical = /(?:اعراض|تشخيص|جرع[هة]|علاجي|اشعر|اعاني|الم عندي|عندي الم|وصفه طبي|symptom|diagnos|dosage|should i take|my treatment|is this cancer|medical advice|prescri|medication)/i

export function useAssistant() {
  async function ask(question: string) {
    const normalized = norm(question)
    return call('Platform', 'assistant.retrieve', { characters: question.length }, () => {
      refreshPersisted(settings)
      if (!settings.value.enabled) return { kind: 'disabled' } as const
      if (sensitive.test(normalized) || clinical.test(normalized)) return { kind: 'restricted' } as const
      const ranked = assistantSources
        .filter((source) => settings.value.approved.includes(source.path))
        .map((source) => ({ source, score: source.terms.reduce((score, term) => score + Number(normalized.includes(norm(term))), 0) }))
        .sort((a, b) => b.score - a.score)
      const best = ranked.find((candidate) => candidate.score && publicDoc(candidate.source.path))
      const page = best && publicDoc(best.source.path)
      if (!best || !page) return { kind: 'missing' } as const
      return { kind: 'page', path: best.source.path, title: page.title, summary: page.lede } as const
    }, { logResponse: (result) => ({ kind: result.kind, source: result.kind === 'page' ? result.path : undefined }) })
  }

  function save(enabled: boolean, approved: string[]) {
    const actor = requireAdmin('integrations')
    settings.value = { enabled, approved: assistantSources.filter((source) => approved.includes(source.path)).map((source) => source.path) }
    useAudit().record(actor.id, 'assistant.preview-configure', 'assistant', enabled ? 'preview-enabled' : 'preview-paused')
  }

  return { settings, ask, save }
}
