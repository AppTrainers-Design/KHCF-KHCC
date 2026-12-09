export const evidenceDomains = {
  public: { ar: 'الموقع العام', en: 'Public website' },
  giving: { ar: 'التبرع والتأمين', en: 'Giving and cover' },
  channels: { ar: 'القنوات', en: 'Channels' },
  operations: { ar: 'تشغيل المنصة', en: 'Operations' },
  governance: { ar: 'الحوكمة', en: 'Governance' },
}

type EvidenceDomain = keyof typeof evidenceDomains
export type EvidenceStatus = 'shown' | 'simulated' | 'production'
type DemoEvidence = {
  domain: EvidenceDomain
  status: EvidenceStatus
  ar: string
  en: string
  path?: string
  requirementId?: string
}

export const demoEvidence: DemoEvidence[] = [
  { domain: 'public', status: 'shown', ar: 'واجهة المؤسسة والمركز بالعربي والإنجليزي', en: 'Bilingual Foundation and Center websites', path: '' },
  { domain: 'public', status: 'shown', ar: 'خدمات المركز والانتقال إلى بوابات المرضى', en: 'Center services and patient handoffs', path: 'khcc/patients' },
  { domain: 'public', status: 'shown', ar: 'دليل الأطباء والفلترة', en: 'Doctor directory and filters', path: 'khcc/doctors' },
  { domain: 'public', status: 'shown', ar: 'التجارب السريرية والبحث', en: 'Clinical trials and research', path: 'khcc/trials' },
  { domain: 'public', status: 'shown', ar: 'البحث في محتوى المؤسسة والمركز', en: 'Search across the Foundation and Center', path: 'search' },
  { domain: 'public', status: 'shown', ar: 'برنامج التوعية بسرطان الثدي', en: 'Breast cancer awareness programme', path: 'jbcp' },
  { domain: 'public', status: 'simulated', ar: 'التطوّع والطلبات برقم متابعة', en: 'Volunteering and traceable requests', path: 'get-involved' },
  { domain: 'giving', status: 'simulated', ar: 'التبرع مرة واحدة أو شهرياً وسياق الحملة', en: 'One-time and monthly giving with campaign attribution', path: 'donate' },
  { domain: 'giving', status: 'simulated', ar: 'تسعير واشتراك CCI من ERP', en: 'ERP-backed CCI quote and enrolment', path: 'cci' },
  { domain: 'giving', status: 'simulated', ar: 'تجديد اشتراك CCI وتقديم شكوى', en: 'CCI renewal and complaints', path: 'cci/renew' },
  { domain: 'giving', status: 'simulated', ar: 'دفعة بنكية معلّقة حتى التأكيد', en: 'Bank payment pending confirmation', path: 'pay/DON-261207-7302' },
  { domain: 'giving', status: 'simulated', ar: 'الإيصال والطباعة والتتبع', en: 'Receipt, printing and verification', path: 'receipt/RCPT-2026-000123' },
  { domain: 'giving', status: 'simulated', ar: 'حساب المتبرع وبطاقة تأمين CCI', en: 'Donor account and CCI card', path: 'account' },
  { domain: 'channels', status: 'simulated', ar: 'تطبيق الموبايل وخدماته المشتركة', en: 'Mobile app using the shared services', path: 'app' },
  { domain: 'channels', status: 'simulated', ar: 'الوكيل والعهدة والدفع النقدي أو عبر POS أو رابط', en: 'Assisted service, cash, POS and payment links', path: 'agent' },
  { domain: 'channels', status: 'simulated', ar: 'الوسيط ورموز الإحالة', en: 'Partner referral tokens and attribution', path: 'partner' },
  { domain: 'channels', status: 'simulated', ar: 'إشعارات التطبيق عبر مزوّد الرسائل', en: 'App notification provider and push feed', path: 'app/notifications' },
  { domain: 'operations', status: 'simulated', ar: 'المعاملات والتسوية والعكس في ERP', en: 'Transactions, reconciliation and reversal', path: 'admin/transactions' },
  { domain: 'operations', status: 'simulated', ar: 'إغلاق فروقات العهد النقدية', en: 'Cash reconciliation and discrepancy review', path: 'admin/reconciliation' },
  { domain: 'operations', status: 'shown', ar: 'مراجعة المحتوى وجدولته واسترجاع نسخة', en: 'Content review, scheduling and version restore', path: 'admin/content' },
  { domain: 'operations', status: 'shown', ar: 'إنشاء حملة ونشرها', en: 'Campaign factory and publication', path: 'admin/campaigns' },
  { domain: 'operations', status: 'simulated', ar: 'كتالوج الواجهات وسجل الطلبات التجريبية', en: 'Interface catalogue and sandbox traces', path: 'admin/integrations' },
  { domain: 'operations', status: 'shown', ar: 'التقارير وتصدير CSV', en: 'Reports and CSV export', path: 'admin/reports' },
  { domain: 'governance', status: 'simulated', ar: 'الأدوار والتحقق الثنائي وإنهاء الجلسة', en: 'Roles, two-step sign-in and session revocation', path: 'admin/users' },
  { domain: 'governance', status: 'shown', ar: 'سجل تدقيق الإجراءات', en: 'Operational audit trail', path: 'admin/audit' },
  { domain: 'governance', status: 'simulated', ar: 'إعادة التوجيه بين النطاقات', en: 'Cross-domain route mapping', path: 'admin/seo' },
  { domain: 'governance', status: 'simulated', ar: 'المراقبة ومحاكاة انتهاء المهلة', en: 'Monitoring and timeout simulation', path: 'admin/monitoring' },
  { domain: 'governance', status: 'simulated', ar: 'حوكمة مصادر المساعد ومعاينته', en: 'Assistant source governance and preview', path: 'admin/ai' },
  { domain: 'governance', status: 'production', ar: 'التحقق من تكامل الأنظمة وموافقات التشغيل', en: 'Production interface verification and go-live approvals' },
]
