import { useState, type FormEvent } from 'react';
import {
  FileText,
  MessageSquare,
  CreditCard,
  Calendar,
  Lock,
  LogOut,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { DEMO_PORTAL_DATA, SITE_CONFIG } from '../data/firmData';
import { Breadcrumb } from '../components/Breadcrumb';
import { validateEmail } from '../utils/calculators';

type PortalTab = 'documents' | 'messages' | 'invoices' | 'appointments';

export function PortalPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState('demo.client@aldenbrooksadvisory.com');
  const [password, setPassword] = useState('DemoPreview2026');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<PortalTab>('documents');
  const [replyText, setReplyText] = useState('');
  const [messages, setMessages] = useState(DEMO_PORTAL_DATA.messages);
  const [paidInvoiceIds, setPaidInvoiceIds] = useState<string[]>(['INV-2026-114']);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email) || password.trim().length < 4) {
      setAuthError('Enter a valid email and at least 4 characters to preview the demo workspace.');
      return;
    }
    setAuthError('');
    setSignedIn(true);
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setMessages((prev) => [
      {
        id: `msg-${Date.now()}`,
        sender: DEMO_PORTAL_DATA.clientName,
        role: 'Client (Demo)',
        date: 'Just now',
        subject: 'Client Portal Message',
        preview: replyText.trim(),
      },
      ...prev,
    ]);
    setReplyText('');
  };

  return (
    <div className="py-12 sm:py-16 bg-[#F8F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <Breadcrumb items={[{ label: 'Client Portal (Demo)' }]} />

        {/* Clear Demo Banner */}
        <div className="mb-8 p-4 rounded-lg bg-[#E3E9FD] border border-[#2F5BEA]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-sm text-[#1C1F26]">
            <Lock className="h-4 w-4 text-[#2F5BEA] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-semibold">Interactive Client Portal Demo:</span> This preview uses sample client records with no real authentication or live data storage.
            </div>
          </div>
          {signedIn && (
            <button
              type="button"
              onClick={() => setSignedIn(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D5DAE3] text-xs font-medium text-[#1C1F26] hover:bg-[#EDF0F5] self-start sm:self-auto"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Exit Demo</span>
            </button>
          )}
        </div>

        {!signedIn ? (
          <div className="max-w-md mx-auto bg-white rounded-lg border border-[#D5DAE3] shadow-sm p-7 sm:p-8">
            <h1 className="font-serif text-2xl font-semibold text-[#1C1F26]">
              Client Portal Sign In (Demo)
            </h1>
            <p className="mt-2 text-sm text-[#6B7280]">
              Preview how {SITE_CONFIG.firmName} clients access executed estate plans, tax returns, messages, and invoices.
            </p>

            <form onSubmit={handleLogin} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="portal-email" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Demo Email
                </label>
                <input
                  id="portal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                />
              </div>

              <div>
                <label htmlFor="portal-pass" className="block text-xs font-medium text-[#1C1F26] mb-1">
                  Demo Access Code
                </label>
                <input
                  id="portal-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                />
              </div>

              {authError && <p className="text-xs text-red-700">{authError}</p>}

              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium transition-colors"
              >
                Open Demo Portal Dashboard
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-[#D5DAE3] overflow-hidden">
            {/* Dashboard Header */}
            <div className="p-6 sm:p-8 bg-[#1C1F26] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#93B0FF]">{DEMO_PORTAL_DATA.accountLabel}</p>
                <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-white mt-1">
                  Welcome, {DEMO_PORTAL_DATA.clientName}
                </h1>
              </div>

              {/* Navigation Tabs */}
              <div className="flex flex-wrap gap-1.5 bg-white/10 p-1 rounded-lg">
                {(
                  [
                    { id: 'documents', label: 'Documents', icon: FileText },
                    { id: 'messages', label: 'Messages', icon: MessageSquare },
                    { id: 'invoices', label: 'Invoices', icon: CreditCard },
                    { id: 'appointments', label: 'Appointments', icon: Calendar },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-white text-[#1C1F26]'
                          : 'text-[#D5DAE3] hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6 sm:p-8">
              {activeTab === 'documents' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl font-semibold text-[#1C1F26]">
                      Vault Documents ({DEMO_PORTAL_DATA.documents.length})
                    </h2>
                    {downloadedId && (
                      <span className="text-xs text-[#2F5BEA] font-medium inline-flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Sample file preview ready
                      </span>
                    )}
                  </div>
                  <div className="divide-y divide-[#EDF0F5] border border-[#D5DAE3] rounded-lg">
                    {DEMO_PORTAL_DATA.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F8F9FB]"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#1C1F26]">{doc.name}</p>
                          <p className="text-xs text-[#6B7280] mt-0.5">
                            {doc.category} · Updated {doc.updated} · <span className="tabular-nums">{doc.size}</span>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setDownloadedId(doc.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#D5DAE3] text-xs font-medium text-[#1C1F26] hover:bg-[#EDF0F5] self-start sm:self-auto"
                        >
                          <Download className="h-3.5 w-3.5 text-[#2F5BEA]" aria-hidden="true" />
                          <span>{downloadedId === doc.id ? 'Previewed' : 'Preview PDF'}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'messages' && (
                <div className="space-y-6">
                  <h2 className="font-serif text-xl font-semibold text-[#1C1F26]">
                    Advisor Messages
                  </h2>
                  <form onSubmit={handleSendMessage} className="flex flex-col sm:flex-row gap-3">
                    <label htmlFor="demo-reply" className="sr-only">
                      Send a demo message
                    </label>
                    <input
                      id="demo-reply"
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Write a test message to your advisory team..."
                      className="flex-1 h-11 px-3.5 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB] text-sm text-[#1C1F26]"
                    />
                    <button
                      type="submit"
                      className="px-5 h-11 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-sm font-medium whitespace-nowrap"
                    >
                      Post Demo Note
                    </button>
                  </form>

                  <div className="space-y-3">
                    {messages.map((msg) => (
                      <div key={msg.id} className="p-4 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-[#1C1F26]">
                            {msg.sender} <span className="font-normal text-[#6B7280]">· {msg.role}</span>
                          </p>
                          <span className="text-xs text-[#6B7280]">{msg.date}</span>
                        </div>
                        <p className="text-xs font-medium text-[#2F5BEA] mt-1">{msg.subject}</p>
                        <p className="text-sm text-[#262A33] mt-1.5 leading-relaxed">{msg.preview}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'invoices' && (
                <div className="space-y-4">
                  <h2 className="font-serif text-xl font-semibold text-[#1C1F26]">
                    Statements &amp; Invoices
                  </h2>
                  <div className="divide-y divide-[#EDF0F5] border border-[#D5DAE3] rounded-lg">
                    {DEMO_PORTAL_DATA.invoices.map((inv) => {
                      const isPaid = paidInvoiceIds.includes(inv.id);
                      return (
                        <div
                          key={inv.id}
                          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div>
                            <p className="text-sm font-medium text-[#1C1F26]">
                              {inv.id} — {inv.description}
                            </p>
                            <p className="text-xs text-[#6B7280] mt-0.5">Issued {inv.date}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-semibold text-sm text-[#1C1F26] tabular-nums">
                              {inv.amount}
                            </span>
                            {isPaid ? (
                              <span className="text-xs font-medium text-[#2F5BEA]">Paid (Demo)</span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setPaidInvoiceIds((prev) => [...prev, inv.id])}
                                className="px-3.5 py-2 rounded-lg bg-[#2F5BEA] hover:bg-[#2347C2] text-white text-xs font-medium"
                              >
                                Simulate Payment
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'appointments' && (
                <div className="space-y-4">
                  <h2 className="font-serif text-xl font-semibold text-[#1C1F26]">
                    Upcoming Appointments
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {DEMO_PORTAL_DATA.appointments.map((apt) => (
                      <div key={apt.id} className="p-5 rounded-lg border border-[#D5DAE3] bg-[#F8F9FB]">
                        <p className="text-xs font-medium text-[#2F5BEA]">{apt.format}</p>
                        <h3 className="mt-1 font-serif text-lg font-semibold text-[#1C1F26]">{apt.title}</h3>
                        <p className="mt-1 text-sm text-[#262A33]">{apt.advisor}</p>
                        <p className="mt-2 text-xs text-[#6B7280] tabular-nums">{apt.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
