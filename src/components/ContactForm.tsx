"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRightIcon } from "./Icons";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[1350px] flex flex-col gap-[24px]"
    >
      <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-[24px]">
        <div className="flex flex-col gap-[8px]">
          <label
            htmlFor="contact-name"
            className="font-inter font-medium text-[12px] leading-[15.6px] tracking-[0.02em] uppercase text-[#6f6f6f]"
          >
            NAME*
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="Jane Smith"
            className="w-full h-[52px] bg-transparent border border-[#8883] focus:border-white text-white placeholder:text-[#ffffff8c] font-inter font-normal text-[16px] leading-[1.2em] tracking-[-0.02em] px-[16px] rounded-none outline-none transition-colors duration-200"
          />
        </div>

        <div className="flex flex-col gap-[8px]">
          <label
            htmlFor="contact-email"
            className="font-inter font-medium text-[12px] leading-[15.6px] tracking-[0.02em] uppercase text-[#6f6f6f]"
          >
            EMAIL*
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder="jane@studio.com"
            className="w-full h-[52px] bg-transparent border border-[#8883] focus:border-white text-white placeholder:text-[#ffffff8c] font-inter font-normal text-[16px] leading-[1.2em] tracking-[-0.02em] px-[16px] rounded-none outline-none transition-colors duration-200"
          />
        </div>
      </div>

      <div className="flex flex-col gap-[8px]">
        <label
          htmlFor="contact-message"
          className="font-inter font-medium text-[12px] leading-[15.6px] tracking-[0.02em] uppercase text-[#6f6f6f]"
        >
          MESSAGE
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (submitted) setSubmitted(false);
          }}
          placeholder="Tell us about your project..."
          className="w-full h-[160px] bg-transparent border border-[#8883] focus:border-white text-white placeholder:text-[#ffffff8c] font-inter font-normal text-[16px] leading-[1.5em] tracking-[-0.02em] p-[16px] rounded-none outline-none resize-y transition-colors duration-200"
        />
      </div>

      <div className="flex flex-wrap items-center gap-[20px]">
        <button
          type="submit"
          className="w-[260px] h-[56px] bg-white text-black font-inter font-bold text-[14px] tracking-[0.02em] uppercase inline-flex items-center justify-center gap-[10px] rounded-none border-0 hover:opacity-90 transition-opacity"
        >
          <span>SEND MESSAGE</span>
          <ArrowUpRightIcon size={18} />
        </button>

        {submitted && (
          <p
            role="status"
            className="font-inter font-medium text-[14px] uppercase tracking-[0.02em] text-white"
          >
            Thank you — your message has been sent.
          </p>
        )}
      </div>
    </form>
  );
}
