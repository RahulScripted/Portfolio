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
  const send = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    // Honeypot: bots fill the hidden field, people don't.
    if (!nameOk || !emailOk || trap) return;
    setStatus("sending");
    setStatus((await sendEnquiry({ name, email, message })) ? "ok" : "err");
  };
  return { step, setStep, message, setMessage, name, setName, email, setEmail, trap, setTrap, status, touched, nameOk, emailOk, send };
}
