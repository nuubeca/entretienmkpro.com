"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { PatternFormat } from "react-number-format";
import {
  ArrowRight,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
} from "lucide-react";

const SERVICE_OPTIONS = [
  { value: "Residentiel", label: "Résidentiel" },
  { value: "Commercial", label: "Commercial" },
  { value: "NettoyageTapis", label: "Nettoyage de tapis par extraction" },
  { value: "NettoyageTextiles", label: "Nettoyage de textiles par extraction" },
];

const EMPTY_VALUES = {
  name: "",
  email: "",
  phone: "",
  service: "Residentiel",
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="btn btn-ink w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
    >
      {pending ? (
        <>
          <LoaderCircle aria-hidden="true" className="animate-spin" size={16} strokeWidth={1.75} />
          Envoi en cours…
        </>
      ) : (
        <>
          Envoyer
          <ArrowRight aria-hidden="true" className="arrow" size={16} strokeWidth={1.75} />
        </>
      )}
    </button>
  );
}

export default function ContactFormClient({ action }) {
  const [status, setStatus] = useState("idle");
  // Champs contrôlés : la saisie est conservée si l'envoi échoue.
  const [values, setValues] = useState(EMPTY_VALUES);

  const setField = (name) => (event) =>
    setValues((current) => ({ ...current, [name]: event.target.value }));

  async function handleSubmit(formData) {
    setStatus("idle");

    try {
      const result = await action(formData);
      setStatus(result.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex items-start gap-5 py-6">
        <CircleCheck
          aria-hidden="true"
          className="mt-1 shrink-0 text-gold-deep"
          size={32}
          strokeWidth={1.1}
        />
        <div>
          <p className="display text-3xl">Merci!</p>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            Votre message a bien été envoyé à notre équipe.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="field-label">
          Nom
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={setField("name")}
          className="field"
          required
        />
      </div>

      <div>
        <label htmlFor="email" className="field-label">
          Courriel
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={setField("email")}
          className="field"
          required
        />
      </div>

      <div>
        <label htmlFor="phone" className="field-label">
          Téléphone
        </label>
        <PatternFormat
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          format="(###) ###-####"
          placeholder="(000) 000-0000"
          pattern="\(\d{3}\) \d{3}-\d{4}"
          title="Numéro de téléphone à 10 chiffres"
          value={values.phone}
          onValueChange={({ formattedValue }) =>
            setValues((current) => ({ ...current, phone: formattedValue }))
          }
          className="field"
          required
        />
      </div>

      <div>
        <label htmlFor="service" className="field-label">
          Service
        </label>
        <div className="relative">
          <select
            id="service"
            name="service"
            value={values.service}
            onChange={setField("service")}
            className="field cursor-pointer appearance-none pr-12"
            required
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
            size={18}
            strokeWidth={1.5}
          />
        </div>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="field-label">
          Brève description
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={setField("message")}
          className="field resize-y"
          required
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[3px] border border-red-200 bg-red-50 px-4 py-4 text-[0.95rem] leading-relaxed text-red-900 sm:col-span-2"
        >
          <CircleAlert aria-hidden="true" className="mt-0.5 shrink-0" size={18} strokeWidth={1.75} />
          <p>
            Une erreur s&apos;est produite lors de l&apos;envoi du message.
            Veuillez réessayer ou nous joindre par téléphone.
          </p>
        </div>
      )}

      <div className="sm:col-span-2">
        <SubmitButton />
      </div>
    </form>
  );
}
