import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { SignupDto } from './dto/signup.dto';
import { SigninDto } from './dto/signin.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';

@Injectable()
export class AuthService {
  private authServiceUrl: string;

  constructor(private configService: ConfigService) {
    this.authServiceUrl =
      this.configService.get<string>('AUTH_SERVICE_URL') ||
      'http://localhost:3001';
  }

  async signup(signupDto: SignupDto) {
    try {
      const response = await axios.post(
        `${this.authServiceUrl}/api/v1/user/auth/email-signup`,
        {
          email: signupDto.email,
          password: signupDto.password,
          role: signupDto.role, // role code like "USER"
        },
      );
      
      return response.data;
    } catch (error) {
      throw new HttpException(
        error.response?.data?.message || 'Signup failed',
        error.response?.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async verifyEmail(verifyEmailDto: VerifyEmailDto) {
    try {
      const response = await axios.post(
        `${this.authServiceUrl}/api/v1/user/auth/email-verification`,
        {
          email: verifyEmailDto.email,
          authCode: verifyEmailDto.authCode,
        },
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        error.response?.data?.message || 'Email verification failed',
        error.response?.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async signin(signinDto: SigninDto) {
    try {
      const response = await axios.post(
        `${this.authServiceUrl}/api/v1/user/auth/email-signin`,
        {
          email: signinDto.email,
          password: signinDto.password,
        },
      );
      return response.data;
    } catch (error) {
      throw new HttpException(
        error.response?.data?.message || 'Signin failed',
        error.response?.status || HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async verifyToken(token: string) {
    try {
      const response = await axios.get(
        `${this.authServiceUrl}/api/v1/user/profile/self`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      
      // Return the user data from result
      return response.data.result;
    } catch (error) {
      throw new HttpException('Invalid token', HttpStatus.UNAUTHORIZED);
    }
  }
}
