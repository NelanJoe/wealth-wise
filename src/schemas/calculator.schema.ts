import { z } from "zod";
import type { User } from "./user.schema";

export const investmentSchema = z.object({
  currentlyAmount: z.string().transform((x) => x.replace(/[^0-9.-]+/g, "")),
  monthlySaving: z.string().transform((x) => x.replace(/[^0-9.-]+/g, "")),
  annualReturn: z.string().regex(/^\d+([.,]\d{1,2})?$/, {
    message: "Masukkan return tahunan dengan format angka yang valid.",
  }),
  years: z.string().refine((value) => {
    return Number(value) >= 0 && Number(value) <= 100;
  }, "Tahun harus berada antara 0 dan 100."),
});

export const emergencyFundSchema = z.object({
  status: z.enum(["lajang", "menikah"], {
    error: "Pilih salah satu antara Lajang atau Menikah",
  }),
  dependents: z.enum(["ya", "tidak"], {
    error: "Pilih antara Ada tanggungan atau Tidak ada tanggungan",
  }),
  monthlyExpenses: z
    .string()
    .min(1, "Kolom harus diisi")
    .transform((x) => x.replace(/[^0-9.-]+/g, "")),
});

export const pensionFundSchema = z.object({
  monthlyExpensesLater: z
    .string()
    .transform((x) => x.replace(/[^0-9.-]+/g, "")),
  yearsLater: z.string().refine((value) => {
    return Number(value) >= 0 && Number(value) <= 100;
  }, "Tahun harus berada antara 0 dan 100."),
  inflation: z.string().regex(/^\d+([.,]\d{1,2})?$/, {
    message: "Masukkan inflasi dengan format angka yang valid.",
  }),
  annualReturn: z.string().regex(/^\d+([.,]\d{1,2})?$/, {
    message: "Masukkan return tahunan dengan format angka yang valid.",
  }),
});

export type EmergencyFundType = z.infer<typeof emergencyFundSchema> & {
  uid: string;
  resultEmergencyFund: number;
  author: User;
  createdAt: string;
  updatedAt: string;
};

export type InvestmentType = z.infer<typeof investmentSchema> & {
  uid: string;
  resultInvestment: number;
  author: User;
  createdAt: string;
  updatedAt: string;
};

export type PensionFundType = z.infer<typeof pensionFundSchema> & {
  uid: string;
  resultPensionFund: number;
  author: User;
  createdAt: string;
  updatedAt: string;
};
