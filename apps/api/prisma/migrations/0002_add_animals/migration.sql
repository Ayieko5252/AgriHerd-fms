-- CreateTable
CREATE TABLE "animals" (
    "id" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "farmId" TEXT NOT NULL,
    "tag" TEXT NOT NULL,
    "speciesProfileId" TEXT NOT NULL,
    "breedId" TEXT,
    "sex" TEXT,
    "dateOfBirth" TIMESTAMP(3),
    "weight" DOUBLE PRECISION,
    "healthStatus" TEXT NOT NULL DEFAULT 'HEALTHY',
    "group" TEXT,
    "attributes" JSONB NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "animals_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "animals_tenantId_farmId_tag_key" ON "animals"("tenantId", "farmId", "tag");

-- CreateIndex
CREATE INDEX "animals_tenantId_idx" ON "animals"("tenantId");

-- CreateIndex
CREATE INDEX "animals_farmId_idx" ON "animals"("farmId");

-- CreateIndex
CREATE INDEX "animals_speciesProfileId_idx" ON "animals"("speciesProfileId");

-- AddForeignKey
ALTER TABLE "animals" ADD CONSTRAINT "animals_tenantId_fkey" FOREIGN KEY ("tenantId") REFERENCES "tenants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "animals" ADD CONSTRAINT "animals_farmId_fkey" FOREIGN KEY ("farmId") REFERENCES "farms"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "animals" ADD CONSTRAINT "animals_speciesProfileId_fkey" FOREIGN KEY ("speciesProfileId") REFERENCES "species_profiles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "animals" ADD CONSTRAINT "animals_breedId_fkey" FOREIGN KEY ("breedId") REFERENCES "breeds"("id") ON DELETE SET NULL ON UPDATE CASCADE;
