export class CreateAnimalDto {
  tag!: string;
  speciesProfileId!: string;
  breedId?: string;
  sex?: string;
  dateOfBirth?: Date;
  weight?: number;
  healthStatus?: string;
  group?: string;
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
