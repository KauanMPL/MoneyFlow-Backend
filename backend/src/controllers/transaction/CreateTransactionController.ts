
import { Request, Response } from "express";
import { CreateTransactionService } from "../../services/transaction/CreateTransactionService";

class CreateTransactionController {
  async handle(req: Request, res: Response) {
    const {
      description,
      amount,
      type,
      category,
      date,
      paymentMethod,
    } = req.body;

    // Pega o ID do usuário autenticado
    const userId = req.user_id;

    // Verifica se existe um usuário autenticado
    if (!userId) {
      return res.status(401).json({
        error: "Usuário não autenticado",
      });
    }

    // Cria uma instância do service de criação de transação
    const createTransaction = new CreateTransactionService();

    // Executa o service para cadastrar a transação
    const transaction = await createTransaction.execute({
      description,
      amount,
      type,
      category,
      date: new Date(date),
      paymentMethod,
      userId,
    });

    // Retorna os dados da transação criada
    return res.status(201).json(transaction);
  }
}

export { CreateTransactionController };
