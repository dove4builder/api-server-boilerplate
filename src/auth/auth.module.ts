import { Global, Module } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserModule } from '@src/user/user.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { AccessTokenStrategy } from './strategies/access-token.strategy';
import { ForgotPasswordTokenStrategy } from './strategies/forgot-password-token.strategy';
import { LocalStrategy } from './strategies/local.strategy';
import { RefreshTokenStrategy } from './strategies/refresh-token.strategy';

@Global()
@Module({
	// 依赖用户模块提供用户读写能力
	imports: [UserModule],
	controllers: [AuthController],
	providers: [
		AuthService,
		// Passport 策略注册
		LocalStrategy,
		AccessTokenStrategy,
		RefreshTokenStrategy,
		ForgotPasswordTokenStrategy,
		// JWT 服务用于签发 Token
		JwtService,
	],
	exports: [AuthService],
})
export class AuthModule {}
