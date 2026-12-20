import { Type } from 'class-transformer';
import {
  IsDate,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateAnimalDto {
  /** Farm inside the caller's organization. Defaults to the organization's first farm. */
  @IsOptional()
  @IsString()
  @MaxLength(64)
  farmId?: string;

  @IsString()
  @MinLength(1)
  @MaxLength(64)
  tag!: string;

  @IsString()
  @MaxLength(64)
  speciesProfileId!: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  breedId?: string;

  @IsOptional()
  @IsString()
  @MaxLength(16)
  sex?: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  dateOfBirth?: Date;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  weight?: number;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  healthStatus?: string;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  group?: string;

  @IsOptional()
  @IsObject()
  attributes?: Record<string, any>;
}

export class AnimalDto {
  id!: string;
  tenantId!: string;
  farmId!: string;
  tag!: string;
  speciesProfileId!: string;
  breedId?: string;
  sex?: string;
  dateOfBirth?: Date;
  weight?: number;
  healthStatus!: string;
  group?: string;
  attributes!: Record<string, any>;
  createdAt!: Date;
  updatedAt!: Date;
}
