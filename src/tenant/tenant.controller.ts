import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Post,
	Request,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import {
	AddTenantMemberSwaggerConfig,
	CreateTenantSwaggerConfig,
	ListTenantMembersSwaggerConfig,
	ListTenantSwaggerConfig,
	RemoveTenantMemberSwaggerConfig,
} from './swagger/tenant.swagger';
import { TenantService } from './tenant.service';
import { AddTenantMemberDto } from './dto/request/add-tenant-member.request';
import { CreateTenantDto } from './dto/request/create-tenant.request';
import { MemberParamDto } from './dto/request/member.param';
import { TenantIdParamDto } from './dto/request/tenant-id.param';

@ApiBearerAuth()
@Controller('tenants')
export class TenantController {
	constructor(private readonly tenantService: TenantService) {}

	@Post('/')
	@CreateTenantSwaggerConfig()
	create(@Body() body: CreateTenantDto, @Request() req) {
		return this.tenantService.createTenant(body.name, req.user.id);
	}

	@Get('/')
	@ListTenantSwaggerConfig()
	list(@Request() req) {
		// 获取当前用户所属租户列表
		return this.tenantService.listTenants(req.user.id);
	}

	@Get('/:tenantId/members')
	@ListTenantMembersSwaggerConfig()
	listMembers(@Param() params: TenantIdParamDto) {
		return this.tenantService.listMembers(params.tenantId);
	}

	@Post('/:tenantId/members')
	@AddTenantMemberSwaggerConfig()
	addMember(
		@Param() params: TenantIdParamDto,
		@Body() body: AddTenantMemberDto,
	) {
		return this.tenantService.addMember(
			params.tenantId,
			body.userId,
			body.role,
		);
	}

	@Delete('/:tenantId/members/:userId')
	@RemoveTenantMemberSwaggerConfig()
	removeMember(@Param() params: MemberParamDto) {
		return this.tenantService.removeMember(params.tenantId, params.userId);
	}
}
