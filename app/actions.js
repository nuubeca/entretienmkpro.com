"use server";

import { Resend } from "resend";

const HTML_ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

function getField(formData, name) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactForm(formData) {
  const fields = {
    name: getField(formData, "name"),
    email: getField(formData, "email"),
    phone: getField(formData, "phone"),
    service: getField(formData, "service"),
    message: getField(formData, "message"),
  };

  const rows = [
    ["Nom", fields.name],
    ["Courriel", fields.email],
    ["Téléphone", fields.phone],
    ["Service", fields.service],
  ];

  const textMessage = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    `Message: ${fields.message}`,
  ].join("\n");

  const htmlMessage = [
    ...rows.map(
      ([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`
    ),
    `<p><strong>Message:</strong><br>${escapeHtml(fields.message).replace(/\r?\n/g, "<br>")}</p>`,
  ].join("\n");

  try {
    // Instancier Resend au moment de l'exécution, pas au moment de l'import
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Resend ne lance pas d'exception : les échecs sont retournés dans `error`
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM || "onboarding@resend.dev",
      to: process.env.RESEND_TO || "entretienmkpro@hotmail.com",
      cc: "info@nuube.ca",
      subject: "Demande de soumission!",
      text: textMessage,
      html: htmlMessage,
    });

    if (error) {
      console.error("Resend error:", error);
      return { success: false, error: "Erreur lors de l'envoi de l'email" };
    }

    return { success: true, data: { id: data?.id ?? null } };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error: "Erreur lors de l'envoi de l'email" };
  }
}
