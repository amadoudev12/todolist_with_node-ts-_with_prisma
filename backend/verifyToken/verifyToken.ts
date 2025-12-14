import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";

// Récupérer la clé secrète depuis l'environnement
const secret = process.env.Ma_Cle_Secret;
if (!secret) {
  throw new Error("Clé secrète JWT non définie dans les variables d'environnement");
}
const authorizeToken = async (req: Request, res: Response, next: NextFunction) => {
  // Vérifier que l'en-tête Authorization est présent
  const authHeader = req.headers['authorization'];

  // Extraire le token de l'en-tête
  const token = authHeader && authHeader.split(' ')[1]; // On sépare "Bearer" et le token

  if (!token) {
    return res.status(403).json({ message: 'vous etes pas autorise' }); // Retourne 403 si le token n'est pas présent
  }

  try {
    // Décoder et vérifier le token
    const decoded = jwt.verify(token, secret);

    // Ajouter l'utilisateur décodé dans la requête (req.user)
    req.user = decoded;

    // Passer au middleware suivant
    next();
  } catch (err) {
    console.error(err);
    // Retourne 403 si le token est invalide ou expiré
    return res.status(403).json({ message: 'Token invalide ou expiré' });
  }
};

export default authorizeToken;
