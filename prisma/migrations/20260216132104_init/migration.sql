-- CreateEnum
CREATE TYPE "TriState" AS ENUM ('YES', 'PARTIAL', 'NO');

-- CreateTable
CREATE TABLE "Child" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Child_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DayLog" (
    "id" TEXT NOT NULL,
    "childId" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "absent" BOOLEAN NOT NULL DEFAULT false,
    "cafe" "TriState" NOT NULL DEFAULT 'NO',
    "sonecaMMin" INTEGER,
    "almoco" "TriState" NOT NULL DEFAULT 'NO',
    "cuidadosM" "TriState" NOT NULL DEFAULT 'NO',
    "descanso" "TriState" NOT NULL DEFAULT 'NO',
    "mamadeira" "TriState" NOT NULL DEFAULT 'NO',
    "cuidadosT" "TriState" NOT NULL DEFAULT 'NO',
    "jantar" "TriState" NOT NULL DEFAULT 'NO',
    "sonecaTMin" INTEGER,
    "lanchinho" "TriState" NOT NULL DEFAULT 'NO',
    "cocoM" INTEGER NOT NULL DEFAULT 0,
    "cocoT" INTEGER NOT NULL DEFAULT 0,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DayLog_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Event" (
    "id" TEXT NOT NULL,
    "childId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "startAt" TIMESTAMP(3) NOT NULL,
    "location" TEXT,
    "notes" TEXT,
    "reminders" INTEGER[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Event_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "DayLog_childId_date_key" ON "DayLog"("childId", "date");

-- AddForeignKey
ALTER TABLE "DayLog" ADD CONSTRAINT "DayLog_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_childId_fkey" FOREIGN KEY ("childId") REFERENCES "Child"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
