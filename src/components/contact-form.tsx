"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || "The message could not be sent.");

      form.reset();
      setStatus("sent");
      setMessage("Your enquiry has been sent.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "The message could not be sent.");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-xs text-[#52645a]">Your name
          <input name="name" required maxLength={100} autoComplete="name" className="border border-[#dce2dc] bg-white px-4 py-3 text-sm outline-none focus:border-[#718b79]" />
        </label>
        <label className="grid gap-2 text-xs text-[#52645a]">Email address
          <input name="email" type="email" required maxLength={254} autoComplete="email" className="border border-[#dce2dc] bg-white px-4 py-3 text-sm outline-none focus:border-[#718b79]" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-xs text-[#52645a]">Phone number <span className="text-[#8b948e]">(optional)</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" className="border border-[#dce2dc] bg-white px-4 py-3 text-sm outline-none focus:border-[#718b79]" />
        </label>
        <label className="grid gap-2 text-xs text-[#52645a]">Subject
          <input name="subject" required maxLength={160} className="border border-[#dce2dc] bg-white px-4 py-3 text-sm outline-none focus:border-[#718b79]" />
        </label>
      </div>
      <label className="grid gap-2 text-xs text-[#52645a]">Message
        <textarea name="message" required maxLength={5000} rows={6} className="resize-y border border-[#dce2dc] bg-white px-4 py-3 text-sm outline-none focus:border-[#718b79]" />
      </label>
      <label aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        Leave this field empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="button-primary disabled:cursor-not-allowed disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        {message ? <p role="status" className={"text-xs " + (status === "error" ? "text-red-700" : "text-[#52645a]")}>{message}</p> : null}
      </div>
    </form>
  );
}
