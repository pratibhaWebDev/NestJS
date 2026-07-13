import { Controller, Get, Post, Put, Delete, Body } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user') //decorator controller
export class UserController {

    constructor(private readonly userService: UserService) { }
   
    @Get()
    getUser(){
        return this.userService.getAllUser();
    }

   
  @Post()
  postUser(@Body() user: any) {
    return this.userService.postUser(user);
  }

}
