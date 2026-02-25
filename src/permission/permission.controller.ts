import {
	Body,
	Controller,
	Get,
	Param,
	Post,
	Query,
} from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import {
	AssignRolePermissionSwaggerConfig,
	CreatePermissionSwaggerConfig,
	ListPermissionsSwaggerConfig,
	ListRolePermissionsSwaggerConfig,
} from './swagger/permission.swagger';
import { PermissionService } from './permission.service';
import { AssignRolePermissionDto } from './dto/request/assign-role-permission.request';
import { CreatePermissionDto } from './dto/request/create-permission.request';
import { RoleParamDto } from './dto/request/role.param';
import { RolePermissionsQueryDto } from './dto/request/role-permissions.query';

@ApiBearerAuth()
@Controller('permissions')
export class PermissionController {
	constructor(private readonly permissionService: PermissionService) {}

	@Post('/')
	@CreatePermissionSwaggerConfig()
	create(@Body() body: CreatePermissionDto) {
		return this.permissionService.createPermission(body.resource, body.action);
	}

	@Get('/')
	@ListPermissionsSwaggerConfig()
	list() {
		// 获取权限定义列表
		return this.permissionService.listPermissions();
	}

	@Post('/assign')
	@AssignRolePermissionSwaggerConfig()
	assign(@Body() body: AssignRolePermissionDto) {
		return this.permissionService.assignRolePermission(
			body.role,
			body.permissionId,
			body.tenantId,
		);
	}

	@Get('/roles/:role')
	@ListRolePermissionsSwaggerConfig()
	listRolePermissions(
		@Param() params: RoleParamDto,
		@Query() query: RolePermissionsQueryDto,
	) {
		return this.permissionService.listRolePermissions(
			params.role,
			query.tenantId,
		);
	}
}
