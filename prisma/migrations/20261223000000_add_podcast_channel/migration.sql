-- AlterTable
ALTER TABLE `Podcast` ADD COLUMN `channel` ENUM('PODCAST', 'LIBRARY_TALK') NOT NULL DEFAULT 'PODCAST';

-- CreateIndex
CREATE INDEX `Podcast_channel_isPublished_order_id_idx` ON `Podcast`(`channel`, `isPublished`, `order`, `id`);
