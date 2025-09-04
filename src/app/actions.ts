
'use server';

import { z } from 'zod';


const FormState = z.object({
  success: z.boolean(),
  error: z.string().optional(),
});

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.enum(["inquiry", "volunteer", "other"]),
  message: z.string().min(10),
});

export async function submitContactFormAction(
  formData: FormData
): Promise<z.infer<typeof FormState>> {
  
  const rawFormData = Object.fromEntries(formData.entries());
  const parsed = contactSchema.safeParse(rawFormData);
  
  if (!parsed.success) {
    return {
      success: false,
      error: 'Données du formulaire invalides. Veuillez corriger les erreurs et réessayer.',
    };
  }
  
  // In a real application, you would send an email, save to a database, etc.
  // Here we just simulate a successful submission.
  console.log('Contact form submitted:', parsed.data);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    success: true,
  };
}

const volunteerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  motivation: z.string().min(20),
});

export async function submitVolunteerFormAction(
  formData: FormData
): Promise<z.infer<typeof FormState>> {
  const rawFormData = Object.fromEntries(formData.entries());
  const parsed = volunteerSchema.safeParse(rawFormData);

  if (!parsed.success) {
    console.log(parsed.error.flatten().fieldErrors)
    return {
      success: false,
      error: 'Données du formulaire invalides. Veuillez corriger les erreurs et réessayer.',
    };
  }

  // In a real application, this would save the application to a database
  console.log('New volunteer application:', parsed.data);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    success: true,
  };
}


const donationSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  amount: z.coerce.number().positive(),
});

export async function submitDonationFormAction(
  formData: FormData
): Promise<z.infer<typeof FormState>> {
  const rawFormData = Object.fromEntries(formData.entries());
  const parsed = donationSchema.safeParse(rawFormData);

  if (!parsed.success) {
    console.log(parsed.error.flatten().fieldErrors);
    return {
      success: false,
      error: 'Données du formulaire invalides. Veuillez vérifier le montant et vos informations.',
    };
  }

  // In a real application, this would trigger a payment gateway (Stripe, etc.)
  console.log('New donation initiated:', parsed.data);

  // Simulate payment processing
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Here you would confirm the payment was successful before returning success
  
  return {
    success: true,
  };
}
