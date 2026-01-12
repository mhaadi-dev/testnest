import { IsEmail, IsString, IsNotEmpty, MinLength, IsIn } from 'class-validator';

export class SignupDto {
  @IsEmail({}, { message: 'Invalid email format' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password: string;

  @IsString()
  @IsNotEmpty({ message: 'Role is required' })
  @IsIn(['USER', 'ADMIN'], { message: 'Role must be either USER or ADMIN' })
  role: string;
}
