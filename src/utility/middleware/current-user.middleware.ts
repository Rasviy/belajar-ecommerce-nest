import { Injectable, NestMiddleware } from "@nestjs/common";
import { isArray } from 'class-validator';
import { verify } from "jsonwebtoken";
import { Request, Response, NextFunction } from 'express';
import { UserEntity } from "src/users/entities/user.entity";
import { UsersService } from "src/users/users.service";

declare global {
    namespace Express {
        interface Request {
            currentUser?:UserEntity;
        }
    }
}

@Injectable()
export class CurentUserMiddleware implements NestMiddleware {
    constructor(private readonly userService:UsersService)  {}
  async use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization || req.headers.authorization;
    if(!authHeader || isArray(authHeader) || !authHeader.startsWith('Bearer')){
        req.currentUser = undefined;
        next();
    }else{
        const token = authHeader.split(' ')[1];
        const payload = verify(token, process.env.ACCESS_TOKEN_SECRET_KEY!) as JwtPlayLoad;
        const { id } = payload;
        const currentUser = await this.userService.findById(+id) as UserEntity | undefined;
        req.currentUser = currentUser;
        next();
    }
  }
}
interface JwtPlayLoad{
    id:string;
}