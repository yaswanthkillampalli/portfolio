import * as React from "react"
import {
  CheckCircle2Icon,
  ExternalLinkIcon,
  Loader2Icon,
  MailIcon,
  MapPinIcon,
  SendIcon,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { FaGithub, FaLinkedin } from "react-icons/fa6"
import { toast } from "sonner"

import { SectionHeader } from "@/components/SectionHeader"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { PortfolioData } from "@/types/portfolio"

interface ContactSectionProps {
  data: PortfolioData
}

export function ContactSection({ data }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion()
  const { contact, contactInfo, profile, socials } = data

  const [values, setValues] = React.useState<Record<string, string>>({
    name: "",
    email: "",
    message: "",
  })
  const [errors, setErrors] = React.useState<Record<string, string>>({})
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle")
  const [errorDetail, setErrorDetail] = React.useState("")

  const validate = () => {
    const nextErrors: Record<string, string> = {}

    for (const field of contact.form.fields) {
      const value = (values[field.name] ?? "").trim()
      if (field.required && !value) {
        nextErrors[field.name] = `${field.label} is required.`
      } else if (
        field.type === "email" &&
        value &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ) {
        nextErrors[field.name] = "Please enter a valid email address."
      } else if (value.length > field.maxLength) {
        nextErrors[field.name] =
          `${field.label} must be at most ${field.maxLength} characters.`
      }
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return

    const accessKey = import.meta.env.VITE_FORM_ACCESS_KEY?.trim()
    if (!accessKey) {
      setErrorDetail("Form access key is not configured.")
      setStatus("error")
      toast.error(contact.errorMessage)
      return
    }

    setStatus("submitting")
    setErrorDetail("")
    const toastId = toast.loading("Sending message...")

    try {
      const formData = new FormData()
      formData.append("access_key", accessKey)
      formData.append("subject", `Portfolio Contact from ${values.name.trim()}`)
      for (const field of contact.form.fields) {
        formData.append(field.name, (values[field.name] ?? "").trim())
      }

      const response = await fetch(contact.form.endpoint, {
        method: "POST",
        body: formData,
      })

      const result = (await response.json()) as {
        success?: boolean
        message?: string
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ?? `Request failed with status ${response.status}`
        )
      }

      setStatus("success")
      setValues({ name: "", email: "", message: "" })
      toast.success(contact.successMessage, { id: toastId })
    } catch (error) {
      console.error("Contact form submission failed.", error)
      setErrorDetail(
        error instanceof Error ? error.message : "An unexpected error occurred."
      )
      setStatus("error")
      toast.error(contact.errorMessage, { id: toastId })
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-14 sm:py-20">
      <SectionHeader prompt={contact.prompt} title={contact.title} />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-64px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="grid gap-6 lg:grid-cols-12"
      >
        <Card className="border-border/80 bg-card/70 lg:col-span-5">
          <CardContent className="flex h-full flex-col justify-between gap-6 pt-2">
            <div className="flex flex-col gap-4">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {contact.intro}
              </p>

              <div className="flex flex-col gap-2.5 pt-1">
                <Button
                  variant="outline"
                  className="justify-start"
                  render={<a href={`mailto:${contactInfo.email}`} />}
                  nativeButton={false}
                >
                  <MailIcon data-icon="inline-start" />
                  <span className="truncate">{contactInfo.email}</span>
                </Button>

                <div className="flex items-center gap-2 px-1 text-xs text-muted-foreground">
                  <MapPinIcon className="size-3.5 text-primary" />
                  <span>{profile.location.display}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-border/60 pt-4">
              {socials
                .filter((social) => social.id !== "email")
                .map((social) => (
                  <Button
                    key={social.id}
                    variant="secondary"
                    size="sm"
                    render={
                      <a
                        href={social.url}
                        target={social.id !== "portfolio" ? "_blank" : undefined}
                        rel={
                          social.id !== "portfolio" ? "noreferrer" : undefined
                        }
                        onClick={
                          social.id === "portfolio"
                            ? (event) => {
                                event.preventDefault()
                                toast.info(
                                  "You are already on the same website!"
                                )
                              }
                            : undefined
                        }
                      />
                    }
                    nativeButton={false}
                  >
                    {social.icon === "github" && (
                      <FaGithub data-icon="inline-start" />
                    )}
                    {social.icon === "linkedin" && (
                      <FaLinkedin data-icon="inline-start" />
                    )}
                    {social.label}
                    <ExternalLinkIcon data-icon="inline-end" />
                  </Button>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/80 bg-card/70 lg:col-span-7">
          <CardContent className="pt-2">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <FieldGroup>
                {contact.form.fields.map((field) => {
                  const error = errors[field.name]
                  const isInvalid = Boolean(error)

                  return (
                    <Field
                      key={field.name}
                      data-invalid={isInvalid || undefined}
                      data-disabled={status === "submitting" || undefined}
                    >
                      <FieldLabel htmlFor={`contact-${field.name}`}>
                        {field.label}
                      </FieldLabel>

                      {field.type === "textarea" ? (
                        <Textarea
                          id={`contact-${field.name}`}
                          name={field.name}
                          rows={4}
                          required={field.required}
                          maxLength={field.maxLength}
                          disabled={status === "submitting"}
                          aria-invalid={isInvalid}
                          value={values[field.name] ?? ""}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              [field.name]: e.target.value,
                            }))
                            if (errors[field.name]) {
                              setErrors((prev) => ({ ...prev, [field.name]: "" }))
                            }
                          }}
                        />
                      ) : (
                        <Input
                          id={`contact-${field.name}`}
                          name={field.name}
                          type={field.type}
                          required={field.required}
                          maxLength={field.maxLength}
                          disabled={status === "submitting"}
                          aria-invalid={isInvalid}
                          value={values[field.name] ?? ""}
                          onChange={(e) => {
                            setValues((prev) => ({
                              ...prev,
                              [field.name]: e.target.value,
                            }))
                            if (errors[field.name]) {
                              setErrors((prev) => ({ ...prev, [field.name]: "" }))
                            }
                          }}
                        />
                      )}

                      {isInvalid && <FieldError>{error}</FieldError>}
                    </Field>
                  )
                })}
              </FieldGroup>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Button
                  type="submit"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? (
                    <Loader2Icon
                      data-icon="inline-start"
                      className="animate-spin"
                    />
                  ) : (
                    <SendIcon data-icon="inline-start" />
                  )}
                  {status === "submitting"
                    ? "Sending..."
                    : contact.form.submitLabel}
                </Button>

                {status === "success" && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
                    <CheckCircle2Icon className="size-4" />
                    {contact.successMessage}
                  </span>
                )}
                {status === "error" && (
                  <p role="alert" className="max-w-sm text-xs leading-5 text-destructive">
                    {contact.errorMessage}{" "}
                    <span className="text-muted-foreground">{errorDetail}</span>{" "}
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="font-medium underline underline-offset-4"
                    >
                      Email me directly.
                    </a>
                  </p>
                )}
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}
