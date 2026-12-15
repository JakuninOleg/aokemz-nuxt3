import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "documents_editorial" (
    "id" serial PRIMARY KEY NOT NULL,
    "hero_title" varchar,
    "hero_text" varchar,
    "hero_image_id" integer,
    "hero_mobile_image_id" integer,
    "cta_title" varchar,
    "cta_text" varchar,
    "cta_caption" varchar,
    "cta_image_id" integer,
    "document1_title" varchar,
    "document1_caption" varchar,
    "document1_file_id" integer,
    "document2_title" varchar,
    "document2_caption" varchar,
    "document2_file_id" integer,
    "document3_title" varchar,
    "document3_caption" varchar,
    "document3_file_id" integer,
    "document4_title" varchar,
    "document4_caption" varchar,
    "document4_file_id" integer,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "news_editorial" (
    "id" serial PRIMARY KEY NOT NULL,
    "hero_title" varchar,
    "hero_text" varchar,
    "hero_image_id" integer,
    "hero_mobile_image_id" integer,
    "cta_title" varchar,
    "cta_text" varchar,
    "cta_caption" varchar,
    "cta_image_id" integer,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "contacts_editorial" (
    "id" serial PRIMARY KEY NOT NULL,
    "hero_title" varchar,
    "hero_text" varchar,
    "hero_image_id" integer,
    "hero_mobile_image_id" integer,
    "entrance_caption" varchar,
    "entrance_image_id" integer,
    "form_title" varchar,
    "form_text" varchar,
    "form_image_id" integer,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "catalog_editorial" (
    "id" serial PRIMARY KEY NOT NULL,
    "hero_title" varchar,
    "hero_text" varchar,
    "hero_image_id" integer,
    "hero_mobile_image_id" integer,
    "cta_title" varchar,
    "cta_text" varchar,
    "cta_caption" varchar,
    "cta_image_id" integer,
    "category_cta_title" varchar,
    "category_cta_text" varchar,
    "category_cta_caption" varchar,
    "category_cta_image_id" integer,
    "product_cta_title" varchar,
    "product_cta_text" varchar,
    "product_cta_caption" varchar,
    "product_cta_image_id" integer,
    "excavator_image_id" integer,
    "mining_image_id" integer,
    "belaz_image_id" integer,
    "drilling_image_id" integer,
    "railway_image_id" integer,
    "urban_image_id" integer,
    "other_image_id" integer,
    "developments_image_id" integer,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "legal_editorial" (
    "id" serial PRIMARY KEY NOT NULL,
    "hero_title" varchar,
    "hero_text" varchar,
    "hero_image_id" integer,
    "hero_mobile_image_id" integer,
    "cta_title" varchar,
    "cta_text" varchar,
    "cta_caption" varchar,
    "cta_image_id" integer,
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  ALTER TABLE "home_editorial" ADD COLUMN "showcase1_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "showcase2_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "showcase3_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "showcase4_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "showcase5_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "engineering_title" varchar;
  ALTER TABLE "home_editorial" ADD COLUMN "engineering_text" varchar;
  ALTER TABLE "home_editorial" ADD COLUMN "engineering_caption" varchar;
  ALTER TABLE "home_editorial" ADD COLUMN "engineering_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "capability1_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "capability2_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "capability3_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "capability4_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "geography_image_id" integer;
  ALTER TABLE "home_editorial" ADD COLUMN "request_image_id" integer;
  ALTER TABLE "about_editorial" ADD COLUMN "people_background_image_id" integer;
  ALTER TABLE "about_editorial" ADD COLUMN "geography_image_id" integer;
  ALTER TABLE "about_editorial" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "about_editorial" ADD COLUMN "cta_text" varchar;
  ALTER TABLE "about_editorial" ADD COLUMN "cta_caption" varchar;
  ALTER TABLE "about_editorial" ADD COLUMN "cta_image_id" integer;
  ALTER TABLE "documents_editorial" ADD CONSTRAINT "documents_editorial_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "documents_editorial" ADD CONSTRAINT "documents_editorial_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "documents_editorial" ADD CONSTRAINT "documents_editorial_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "documents_editorial" ADD CONSTRAINT "documents_editorial_document1_file_id_media_id_fk" FOREIGN KEY ("document1_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "documents_editorial" ADD CONSTRAINT "documents_editorial_document2_file_id_media_id_fk" FOREIGN KEY ("document2_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "documents_editorial" ADD CONSTRAINT "documents_editorial_document3_file_id_media_id_fk" FOREIGN KEY ("document3_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "documents_editorial" ADD CONSTRAINT "documents_editorial_document4_file_id_media_id_fk" FOREIGN KEY ("document4_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_editorial" ADD CONSTRAINT "news_editorial_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_editorial" ADD CONSTRAINT "news_editorial_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_editorial" ADD CONSTRAINT "news_editorial_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_editorial" ADD CONSTRAINT "contacts_editorial_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_editorial" ADD CONSTRAINT "contacts_editorial_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_editorial" ADD CONSTRAINT "contacts_editorial_entrance_image_id_media_id_fk" FOREIGN KEY ("entrance_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_editorial" ADD CONSTRAINT "contacts_editorial_form_image_id_media_id_fk" FOREIGN KEY ("form_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_category_cta_image_id_media_id_fk" FOREIGN KEY ("category_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_product_cta_image_id_media_id_fk" FOREIGN KEY ("product_cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_excavator_image_id_media_id_fk" FOREIGN KEY ("excavator_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_mining_image_id_media_id_fk" FOREIGN KEY ("mining_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_belaz_image_id_media_id_fk" FOREIGN KEY ("belaz_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_drilling_image_id_media_id_fk" FOREIGN KEY ("drilling_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_railway_image_id_media_id_fk" FOREIGN KEY ("railway_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_urban_image_id_media_id_fk" FOREIGN KEY ("urban_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_other_image_id_media_id_fk" FOREIGN KEY ("other_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "catalog_editorial" ADD CONSTRAINT "catalog_editorial_developments_image_id_media_id_fk" FOREIGN KEY ("developments_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_editorial" ADD CONSTRAINT "legal_editorial_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_editorial" ADD CONSTRAINT "legal_editorial_hero_mobile_image_id_media_id_fk" FOREIGN KEY ("hero_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "legal_editorial" ADD CONSTRAINT "legal_editorial_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "documents_editorial_hero_hero_image_idx" ON "documents_editorial" USING btree ("hero_image_id");
  CREATE INDEX "documents_editorial_hero_hero_mobile_image_idx" ON "documents_editorial" USING btree ("hero_mobile_image_id");
  CREATE INDEX "documents_editorial_cta_cta_image_idx" ON "documents_editorial" USING btree ("cta_image_id");
  CREATE INDEX "documents_editorial_document1_document1_file_idx" ON "documents_editorial" USING btree ("document1_file_id");
  CREATE INDEX "documents_editorial_document2_document2_file_idx" ON "documents_editorial" USING btree ("document2_file_id");
  CREATE INDEX "documents_editorial_document3_document3_file_idx" ON "documents_editorial" USING btree ("document3_file_id");
  CREATE INDEX "documents_editorial_document4_document4_file_idx" ON "documents_editorial" USING btree ("document4_file_id");
  CREATE INDEX "news_editorial_hero_hero_image_idx" ON "news_editorial" USING btree ("hero_image_id");
  CREATE INDEX "news_editorial_hero_hero_mobile_image_idx" ON "news_editorial" USING btree ("hero_mobile_image_id");
  CREATE INDEX "news_editorial_cta_cta_image_idx" ON "news_editorial" USING btree ("cta_image_id");
  CREATE INDEX "contacts_editorial_hero_hero_image_idx" ON "contacts_editorial" USING btree ("hero_image_id");
  CREATE INDEX "contacts_editorial_hero_hero_mobile_image_idx" ON "contacts_editorial" USING btree ("hero_mobile_image_id");
  CREATE INDEX "contacts_editorial_entrance_entrance_image_idx" ON "contacts_editorial" USING btree ("entrance_image_id");
  CREATE INDEX "contacts_editorial_form_form_image_idx" ON "contacts_editorial" USING btree ("form_image_id");
  CREATE INDEX "catalog_editorial_hero_hero_image_idx" ON "catalog_editorial" USING btree ("hero_image_id");
  CREATE INDEX "catalog_editorial_hero_hero_mobile_image_idx" ON "catalog_editorial" USING btree ("hero_mobile_image_id");
  CREATE INDEX "catalog_editorial_cta_cta_image_idx" ON "catalog_editorial" USING btree ("cta_image_id");
  CREATE INDEX "catalog_editorial_category_cta_category_cta_image_idx" ON "catalog_editorial" USING btree ("category_cta_image_id");
  CREATE INDEX "catalog_editorial_product_cta_product_cta_image_idx" ON "catalog_editorial" USING btree ("product_cta_image_id");
  CREATE INDEX "catalog_editorial_excavator_excavator_image_idx" ON "catalog_editorial" USING btree ("excavator_image_id");
  CREATE INDEX "catalog_editorial_mining_mining_image_idx" ON "catalog_editorial" USING btree ("mining_image_id");
  CREATE INDEX "catalog_editorial_belaz_belaz_image_idx" ON "catalog_editorial" USING btree ("belaz_image_id");
  CREATE INDEX "catalog_editorial_drilling_drilling_image_idx" ON "catalog_editorial" USING btree ("drilling_image_id");
  CREATE INDEX "catalog_editorial_railway_railway_image_idx" ON "catalog_editorial" USING btree ("railway_image_id");
  CREATE INDEX "catalog_editorial_urban_urban_image_idx" ON "catalog_editorial" USING btree ("urban_image_id");
  CREATE INDEX "catalog_editorial_other_other_image_idx" ON "catalog_editorial" USING btree ("other_image_id");
  CREATE INDEX "catalog_editorial_developments_developments_image_idx" ON "catalog_editorial" USING btree ("developments_image_id");
  CREATE INDEX "legal_editorial_hero_hero_image_idx" ON "legal_editorial" USING btree ("hero_image_id");
  CREATE INDEX "legal_editorial_hero_hero_mobile_image_idx" ON "legal_editorial" USING btree ("hero_mobile_image_id");
  CREATE INDEX "legal_editorial_cta_cta_image_idx" ON "legal_editorial" USING btree ("cta_image_id");
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_showcase1_image_id_media_id_fk" FOREIGN KEY ("showcase1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_showcase2_image_id_media_id_fk" FOREIGN KEY ("showcase2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_showcase3_image_id_media_id_fk" FOREIGN KEY ("showcase3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_showcase4_image_id_media_id_fk" FOREIGN KEY ("showcase4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_showcase5_image_id_media_id_fk" FOREIGN KEY ("showcase5_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_engineering_image_id_media_id_fk" FOREIGN KEY ("engineering_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_capability1_image_id_media_id_fk" FOREIGN KEY ("capability1_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_capability2_image_id_media_id_fk" FOREIGN KEY ("capability2_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_capability3_image_id_media_id_fk" FOREIGN KEY ("capability3_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_capability4_image_id_media_id_fk" FOREIGN KEY ("capability4_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_geography_image_id_media_id_fk" FOREIGN KEY ("geography_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_editorial" ADD CONSTRAINT "home_editorial_request_image_id_media_id_fk" FOREIGN KEY ("request_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_people_background_image_id_media_id_fk" FOREIGN KEY ("people_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_geography_image_id_media_id_fk" FOREIGN KEY ("geography_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_editorial" ADD CONSTRAINT "about_editorial_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "home_editorial_showcase1_showcase1_image_idx" ON "home_editorial" USING btree ("showcase1_image_id");
  CREATE INDEX "home_editorial_showcase2_showcase2_image_idx" ON "home_editorial" USING btree ("showcase2_image_id");
  CREATE INDEX "home_editorial_showcase3_showcase3_image_idx" ON "home_editorial" USING btree ("showcase3_image_id");
  CREATE INDEX "home_editorial_showcase4_showcase4_image_idx" ON "home_editorial" USING btree ("showcase4_image_id");
  CREATE INDEX "home_editorial_showcase5_showcase5_image_idx" ON "home_editorial" USING btree ("showcase5_image_id");
  CREATE INDEX "home_editorial_engineering_engineering_image_idx" ON "home_editorial" USING btree ("engineering_image_id");
  CREATE INDEX "home_editorial_capability1_capability1_image_idx" ON "home_editorial" USING btree ("capability1_image_id");
  CREATE INDEX "home_editorial_capability2_capability2_image_idx" ON "home_editorial" USING btree ("capability2_image_id");
  CREATE INDEX "home_editorial_capability3_capability3_image_idx" ON "home_editorial" USING btree ("capability3_image_id");
  CREATE INDEX "home_editorial_capability4_capability4_image_idx" ON "home_editorial" USING btree ("capability4_image_id");
  CREATE INDEX "home_editorial_geography_geography_image_idx" ON "home_editorial" USING btree ("geography_image_id");
  CREATE INDEX "home_editorial_request_request_image_idx" ON "home_editorial" USING btree ("request_image_id");
  CREATE INDEX "about_editorial_people_background_people_background_imag_idx" ON "about_editorial" USING btree ("people_background_image_id");
  CREATE INDEX "about_editorial_geography_geography_image_idx" ON "about_editorial" USING btree ("geography_image_id");
  CREATE INDEX "about_editorial_cta_cta_image_idx" ON "about_editorial" USING btree ("cta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "documents_editorial" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "news_editorial" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_editorial" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "catalog_editorial" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "legal_editorial" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "documents_editorial" CASCADE;
  DROP TABLE "news_editorial" CASCADE;
  DROP TABLE "contacts_editorial" CASCADE;
  DROP TABLE "catalog_editorial" CASCADE;
  DROP TABLE "legal_editorial" CASCADE;
  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_showcase1_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_showcase2_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_showcase3_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_showcase4_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_showcase5_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_engineering_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_capability1_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_capability2_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_capability3_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_capability4_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_geography_image_id_media_id_fk";

  ALTER TABLE "home_editorial" DROP CONSTRAINT "home_editorial_request_image_id_media_id_fk";

  ALTER TABLE "about_editorial" DROP CONSTRAINT "about_editorial_people_background_image_id_media_id_fk";

  ALTER TABLE "about_editorial" DROP CONSTRAINT "about_editorial_geography_image_id_media_id_fk";

  ALTER TABLE "about_editorial" DROP CONSTRAINT "about_editorial_cta_image_id_media_id_fk";

  DROP INDEX "home_editorial_showcase1_showcase1_image_idx";
  DROP INDEX "home_editorial_showcase2_showcase2_image_idx";
  DROP INDEX "home_editorial_showcase3_showcase3_image_idx";
  DROP INDEX "home_editorial_showcase4_showcase4_image_idx";
  DROP INDEX "home_editorial_showcase5_showcase5_image_idx";
  DROP INDEX "home_editorial_engineering_engineering_image_idx";
  DROP INDEX "home_editorial_capability1_capability1_image_idx";
  DROP INDEX "home_editorial_capability2_capability2_image_idx";
  DROP INDEX "home_editorial_capability3_capability3_image_idx";
  DROP INDEX "home_editorial_capability4_capability4_image_idx";
  DROP INDEX "home_editorial_geography_geography_image_idx";
  DROP INDEX "home_editorial_request_request_image_idx";
  DROP INDEX "about_editorial_people_background_people_background_imag_idx";
  DROP INDEX "about_editorial_geography_geography_image_idx";
  DROP INDEX "about_editorial_cta_cta_image_idx";
  ALTER TABLE "home_editorial" DROP COLUMN "showcase1_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "showcase2_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "showcase3_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "showcase4_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "showcase5_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "engineering_title";
  ALTER TABLE "home_editorial" DROP COLUMN "engineering_text";
  ALTER TABLE "home_editorial" DROP COLUMN "engineering_caption";
  ALTER TABLE "home_editorial" DROP COLUMN "engineering_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "capability1_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "capability2_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "capability3_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "capability4_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "geography_image_id";
  ALTER TABLE "home_editorial" DROP COLUMN "request_image_id";
  ALTER TABLE "about_editorial" DROP COLUMN "people_background_image_id";
  ALTER TABLE "about_editorial" DROP COLUMN "geography_image_id";
  ALTER TABLE "about_editorial" DROP COLUMN "cta_title";
  ALTER TABLE "about_editorial" DROP COLUMN "cta_text";
  ALTER TABLE "about_editorial" DROP COLUMN "cta_caption";
  ALTER TABLE "about_editorial" DROP COLUMN "cta_image_id";`)
}
