import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";
import { CONTACT } from "@/config/site";

const PHONE_REGEX = /^\+?[0-9 .()-]{8,}$/;

const schema = z.object({
  name: z.string().min(2, "Nom trop court").max(80, "Nom trop long"),
  phone: z.string().min(8, "Numéro invalide").regex(PHONE_REGEX, "Numéro invalide"),
  email: z.string().email("Email invalide").optional().or(z.literal("")),
  guests: z.coerce
    .number({ invalid_type_error: "Nombre invalide" })
    .int("Nombre invalide")
    .min(1, "Au moins 1 personne")
    .max(20, "Groupe de 20 max"),
  date: z
    .string()
    .min(1, "Date requise")
    .refine((v) => {
      const picked = new Date(v);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return picked >= today;
    }, "La date doit être aujourd'hui ou plus tard"),
  time: z.string().min(1, "Heure requise"),
  comment: z.string().max(500, "500 caractères max").optional(),
});

export type ReservationFormValues = z.infer<typeof schema>;

const input =
  "w-full rounded-sm border border-border bg-transparent px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none";

const errorCls = "mt-1 text-xs text-[oklch(0.7_0.18_25)]";

export function ReservationForm() {
  const [sent, setSent] = useState(false);
  const today = new Date().toISOString().slice(0, 10);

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

  const onSubmit = handleSubmit((values) => {
    const msg = encodeURIComponent(
      `Bonjour Restaurant Atmosphere,\n` +
        `Je souhaite réserver une table :\n` +
        `- Nom : ${values.name}\n` +
        `- Téléphone : ${values.phone}\n` +
        `- Email : ${values.email || "—"}\n` +
        `- Personnes : ${values.guests}\n` +
        `- Date : ${values.date}\n` +
        `- Heure : ${values.time}\n` +
        `- Commentaire : ${values.comment || "—"}`,
    );
    window.open(
      `https://wa.me/${CONTACT.whatsappRaw}?text=${msg}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
    reset();
  });

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-sm border border-border bg-card p-8"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="r-name" className="sr-only">
            Nom complet
          </label>
          <input
            id="r-name"
            placeholder="Nom complet"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={input}
            {...register("name")}
          />
          {errors.name && <p className={errorCls}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="r-phone" className="sr-only">
            Téléphone
          </label>
          <input
            id="r-phone"
            type="tel"
            placeholder="Téléphone"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            className={input}
            {...register("phone")}
          />
          {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="r-email" className="sr-only">
          Email
        </label>
        <input
          id="r-email"
          type="email"
          placeholder="Email (optionnel)"
          autoComplete="email"
          aria-invalid={!!errors.email}
          className={input}
          {...register("email")}
        />
        {errors.email && <p className={errorCls}>{errors.email.message}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="r-guests" className="sr-only">
            Nombre de personnes
          </label>
          <select
            id="r-guests"
            className={input}
            aria-invalid={!!errors.guests}
            {...register("guests")}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 20].map((n) => (
              <option key={n} value={n}>
                {n} pers.
              </option>
            ))}
          </select>
          {errors.guests && <p className={errorCls}>{errors.guests.message}</p>}
        </div>
        <div>
          <label htmlFor="r-date" className="sr-only">
            Date
          </label>
          <input
            id="r-date"
            type="date"
            min={today}
            aria-invalid={!!errors.date}
            className={input}
            {...register("date")}
          />
          {errors.date && <p className={errorCls}>{errors.date.message}</p>}
        </div>
        <div>
          <label htmlFor="r-time" className="sr-only">
            Heure
          </label>
          <input
            id="r-time"
            type="time"
            aria-invalid={!!errors.time}
            className={input}
            {...register("time")}
          />
          {errors.time && <p className={errorCls}>{errors.time.message}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="r-comment" className="sr-only">
          Commentaire
        </label>
        <textarea
          id="r-comment"
          placeholder="Commentaire (allergies, occasion...)"
          rows={4}
          aria-invalid={!!errors.comment}
          className={input}
          {...register("comment")}
        />
        {errors.comment && <p className={errorCls}>{errors.comment.message}</p>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send size={16} className="mr-2" aria-hidden="true" />
        Confirmer via WhatsApp
      </button>
      {sent && (
        <p className="text-center text-sm text-gold" role="status">
          Redirection vers WhatsApp…
        </p>
      )}
    </form>
  );
}
