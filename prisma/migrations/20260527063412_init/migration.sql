-- CreateTable
CREATE TABLE "BreakfastOrder" (
    "id" TEXT NOT NULL,
    "guest_name" TEXT NOT NULL,
    "room" TEXT NOT NULL,
    "pax" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BreakfastOrder_pkey" PRIMARY KEY ("id")
);
