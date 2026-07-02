import { z } from "zod";

export const signUpSchema = z.object({
  fullName: z
    .string()
    .min(1, "Ad Soyad mütləqdir")
    .min(3, "Ad Soyad ən azı 3 simvol olmalıdır"),
  email: z
    .string()
    .min(1, "Email mütləqdir")
    .email("Email formatı düzgün deyil"),
  password: z
    .string()
    .min(1, "Şifrə mütləqdir")
    .min(6, "Şifrə ən azı 6 simvol olmalıdır"),
});

export type SignUpFormData = z.infer<typeof signUpSchema>;

export const signInSchema = z.object({
  email: z
    .string()
    .min(1, "Email mütləqdir")
    .email("Email formatı düzgün deyil"),
  password: z.string().min(1, "Şifrə mütləqdir"),
});

export type SignInFormData = z.infer<typeof signInSchema>;
