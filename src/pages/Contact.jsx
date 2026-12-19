import { useState } from "react";
import Button from "../ui/Button";
import SectionHeader from "../ui/SectionHeader";

// Web3Forms access keys are designed to be public (they only allow sending to the owner's inbox)
const EMAIL_TOKEN = "5ecfee2f-cae1-4260-bdbc-07d8e236d56f";

const INIT_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

const SEND_STATES = {
  idle: { label: "Send Message", icon: "send" },
  submitting: { label: "Submitting", icon: "hourglass_top" },
  sent: { label: "Sent", icon: "check_circle" },
  error: { label: "Try Again", icon: "refresh" },
};

const INPUT_STYLE =
  "w-full rounded-lg bg-slate-100 px-3 py-2 placeholder-gray-500 focus:bg-slate-300 focus:font-bold focus:placeholder-gray-700";

export default function Contact() {
  const [formDetails, setFormDetails] = useState(INIT_FORM);
  const [sendState, setSendState] = useState("idle");
  const [message, setMessage] = useState("");

  const isSubmitting = sendState === "submitting";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSendState("submitting");
    setMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...formDetails, access_key: EMAIL_TOKEN }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Request failed");
      }

      setSendState("sent");
      setMessage("Message sent successfully! I will get back to you soon.");
      // only clear the form after a successful send
      setFormDetails(INIT_FORM);
    } catch {
      setSendState("error");
      setMessage(
        "Something went wrong, please try again later or email me directly.",
      );
    }
  };

  const onFormUpdate = (field, value) => {
    setFormDetails((prev) => ({ ...prev, [field]: value }));
    // let the user send another message after a success / error
    if (sendState === "sent" || sendState === "error") setSendState("idle");
  };

  const { label, icon } = SEND_STATES[sendState];

  return (
    <section className="container mx-auto text-white">
      <SectionHeader
        title="Contact Me"
        subtitle="Feel free to email or text me"
        id="contact"
      />

      <div className="contact-area flex flex-col gap-4 lg:grid lg:grid-cols-12 lg:gap-0">
        <div className="contact-info col-span-3 col-start-1 flex flex-col gap-6 xl:col-start-2">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">location_on</span>
            <span>Toronto, Canada</span>
          </div>
          <a
            className="flex items-center gap-2 hover:text-orange-300"
            href="mailto:kyrie807782352@gmail.com"
          >
            <span className="material-symbols-outlined">mail</span>
            <span className="break-all">kyrie807782352@gmail.com</span>
          </a>
          <div>
            <img
              src="/images/contact-me-cartoon.webp"
              alt="cartoon contact me image"
              loading="lazy"
              className="hidden w-[240px] rounded-full lg:block"
            />
          </div>
        </div>

        <form
          className="contact-form col-span-8 col-start-5 flex flex-col items-center gap-4 text-slate-800 xl:col-span-7"
          onSubmit={handleSubmit}
        >
          <input
            className={INPUT_STYLE}
            type="text"
            name="firstName"
            autoComplete="given-name"
            placeholder="First Name"
            value={formDetails.firstName}
            onChange={(e) => onFormUpdate("firstName", e.target.value)}
            required
          />
          <input
            className={INPUT_STYLE}
            type="text"
            name="lastName"
            autoComplete="family-name"
            placeholder="Last Name"
            value={formDetails.lastName}
            onChange={(e) => onFormUpdate("lastName", e.target.value)}
            required
          />
          <input
            className={INPUT_STYLE}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email"
            value={formDetails.email}
            onChange={(e) => onFormUpdate("email", e.target.value)}
            required
          />
          <input
            className={INPUT_STYLE}
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="Phone (optional)"
            value={formDetails.phone}
            onChange={(e) => onFormUpdate("phone", e.target.value)}
          />
          <textarea
            className={`${INPUT_STYLE} h-36 lg:h-44`}
            name="message"
            placeholder="Leave your message here..."
            value={formDetails.message}
            onChange={(e) => onFormUpdate("message", e.target.value)}
            required
          />
          <Button
            type="primary-slate-800"
            htmlType="submit"
            disabled={isSubmitting}
            addClass="w-full lg:w-fit"
          >
            <span className="flex items-center justify-center gap-1 font-extrabold">
              <span className="text-lg">{label}</span>
              <span className="material-symbols-outlined">{icon}</span>
            </span>
          </Button>

          {message && (
            <span
              role="status"
              className={
                sendState === "sent" ? "text-green-500" : "text-red-500"
              }
            >
              {message}
            </span>
          )}
        </form>
      </div>
    </section>
  );
}
