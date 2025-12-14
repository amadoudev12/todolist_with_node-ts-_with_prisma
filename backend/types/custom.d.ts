import { User } from '@prisma/client';  // Assurez-vous que User est importé depuis Prisma, si vous l'utilisez

declare global {
  namespace Express {
    interface Request {
      user?: User;  // Ajouter la propriété `user` au type `Request`
    }
  }
}
