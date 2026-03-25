/*
  Warnings:

  - You are about to drop the `ClientsValidators` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "ClientsValidators";

-- CreateTable
CREATE TABLE "Client" (
    "id" SERIAL NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "country" TEXT,
    "category" TEXT,
    "workExperience" TEXT,
    "location" TEXT,
    "cvUrl" TEXT NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "gender" "GENDER" NOT NULL DEFAULT 'MALE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Client_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Client_email_key" ON "Client"("email");
