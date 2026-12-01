import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  LoaderCircle,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import { Reveal } from "../common/Reveal";
import { SectionHeading } from "../common/SectionHeading";

type SubmissionStatus = { type: "success" | "error"; message: string } | null;

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const submissionInProgress = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>(null);

  const hasContact = Boolean(
    personalInfo.email ||
    personalInfo.phone ||
    personalInfo.socials.github ||
    personalInfo.socials.linkedin,
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // The ref prevents rapid repeated submissions before React updates state.
    if (submissionInProgress.current) return;

    if (!personalInfo.email) {
      setSubmissionStatus({
        type: "error",
        message:
          "Add your receiving email address in src/data/portfolioData.ts before enabling email delivery.",
      });
      return;
    }

    if (
      !emailJsConfig.serviceId ||
      !emailJsConfig.templateId ||
      !emailJsConfig.publicKey
    ) {
      setSubmissionStatus({
        type: "error",
        message:
          "Email delivery is not configured yet. Add your EmailJS credentials to the .env file.",
      });
      return;
    }

    const form = formRef.current;
    if (!form) return;

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !senderEmail || !subject || !message) {
      setSubmissionStatus({
        type: "error",
        message: "Please complete all fields before sending your message.",
      });
      return;
    }

    submissionInProgress.current = true;
    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          to_email: personalInfo.email,
          from_name: name,
          reply_to: senderEmail,
          subject,
          message,
        },
        { publicKey: emailJsConfig.publicKey },
      );

      form.reset();
      setSubmissionStatus({
        type: "success",
        message:
          "Your message has been sent successfully. Thank you for reaching out!",
      });
    } catch {
      setSubmissionStatus({
        type: "error",
        message:
          "Your message could not be sent. Please try again in a moment or contact me directly by email.",
      });
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section-anchor">
      <div className="container">
        <SectionHeading
          eyebrow="Let's connect"
          title="Have a project in mind?"
          description="If you'd like to discuss an opportunity or collaborate, feel free to reach out."
        />

        <div className="contact-layout">
          <Reveal className="contact-copy">
            <h3>Let's start a conversation.</h3>
            <p>
              I'm always interested in connecting with people working on
              thoughtful products and engineering challenges.
            </p>

            <div className="contact-methods">
              {personalInfo.email && (
                <a href={`mailto:${personalInfo.email}`}>
                  <span>
                    <Mail size={18} />
                  </span>
                  <div>
                    <small>Email</small>
                    <strong>{personalInfo.email}</strong>
                  </div>
                  <ArrowUpRight size={16} />
                </a>
              )}
              {personalInfo.phone && (
                <a href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`}>
                  <span>
                    <Phone size={18} />
                  </span>
                  <div>
                    <small>Phone</small>
                    <strong>{personalInfo.phone}</strong>
                  </div>
                  <ArrowUpRight size={16} />
                </a>
              )}
              {personalInfo.socials.github && (
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>
                    <Github size={18} />
                  </span>
                  <div>
                    <small>GitHub</small>
                    <strong>View profile</strong>
                  </div>
                  <ArrowUpRight size={16} />
                </a>
              )}
              {personalInfo.socials.linkedin && (
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>
                    <Linkedin size={18} />
                  </span>
                  <div>
                    <small>LinkedIn</small>
                    <strong>Connect professionally</strong>
                  </div>
                  <ArrowUpRight size={16} />
                </a>
              )}
              {!hasContact && (
                <p className="muted-note">
                  Add your email, phone, and social profile URLs in{" "}
                  <code>src/data/portfolioData.ts</code> to display contact
                  details here.
                </p>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              ref={formRef}
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="form-row">
                <label>
                  Name
                  <input
                    name="name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </label>
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
              </div>
              <label>
                Subject
                <input
                  name="subject"
                  type="text"
                  placeholder="How can I help?"
                  maxLength={150}
                  required
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell me a little about your message..."
                  maxLength={5000}
                  required
                />
              </label>
              <button
                className="button button-primary"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send message"}
                {isSubmitting ? (
                  <LoaderCircle
                    size={16}
                    className="form-spinner"
                    aria-hidden="true"
                  />
                ) : (
                  <Send size={16} />
                )}
              </button>
              {submissionStatus && (
                <p
                  className={`form-feedback form-feedback-${submissionStatus.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {submissionStatus.message}
                </p>
              )}
              <p className="form-note">
                Your message is delivered using EmailJS. Your email address is
                used only as the reply-to address.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
