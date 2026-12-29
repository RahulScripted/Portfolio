"use client";
import { useState, type FormEvent } from "react";
import { sendEnquiry } from "../lib/send";
import { isEmail, isName } from "../lib/validate";
export type Status = "idle" | "sending" | "ok" | "err";
export function useEnquiry() {
  const [step, setStep] = useState<1 | 2>(1);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [touched, setTouched] = useState(false);
  const nameOk = isName(name);
  const emailOk = isEmail(email);
  const submit = async () => {
    setTouched(true);
    // Honeypot: bots fill the hidden field, people don't.
    if (!nameOk || !emailOk || trap) {
      throw new Error("Please enter a valid name and email.");
    }
    setStatus("sending");
    const ok = await sendEnquiry({ name, email, message });
    if (!ok) {
      setStatus("err");
      throw new Error("Delivery failed");
    }
  };
  const send = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await submit();
    } catch {
      // handled by status state / FoldSend retry UI
    }
  };
  return { step, setStep, message, setMessage, name, setName, email, setEmail, trap, setTrap, status, setStatus, touched, nameOk, emailOk, send, submit };
}
