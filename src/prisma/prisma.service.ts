import { Injectable, Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import {
	DATABASE_URL,
	PG_DATABASE_NAME,
	PG_PASSWORD,
	PG_USER,
	PORT_DATABASE,
} from '@configs/env-vars';

@Injectable()
export class PrismaService
	extends PrismaClient
	implements OnModuleInit, OnModuleDestroy
{
	private readonly logger = new Logger(PrismaService.name);
	private readonly pool: Pool;
	private readonly resolvedDatabaseUrl: string;
	private readonly usedFallbackUrl: boolean;

	constructor() {
		const fallbackUrl = PrismaService.buildConnectionString();
		const primaryValid = PrismaService.isValidUrl(DATABASE_URL);
		const resolved = primaryValid && DATABASE_URL ? DATABASE_URL : fallbackUrl;
		const pool = new Pool({ connectionString: resolved });
		super({ adapter: new PrismaPg(pool) });
		this.pool = pool;
		this.resolvedDatabaseUrl = resolved;
		this.usedFallbackUrl = !primaryValid;
	}

	async onModuleInit() {
		this.logger.log('STARTUP | Database initialization in progress');
		await this.$connect();
		if (this.usedFallbackUrl) {
			this.logger.warn('STARTUP WARN | DATABASE_URL is invalid, using PG_* settings');
		}
		if (!PrismaService.isValidUrl(this.resolvedDatabaseUrl)) {
			this.logger.warn('STARTUP WARN | Database URL is invalid, skipping database existence check');
			return;
		}
		try {
			const tables = await this.$queryRaw<
				{ table_name: string }[]
			>`SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name IN ('User','Tenant','Permission','CrudSample','RolePermission','UserTenant');`;
			if (tables.length > 0) {
				let hasData = false;
				const tableNames = new Set(tables.map((table) => table.table_name));
				if (tableNames.has('User')) {
					const rows = await this.$queryRaw<
						{ exists: number }[]
					>`SELECT 1 as exists FROM "User" LIMIT 1;`;
					hasData = rows.length > 0;
				}
				if (!hasData && tableNames.has('Tenant')) {
					const rows = await this.$queryRaw<
						{ exists: number }[]
					>`SELECT 1 as exists FROM "Tenant" LIMIT 1;`;
					hasData = rows.length > 0;
				}
				if (!hasData && tableNames.has('Permission')) {
					const rows = await this.$queryRaw<
						{ exists: number }[]
					>`SELECT 1 as exists FROM "Permission" LIMIT 1;`;
					hasData = rows.length > 0;
				}
				if (!hasData && tableNames.has('CrudSample')) {
					const rows = await this.$queryRaw<
						{ exists: number }[]
					>`SELECT 1 as exists FROM "CrudSample" LIMIT 1;`;
					hasData = rows.length > 0;
				}
				if (!hasData && tableNames.has('RolePermission')) {
					const rows = await this.$queryRaw<
						{ exists: number }[]
					>`SELECT 1 as exists FROM "RolePermission" LIMIT 1;`;
					hasData = rows.length > 0;
				}
				if (!hasData && tableNames.has('UserTenant')) {
					const rows = await this.$queryRaw<
						{ exists: number }[]
					>`SELECT 1 as exists FROM "UserTenant" LIMIT 1;`;
					hasData = rows.length > 0;
				}
				if (hasData) {
					this.logger.log('STARTUP | Existing database detected, skipping initialization');
				}
			}
		} catch {
			this.logger.warn('STARTUP WARN | Database existence check failed, skipped');
		}
	}

	async onModuleDestroy() {
		// 模块销毁时释放连接
		await this.$disconnect();
		await this.pool.end();
	}

	private static isValidUrl(value?: string): value is string {
		if (!value) {
			return false;
		}
		try {
			new URL(value);
			return true;
		} catch {
			return false;
		}
	}

	private static buildConnectionString(): string {
		const host = '127.0.0.1';
		const port = Number(PORT_DATABASE ?? 5432);
		const database = PG_DATABASE_NAME ?? 'postgres';
		const url = new URL(`postgresql://${host}:${port}/${database}`);
		url.username = PG_USER ?? 'postgres';
		url.password = PG_PASSWORD ?? 'postgres';
		return url.toString();
	}
}
