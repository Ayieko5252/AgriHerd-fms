import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AuthContext } from './auth.service';

/** Injects the authenticated AuthContext (set by JwtStrategy.validate). */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthContext => {
    const request = ctx.switchToHttp().getRequest<{ user: AuthContext }>();
    return request.user;
  },
);
