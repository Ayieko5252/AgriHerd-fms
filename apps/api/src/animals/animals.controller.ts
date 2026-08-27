import { Controller, Get, Post, Body, Req } from '@nestjs/common';
import { AnimalsService } from './animals.service';
import { CreateAnimalDto } from './animals.dto';

@Controller('api/animals')
export class AnimalsController {
  constructor(private animalsService: AnimalsService) {}

  @Post()
  async create(@Req() req: any, @Body() dto: CreateAnimalDto) {
    const { tenantId, farmId } = req;
    return this.animalsService.create(tenantId, farmId, dto);
  }

  @Get()
  async list(@Req() req: any) {
    const { farmId, tenantId } = req;
    if (farmId) {
      return this.animalsService.findByFarm(tenantId, farmId);
    }
    return this.animalsService.findByTenant(tenantId);
  }
}
