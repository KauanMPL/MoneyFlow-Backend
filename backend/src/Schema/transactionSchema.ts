
import { z } from "zod";

export const transactionSchema = z.object({
  body: z.object({
    description: z
      .string({
        message: "A descrição precisa ser um texto",
      })
      .min(2, {
        message: "A descrição precisa ter no mínimo 2 caracteres",
      }),

    amount: z
      .number({
        message: "O valor precisa ser um número",
      })
      .positive({
        message: "O valor precisa ser maior que zero",
      }),

    type: z.enum(["INCOME", "EXPENSE"], {
      message: "O tipo precisa ser INCOME ou EXPENSE",
    }),
  }),
});
