
import prismaClient from "../../prisma";

interface ListTransactionProps {
  userId: string;
}

class ListTransactionService {
  async execute({ userId }: ListTransactionProps) {
    try {
      const transactions = await prismaClient.transaction.findMany({
        where: {
          userId: userId,
        },
        select: {
          id: true,
          description: true,
          amount: true,
          type: true,
          category: true,
          date: true,
          paymentMethod: true,
          userId: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

      return transactions;
    } catch {
      throw new Error("Falha ao buscar transações");
    }
  }
}

export { ListTransactionService };
