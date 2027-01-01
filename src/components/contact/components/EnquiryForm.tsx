"use client";
import FoldSend from "@/components/ui/fold-send";
import { useEnquiry } from "../hooks/useEnquiry";
import { isMessage } from "../lib/validate";
const FIELD =
  "w-full border-0 border-b-2 border-ca-ink/40 bg-transparent px-1 py-2 font-sans text-[15px] outline-none placeholder:text-ca-ink/50 focus:border-ca-ink aria-[invalid=true]:border-red-600";
const PRIMARY = "ca-mono bg-ca-ink px-5 py-3 text-sm font-bold uppercase tracking-[0.15em] text-ca-surface transition-opacity disabled:opacity-40";
const LABEL = "ca-mono text-[11px] font-bold uppercase tracking-widest";
export default function EnquiryForm() {
  const f = useEnquiry();
  return (
    <form onSubmit={f.send} className="relative mt-6 w-full bg-ca-yellow-soft px-5 pb-5 pt-4 text-left shadow-[0_8px_20px_rgba(25,21,16,0.18)]" noValidate>
      <p className="ca-mono text-[13px] font-bold uppercase leading-snug tracking-wide">
        Got a role, a project, or just want to build full-stack products? Send a message.
      </p>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.trap} onChange={(e) => f.setTrap(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {f.status === "ok" ? (
        <p role="status" className="mt-6 font-sans text-lg font-medium">Thanks {f.name.trim().split(" ")[0]}, your message is on its way. I&apos;ll reply soon.</p>
      ) : f.step === 1 ? (
        <>
          <label htmlFor="msg" className="sr-only">Your message</label>
          <textarea id="msg" rows={4} maxLength={1500} value={f.message} onChange={(e) => f.setMessage(e.target.value)} placeholder="Tell me a story, or a project idea..." className="mt-4 block w-full resize-none bg-transparent px-3 py-2 font-sans text-[15px] text-ca-ink outline-none placeholder:text-ca-ink/60" />
          <button type="button" disabled={!isMessage(f.message)} onClick={() => f.setStep(2)} className={`${PRIMARY} mt-5`}>
            Next (1/2)
          </button>
        </>
      ) : (
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="nm" className={LABEL}>Name</label>
            <input id="nm" autoComplete="name" value={f.name} onChange={(e) => f.setName(e.target.value)} aria-invalid={f.touched && !f.nameOk} className={FIELD} />
          </div>
          <div>
            <label htmlFor="em" className={LABEL}>Email</label>
            <input id="em" type="email" autoComplete="email" value={f.email} onChange={(e) => f.setEmail(e.target.value)} aria-invalid={f.touched && !f.emailOk} className={FIELD} />
          </div>
          {f.status === "err" && <p role="alert" className="text-sm text-red-700">Couldn&apos;t send that. Try again, or email me directly.</p>}
          <div className="flex items-center gap-3 pt-1">
            <button type="button" onClick={() => f.setStep(1)} aria-label="Back" className="ca-mono border-2 border-ca-ink px-4 py-2.5 text-sm font-bold">←</button>
            <FoldSend
              onSend={f.submit}
              onSuccess={() => window.setTimeout(() => f.setStatus("ok"), 900)}
              label="Send message"
              pendingLabel="Sending"
              successLabel="Sent"
              retryLabel="Try again"
              background="#191510"
              color="#fdfdfb"
              successColor="#8cd8b6"
              errorColor="#f29b91"
              width={176}
              height={48}
              radius={10}
              disabled={!f.nameOk || !f.emailOk}
            />
          </div>
        </div>
      )}
    </form>
  );
}
