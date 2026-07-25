import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { CONTACT } from "@/config/site";
import { useT } from "@/i18n/LanguageContext";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const PHONE_REGEX = /^\+?[0-9 .()-]{8,}$/;

function buildSchema(t: ReturnType<typeof useT>) {
  return z.object({
    name: z.string().min(2, t.reservation.name).max(80),
    phone: z.string().min(8, t.reservation.phone).regex(PHONE_REGEX, t.reservation.phone),
    email: z.string().email(t.reservation.email).optional().or(z.literal("")),
    guests: z.coerce.number().int().min(1, t.reservation.guests).max(20, t.reservation.guests),
    date: z
      .string()
      .min(1, t.reservation.date)
      .refine((v) => {
        const picked = new Date(v);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return picked >= today;
      }, t.reservation.date),
    time: z.string().min(1, t.reservation.time),
    comment: z.string().max(500, t.reservation.commentMax).optional(),
  });
}

export type ReservationFormValues = z.infer<ReturnType<typeof buildSchema>>;

const inputCls =
  "w-full rounded-sm border border-border bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none";

const errorCls = "mt-1 text-xs text-rose-300";

export function ReservationForm() {
  const t = useT();
  const schema = buildSchema(t);

  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  // Calculé côté client uniquement pour éviter un mismatch d'hydratation :
  // la date ISO dépend du fuseau du serveur SSR vs celui du navigateur.
  const [today, setToday] = useState<string | undefined>(undefined);
  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      guests: 2,
      date: "",
      time: "20:00",
      comment: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const detail = await res.json().catch(() => ({}));
        throw new Error(detail?.error ?? `HTTP ${res.status}`);
      }
      setSent(true);
      toast.success(t.reservation.success, { description: t.reservation.successDesc });
      reset();

      // Fallback WhatsApp (optionnel) — préserve le comportement existant
      // si l'utilisateur préfère finaliser via WhatsApp.
      const msg = encodeURIComponent(
        `Bonjour Restaurant Atmosphere,\n` +
          `Je confirme ma réservation :\n` +
          `- Nom : ${values.name}\n` +
          `- Téléphone : ${values.phone}\n` +
          `- Email : ${values.email || "—"}\n` +
          `- Personnes : ${values.guests}\n` +
          `- Date : ${values.date}\n` +
          `- Heure : ${values.time}\n` +
          `- Commentaire : ${values.comment || "—"}`,
      );
      try {
        window.open(
          `https://wa.me/${CONTACT.whatsappRaw}?text=${msg}`,
          "_blank",
          "noopener,noreferrer",
        );
      } catch {
        // popup blocked: noop, la réservation est déjà enregistrée
      }
    } catch (err) {
      const isNetwork = err instanceof TypeError;
      const msg = isNetwork ? t.reservation.errorNetwork : t.reservation.errorGeneric;
      setServerError(msg);
      toast.error(msg);
    }
  });

  if (sent) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-4 rounded-sm border border-emerald-500/30 bg-emerald-500/5 p-10 text-center"
        role="status"
      >
        <CheckCircle2 className="text-emerald-400" size={48} aria-hidden="true" />
        <h3 className="text-xl text-foreground">{t.reservation.success}</h3>
        <p className="text-sm text-muted-foreground">{t.reservation.successDesc}</p>
        <Button type="button" variant="outline" onClick={() => setSent(false)} className="mt-2">
          {t.nav.book}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-sm border border-border bg-card p-8"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="r-name" className="sr-only">
            {t.reservation.name}
          </label>
          <input
            id="r-name"
            placeholder={t.reservation.name}
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={inputCls}
            {...register("name")}
          />
          {errors.name && <p className={errorCls}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="r-phone" className="sr-only">
            {t.reservation.phone}
          </label>
          <input
            id="r-phone"
            type="tel"
            placeholder={t.reservation.phone}
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            className={inputCls}
            {...register("phone")}
          />
          {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="r-email" className="sr-only">
          {t.reservation.email}
        </label>
        <Input
          id="r-email"
          type="email"
          placeholder={t.reservation.email}
          autoComplete="email"
          aria-invalid={!!errors.email}
          className="h-auto rounded-sm border border-border bg-transparent px-4 py-3 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
          {...register("email")}
        />
        {errors.email && <p className={errorCls}>{errors.email.message}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="r-guests" className="sr-only">
            {t.reservation.guests}
          </label>
          <select
            id="r-guests"
            className={inputCls}
            aria-invalid={!!errors.guests}
            {...register("guests")}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 20].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
          {errors.guests && <p className={errorCls}>{errors.guests.message}</p>}
        </div>
        <div>
          <label htmlFor="r-date" className="sr-only">
            {t.reservation.date}
          </label>
          <input
            id="r-date"
            type="date"
            min={today}
            aria-invalid={!!errors.date}
            className={inputCls}
            {...register("date")}
          />
          {errors.date && <p className={errorCls}>{errors.date.message}</p>}
        </div>
        <div>
          <label htmlFor="r-time" className="sr-only">
            {t.reservation.time}
          </label>
          <input
            id="r-time"
            type="time"
            aria-invalid={!!errors.time}
            className={inputCls}
            {...register("time")}
          />
          {errors.time && <p className={errorCls}>{errors.time.message}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="r-comment" className="sr-only">
          {t.reservation.comment}
        </label>
        <Textarea
          id="r-comment"
          placeholder={t.reservation.comment}
          rows={4}
          aria-invalid={!!errors.comment}
          className="rounded-sm border border-border bg-transparent px-4 py-3 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
          {...register("comment")}
        />
        {errors.comment && <p className={errorCls}>{errors.comment.message}</p>}
      </div>

      {serverError && (
        <div
          className="flex items-start gap-2 rounded-sm border border-rose-500/30 bg-rose-500/5 px-3 py-2 text-xs text-rose-300"
          role="alert"
        >
          <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full justify-center bg-gold text-primary-foreground hover:bg-gold/90"
      >
        <Send size={16} className="mr-2" aria-hidden="true" />
        {isSubmitting ? t.reservation.submitting : t.reservation.submit}
      </Button>
    </form>
  );
}
