// Demo navigation only. No credentials or patient details are stored.
const key = 'khcc.patient.demo'
export const patientSession = {
  get active() { return sessionStorage.getItem(key) === 'active' },
  get pending() { return sessionStorage.getItem(key) === 'pending' },
  begin() { sessionStorage.setItem(key, 'pending') },
  complete() { sessionStorage.setItem(key, 'active') },
  end() { sessionStorage.removeItem(key) },
}
