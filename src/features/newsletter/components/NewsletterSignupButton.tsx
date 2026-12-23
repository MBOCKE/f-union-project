"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, CheckCircle2, Mail, X } from "lucide-react";
import {
  getButtonClassName,
  type ButtonSize,
  type ButtonVariant,
} from "@/core/components/Button";

interface NewsletterSignupButtonProps {
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children?: React.ReactNode;
  onOpen?: () => void;
}

type SubmissionStatus = "idle" | "sending" | "success" | "error";

export const NewsletterSignupButton = ({
  className = "",
  variant = "purple",
  size = "md",
  children = "Être informée de l’ouverture",
  onOpen,
}: NewsletterSignupButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstNameRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const closeDialog = () => {
    setIsOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      closeDialog();
      return;
    }

    if (event.key !== "Tab" || !dialogRef.current) return;

    const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement?.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement?.focus();
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setErrorMessage(
        "Le formulaire n'est pas disponible pour le moment. Veuillez réessayer plus tard.",
      );
      setStatus("error");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("first_name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const profile = String(formData.get("profile") || "");
    const payload = new FormData();
    payload.append("access_key", accessKey);
    payload.append("subject", "Intérêt newsletter — F-UNION Africa Summit 2027");
    payload.append("from_name", "F-UNION — Infos 2027");
    payload.append("form_type", "newsletter_interest_2027");
    payload.append("first_name", firstName);
    payload.append("email", email);
    payload.append("profile", profile);
    payload.append(
      "consent",
      formData.get("consent") === "on" ? "yes" : "no",
    );
    payload.append(
      "message",
      "La personne a demandé à recevoir des informations sur l'ouverture de la billetterie et les actualités F-UNION 2027. Son consentement a été recueilli via le formulaire d'intérêt newsletter.",
    );

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });

      const result: { success?: boolean; message?: string } =
        await response.json();

      if (!response.ok || !result.success) {
        setErrorMessage(
          result.message ||
            "L'envoi a échoué. Vérifiez vos informations et réessayez.",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch (error: unknown) {
      console.error("Newsletter interest form submission failed", error);
      setErrorMessage(
        "Impossible de transmettre votre demande. Vérifiez votre connexion et réessayez.",
      );
      setStatus("error");
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={getButtonClassName({ variant, size, className })}
        onClick={() => {
          setStatus("idle");
          setErrorMessage("");
          onOpen?.();
          setIsOpen(true);
        }}
      >
        {children}
      </button>

      {isOpen &&
        createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#090513]/75 p-2 backdrop-blur-md sm:p-4"
          onClick={closeDialog}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-dialog-title"
            aria-describedby={
              status === "success" ? undefined : "newsletter-dialog-description"
            }
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="relative my-auto grid h-[min(90vh,55rem)] h-[min(90dvh,55rem)] max-h-[calc(100vh-1rem)] max-h-[calc(100dvh-1rem)] w-full max-w-3xl grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-[2rem] bg-white shadow-2xl md:grid-cols-[0.9fr_1.1fr] md:grid-rows-1"
          >
              <div className="relative flex min-h-0 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2D0A54] via-[#43206D] to-[#845ec2] p-5 text-white sm:p-7 md:p-9">
                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/10" />
                <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-white/10" />
                <div className="relative">
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 md:mb-8 md:h-12 md:w-12">
                    <Mail aria-hidden="true" className="h-5 w-5 md:h-6 md:w-6" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-white/70">
                    F-UNION Africa Summit 2027
                  </p>
                  <h2
                    id="newsletter-dialog-title"
                    className="mt-3 text-2xl font-black leading-tight md:mt-4 md:text-4xl"
                  >
                    Restez informée.
                    <span className="mt-1 block text-[#D9C5FF]">
                      L&apos;essentiel, au bon moment.
                    </span>
                  </h2>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/80 md:mt-4">
                    Recevez les informations sur l&apos;ouverture de la billetterie et
                    les actualités du Summit.
                  </p>
                </div>
                <div className="relative mt-5 space-y-1 border-t border-white/15 pt-3 text-sm font-medium text-white/90 md:mt-8 md:space-y-2 md:pt-5">
                  <p>Douala · 14–15 mai 2027</p>
                  <p>Paris · 20 mars 2027</p>
                </div>
              </div>

              <div className="relative min-h-0 overflow-y-auto p-5 pt-14 sm:p-8 sm:pt-14 md:p-9">
                <button
                  type="button"
                  onClick={closeDialog}
                  aria-label="Fermer le formulaire"
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#845ec2]"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>

                {status === "success" ? (
                  <div
                    role="status"
                    className="flex min-h-64 flex-col items-center justify-center text-center md:min-h-80"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="h-14 w-14 text-emerald-600"
                    />
                    <h3 className="mt-5 text-2xl font-black text-[#24143A]">
                      Merci pour votre intérêt !
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-gray-600">
                      Votre demande a été transmise à l&apos;équipe F-UNION. Nous vous
                      contacterons au sujet de l&apos;ouverture et des actualités
                      2027.
                    </p>
                    <button
                      type="button"
                      onClick={closeDialog}
                      className={getButtonClassName({
                        variant: "navy",
                        className: "mt-7",
                      })}
                    >
                      Fermer
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-black text-[#24143A]">
                      Recevez les informations du Summit
                    </h3>
                    <p
                      id="newsletter-dialog-description"
                      className="mt-2 text-sm leading-6 text-gray-600"
                    >
                      Recevez des informations sur l&apos;ouverture de la
                      billetterie et les actualités F-UNION 2027.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                      <div>
                        <label
                          htmlFor="newsletter-first-name"
                          className="mb-2 block text-sm font-semibold text-gray-800"
                        >
                          Prénom <span className="font-normal text-gray-500">(facultatif)</span>
                        </label>
                        <input
                          ref={firstNameRef}
                          id="newsletter-first-name"
                          name="first_name"
                          autoComplete="given-name"
                          maxLength={100}
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#845ec2] focus:ring-2 focus:ring-[#845ec2]/20"
                          placeholder="Votre prénom"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="newsletter-email"
                          className="mb-2 block text-sm font-semibold text-gray-800"
                        >
                          Adresse e-mail
                        </label>
                        <input
                          id="newsletter-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          inputMode="email"
                          maxLength={254}
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#845ec2] focus:ring-2 focus:ring-[#845ec2]/20"
                          placeholder="vous@exemple.com"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="newsletter-profile"
                          className="mb-2 block text-sm font-semibold text-gray-800"
                        >
                          Votre profil <span className="font-normal text-gray-500">(facultatif)</span>
                        </label>
                        <select
                          id="newsletter-profile"
                          name="profile"
                          defaultValue=""
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#845ec2] focus:ring-2 focus:ring-[#845ec2]/20"
                        >
                          <option value="">Choisissez votre profil</option>
                          <option value="dirigeante">Dirigeante</option>
                          <option value="entrepreneure-professionnelle">
                            Entrepreneure / professionnelle
                          </option>
                          <option value="diaspora">Diaspora</option>
                          <option value="etudiante-jeune-talent">
                            Étudiante / jeune talent
                          </option>
                          <option value="partenaire">Partenaire</option>
                          <option value="media">Média</option>
                        </select>
                      </div>

                      <label className="flex items-start gap-3 text-xs leading-5 text-gray-600">
                        <input
                          name="consent"
                          type="checkbox"
                          required
                          className="mt-1 h-4 w-4 shrink-0 accent-[#43206D]"
                        />
                        <span>
                          J&apos;accepte que F-UNION utilise mon adresse e-mail et,
                          si renseignés, mon prénom et mon profil pour m&apos;envoyer
                          les informations relatives au Summit 2027. Je peux
                          demander à ne plus être contactée à tout moment.
                        </span>
                      </label>

                      <p className="rounded-xl bg-[#F7F3FC] px-4 py-3 text-xs leading-5 text-gray-600">
                        Vos coordonnées seront transmises à l&apos;équipe F-UNION via
                        Web3Forms. La newsletter automatisée n&apos;est pas encore en
                        service : ce formulaire ne vous ajoute pas encore à une
                        liste d&apos;envoi. Vous pourrez demander à ne plus être
                        contactée en répondant à un message de l&apos;équipe.
                      </p>

                      {status === "error" && (
                        <p role="alert" className="text-sm font-medium text-red-700">
                          {errorMessage}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className={getButtonClassName({
                          variant: "navy",
                          size: "lg",
                          className: "group w-full gap-2",
                        })}
                      >
                        {status === "sending"
                          ? "Envoi en cours..."
                          : "Recevoir les informations"}
                        {status !== "sending" && (
                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          />
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
          </div>
        </div>,
          document.body,
        )}
    </>
  );
};
