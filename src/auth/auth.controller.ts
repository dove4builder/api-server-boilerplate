import {
	Body,
	Controller,
	Get,
	Patch,
	Post,
	Request,
	UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { IsPublic } from './decorators/is-public';
import { ForgotPasswordTokenGuard } from './guards/forgot-password-token.guard';
import { LocalGuard } from './guards/local.guard';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
import { LoginSwaggerConfig } from './swagger/login.swagger';
import { RefreshTokenSwaggerConfig } from './swagger/refresh-token.swagger';
import { LoginPayloadDto } from '@src/user/dto/request/login.request';
import { ForgotPasswordDto } from './dto/request/forgot-password.request';
import { UpdatePasswordDto } from './dto/request/update-password.request';

@Controller()
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@IsPublic()
	@Post('/login')
	@LoginSwaggerConfig()
	@UseGuards(LocalGuard)
	async login(@Body() _body: LoginPayloadDto, @Request() req) {
		// LocalGuard 已将校验后的用户挂载到 req.user
		return this.authService.giveTokens(req.user);
	}

	@IsPublic()
	@UseGuards(RefreshTokenGuard)
	@RefreshTokenSwaggerConfig()
	@Get('/refresh-token')
	async refreshToken(@Request() req) {
		// 通过刷新令牌重新签发 access_token
		return this.authService.giveTokens(req.user);
	}

	@IsPublic()
	@Get('/forgot-password')
	async forgotPassword(@Body() body: ForgotPasswordDto) {
		// 根据用户名生成短期找回密码令牌
		return await this.authService.forgotPassword(body.username);
	}

	@IsPublic()
	@Patch('/update-password')
	@UseGuards(ForgotPasswordTokenGuard)
	async updatePassword(@Body() body: UpdatePasswordDto, @Request() req) {
		// 通过找回密码令牌鉴权后更新密码
		return await this.authService.updatePassword(
			body.password,
			req.user.id,
		);
	}
}
