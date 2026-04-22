"use client";
import { useTranslations } from "next-intl";
import React, { useState } from "react";

export default function ProjectInterest() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const t = useTranslations("projectsInterest");

  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return alert("Please enter your phone number");

    const message = `مرحباً، اسمي ${name} ورقم هاتفي ${phone}. أرغب بالحصول على مزيد من المعلومات.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/966550500407?text=${encodedMessage}`;
    window.open(whatsappLink, "_blank");
  };
  return (
    <div className="relative overflow-hidden bg-white py-7">
      <form
        onSubmit={handleWhatsApp}
        className="mb-8 flex flex-col gap-4 md:flex-row"
      >
        <input
          type="text"
          placeholder={t("name")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 rounded-xl border border-gray-300 p-3"
          required
        />

        <input
          type="tel"
          placeholder={t("phone")}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="flex-1 rounded-xl border border-gray-300 p-3"
          required
        />

        <button
          type="submit"
          className="rounded-xl bg-green-500 px-6 py-3 font-semibold text-white transition hover:bg-green-600"
        >
          {t("registerInterest")}
        </button>
      </form>
    </div>
  );
}
