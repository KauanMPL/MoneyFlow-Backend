
import { Router } from "express";

import { CreateUserController } from "./controllers/user/CreateUserController";
import { AuthUserController } from "./controllers/user/AuthUserController";
import { DetailUserController } from "./controllers/user/DetailUserController";

import { CreateTransactionController } from "./controllers/transaction/CreateTransactionController";
import { ListTransactionController } from "./controllers/transaction/ListTransactionController";

import { validateSchema } from "./middlewares/validateSchema";
import { isAuthenticated } from "./middlewares/isAuthenticated";

import {
  createUserSchema,
  authUserSchema,
} from "./Schema/userSchema";

import { transactionSchema } from "./Schema/transactionSchema";

const router = Router();

// Cadastro de usuário
router.post(
  "/users",
  validateSchema(createUserSchema),
  new CreateUserController().handle
);

// Login
router.post(
  "/session",
  validateSchema(authUserSchema),
  new AuthUserController().handle
);

// Detalhes do usuário autenticado
router.get(
  "/me",
  isAuthenticated,
  new DetailUserController().handle
);

// Cadastro de transação
router.post(
  "/transaction",
  isAuthenticated,
  validateSchema(transactionSchema),
  new CreateTransactionController().handle
);

// Listagem de transações
router.get(
  "/transaction",
  isAuthenticated,
  new ListTransactionController().handle
);

export { router };
