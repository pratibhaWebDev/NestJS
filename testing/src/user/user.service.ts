import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
   constructor(
    private readonly prisma:PrismaService,
   ){}

   async getAllUser(){
    return await this.prisma.user.findMany();
   }

   async postUser(user: any) {
    return await this.prisma.user.create({
      data: user,
    });
  }

}
