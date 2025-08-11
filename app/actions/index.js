"use server";

import {
  createUser,
  findUserByCredentials,
  getEventById,
  updateGoing,
  updateInterest,
} from "@/db/queries";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Resend } from "resend";

export async function registerUser(formData) {
  const user = Object.fromEntries(formData);
  const createdUser = await createUser(user);

  redirect("/login");
}

export async function performLogin(formData) {
  try {
    const credentials = {};
    credentials.email = formData.get("email");
    credentials.password = formData.get("password");
    const found = await findUserByCredentials(credentials);
    return found;
  } catch (err) {
    throw err;
  }
}

export async function addInterestedEvent(eventId, authId) {
  try {
    await updateInterest(eventId, authId);
  } catch (err) {
    throw err;
  }
  revalidatePath("/");
}

export async function addGoingEvent(eventId, user) {
  try {
    await updateGoing(eventId, user?.id);
    await sendEmail(eventId, user);
  } catch (err) {
    throw err;
  }
  revalidatePath("/");
  redirect("/");
}

export async function sendEmail(eventId, user) {
  try {
    const event = await getEventById(eventId);
    const resend = new Resend(process.env.RESEND_API_KEY);

    const message = `Dear ${user?.name}, you've been successfully registered for the event ${event?.name}. Please carry this email to the venue. Thank you!`;

    const response = await resend.emails.send({
      from: "onboarding@resend.dev", // verified sender
      to: user?.email,
      subject: "Successfully registered for the event",
      html: `<div style="font-size:16px;font-family:Arial,sans-serif;">
    ${message}
  </div>`,
    });
    console.log("Resend response:", response);
  } catch (err) {
    console.error("Email send error:", err);
    throw err;
  }
  
}
