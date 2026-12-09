import { persisted } from './persist'
import { makeRef } from './refs'
import type { Door } from '@/data/site'

/** Every form a visitor can send from the public site lands in one queue the teams work from. */
export type EnquiryKind = 'volunteer' | 'siwar' | 'fundraise' | 'corporate' | 'thinkpink' | 'ipo' | 'academy' | 'contact' | 'cci-complaint'

export interface Enquiry {
  ref: string
  kind: EnquiryKind
  door: Door
  name: string
  phone: string
  email: string
  topic: string
  message: string
  createdAt: string
  status: 'received' | 'assigned' | 'closed'
}

const enquiries = persisted<Enquiry[]>('enquiries', [])

export function useEnquiries() {
  function submit(input: Omit<Enquiry, 'ref' | 'createdAt' | 'status'>) {
    const entry: Enquiry = { ...input, ref: makeRef('ENQ'), createdAt: new Date().toISOString(), status: 'received' }
    enquiries.value = [entry, ...enquiries.value]
    return entry
  }
  const byRef = (ref: string) => enquiries.value.find((entry) => entry.ref === ref)
  return { enquiries, submit, byRef }
}
