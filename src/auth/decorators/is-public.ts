import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC = 'IsPublic';
// 标记公开路由，跳过全局鉴权
export const IsPublic = () => SetMetadata(IS_PUBLIC, true);
