import { Request, Response, NextFunction } from "express";
import { DetailUserService } from "../../services/user/DetailUserService";

class DetailUserController {
  async handle(req: Request, res: Response, next: NextFunction) {
    try {
      const user_id = req.user_id;

      if (!user_id) {
        return res.status(401).json({
          error: "Usuário não autenticado.",
        });
      }

      const detailUserService = new DetailUserService();

      const user = await detailUserService.execute(user_id);

      return res.status(200).json(user);
    } catch (error) {
      return next(error);
    }
  }
}

export { DetailUserController };
