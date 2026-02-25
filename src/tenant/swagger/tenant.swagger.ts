import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiProperty, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class TenantSwaggerEntity {
	@ApiProperty({ description: 'Tenant id' })
	id: string;

	@ApiProperty({ description: 'Tenant name' })
	name: string;

	@ApiProperty({ description: 'Tenant role in membership', required: false })
	role?: Role;

	@ApiProperty({ description: 'Creation timestamp' })
	createdAt: string;

	@ApiProperty({ description: 'Update timestamp' })
	updatedAt: string;
}

class TenantMemberUserSwaggerEntity {
	@ApiProperty({ description: 'User id' })
	id: string;

	@ApiProperty({ description: 'Username' })
	username: string;

	@ApiProperty({ description: 'Email address' })
	email: string;

	@ApiProperty({ description: 'First name' })
	firstname: string;

	@ApiProperty({ description: 'Last name' })
	lastname: string;
}

export class TenantMemberSwaggerEntity {
	@ApiProperty({ description: 'Member user' })
	user: TenantMemberUserSwaggerEntity;

	@ApiProperty({ description: 'Member role', enum: Role })
	role: Role;
}

export class TenantMemberRelationSwaggerEntity {
	@ApiProperty({ description: 'User id' })
	userId: string;

	@ApiProperty({ description: 'Tenant id' })
	tenantId: string;

	@ApiProperty({ description: 'Member role', enum: Role })
	role: Role;
}

export const CreateTenantSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Tenant'),
		ApiOperation({ summary: 'Create tenant' }),
		ApiResponse({
			status: 200,
			type: TenantSwaggerEntity,
			description: 'Create tenant',
		}),
	);

export const ListTenantSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Tenant'),
		ApiOperation({ summary: 'List user tenants' }),
		ApiResponse({
			status: 200,
			type: TenantSwaggerEntity,
			isArray: true,
			description: 'List tenant memberships',
		}),
	);

export const ListTenantMembersSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Tenant'),
		ApiOperation({ summary: 'List tenant members' }),
		ApiResponse({
			status: 200,
			type: TenantMemberSwaggerEntity,
			isArray: true,
			description: 'List tenant members',
		}),
	);

export const AddTenantMemberSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Tenant'),
		ApiOperation({ summary: 'Add tenant member' }),
		ApiResponse({
			status: 200,
			type: TenantMemberRelationSwaggerEntity,
			description: 'Add tenant member',
		}),
	);

export const RemoveTenantMemberSwaggerConfig = () =>
	applyDecorators(
		ApiTags('Tenant'),
		ApiOperation({ summary: 'Remove tenant member' }),
		ApiResponse({
			status: 200,
			type: TenantMemberRelationSwaggerEntity,
			description: 'Remove tenant member',
		}),
	);
