import jwt from "jsonwebtoken"
import { success } from "zod";

export const authenticate = (req:any, res:any, next:any)=>{
    try {
            const authHeader = req.headers.authorization;

            //if failed authHeader
            if(!authHeader){
                return res.status(404).json({
                    success:false,
                    message:"No Token Provided!!!"
                });
            }

            const token = authHeader.split(" ")[1];

            const decodedToken = jwt.verify(token, process.env.JWT_SECRET as string, );

            req.user = decodedToken;

            next();

    } catch (error) {
        return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
    }
}