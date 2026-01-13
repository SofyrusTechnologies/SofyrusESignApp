import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
export default async function verifyToken (req, res, next){
  let token = req.headers["authorization"];
  if (!token) {
    return res.status(403).send({
      auth: false,
      message: "No token provided.",
    });
  }
  let tokenSplit = token.split(' ');
  token = tokenSplit[1];

  jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {  
    if (err) {
      return res.status(403).send({
        auth: false,
        message: "Authentication Token Expired Successful.",
      });
    }
    req.roleId = decoded.i;
    req.organizationId = decoded.org_id;
    req.email = decoded.email;
    next();
  });
}

