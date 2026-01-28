-- AlterTable
ALTER TABLE `users` ADD COLUMN `email` VARCHAR(191) NULL,
    ADD COLUMN `password` VARCHAR(191) NULL,
    ADD COLUMN `refreshToken` VARCHAR(191) NULL;

-- CreateTable
CREATE TABLE `diabetes` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `hbac1` DOUBLE NOT NULL,
    `fastingglucose` DOUBLE NOT NULL,
    `postprandialglucose` DOUBLE NOT NULL,
    `outcome` BOOLEAN NOT NULL,
    `userId` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `diabetes` ADD CONSTRAINT `diabetes_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
