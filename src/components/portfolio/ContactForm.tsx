import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Send, Info } from "lucide-react";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100, "Name must be under 100 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  subject: z.string().trim().min(3, "Subject should be at least 3 characters").max(150, "Subject must be under 150 characters"),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000, "Message must be under 2000 characters"),
});
type Field = keyof z.infer<typeof schema>;

const fields: { name: Field; label: string; type?: string; placeholder: string }[] = [
  { name: "name", label: "Full Name", placeholder: "Your name" },
  { name: "email", label: "Email Address", type: "email", placeholder: "you@example.com" },
  { name: "subject", label: "Subject", placeholder: "Internship opportunity, collaboration…" },
];

export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const result = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as Field;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setSent(false);
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setErrors({});
    setSent(true);
    form.reset();
    toast.success("Thanks! Your message passed validation.");
  };

  const inputCls = (f: Field) =>
    `w-full rounded-xl border bg-background px-4 py-3 text-sm outline-hidden transition focus:border-primary focus:ring-3 focus:ring-primary/15 ${errors[f] ? "border-destructive" : "border-input"}`;

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.name === "subject" ? "sm:col-span-2" : ""}>
            <label htmlFor={f.name} className="mb-1.5 block text-sm font-medium">{f.label}</label>
            <input id={f.name} name={f.name} type={f.type ?? "text"} placeholder={f.placeholder} aria-invalid={!!errors[f.name]} aria-describedby={`${f.name}-err`} className={inputCls(f.name)} />
            <p id={`${f.name}-err`} className="mt-1 text-xs text-destructive">{errors[f.name]}</p>
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={5} placeholder="Write your message…" aria-invalid={!!errors.message} aria-describedby="message-err" className={inputCls("message")} />
        <p id="message-err" className="mt-1 text-xs text-destructive">{errors.message}</p>
      </div>
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-medium text-primary-foreground shadow-lift transition hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto">
        <Send className="h-4 w-4" /> Send Message
      </button>
      {sent && (
        <p role="status" className="rounded-xl bg-accent px-4 py-3 text-sm text-accent-foreground">
          Your message is valid. Delivery isn't connected yet — please email me directly for now.
        </p>
      )}
      <p className="flex gap-2 text-xs text-muted-foreground">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Note: this form validates input only. Actual message delivery requires a backend or email-service integration.
      </p>
    </form>
  );
}
