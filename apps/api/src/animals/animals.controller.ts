import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { AnimalsService } from './animals.service';
import { CreateAnimalDto } from './animals.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { AuthContext } from '../auth/auth.service';

/**
 * Animals of the signed-in user's organization (tenant).
 *
 * Every route needs a valid access token. The tenant always comes from the
 * token (set by JwtStrategy), never from the request body or query, so one
 * organization can never read or write another's animals.
 * Served at /api/animals (global prefix "api" is added in main.ts).
 */
@UseGuards(JwtAuthGuard)
@Controller('animals')
export class AnimalsController {
  constructor(private readonly animalsService: AnimalsService) {}

  @Post()
  create(@CurrentUser() user: AuthContext, @Body() dto: CreateAnimalDto) {
    return this.animalsService.create(user.tenantId, dto);
  }

  @Get()
  list(@CurrentUser() user: AuthContext, @Query('farmId') farmId?: string) {
    if (farmId) {
      return this.animalsService.findByFarm(user.tenantId, farmId);
    }
    return this.animalsService.findByTenant(user.tenantId);
  }
}
