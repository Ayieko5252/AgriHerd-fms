import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAnimalDto, AnimalDto } from './animals.dto';
import { Animal } from '@prisma/client';

@Injectable()
export class AnimalsService {
  constructor(private prisma: PrismaService) {}

  /** Fail closed: Prisma treats `tenantId: undefined` as "no filter". */
  private requireTenant(tenantId: string | undefined): string {
    if (!tenantId) throw new ForbiddenException('No organization in session');
    return tenantId;
  }

  async create(tenantIdInput: string, dto: CreateAnimalDto): Promise<AnimalDto> {
    const tenantId = this.requireTenant(tenantIdInput);

    // Every referenced row must belong to the caller's organization.
    const farm = await this.prisma.farm.findFirst({
      where: { tenantId, deletedAt: null, ...(dto.farmId ? { id: dto.farmId } : {}) },
      orderBy: { createdAt: 'asc' },
      select: { id: true },
    });
    if (!farm) throw new BadRequestException('Farm not found in your organization');

    const species = await this.prisma.speciesProfile.findFirst({
      where: { id: dto.speciesProfileId, tenantId, deletedAt: null },
      select: { id: true },
    });
    if (!species) throw new BadRequestException('Species profile not found in your organization');

    if (dto.breedId) {
      const breed = await this.prisma.breed.findFirst({
        where: { id: dto.breedId, tenantId, speciesProfileId: species.id },
        select: { id: true },
      });
      if (!breed) throw new BadRequestException('Breed not found for this species in your organization');
    }

    const animal = await this.prisma.animal.create({
      data: {
        tenantId,
        farmId: farm.id,
        tag: dto.tag,
        speciesProfileId: dto.speciesProfileId,
        breedId: dto.breedId,
        sex: dto.sex,
        dateOfBirth: dto.dateOfBirth,
        weight: dto.weight,
        healthStatus: dto.healthStatus || 'HEALTHY',
        group: dto.group,
        attributes: dto.attributes || {},
      },
    });
    return this.mapToDto(animal);
  }

  async findByFarm(tenantIdInput: string, farmId: string): Promise<AnimalDto[]> {
    const tenantId = this.requireTenant(tenantIdInput);
    const animals = await this.prisma.animal.findMany({
      where: {
        tenantId,
        farmId,
        deletedAt: null,
      },
      include: {
        speciesProfile: true,
        breed: true,
      },
    });
    return animals.map((a: Animal) => this.mapToDto(a));
  }

  async findByTenant(tenantIdInput: string): Promise<AnimalDto[]> {
    const tenantId = this.requireTenant(tenantIdInput);
    const animals = await this.prisma.animal.findMany({
      where: {
        tenantId,
        deletedAt: null,
      },
      include: {
        speciesProfile: true,
        breed: true,
      },
    });
    return animals.map((a: Animal) => this.mapToDto(a));
  }

  private mapToDto(animal: Animal): AnimalDto {
    return {
      id: animal.id,
      tenantId: animal.tenantId,
      farmId: animal.farmId,
      tag: animal.tag,
      speciesProfileId: animal.speciesProfileId,
      breedId: animal.breedId || undefined,
      sex: animal.sex || undefined,
      dateOfBirth: animal.dateOfBirth || undefined,
      weight: animal.weight || undefined,
      healthStatus: animal.healthStatus,
      group: animal.group || undefined,
      attributes: animal.attributes as Record<string, any>,
      createdAt: animal.createdAt,
      updatedAt: animal.updatedAt,
    };
  }
}
