import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiProperty, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class PermissionSwaggerEntity {
	@ApiProperty({ description: 'Permission id' })
	id: string;

	@ApiProperty({ description: 'Resource name' })
	resource: string;

	@ApiProperty({ description: 'Action name' })
	action: string;

	@ApiProperty({ description: 'Creation timestamp' })
	createdAt: string;

	@ApiProperty({ description: 'Update timestamp' })
	updatedAt: string;
}

export class RolePermissionSwaggerEntity {
	@ApiProperty({ description: 'Role permission id' })
	id: string;

	@ApiProperty({ description: 'Role', enum: Role })
	role: Role;

	@ApiProperty({ description: 'Permission id' })
	permissionId: string;

	@ApiProperty({ description: 'Tenant id', required: false })
	tenantId?: string;
}

export const CreatePermissionSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Permission'),
		ApiOperation({ summary: 'Create permission' }),
		ApiResponse({
			status: 200,
			type: PermissionSwaggerEntity,
			description: 'Create permission',
		}),
	);

export const ListPermissionsSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Permission'),
		ApiOperation({ summary: 'List permissions' }),
		ApiResponse({
			status: 200,
			type: PermissionSwaggerEntity,
			isArray: true,
			description: 'List permissions',
		}),
	);

export const AssignRolePermissionSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Permission'),
		ApiOperation({ summary: 'Assign role permission' }),
		ApiResponse({
			status: 200,
			type: RolePermissionSwaggerEntity,
			description: 'Assign role permission',
		}),
	);

export const ListRolePermissionsSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Permission'),
		ApiOperation({ summary: 'List role permissions' }),
		ApiResponse({
			status: 200,
			type: PermissionSwaggerEntity,
			isArray: true,
			description: 'List role permissions',
		}),
	);
