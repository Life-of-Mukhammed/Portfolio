'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function submitContactForm(formData: FormData) {
  try {
    const parsed = contactSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    });

    if (!parsed.success) {
      return { success: false, message: 'Invalid form data. Please check your inputs.' };
    }
    
    // Here would be firebase integration.
    // For now, we'll log the data to the console.
    console.log('New contact form submission:', parsed.data);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return { success: true, message: 'Thank you for your message!' };
  } catch (error) {
    console.error('Contact form submission error:', error);
    return { success: false, message: 'An unexpected error occurred. Please try again.' };
  }
}
