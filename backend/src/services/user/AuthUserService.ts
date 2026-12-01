
import { compare } from "bcryptjs";
import { sign } from "jsonwebtoken";
import prismaClient from "../../prisma";

interface AuthUserProps {
  email: string;
  password: string;
}

class AuthUserService {
  async execute({ email, password }: AuthUserProps) {
    // Busca o usuário pelo email
    const user = await prismaClient.user.findFirst({
      where: {
        email: email,
      },
    });

    // Verifica se o usuário existe
    if (!user) {
      throw new Error("Email/Senha incorretos");
    }

    // Compara a senha digitada com o hash do banco
    const passwordMatch = await compare(password, user.password);

    if (!passwordMatch) {
      throw new Error("Email/Senha incorretos");
    }

    // Gera o token JWT
    const token = sign(
      {
        name: user.name,
        email: user.email,
      },
      process.env.JWT_SECRET as string,
      {
        subject: user.id,
        expiresIn: "30d",
      }
    );

    // Retorna os dados do usuário e o token
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: token,
    };
  }
}

export { AuthUserService };
