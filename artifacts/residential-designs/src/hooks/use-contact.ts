import { useMutation } from "@tanstack/react-query";
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  projectType: z.string().min(1, "Please select a project type"),
  location: z.string().min(2, "Project location is required"),
  message: z.string().min(10, "Please tell us a bit about your project"),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function useSubmitContact() {
  return useMutation({
    mutationFn: async (data: ContactInput) => {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Since this is a static marketing site with no real backend yet,
      // we'll mock a successful response. In production, this would be:
      // const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data) });
      // if (!res.ok) throw new Error('Failed to submit');
      // return res.json();
      
      console.log("Form submitted to mock API:", data);
      return { success: true, message: "Message sent successfully" };
    }
  });
}
