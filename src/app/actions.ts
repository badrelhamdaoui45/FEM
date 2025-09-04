
'use server';

import { generateSuccessStory } from '@/ai/flows/generate-success-story';
import { z } from 'zod';

const GenerateStoryState = z.object({
  successStory: z.string(),
  error: z.string(),
});

export async function generateStoryAction(
  prevState: z.infer<typeof GenerateStoryState>,
  formData: FormData
) {
  const testimonials = formData.get('testimonials');

  if (!testimonials || typeof testimonials !== 'string' || testimonials.trim().length < 10) {
    return {
      successStory: '',
      error: 'Veuillez fournir des témoignages significatifs.',
    };
  }

  try {
    const result = await generateSuccessStory({ testimonials });
    return {
      successStory: result.successStory,
      error: '',
    };
  } catch (error) {
    console.error('Error generating success story:', error);
    return {
      successStory: '',
      error: "Une erreur est survenue lors de la génération de l'histoire. Veuillez réessayer.",
    };
  }
}


const FormState = z.object({
  success: z.boolean(),
  error: z.string().optional(),
});

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.enum(["inquiry", "volunteer", "donation", "other"]),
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
