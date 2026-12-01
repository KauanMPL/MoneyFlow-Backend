
// Importa a instância do Prisma Client
import prismaClient from "../../prisma";

// Interface que define os dados necessários para criar uma transação
interface CreateTransactionProps {
  description: string;
  amount: number;
  type: "INCOME" | "EXPENSE";
  category: string;
  date: Date;
  paymentMethod: string;
  userId: string;
}

// Classe responsável pela lógica de criação de transações
class CreateTransactionService {
  // Método assíncrono responsável por criar uma transação
  async execute({
    description,
    amount,
    type,
    category,
    date,
    paymentMethod,
    userId,
  }: CreateTransactionProps) {
    try {
      // Cria uma nova transação no banco de dados
      const transaction = await prismaClient.transaction.create({
        // Dados que serão salvos no banco
        data: {
          description: description,
          amount: amount,
          type: type,
          category: category,
          date: date,
          paymentMethod: paymentMethod,
          userId: userId,
        },

        // Define os campos que serão retornados após a criação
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
      });

      // Retorna a transação criada
      return transaction;
    } catch (error) {
      // Captura possíveis erros durante a criação
      throw new Error("Falha ao criar transação");
    }
  }
}

// Exporta o service para ser utilizado no controller
export { CreateTransactionService };
