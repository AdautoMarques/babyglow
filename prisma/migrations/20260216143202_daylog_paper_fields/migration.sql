/*
  Warnings:

  - You are about to drop the column `cocoM` on the `DayLog` table. All the data in the column will be lost.
  - You are about to drop the column `cocoT` on the `DayLog` table. All the data in the column will be lost.
  - You are about to drop the column `cuidadosT` on the `DayLog` table. All the data in the column will be lost.
  - You are about to drop the column `descanso` on the `DayLog` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "DayLog" DROP COLUMN "cocoM",
DROP COLUMN "cocoT",
DROP COLUMN "cuidadosT",
DROP COLUMN "descanso",
ADD COLUMN     "cocoTotal" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "cuidadosT1" "TriState" NOT NULL DEFAULT 'NO',
ADD COLUMN     "cuidadosT2" "TriState" NOT NULL DEFAULT 'NO',
ADD COLUMN     "descansoMin" INTEGER;
