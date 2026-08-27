import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAnimalDto, AnimalDto } from './animals.dto';
import { Animal } from '@prisma/client';

@Injectable()
export class AnimalsService {
  constructor(private prisma: PrismaService) {}

  async create(tenantId: string, farmId: string, dto: CreateAnimalDto): Promise<AnimalDto> {
    const animal = await this.prisma.animal.create({
      data: {
        tenantId,
        farmId,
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

  async findByFarm(tenantId: string, farmId: string): Promise<AnimalDto[]> {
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

  async findByTenant(tenantId: string): Promise<AnimalDto[]> {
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
