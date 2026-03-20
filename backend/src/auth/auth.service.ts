import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import * as bcrypt from 'bcrypt';


@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

 async login(email: string, password: string) {
  const user = await this.prisma.user.findUnique({
    where: { email },
  });

  

  if (!user) {
    throw new UnauthorizedException('Invalid credentials');
  }

  const passwordMatch = await bcrypt.compare(password, user.password);


console.log('PASSWORD FROM REQUEST:', password);
console.log('HASH IN DB:', user.password);
console.log('MATCH RESULT:', passwordMatch);


  if (!passwordMatch) {
    throw new UnauthorizedException('Invalid credentials');
  }

  const payload = { sub: user.id, email: user.email };

  return {
    access_token: this.jwtService.sign(payload),
  };
}



async register(email: string, password: string) {
  const existingUser = await this.prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new UnauthorizedException('User already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await this.prisma.user.create({
    data: {
      email,
      password: hashedPassword,
    },
  });

  const payload = { sub: user.id, email: user.email };

  return {
    access_token: this.jwtService.sign(payload),
  };


}
}