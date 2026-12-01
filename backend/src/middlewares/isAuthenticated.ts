
import {
  Request,
  Response,
  NextFunction,
} from "express";

import { verify } from "jsonwebtoken";

interface Payload {
  sub: string;
}

export function isAuthenticated(
  req: Request,
  res: Response,
  next: NextFunction
) {
  // Recebe o token enviado no header
  const authToken = req.headers.authorization;

  if (!authToken) {
    return res.status(401).json({
      error: "Token não fornecido",
    });
  }

  // Separa Bearer do token
  const [, token] = authToken.split(" ");

  if (!token) {
    return res.status(401).json({
      error: "Token inválido",
    });
  }

  try {
    // Verifica se o token é válido
    const { sub } = verify(
      token,
      process.env.JWT_SECRET as string
    ) as Payload;

    // Salva o ID do usuário na requisição
    req.user_id = sub;

    // Continua para o próximo middleware
    return next();

  } catch (error) {
    return res.status(401).json({
      error: "Token inválido",
    });
  }
}
