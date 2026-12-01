
import { Request, Response } from "express";
import { ListTransactionService } from "../../services/transaction/ListTransactionService.js";

class ListTransactionController {
  async handle(req: Request, res: Response) {
    // Pega o ID do usuário autenticado
    const userId = req.user_id;

    // Verifica se existe um usuário autenticado
    if (!userId) {
      return res.status(401).json({
        error: "Usuário não autenticado",
      });
    }

    // Cria uma instância do service de listagem
    const listTransaction = new ListTransactionService();

    // Busca somente as transações do usuário autenticado
    const transactions = await listTransaction.execute({
      userId,
    });

    // Retorna a lista de transações
    return res.status(200).json(transactions);
  }
}

export { ListTransactionController };
