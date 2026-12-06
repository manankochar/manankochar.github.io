import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Send,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface ContactSectionProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

export function ContactSection({ copiedEmail, onCopyEmail }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio Inquiry from ${name.trim()}`,
          _template: 'table',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === 'false') {
        throw new Error(data.message || 'Unable to deliver via FormSubmit.');
      }

      setStatus('sent');
      setFeedback(`Message dispatched to ${PROFILE.email}. I will get back to you soon!`);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'Direct submission could not complete right now. You can use the instant email button below to send directly via your mail client.',
      );
    }
  };

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || 'Visitor'}`,
  )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`;

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#00ff9d]">
            // 09. ESTABLISH UPLINK
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Have an Interesting Problem? Let&apos;s Build Something.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Open to AI Engineering, Software Development Engineer (SDE), Backend, and Full-Stack opportunities, internships, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="panel-surface rounded-xl p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs text-slate-400">
                <Terminal className="h-4 w-4 text-[#00ff9d]" />
                <span>DIRECT CHANNELS</span>
              </div>

              {/* Email + Copy button */}
              <div className="rounded-lg border border-slate-800 bg-[#070b12] p-4">
                <div className="font-mono text-[11px] uppercase text-slate-500">Primary Email</div>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-sm font-medium text-white hover:text-[#00ff9d]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-[#0b0f17] px-2.5 py-1 font-mono text-xs text-slate-300 transition hover:border-[#00ff9d]/50 hover:text-[#00ff9d]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#00ff9d]" />
                        <span className="text-[#00ff9d]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#070b12] p-4 transition hover:border-sky-400/50"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="h-5 w-5 text-sky-400" />
                    <div>
                      <div className="font-mono text-xs font-semibold text-white">LinkedIn</div>
                      <div className="font-mono text-[11px] text-slate-400">
                        linkedin.com/in/manankochar
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#070b12] p-4 transition hover:border-[#00ff9d]/50"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="h-5 w-5 text-[#00ff9d]" />
                    <div>
                      <div className="font-mono text-xs font-semibold text-white">GitHub</div>
                      <div className="font-mono text-[11px] text-slate-400">
                        github.com/manankochar
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Working Contact Form */}
          <div className="panel-surface min-w-0 rounded-xl p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-slate-800 bg-[#070b12] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-[#00ff9d] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-slate-800 bg-[#070b12] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-[#00ff9d] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or engineering problem you're tackling..."
                  className="w-full resize-y rounded-lg border border-slate-800 bg-[#070b12] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-[#00ff9d] focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`rounded-lg border px-4 py-3 font-mono text-xs ${
                    status === 'sent'
                      ? 'border-[#00ff9d]/40 bg-[#00ff9d]/10 text-[#00ff9d]'
                      : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                  }`}
                >
                  {feedback}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#00ff9d] px-6 py-3 font-mono text-sm font-semibold text-[#05070b] transition hover:bg-[#34ffb0] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === 'sending' ? 'Dispatching...' : 'Send Message'}</span>
                </button>

                <a
                  href={mailtoFallback}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-sky-300"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Or open in default mail app</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
