import { Router, type IRouter } from "express";
import { z } from "zod";

const router: IRouter = Router();

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  projectType: z.string().optional(),
  location: z.string().optional(),
  message: z.string().min(1, "Message is required"),
});

router.post("/contact", (req, res) => {
  const result = contactSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      success: false,
      error: "Validation failed",
      details: result.error.flatten().fieldErrors,
    });
    return;
  }

  const { name, email, phone, projectType, location, message } = result.data;

  console.log("Contact form submission:", {
    name,
    email,
    phone,
    projectType,
    location,
    message,
    timestamp: new Date().toISOString(),
  });

  res.json({
    success: true,
    message: "Thank you for reaching out! Stephen will be in touch with you shortly.",
  });
});

export default router;
