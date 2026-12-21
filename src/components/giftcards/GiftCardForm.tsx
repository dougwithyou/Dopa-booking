'use client';

import { useState } from 'react';

type Copy = {
  buyerName: string;
  buyerEmail: string;
  recipientName: string;
  fromName: string;
  submit: string;
  processing: string;
  error: string;
  closed: string;
  secure: string;
};

const inputCls =
  'w-full border border-ink/20 bg-white px-4 py-3 font-body text-[15px] text-ink outline-none transition-colors focus:border-ink';
const labelCls = 'mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/60';

export function GiftCardForm({ locale, copy }: { locale: 'es' | 'en'; copy: Copy }) {
  const [form, setForm] = useState({ buyerName: '', buyerEmail: '', recipientName: '', fromName: '', website: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/gift-cards/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, locale }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) {
        setError(data.error === 'sales_closed' ? copy.closed : copy.error);
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError(copy.error);
      setLoading(false);
    }
  }

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelCls}>{copy.recipientName}</span>
          <input required maxLength={60} className={inputCls} value={form.recipientName} onChange={set('recipientName')} />
        </label>
        <label className="block">
          <span className={labelCls}>{copy.fromName}</span>
          <input required maxLength={60} className={inputCls} value={form.fromName} onChange={set('fromName')} />
        </label>
      </div>
      <label className="block">
        <span className={labelCls}>{copy.buyerName}</span>
        <input required maxLength={80} autoComplete="name" className={inputCls} value={form.buyerName} onChange={set('buyerName')} />
      </label>
      <label className="block">
        <span className={labelCls}>{copy.buyerEmail}</span>
        <input
          required
          type="email"
          maxLength={200}
          autoComplete="email"
          className={inputCls}
          value={form.buyerEmail}
          onChange={set('buyerEmail')}
        />
      </label>
      <input
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        value={form.website}
        onChange={set('website')}
      />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-ink px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-wine disabled:opacity-60"
      >
        {loading ? copy.processing : copy.submit}
      </button>
      {error && <p className="font-body text-sm text-alert">{error}</p>}
      <p className="text-center font-body text-xs text-ink/50">{copy.secure}</p>
    </form>
  );
}
