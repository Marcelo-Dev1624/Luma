import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
login(@Body() body: any) {
  console.log('BODY:', body);
  return this.authService.login(body.email, body.password);
}

@Post('register')
register(
  @Body('email') email: string,
  @Body('password') password: string,
) {
  return this.authService.register(email, password);
}


  
}
