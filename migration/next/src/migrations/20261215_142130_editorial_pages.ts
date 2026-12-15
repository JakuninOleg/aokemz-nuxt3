import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_editorial" (
    "id" serial PRIMARY KEY NOT NULL,
    "hero_title" varchar,
    "hero_text" varchar,
    "hero_caption" varchar,
    "hero_image_id" integer,
    "hero_mobile_image_id" integer,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "about_editorial" (
    "id" serial PRIMARY KEY NOT NULL,
    "hero_title" varchar,
    "hero_text" varchar,
    "hero_image_id" integer,
    "hero_mobile_image_id" integer,
    "today_title" varchar,
    "today_text" varchar,
    "today_image_id" integer,
    "story_title" varchar,
    "story_text" varchar,
    "story_caption" varchar,
    "story_image_id" integer,
    "archive_caption" varchar,
    "archive_image_id" integer,
    "aerial_caption" varchar,
    "aerial_image_id" integer,
    "people_title" varchar,
    "people_text" varchar,
    "people_image_id" integer,
    "cycle_title" varchar,
    "cycle_text" varchar,
    "cycle_image_id" integer,
    "capability1_text" varchar,
    "capability1_image_id" integer,
    "capability2_text" varchar,
    "capability2_image_id" integer,
    "capability3_text" varchar,
    "capability3_image_id" integer,
    "capability4_text" varchar,
    "capability4_image_id" integer,
    "quality_title" varchar,
    "quality_text" varchar,
    "quality_image_id" integer,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "production_editorial" (
    "id" serial PRIMARY KEY NOT NULL,
    "hero_title" varchar,
    "hero_text" varchar,
    "hero_image_id" integer,
    "hero_mobile_image_id" integer,
    "stages_title" varchar,
    "stages_text" varchar,
    "stage1_title" varchar,
    "stage1_text" varchar,
    "stage1_image_id" integer,
    "stage2_title" varchar,
    "stage2_text" varchar,
    "stage2_image_id" integer,
    "stage3_title" varchar,
    "stage3_text" varchar,
    "stage3_image_id" integer,
    "stage4_title" varchar,
    "stage4_text" varchar,
    "stage4_image_id" integer,
    "stage5_title" varchar,
    "stage5_text" varchar,
    "stage5_image_id" integer,
    "gallery1_caption" varchar,
    "gallery1_image_id" integer,
    "gallery2_caption" varchar,
    "gallery2_image_id" integer,
    "gallery3_caption" varchar,
    "gallery3_image_id" integer,
    "gallery4_caption" varchar,
    "gallery4_image_id" integer,
    "gallery5_caption" varchar,
    "gallery5_image_id" integer,
    "quality_title" varchar,
    "quality_text" varchar,
    "cta_title" varchar,
    "cta_text" varchar,
    "cta_caption" varchar,
    "cta_image_id" integer,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_today_image_id_media_id_fk" FOREIGN KEY ("today_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_story_image_id_media_id_fk" FOREIGN KEY ("story_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_archive_image_id_media_id_fk" FOREIGN KEY ("archive_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_aerial_image_id_media_id_fk" FOREIGN KEY ("aerial_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_people_image_id_media_id_fk" FOREIGN KEY ("people_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_cycle_image_id_media_id_fk" FOREIGN KEY ("cycle_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_capability1_image_id_media_id_fk" FOREIGN KEY ("capability1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_capability2_image_id_media_id_fk" FOREIGN KEY ("capability2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_capability3_image_id_media_id_fk" FOREIGN KEY ("capability3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_capability4_image_id_media_id_fk" FOREIGN KEY ("capability4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_quality_image_id_media_id_fk" FOREIGN KEY ("quality_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_stage1_image_id_media_id_fk" FOREIGN KEY ("stage1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_stage2_image_id_media_id_fk" FOREIGN KEY ("stage2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_stage3_image_id_media_id_fk" FOREIGN KEY ("stage3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_stage4_image_id_media_id_fk" FOREIGN KEY ("stage4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_stage5_image_id_media_id_fk" FOREIGN KEY ("stage5_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_gallery1_image_id_media_id_fk" FOREIGN KEY ("gallery1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_gallery2_image_id_media_id_fk" FOREIGN KEY ("gallery2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_gallery3_image_id_media_id_fk" FOREIGN KEY ("gallery3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_gallery4_image_id_media_id_fk" FOREIGN KEY ("gallery4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_gallery5_image_id_media_id_fk" FOREIGN KEY ("gallery5_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "production_editorial" ADD CONSTRAINT "production_editorial_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "home_editorial_hero_hero_image_idx" ON "home_editorial" USING btree ("hero_image_id");
  CREATE INDEX "home_editorial_hero_hero_mobile_image_idx" ON "home_editorial" USING btree ("hero_mobile_image_id");
  CREATE INDEX "about_editorial_hero_hero_image_idx" ON "about_editorial" USING btree ("hero_image_id");
  CREATE INDEX "about_editorial_hero_hero_mobile_image_idx" ON "about_editorial" USING btree ("hero_mobile_image_id");
  CREATE INDEX "about_editorial_today_today_image_idx" ON "about_editorial" USING btree ("today_image_id");
  CREATE INDEX "about_editorial_story_story_image_idx" ON "about_editorial" USING btree ("story_image_id");
  CREATE INDEX "about_editorial_archive_archive_image_idx" ON "about_editorial" USING btree ("archive_image_id");
  CREATE INDEX "about_editorial_aerial_aerial_image_idx" ON "about_editorial" USING btree ("aerial_image_id");
  CREATE INDEX "about_editorial_people_people_image_idx" ON "about_editorial" USING btree ("people_image_id");
  CREATE INDEX "about_editorial_cycle_cycle_image_idx" ON "about_editorial" USING btree ("cycle_image_id");
  CREATE INDEX "about_editorial_capability1_capability1_image_idx" ON "about_editorial" USING btree ("capability1_image_id");
  CREATE INDEX "about_editorial_capability2_capability2_image_idx" ON "about_editorial" USING btree ("capability2_image_id");
  CREATE INDEX "about_editorial_capability3_capability3_image_idx" ON "about_editorial" USING btree ("capability3_image_id");
  CREATE INDEX "about_editorial_capability4_capability4_image_idx" ON "about_editorial" USING btree ("capability4_image_id");
  CREATE INDEX "about_editorial_quality_quality_image_idx" ON "about_editorial" USING btree ("quality_image_id");
  CREATE INDEX "production_editorial_hero_hero_image_idx" ON "production_editorial" USING btree ("hero_image_id");
  CREATE INDEX "production_editorial_hero_hero_mobile_image_idx" ON "production_editorial" USING btree ("hero_mobile_image_id");
  CREATE INDEX "production_editorial_stage1_stage1_image_idx" ON "production_editorial" USING btree ("stage1_image_id");
  CREATE INDEX "production_editorial_stage2_stage2_image_idx" ON "production_editorial" USING btree ("stage2_image_id");
  CREATE INDEX "production_editorial_stage3_stage3_image_idx" ON "production_editorial" USING btree ("stage3_image_id");
  CREATE INDEX "production_editorial_stage4_stage4_image_idx" ON "production_editorial" USING btree ("stage4_image_id");
  CREATE INDEX "production_editorial_stage5_stage5_image_idx" ON "production_editorial" USING btree ("stage5_image_id");
  CREATE INDEX "production_editorial_gallery1_gallery1_image_idx" ON "production_editorial" USING btree ("gallery1_image_id");
  CREATE INDEX "production_editorial_gallery2_gallery2_image_idx" ON "production_editorial" USING btree ("gallery2_image_id");
  CREATE INDEX "production_editorial_gallery3_gallery3_image_idx" ON "production_editorial" USING btree ("gallery3_image_id");
  CREATE INDEX "production_editorial_gallery4_gallery4_image_idx" ON "production_editorial" USING btree ("gallery4_image_id");
  CREATE INDEX "production_editorial_gallery5_gallery5_image_idx" ON "production_editorial" USING btree ("gallery5_image_id");
  CREATE INDEX "production_editorial_cta_cta_image_idx" ON "production_editorial" USING btree ("cta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_editorial" CASCADE;
  DROP TABLE "about_editorial" CASCADE;
  DROP TABLE "production_editorial" CASCADE;`)
}
