import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_machines_labels_point" AS ENUM('head', 'turret', 'uv', 'screen', 'hmi', 'hopper', 'roll', 'belt');
  CREATE TYPE "public"."enum_machines_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_machines_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_machines_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum_machines_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_machines_family" AS ENUM('blow', 'print', 'pack');
  CREATE TYPE "public"."enum_machines_model" AS ENUM('diblow', 'serilin', 'oblipack');
  CREATE TYPE "public"."enum_machines_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__machines_v_version_labels_point" AS ENUM('head', 'turret', 'uv', 'screen', 'hmi', 'hopper', 'roll', 'belt');
  CREATE TYPE "public"."enum__machines_v_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__machines_v_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__machines_v_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum__machines_v_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__machines_v_version_family" AS ENUM('blow', 'print', 'pack');
  CREATE TYPE "public"."enum__machines_v_version_model" AS ENUM('diblow', 'serilin', 'oblipack');
  CREATE TYPE "public"."enum__machines_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_home_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_home_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_home_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum_home_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_home_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__home_v_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__home_v_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum__home_v_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__home_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_machines_page_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_machines_page_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_machines_page_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum_machines_page_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_machines_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__machines_page_v_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__machines_page_v_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__machines_page_v_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum__machines_page_v_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__machines_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_design_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_design_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_design_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum_design_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_design_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__design_v_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__design_v_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__design_v_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum__design_v_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__design_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_company_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_company_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_company_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum_company_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum_company_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__company_v_blocks_media_text_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__company_v_blocks_statement_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__company_v_blocks_list_layout" AS ENUM('rows', 'grid');
  CREATE TYPE "public"."enum__company_v_blocks_list_background" AS ENUM('white', 'paper', 'brand', 'ink');
  CREATE TYPE "public"."enum__company_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_contact_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "machines_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"strong" varchar,
  	"rest" varchar
  );
  
  CREATE TABLE "machines_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"point" "enum_machines_labels_point",
  	"text" varchar,
  	"height" numeric DEFAULT 60
  );
  
  CREATE TABLE "machines_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"colors" numeric,
  	"footprint" varchar
  );
  
  CREATE TABLE "machines_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "machines_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum_machines_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "machines_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "machines_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "machines_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum_machines_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "machines_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum_machines_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum_machines_blocks_list_background" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "machines_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "machines_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"slug" varchar,
  	"family" "enum_machines_family",
  	"order" numeric DEFAULT 1,
  	"has_page" boolean,
  	"summary" varchar,
  	"key_data" varchar,
  	"compare_with_id" integer,
  	"lead" varchar,
  	"model" "enum_machines_model",
  	"footprint" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_machines_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "machines_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_machines_v_version_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"strong" varchar,
  	"rest" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_version_labels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"point" "enum__machines_v_version_labels_point",
  	"text" varchar,
  	"height" numeric DEFAULT 60,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_version_variants" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"colors" numeric,
  	"footprint" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum__machines_v_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum__machines_v_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum__machines_v_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum__machines_v_blocks_list_background" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_slug" varchar,
  	"version_family" "enum__machines_v_version_family",
  	"version_order" numeric DEFAULT 1,
  	"version_has_page" boolean,
  	"version_summary" varchar,
  	"version_key_data" varchar,
  	"version_compare_with_id" integer,
  	"version_lead" varchar,
  	"version_model" "enum__machines_v_version_model",
  	"version_footprint" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__machines_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_machines_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"machines_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_motto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"word" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "home_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "home_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum_home_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "home_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "home_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "home_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum_home_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "home_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum_home_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum_home_blocks_list_background" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "home_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "home_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "home_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hint" varchar,
  	"families_title" varchar,
  	"number_value" numeric,
  	"number_body" varchar,
  	"number_photo_id" integer,
  	"number_link_label" varchar,
  	"number_link_href" varchar,
  	"closing_title" varchar,
  	"closing_body" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"_status" "enum_home_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_home_v_version_motto" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"word" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum__home_v_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum__home_v_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum__home_v_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum__home_v_blocks_list_background" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hint" varchar,
  	"version_families_title" varchar,
  	"version_number_value" numeric,
  	"version_number_body" varchar,
  	"version_number_photo_id" integer,
  	"version_number_link_label" varchar,
  	"version_number_link_href" varchar,
  	"version_closing_title" varchar,
  	"version_closing_body" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version__status" "enum__home_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_home_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "machines_page_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "machines_page_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum_machines_page_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "machines_page_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "machines_page_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum_machines_page_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "machines_page_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum_machines_page_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum_machines_page_blocks_list_background" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "machines_page_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "machines_page_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "machines_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" varchar,
  	"all_label" varchar,
  	"blow_name" varchar,
  	"blow_home_text" varchar,
  	"print_name" varchar,
  	"print_home_text" varchar,
  	"pack_name" varchar,
  	"pack_home_text" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"_status" "enum_machines_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "machines_page_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum__machines_page_v_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum__machines_page_v_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum__machines_page_v_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum__machines_page_v_blocks_list_background" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_machines_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_lead" varchar,
  	"version_all_label" varchar,
  	"version_blow_name" varchar,
  	"version_blow_home_text" varchar,
  	"version_print_name" varchar,
  	"version_print_home_text" varchar,
  	"version_pack_name" varchar,
  	"version_pack_home_text" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version__status" "enum__machines_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_machines_page_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "design_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "design_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum_design_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "design_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "design_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "design_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum_design_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "design_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum_design_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum_design_blocks_list_background" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "design_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "design_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "design_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "design" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"_status" "enum_design_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "design_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_design_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_design_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum__design_v_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_design_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_design_v_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_design_v_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum__design_v_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_design_v_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum__design_v_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum__design_v_blocks_list_background" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_design_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_design_v_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_design_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_lead" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version__status" "enum__design_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_design_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "company_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "company_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum_company_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "company_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "company_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "company_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum_company_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar
  );
  
  CREATE TABLE "company_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum_company_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum_company_blocks_list_background" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "company_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "company_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "company_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "company" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"_status" "enum_company_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "company_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_company_v_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_company_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_media_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"large_title" boolean,
  	"photo_right" boolean,
  	"background" "enum__company_v_blocks_media_text_background" DEFAULT 'white',
  	"link_label" varchar,
  	"link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_steps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_company_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_specs_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_company_v_blocks_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_comparison_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_company_v_blocks_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"background" "enum__company_v_blocks_statement_background" DEFAULT 'brand',
  	"link_label" varchar,
  	"link_href" varchar,
  	"second_link_label" varchar,
  	"second_link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_company_v_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum__company_v_blocks_list_layout" DEFAULT 'rows',
  	"background" "enum__company_v_blocks_list_background" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_big_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"unit" varchar,
  	"title" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_company_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_story_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"photo_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_company_v_blocks_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_full_photo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v_blocks_clients" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_company_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_lead" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version__status" "enum__company_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_company_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "contact" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" varchar,
  	"piece_example" varchar,
  	"note" varchar,
  	"call_title" varchar,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"_status" "enum_contact_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_contact_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_lead" varchar,
  	"version_piece_example" varchar,
  	"version_note" varchar,
  	"version_call_title" varchar,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version__status" "enum__contact_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_contact_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "settings_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"address" varchar NOT NULL
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"address" varchar NOT NULL,
  	"vat" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"hours" varchar,
  	"instagram" varchar,
  	"cta" varchar NOT NULL,
  	"show_missing" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "machines_highlights" ADD CONSTRAINT "machines_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_labels" ADD CONSTRAINT "machines_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_variants" ADD CONSTRAINT "machines_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_stats_items" ADD CONSTRAINT "machines_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_stats" ADD CONSTRAINT "machines_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_media_text" ADD CONSTRAINT "machines_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_blocks_media_text" ADD CONSTRAINT "machines_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_steps_items" ADD CONSTRAINT "machines_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_steps" ADD CONSTRAINT "machines_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_specs_rows" ADD CONSTRAINT "machines_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_specs" ADD CONSTRAINT "machines_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_comparison_rows" ADD CONSTRAINT "machines_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_comparison" ADD CONSTRAINT "machines_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_statement" ADD CONSTRAINT "machines_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_list_items" ADD CONSTRAINT "machines_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_list" ADD CONSTRAINT "machines_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_big_number" ADD CONSTRAINT "machines_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_columns_items" ADD CONSTRAINT "machines_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_blocks_columns_items" ADD CONSTRAINT "machines_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_columns" ADD CONSTRAINT "machines_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_story_items" ADD CONSTRAINT "machines_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_blocks_story_items" ADD CONSTRAINT "machines_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_story" ADD CONSTRAINT "machines_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_full_photo" ADD CONSTRAINT "machines_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_blocks_full_photo" ADD CONSTRAINT "machines_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_blocks_clients" ADD CONSTRAINT "machines_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines" ADD CONSTRAINT "machines_compare_with_id_machines_id_fk" FOREIGN KEY ("compare_with_id") REFERENCES "public"."machines"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_texts" ADD CONSTRAINT "machines_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_version_highlights" ADD CONSTRAINT "_machines_v_version_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_version_labels" ADD CONSTRAINT "_machines_v_version_labels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_version_variants" ADD CONSTRAINT "_machines_v_version_variants_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_stats_items" ADD CONSTRAINT "_machines_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_stats" ADD CONSTRAINT "_machines_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_media_text" ADD CONSTRAINT "_machines_v_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_media_text" ADD CONSTRAINT "_machines_v_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_steps_items" ADD CONSTRAINT "_machines_v_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_steps" ADD CONSTRAINT "_machines_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_specs_rows" ADD CONSTRAINT "_machines_v_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_specs" ADD CONSTRAINT "_machines_v_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_comparison_rows" ADD CONSTRAINT "_machines_v_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_comparison" ADD CONSTRAINT "_machines_v_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_statement" ADD CONSTRAINT "_machines_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_list_items" ADD CONSTRAINT "_machines_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_list" ADD CONSTRAINT "_machines_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_big_number" ADD CONSTRAINT "_machines_v_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_columns_items" ADD CONSTRAINT "_machines_v_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_columns_items" ADD CONSTRAINT "_machines_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_columns" ADD CONSTRAINT "_machines_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_story_items" ADD CONSTRAINT "_machines_v_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_story_items" ADD CONSTRAINT "_machines_v_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_story" ADD CONSTRAINT "_machines_v_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_full_photo" ADD CONSTRAINT "_machines_v_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_full_photo" ADD CONSTRAINT "_machines_v_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v_blocks_clients" ADD CONSTRAINT "_machines_v_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_v" ADD CONSTRAINT "_machines_v_parent_id_machines_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."machines"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_v" ADD CONSTRAINT "_machines_v_version_compare_with_id_machines_id_fk" FOREIGN KEY ("version_compare_with_id") REFERENCES "public"."machines"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_v_texts" ADD CONSTRAINT "_machines_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_machines_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_machines_fk" FOREIGN KEY ("machines_id") REFERENCES "public"."machines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_motto" ADD CONSTRAINT "home_motto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_stats_items" ADD CONSTRAINT "home_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_stats" ADD CONSTRAINT "home_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_media_text" ADD CONSTRAINT "home_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_media_text" ADD CONSTRAINT "home_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_steps_items" ADD CONSTRAINT "home_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_steps" ADD CONSTRAINT "home_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_specs_rows" ADD CONSTRAINT "home_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_specs" ADD CONSTRAINT "home_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_comparison_rows" ADD CONSTRAINT "home_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_comparison" ADD CONSTRAINT "home_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_statement" ADD CONSTRAINT "home_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_list_items" ADD CONSTRAINT "home_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_list" ADD CONSTRAINT "home_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_big_number" ADD CONSTRAINT "home_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_columns_items" ADD CONSTRAINT "home_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_columns_items" ADD CONSTRAINT "home_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_columns" ADD CONSTRAINT "home_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_story_items" ADD CONSTRAINT "home_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_story_items" ADD CONSTRAINT "home_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_story" ADD CONSTRAINT "home_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_full_photo" ADD CONSTRAINT "home_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_blocks_full_photo" ADD CONSTRAINT "home_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_blocks_clients" ADD CONSTRAINT "home_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_number_photo_id_media_id_fk" FOREIGN KEY ("number_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_texts" ADD CONSTRAINT "home_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_motto" ADD CONSTRAINT "_home_v_version_motto_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_stats_items" ADD CONSTRAINT "_home_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_stats" ADD CONSTRAINT "_home_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_media_text" ADD CONSTRAINT "_home_v_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_media_text" ADD CONSTRAINT "_home_v_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_steps_items" ADD CONSTRAINT "_home_v_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_steps" ADD CONSTRAINT "_home_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_specs_rows" ADD CONSTRAINT "_home_v_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_specs" ADD CONSTRAINT "_home_v_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_comparison_rows" ADD CONSTRAINT "_home_v_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_comparison" ADD CONSTRAINT "_home_v_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_statement" ADD CONSTRAINT "_home_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_list_items" ADD CONSTRAINT "_home_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_list" ADD CONSTRAINT "_home_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_big_number" ADD CONSTRAINT "_home_v_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_columns_items" ADD CONSTRAINT "_home_v_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_columns_items" ADD CONSTRAINT "_home_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_columns" ADD CONSTRAINT "_home_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_story_items" ADD CONSTRAINT "_home_v_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_story_items" ADD CONSTRAINT "_home_v_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_story" ADD CONSTRAINT "_home_v_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_full_photo" ADD CONSTRAINT "_home_v_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_full_photo" ADD CONSTRAINT "_home_v_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_blocks_clients" ADD CONSTRAINT "_home_v_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_number_photo_id_media_id_fk" FOREIGN KEY ("version_number_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_texts" ADD CONSTRAINT "_home_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_stats_items" ADD CONSTRAINT "machines_page_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_stats" ADD CONSTRAINT "machines_page_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_media_text" ADD CONSTRAINT "machines_page_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_media_text" ADD CONSTRAINT "machines_page_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_steps_items" ADD CONSTRAINT "machines_page_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_steps" ADD CONSTRAINT "machines_page_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_specs_rows" ADD CONSTRAINT "machines_page_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_specs" ADD CONSTRAINT "machines_page_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_comparison_rows" ADD CONSTRAINT "machines_page_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_comparison" ADD CONSTRAINT "machines_page_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_statement" ADD CONSTRAINT "machines_page_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_list_items" ADD CONSTRAINT "machines_page_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_list" ADD CONSTRAINT "machines_page_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_big_number" ADD CONSTRAINT "machines_page_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_columns_items" ADD CONSTRAINT "machines_page_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_columns_items" ADD CONSTRAINT "machines_page_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_columns" ADD CONSTRAINT "machines_page_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_story_items" ADD CONSTRAINT "machines_page_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_story_items" ADD CONSTRAINT "machines_page_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_story" ADD CONSTRAINT "machines_page_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_full_photo" ADD CONSTRAINT "machines_page_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_full_photo" ADD CONSTRAINT "machines_page_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_blocks_clients" ADD CONSTRAINT "machines_page_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "machines_page_texts" ADD CONSTRAINT "machines_page_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."machines_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_stats_items" ADD CONSTRAINT "_machines_page_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_stats" ADD CONSTRAINT "_machines_page_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_media_text" ADD CONSTRAINT "_machines_page_v_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_media_text" ADD CONSTRAINT "_machines_page_v_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_steps_items" ADD CONSTRAINT "_machines_page_v_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_steps" ADD CONSTRAINT "_machines_page_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_specs_rows" ADD CONSTRAINT "_machines_page_v_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_specs" ADD CONSTRAINT "_machines_page_v_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_comparison_rows" ADD CONSTRAINT "_machines_page_v_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_comparison" ADD CONSTRAINT "_machines_page_v_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_statement" ADD CONSTRAINT "_machines_page_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_list_items" ADD CONSTRAINT "_machines_page_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_list" ADD CONSTRAINT "_machines_page_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_big_number" ADD CONSTRAINT "_machines_page_v_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_columns_items" ADD CONSTRAINT "_machines_page_v_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_columns_items" ADD CONSTRAINT "_machines_page_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_columns" ADD CONSTRAINT "_machines_page_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_story_items" ADD CONSTRAINT "_machines_page_v_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_story_items" ADD CONSTRAINT "_machines_page_v_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_story" ADD CONSTRAINT "_machines_page_v_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_full_photo" ADD CONSTRAINT "_machines_page_v_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_full_photo" ADD CONSTRAINT "_machines_page_v_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_blocks_clients" ADD CONSTRAINT "_machines_page_v_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_machines_page_v_texts" ADD CONSTRAINT "_machines_page_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_machines_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_stats_items" ADD CONSTRAINT "design_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_stats" ADD CONSTRAINT "design_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_media_text" ADD CONSTRAINT "design_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "design_blocks_media_text" ADD CONSTRAINT "design_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_steps_items" ADD CONSTRAINT "design_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_steps" ADD CONSTRAINT "design_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_specs_rows" ADD CONSTRAINT "design_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_specs" ADD CONSTRAINT "design_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_comparison_rows" ADD CONSTRAINT "design_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_comparison" ADD CONSTRAINT "design_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_statement" ADD CONSTRAINT "design_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_list_items" ADD CONSTRAINT "design_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_list" ADD CONSTRAINT "design_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_big_number" ADD CONSTRAINT "design_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_columns_items" ADD CONSTRAINT "design_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "design_blocks_columns_items" ADD CONSTRAINT "design_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_columns" ADD CONSTRAINT "design_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_story_items" ADD CONSTRAINT "design_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "design_blocks_story_items" ADD CONSTRAINT "design_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_story" ADD CONSTRAINT "design_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_full_photo" ADD CONSTRAINT "design_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "design_blocks_full_photo" ADD CONSTRAINT "design_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_blocks_clients" ADD CONSTRAINT "design_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "design_texts" ADD CONSTRAINT "design_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."design"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_stats_items" ADD CONSTRAINT "_design_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_stats" ADD CONSTRAINT "_design_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_media_text" ADD CONSTRAINT "_design_v_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_media_text" ADD CONSTRAINT "_design_v_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_steps_items" ADD CONSTRAINT "_design_v_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_steps" ADD CONSTRAINT "_design_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_specs_rows" ADD CONSTRAINT "_design_v_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_specs" ADD CONSTRAINT "_design_v_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_comparison_rows" ADD CONSTRAINT "_design_v_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_comparison" ADD CONSTRAINT "_design_v_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_statement" ADD CONSTRAINT "_design_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_list_items" ADD CONSTRAINT "_design_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_list" ADD CONSTRAINT "_design_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_big_number" ADD CONSTRAINT "_design_v_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_columns_items" ADD CONSTRAINT "_design_v_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_columns_items" ADD CONSTRAINT "_design_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_columns" ADD CONSTRAINT "_design_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_story_items" ADD CONSTRAINT "_design_v_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_story_items" ADD CONSTRAINT "_design_v_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_story" ADD CONSTRAINT "_design_v_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_full_photo" ADD CONSTRAINT "_design_v_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_full_photo" ADD CONSTRAINT "_design_v_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_blocks_clients" ADD CONSTRAINT "_design_v_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_design_v_texts" ADD CONSTRAINT "_design_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_design_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_stats_items" ADD CONSTRAINT "company_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_stats" ADD CONSTRAINT "company_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_media_text" ADD CONSTRAINT "company_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "company_blocks_media_text" ADD CONSTRAINT "company_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_steps_items" ADD CONSTRAINT "company_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_steps" ADD CONSTRAINT "company_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_specs_rows" ADD CONSTRAINT "company_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_specs" ADD CONSTRAINT "company_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_comparison_rows" ADD CONSTRAINT "company_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_comparison" ADD CONSTRAINT "company_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_statement" ADD CONSTRAINT "company_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_list_items" ADD CONSTRAINT "company_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_list" ADD CONSTRAINT "company_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_big_number" ADD CONSTRAINT "company_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_columns_items" ADD CONSTRAINT "company_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "company_blocks_columns_items" ADD CONSTRAINT "company_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_columns" ADD CONSTRAINT "company_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_story_items" ADD CONSTRAINT "company_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "company_blocks_story_items" ADD CONSTRAINT "company_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_story" ADD CONSTRAINT "company_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_full_photo" ADD CONSTRAINT "company_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "company_blocks_full_photo" ADD CONSTRAINT "company_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_blocks_clients" ADD CONSTRAINT "company_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "company_texts" ADD CONSTRAINT "company_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_stats_items" ADD CONSTRAINT "_company_v_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_stats" ADD CONSTRAINT "_company_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_media_text" ADD CONSTRAINT "_company_v_blocks_media_text_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_media_text" ADD CONSTRAINT "_company_v_blocks_media_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_steps_items" ADD CONSTRAINT "_company_v_blocks_steps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_steps" ADD CONSTRAINT "_company_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_specs_rows" ADD CONSTRAINT "_company_v_blocks_specs_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v_blocks_specs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_specs" ADD CONSTRAINT "_company_v_blocks_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_comparison_rows" ADD CONSTRAINT "_company_v_blocks_comparison_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v_blocks_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_comparison" ADD CONSTRAINT "_company_v_blocks_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_statement" ADD CONSTRAINT "_company_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_list_items" ADD CONSTRAINT "_company_v_blocks_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v_blocks_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_list" ADD CONSTRAINT "_company_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_big_number" ADD CONSTRAINT "_company_v_blocks_big_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_columns_items" ADD CONSTRAINT "_company_v_blocks_columns_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_columns_items" ADD CONSTRAINT "_company_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_columns" ADD CONSTRAINT "_company_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_story_items" ADD CONSTRAINT "_company_v_blocks_story_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_story_items" ADD CONSTRAINT "_company_v_blocks_story_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v_blocks_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_story" ADD CONSTRAINT "_company_v_blocks_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_full_photo" ADD CONSTRAINT "_company_v_blocks_full_photo_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_full_photo" ADD CONSTRAINT "_company_v_blocks_full_photo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_blocks_clients" ADD CONSTRAINT "_company_v_blocks_clients_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_company_v_texts" ADD CONSTRAINT "_company_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_company_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_texts" ADD CONSTRAINT "contact_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_v_texts" ADD CONSTRAINT "_contact_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_contact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_emails" ADD CONSTRAINT "settings_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "machines_highlights_order_idx" ON "machines_highlights" USING btree ("_order");
  CREATE INDEX "machines_highlights_parent_id_idx" ON "machines_highlights" USING btree ("_parent_id");
  CREATE INDEX "machines_labels_order_idx" ON "machines_labels" USING btree ("_order");
  CREATE INDEX "machines_labels_parent_id_idx" ON "machines_labels" USING btree ("_parent_id");
  CREATE INDEX "machines_variants_order_idx" ON "machines_variants" USING btree ("_order");
  CREATE INDEX "machines_variants_parent_id_idx" ON "machines_variants" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_stats_items_order_idx" ON "machines_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "machines_blocks_stats_items_parent_id_idx" ON "machines_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_stats_order_idx" ON "machines_blocks_stats" USING btree ("_order");
  CREATE INDEX "machines_blocks_stats_parent_id_idx" ON "machines_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_stats_path_idx" ON "machines_blocks_stats" USING btree ("_path");
  CREATE INDEX "machines_blocks_media_text_order_idx" ON "machines_blocks_media_text" USING btree ("_order");
  CREATE INDEX "machines_blocks_media_text_parent_id_idx" ON "machines_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_media_text_path_idx" ON "machines_blocks_media_text" USING btree ("_path");
  CREATE INDEX "machines_blocks_media_text_photo_idx" ON "machines_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "machines_blocks_steps_items_order_idx" ON "machines_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "machines_blocks_steps_items_parent_id_idx" ON "machines_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_steps_order_idx" ON "machines_blocks_steps" USING btree ("_order");
  CREATE INDEX "machines_blocks_steps_parent_id_idx" ON "machines_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_steps_path_idx" ON "machines_blocks_steps" USING btree ("_path");
  CREATE INDEX "machines_blocks_specs_rows_order_idx" ON "machines_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "machines_blocks_specs_rows_parent_id_idx" ON "machines_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_specs_order_idx" ON "machines_blocks_specs" USING btree ("_order");
  CREATE INDEX "machines_blocks_specs_parent_id_idx" ON "machines_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_specs_path_idx" ON "machines_blocks_specs" USING btree ("_path");
  CREATE INDEX "machines_blocks_comparison_rows_order_idx" ON "machines_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "machines_blocks_comparison_rows_parent_id_idx" ON "machines_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_comparison_order_idx" ON "machines_blocks_comparison" USING btree ("_order");
  CREATE INDEX "machines_blocks_comparison_parent_id_idx" ON "machines_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_comparison_path_idx" ON "machines_blocks_comparison" USING btree ("_path");
  CREATE INDEX "machines_blocks_statement_order_idx" ON "machines_blocks_statement" USING btree ("_order");
  CREATE INDEX "machines_blocks_statement_parent_id_idx" ON "machines_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_statement_path_idx" ON "machines_blocks_statement" USING btree ("_path");
  CREATE INDEX "machines_blocks_list_items_order_idx" ON "machines_blocks_list_items" USING btree ("_order");
  CREATE INDEX "machines_blocks_list_items_parent_id_idx" ON "machines_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_list_order_idx" ON "machines_blocks_list" USING btree ("_order");
  CREATE INDEX "machines_blocks_list_parent_id_idx" ON "machines_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_list_path_idx" ON "machines_blocks_list" USING btree ("_path");
  CREATE INDEX "machines_blocks_big_number_order_idx" ON "machines_blocks_big_number" USING btree ("_order");
  CREATE INDEX "machines_blocks_big_number_parent_id_idx" ON "machines_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_big_number_path_idx" ON "machines_blocks_big_number" USING btree ("_path");
  CREATE INDEX "machines_blocks_columns_items_order_idx" ON "machines_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "machines_blocks_columns_items_parent_id_idx" ON "machines_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_columns_items_photo_idx" ON "machines_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "machines_blocks_columns_order_idx" ON "machines_blocks_columns" USING btree ("_order");
  CREATE INDEX "machines_blocks_columns_parent_id_idx" ON "machines_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_columns_path_idx" ON "machines_blocks_columns" USING btree ("_path");
  CREATE INDEX "machines_blocks_story_items_order_idx" ON "machines_blocks_story_items" USING btree ("_order");
  CREATE INDEX "machines_blocks_story_items_parent_id_idx" ON "machines_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_story_items_photo_idx" ON "machines_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "machines_blocks_story_order_idx" ON "machines_blocks_story" USING btree ("_order");
  CREATE INDEX "machines_blocks_story_parent_id_idx" ON "machines_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_story_path_idx" ON "machines_blocks_story" USING btree ("_path");
  CREATE INDEX "machines_blocks_full_photo_order_idx" ON "machines_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "machines_blocks_full_photo_parent_id_idx" ON "machines_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_full_photo_path_idx" ON "machines_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "machines_blocks_full_photo_photo_idx" ON "machines_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "machines_blocks_clients_order_idx" ON "machines_blocks_clients" USING btree ("_order");
  CREATE INDEX "machines_blocks_clients_parent_id_idx" ON "machines_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "machines_blocks_clients_path_idx" ON "machines_blocks_clients" USING btree ("_path");
  CREATE UNIQUE INDEX "machines_slug_idx" ON "machines" USING btree ("slug");
  CREATE INDEX "machines_compare_with_idx" ON "machines" USING btree ("compare_with_id");
  CREATE INDEX "machines_updated_at_idx" ON "machines" USING btree ("updated_at");
  CREATE INDEX "machines_created_at_idx" ON "machines" USING btree ("created_at");
  CREATE INDEX "machines__status_idx" ON "machines" USING btree ("_status");
  CREATE INDEX "machines_texts_order_parent" ON "machines_texts" USING btree ("order","parent_id");
  CREATE INDEX "_machines_v_version_highlights_order_idx" ON "_machines_v_version_highlights" USING btree ("_order");
  CREATE INDEX "_machines_v_version_highlights_parent_id_idx" ON "_machines_v_version_highlights" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_labels_order_idx" ON "_machines_v_version_labels" USING btree ("_order");
  CREATE INDEX "_machines_v_version_labels_parent_id_idx" ON "_machines_v_version_labels" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_version_variants_order_idx" ON "_machines_v_version_variants" USING btree ("_order");
  CREATE INDEX "_machines_v_version_variants_parent_id_idx" ON "_machines_v_version_variants" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_stats_items_order_idx" ON "_machines_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_stats_items_parent_id_idx" ON "_machines_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_stats_order_idx" ON "_machines_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_stats_parent_id_idx" ON "_machines_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_stats_path_idx" ON "_machines_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_media_text_order_idx" ON "_machines_v_blocks_media_text" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_media_text_parent_id_idx" ON "_machines_v_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_media_text_path_idx" ON "_machines_v_blocks_media_text" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_media_text_photo_idx" ON "_machines_v_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "_machines_v_blocks_steps_items_order_idx" ON "_machines_v_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_steps_items_parent_id_idx" ON "_machines_v_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_steps_order_idx" ON "_machines_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_steps_parent_id_idx" ON "_machines_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_steps_path_idx" ON "_machines_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_specs_rows_order_idx" ON "_machines_v_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_specs_rows_parent_id_idx" ON "_machines_v_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_specs_order_idx" ON "_machines_v_blocks_specs" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_specs_parent_id_idx" ON "_machines_v_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_specs_path_idx" ON "_machines_v_blocks_specs" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_comparison_rows_order_idx" ON "_machines_v_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_comparison_rows_parent_id_idx" ON "_machines_v_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_comparison_order_idx" ON "_machines_v_blocks_comparison" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_comparison_parent_id_idx" ON "_machines_v_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_comparison_path_idx" ON "_machines_v_blocks_comparison" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_statement_order_idx" ON "_machines_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_statement_parent_id_idx" ON "_machines_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_statement_path_idx" ON "_machines_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_list_items_order_idx" ON "_machines_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_list_items_parent_id_idx" ON "_machines_v_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_list_order_idx" ON "_machines_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_list_parent_id_idx" ON "_machines_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_list_path_idx" ON "_machines_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_big_number_order_idx" ON "_machines_v_blocks_big_number" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_big_number_parent_id_idx" ON "_machines_v_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_big_number_path_idx" ON "_machines_v_blocks_big_number" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_columns_items_order_idx" ON "_machines_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_columns_items_parent_id_idx" ON "_machines_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_columns_items_photo_idx" ON "_machines_v_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "_machines_v_blocks_columns_order_idx" ON "_machines_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_columns_parent_id_idx" ON "_machines_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_columns_path_idx" ON "_machines_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_story_items_order_idx" ON "_machines_v_blocks_story_items" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_story_items_parent_id_idx" ON "_machines_v_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_story_items_photo_idx" ON "_machines_v_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "_machines_v_blocks_story_order_idx" ON "_machines_v_blocks_story" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_story_parent_id_idx" ON "_machines_v_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_story_path_idx" ON "_machines_v_blocks_story" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_full_photo_order_idx" ON "_machines_v_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_full_photo_parent_id_idx" ON "_machines_v_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_full_photo_path_idx" ON "_machines_v_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "_machines_v_blocks_full_photo_photo_idx" ON "_machines_v_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "_machines_v_blocks_clients_order_idx" ON "_machines_v_blocks_clients" USING btree ("_order");
  CREATE INDEX "_machines_v_blocks_clients_parent_id_idx" ON "_machines_v_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "_machines_v_blocks_clients_path_idx" ON "_machines_v_blocks_clients" USING btree ("_path");
  CREATE INDEX "_machines_v_parent_idx" ON "_machines_v" USING btree ("parent_id");
  CREATE INDEX "_machines_v_version_version_slug_idx" ON "_machines_v" USING btree ("version_slug");
  CREATE INDEX "_machines_v_version_version_compare_with_idx" ON "_machines_v" USING btree ("version_compare_with_id");
  CREATE INDEX "_machines_v_version_version_updated_at_idx" ON "_machines_v" USING btree ("version_updated_at");
  CREATE INDEX "_machines_v_version_version_created_at_idx" ON "_machines_v" USING btree ("version_created_at");
  CREATE INDEX "_machines_v_version_version__status_idx" ON "_machines_v" USING btree ("version__status");
  CREATE INDEX "_machines_v_created_at_idx" ON "_machines_v" USING btree ("created_at");
  CREATE INDEX "_machines_v_updated_at_idx" ON "_machines_v" USING btree ("updated_at");
  CREATE INDEX "_machines_v_latest_idx" ON "_machines_v" USING btree ("latest");
  CREATE INDEX "_machines_v_autosave_idx" ON "_machines_v" USING btree ("autosave");
  CREATE INDEX "_machines_v_texts_order_parent" ON "_machines_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_machines_id_idx" ON "payload_locked_documents_rels" USING btree ("machines_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_motto_order_idx" ON "home_motto" USING btree ("_order");
  CREATE INDEX "home_motto_parent_id_idx" ON "home_motto" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_stats_items_order_idx" ON "home_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "home_blocks_stats_items_parent_id_idx" ON "home_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_stats_order_idx" ON "home_blocks_stats" USING btree ("_order");
  CREATE INDEX "home_blocks_stats_parent_id_idx" ON "home_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_stats_path_idx" ON "home_blocks_stats" USING btree ("_path");
  CREATE INDEX "home_blocks_media_text_order_idx" ON "home_blocks_media_text" USING btree ("_order");
  CREATE INDEX "home_blocks_media_text_parent_id_idx" ON "home_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_media_text_path_idx" ON "home_blocks_media_text" USING btree ("_path");
  CREATE INDEX "home_blocks_media_text_photo_idx" ON "home_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "home_blocks_steps_items_order_idx" ON "home_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "home_blocks_steps_items_parent_id_idx" ON "home_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_steps_order_idx" ON "home_blocks_steps" USING btree ("_order");
  CREATE INDEX "home_blocks_steps_parent_id_idx" ON "home_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_steps_path_idx" ON "home_blocks_steps" USING btree ("_path");
  CREATE INDEX "home_blocks_specs_rows_order_idx" ON "home_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "home_blocks_specs_rows_parent_id_idx" ON "home_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_specs_order_idx" ON "home_blocks_specs" USING btree ("_order");
  CREATE INDEX "home_blocks_specs_parent_id_idx" ON "home_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_specs_path_idx" ON "home_blocks_specs" USING btree ("_path");
  CREATE INDEX "home_blocks_comparison_rows_order_idx" ON "home_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "home_blocks_comparison_rows_parent_id_idx" ON "home_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_comparison_order_idx" ON "home_blocks_comparison" USING btree ("_order");
  CREATE INDEX "home_blocks_comparison_parent_id_idx" ON "home_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_comparison_path_idx" ON "home_blocks_comparison" USING btree ("_path");
  CREATE INDEX "home_blocks_statement_order_idx" ON "home_blocks_statement" USING btree ("_order");
  CREATE INDEX "home_blocks_statement_parent_id_idx" ON "home_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_statement_path_idx" ON "home_blocks_statement" USING btree ("_path");
  CREATE INDEX "home_blocks_list_items_order_idx" ON "home_blocks_list_items" USING btree ("_order");
  CREATE INDEX "home_blocks_list_items_parent_id_idx" ON "home_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_list_order_idx" ON "home_blocks_list" USING btree ("_order");
  CREATE INDEX "home_blocks_list_parent_id_idx" ON "home_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_list_path_idx" ON "home_blocks_list" USING btree ("_path");
  CREATE INDEX "home_blocks_big_number_order_idx" ON "home_blocks_big_number" USING btree ("_order");
  CREATE INDEX "home_blocks_big_number_parent_id_idx" ON "home_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_big_number_path_idx" ON "home_blocks_big_number" USING btree ("_path");
  CREATE INDEX "home_blocks_columns_items_order_idx" ON "home_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "home_blocks_columns_items_parent_id_idx" ON "home_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_columns_items_photo_idx" ON "home_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "home_blocks_columns_order_idx" ON "home_blocks_columns" USING btree ("_order");
  CREATE INDEX "home_blocks_columns_parent_id_idx" ON "home_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_columns_path_idx" ON "home_blocks_columns" USING btree ("_path");
  CREATE INDEX "home_blocks_story_items_order_idx" ON "home_blocks_story_items" USING btree ("_order");
  CREATE INDEX "home_blocks_story_items_parent_id_idx" ON "home_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_story_items_photo_idx" ON "home_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "home_blocks_story_order_idx" ON "home_blocks_story" USING btree ("_order");
  CREATE INDEX "home_blocks_story_parent_id_idx" ON "home_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_story_path_idx" ON "home_blocks_story" USING btree ("_path");
  CREATE INDEX "home_blocks_full_photo_order_idx" ON "home_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "home_blocks_full_photo_parent_id_idx" ON "home_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_full_photo_path_idx" ON "home_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "home_blocks_full_photo_photo_idx" ON "home_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "home_blocks_clients_order_idx" ON "home_blocks_clients" USING btree ("_order");
  CREATE INDEX "home_blocks_clients_parent_id_idx" ON "home_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "home_blocks_clients_path_idx" ON "home_blocks_clients" USING btree ("_path");
  CREATE INDEX "home_number_number_photo_idx" ON "home" USING btree ("number_photo_id");
  CREATE INDEX "home__status_idx" ON "home" USING btree ("_status");
  CREATE INDEX "home_texts_order_parent" ON "home_texts" USING btree ("order","parent_id");
  CREATE INDEX "_home_v_version_motto_order_idx" ON "_home_v_version_motto" USING btree ("_order");
  CREATE INDEX "_home_v_version_motto_parent_id_idx" ON "_home_v_version_motto" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_stats_items_order_idx" ON "_home_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_stats_items_parent_id_idx" ON "_home_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_stats_order_idx" ON "_home_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_stats_parent_id_idx" ON "_home_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_stats_path_idx" ON "_home_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_media_text_order_idx" ON "_home_v_blocks_media_text" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_media_text_parent_id_idx" ON "_home_v_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_media_text_path_idx" ON "_home_v_blocks_media_text" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_media_text_photo_idx" ON "_home_v_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "_home_v_blocks_steps_items_order_idx" ON "_home_v_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_steps_items_parent_id_idx" ON "_home_v_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_steps_order_idx" ON "_home_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_steps_parent_id_idx" ON "_home_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_steps_path_idx" ON "_home_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_specs_rows_order_idx" ON "_home_v_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_specs_rows_parent_id_idx" ON "_home_v_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_specs_order_idx" ON "_home_v_blocks_specs" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_specs_parent_id_idx" ON "_home_v_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_specs_path_idx" ON "_home_v_blocks_specs" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_comparison_rows_order_idx" ON "_home_v_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_comparison_rows_parent_id_idx" ON "_home_v_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_comparison_order_idx" ON "_home_v_blocks_comparison" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_comparison_parent_id_idx" ON "_home_v_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_comparison_path_idx" ON "_home_v_blocks_comparison" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_statement_order_idx" ON "_home_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_statement_parent_id_idx" ON "_home_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_statement_path_idx" ON "_home_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_list_items_order_idx" ON "_home_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_list_items_parent_id_idx" ON "_home_v_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_list_order_idx" ON "_home_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_list_parent_id_idx" ON "_home_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_list_path_idx" ON "_home_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_big_number_order_idx" ON "_home_v_blocks_big_number" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_big_number_parent_id_idx" ON "_home_v_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_big_number_path_idx" ON "_home_v_blocks_big_number" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_columns_items_order_idx" ON "_home_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_columns_items_parent_id_idx" ON "_home_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_columns_items_photo_idx" ON "_home_v_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "_home_v_blocks_columns_order_idx" ON "_home_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_columns_parent_id_idx" ON "_home_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_columns_path_idx" ON "_home_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_story_items_order_idx" ON "_home_v_blocks_story_items" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_story_items_parent_id_idx" ON "_home_v_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_story_items_photo_idx" ON "_home_v_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "_home_v_blocks_story_order_idx" ON "_home_v_blocks_story" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_story_parent_id_idx" ON "_home_v_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_story_path_idx" ON "_home_v_blocks_story" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_full_photo_order_idx" ON "_home_v_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_full_photo_parent_id_idx" ON "_home_v_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_full_photo_path_idx" ON "_home_v_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "_home_v_blocks_full_photo_photo_idx" ON "_home_v_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "_home_v_blocks_clients_order_idx" ON "_home_v_blocks_clients" USING btree ("_order");
  CREATE INDEX "_home_v_blocks_clients_parent_id_idx" ON "_home_v_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "_home_v_blocks_clients_path_idx" ON "_home_v_blocks_clients" USING btree ("_path");
  CREATE INDEX "_home_v_version_number_version_number_photo_idx" ON "_home_v" USING btree ("version_number_photo_id");
  CREATE INDEX "_home_v_version_version__status_idx" ON "_home_v" USING btree ("version__status");
  CREATE INDEX "_home_v_created_at_idx" ON "_home_v" USING btree ("created_at");
  CREATE INDEX "_home_v_updated_at_idx" ON "_home_v" USING btree ("updated_at");
  CREATE INDEX "_home_v_latest_idx" ON "_home_v" USING btree ("latest");
  CREATE INDEX "_home_v_autosave_idx" ON "_home_v" USING btree ("autosave");
  CREATE INDEX "_home_v_texts_order_parent" ON "_home_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "machines_page_blocks_stats_items_order_idx" ON "machines_page_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_stats_items_parent_id_idx" ON "machines_page_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_stats_order_idx" ON "machines_page_blocks_stats" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_stats_parent_id_idx" ON "machines_page_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_stats_path_idx" ON "machines_page_blocks_stats" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_media_text_order_idx" ON "machines_page_blocks_media_text" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_media_text_parent_id_idx" ON "machines_page_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_media_text_path_idx" ON "machines_page_blocks_media_text" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_media_text_photo_idx" ON "machines_page_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "machines_page_blocks_steps_items_order_idx" ON "machines_page_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_steps_items_parent_id_idx" ON "machines_page_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_steps_order_idx" ON "machines_page_blocks_steps" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_steps_parent_id_idx" ON "machines_page_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_steps_path_idx" ON "machines_page_blocks_steps" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_specs_rows_order_idx" ON "machines_page_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_specs_rows_parent_id_idx" ON "machines_page_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_specs_order_idx" ON "machines_page_blocks_specs" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_specs_parent_id_idx" ON "machines_page_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_specs_path_idx" ON "machines_page_blocks_specs" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_comparison_rows_order_idx" ON "machines_page_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_comparison_rows_parent_id_idx" ON "machines_page_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_comparison_order_idx" ON "machines_page_blocks_comparison" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_comparison_parent_id_idx" ON "machines_page_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_comparison_path_idx" ON "machines_page_blocks_comparison" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_statement_order_idx" ON "machines_page_blocks_statement" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_statement_parent_id_idx" ON "machines_page_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_statement_path_idx" ON "machines_page_blocks_statement" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_list_items_order_idx" ON "machines_page_blocks_list_items" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_list_items_parent_id_idx" ON "machines_page_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_list_order_idx" ON "machines_page_blocks_list" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_list_parent_id_idx" ON "machines_page_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_list_path_idx" ON "machines_page_blocks_list" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_big_number_order_idx" ON "machines_page_blocks_big_number" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_big_number_parent_id_idx" ON "machines_page_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_big_number_path_idx" ON "machines_page_blocks_big_number" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_columns_items_order_idx" ON "machines_page_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_columns_items_parent_id_idx" ON "machines_page_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_columns_items_photo_idx" ON "machines_page_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "machines_page_blocks_columns_order_idx" ON "machines_page_blocks_columns" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_columns_parent_id_idx" ON "machines_page_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_columns_path_idx" ON "machines_page_blocks_columns" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_story_items_order_idx" ON "machines_page_blocks_story_items" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_story_items_parent_id_idx" ON "machines_page_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_story_items_photo_idx" ON "machines_page_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "machines_page_blocks_story_order_idx" ON "machines_page_blocks_story" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_story_parent_id_idx" ON "machines_page_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_story_path_idx" ON "machines_page_blocks_story" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_full_photo_order_idx" ON "machines_page_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_full_photo_parent_id_idx" ON "machines_page_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_full_photo_path_idx" ON "machines_page_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "machines_page_blocks_full_photo_photo_idx" ON "machines_page_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "machines_page_blocks_clients_order_idx" ON "machines_page_blocks_clients" USING btree ("_order");
  CREATE INDEX "machines_page_blocks_clients_parent_id_idx" ON "machines_page_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "machines_page_blocks_clients_path_idx" ON "machines_page_blocks_clients" USING btree ("_path");
  CREATE INDEX "machines_page__status_idx" ON "machines_page" USING btree ("_status");
  CREATE INDEX "machines_page_texts_order_parent" ON "machines_page_texts" USING btree ("order","parent_id");
  CREATE INDEX "_machines_page_v_blocks_stats_items_order_idx" ON "_machines_page_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_stats_items_parent_id_idx" ON "_machines_page_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_stats_order_idx" ON "_machines_page_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_stats_parent_id_idx" ON "_machines_page_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_stats_path_idx" ON "_machines_page_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_media_text_order_idx" ON "_machines_page_v_blocks_media_text" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_media_text_parent_id_idx" ON "_machines_page_v_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_media_text_path_idx" ON "_machines_page_v_blocks_media_text" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_media_text_photo_idx" ON "_machines_page_v_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "_machines_page_v_blocks_steps_items_order_idx" ON "_machines_page_v_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_steps_items_parent_id_idx" ON "_machines_page_v_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_steps_order_idx" ON "_machines_page_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_steps_parent_id_idx" ON "_machines_page_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_steps_path_idx" ON "_machines_page_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_specs_rows_order_idx" ON "_machines_page_v_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_specs_rows_parent_id_idx" ON "_machines_page_v_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_specs_order_idx" ON "_machines_page_v_blocks_specs" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_specs_parent_id_idx" ON "_machines_page_v_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_specs_path_idx" ON "_machines_page_v_blocks_specs" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_comparison_rows_order_idx" ON "_machines_page_v_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_comparison_rows_parent_id_idx" ON "_machines_page_v_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_comparison_order_idx" ON "_machines_page_v_blocks_comparison" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_comparison_parent_id_idx" ON "_machines_page_v_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_comparison_path_idx" ON "_machines_page_v_blocks_comparison" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_statement_order_idx" ON "_machines_page_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_statement_parent_id_idx" ON "_machines_page_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_statement_path_idx" ON "_machines_page_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_list_items_order_idx" ON "_machines_page_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_list_items_parent_id_idx" ON "_machines_page_v_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_list_order_idx" ON "_machines_page_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_list_parent_id_idx" ON "_machines_page_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_list_path_idx" ON "_machines_page_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_big_number_order_idx" ON "_machines_page_v_blocks_big_number" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_big_number_parent_id_idx" ON "_machines_page_v_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_big_number_path_idx" ON "_machines_page_v_blocks_big_number" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_columns_items_order_idx" ON "_machines_page_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_columns_items_parent_id_idx" ON "_machines_page_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_columns_items_photo_idx" ON "_machines_page_v_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "_machines_page_v_blocks_columns_order_idx" ON "_machines_page_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_columns_parent_id_idx" ON "_machines_page_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_columns_path_idx" ON "_machines_page_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_story_items_order_idx" ON "_machines_page_v_blocks_story_items" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_story_items_parent_id_idx" ON "_machines_page_v_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_story_items_photo_idx" ON "_machines_page_v_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "_machines_page_v_blocks_story_order_idx" ON "_machines_page_v_blocks_story" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_story_parent_id_idx" ON "_machines_page_v_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_story_path_idx" ON "_machines_page_v_blocks_story" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_full_photo_order_idx" ON "_machines_page_v_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_full_photo_parent_id_idx" ON "_machines_page_v_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_full_photo_path_idx" ON "_machines_page_v_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "_machines_page_v_blocks_full_photo_photo_idx" ON "_machines_page_v_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "_machines_page_v_blocks_clients_order_idx" ON "_machines_page_v_blocks_clients" USING btree ("_order");
  CREATE INDEX "_machines_page_v_blocks_clients_parent_id_idx" ON "_machines_page_v_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "_machines_page_v_blocks_clients_path_idx" ON "_machines_page_v_blocks_clients" USING btree ("_path");
  CREATE INDEX "_machines_page_v_version_version__status_idx" ON "_machines_page_v" USING btree ("version__status");
  CREATE INDEX "_machines_page_v_created_at_idx" ON "_machines_page_v" USING btree ("created_at");
  CREATE INDEX "_machines_page_v_updated_at_idx" ON "_machines_page_v" USING btree ("updated_at");
  CREATE INDEX "_machines_page_v_latest_idx" ON "_machines_page_v" USING btree ("latest");
  CREATE INDEX "_machines_page_v_autosave_idx" ON "_machines_page_v" USING btree ("autosave");
  CREATE INDEX "_machines_page_v_texts_order_parent" ON "_machines_page_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "design_blocks_stats_items_order_idx" ON "design_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "design_blocks_stats_items_parent_id_idx" ON "design_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_stats_order_idx" ON "design_blocks_stats" USING btree ("_order");
  CREATE INDEX "design_blocks_stats_parent_id_idx" ON "design_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_stats_path_idx" ON "design_blocks_stats" USING btree ("_path");
  CREATE INDEX "design_blocks_media_text_order_idx" ON "design_blocks_media_text" USING btree ("_order");
  CREATE INDEX "design_blocks_media_text_parent_id_idx" ON "design_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_media_text_path_idx" ON "design_blocks_media_text" USING btree ("_path");
  CREATE INDEX "design_blocks_media_text_photo_idx" ON "design_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "design_blocks_steps_items_order_idx" ON "design_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "design_blocks_steps_items_parent_id_idx" ON "design_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_steps_order_idx" ON "design_blocks_steps" USING btree ("_order");
  CREATE INDEX "design_blocks_steps_parent_id_idx" ON "design_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_steps_path_idx" ON "design_blocks_steps" USING btree ("_path");
  CREATE INDEX "design_blocks_specs_rows_order_idx" ON "design_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "design_blocks_specs_rows_parent_id_idx" ON "design_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_specs_order_idx" ON "design_blocks_specs" USING btree ("_order");
  CREATE INDEX "design_blocks_specs_parent_id_idx" ON "design_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_specs_path_idx" ON "design_blocks_specs" USING btree ("_path");
  CREATE INDEX "design_blocks_comparison_rows_order_idx" ON "design_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "design_blocks_comparison_rows_parent_id_idx" ON "design_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_comparison_order_idx" ON "design_blocks_comparison" USING btree ("_order");
  CREATE INDEX "design_blocks_comparison_parent_id_idx" ON "design_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_comparison_path_idx" ON "design_blocks_comparison" USING btree ("_path");
  CREATE INDEX "design_blocks_statement_order_idx" ON "design_blocks_statement" USING btree ("_order");
  CREATE INDEX "design_blocks_statement_parent_id_idx" ON "design_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_statement_path_idx" ON "design_blocks_statement" USING btree ("_path");
  CREATE INDEX "design_blocks_list_items_order_idx" ON "design_blocks_list_items" USING btree ("_order");
  CREATE INDEX "design_blocks_list_items_parent_id_idx" ON "design_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_list_order_idx" ON "design_blocks_list" USING btree ("_order");
  CREATE INDEX "design_blocks_list_parent_id_idx" ON "design_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_list_path_idx" ON "design_blocks_list" USING btree ("_path");
  CREATE INDEX "design_blocks_big_number_order_idx" ON "design_blocks_big_number" USING btree ("_order");
  CREATE INDEX "design_blocks_big_number_parent_id_idx" ON "design_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_big_number_path_idx" ON "design_blocks_big_number" USING btree ("_path");
  CREATE INDEX "design_blocks_columns_items_order_idx" ON "design_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "design_blocks_columns_items_parent_id_idx" ON "design_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_columns_items_photo_idx" ON "design_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "design_blocks_columns_order_idx" ON "design_blocks_columns" USING btree ("_order");
  CREATE INDEX "design_blocks_columns_parent_id_idx" ON "design_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_columns_path_idx" ON "design_blocks_columns" USING btree ("_path");
  CREATE INDEX "design_blocks_story_items_order_idx" ON "design_blocks_story_items" USING btree ("_order");
  CREATE INDEX "design_blocks_story_items_parent_id_idx" ON "design_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_story_items_photo_idx" ON "design_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "design_blocks_story_order_idx" ON "design_blocks_story" USING btree ("_order");
  CREATE INDEX "design_blocks_story_parent_id_idx" ON "design_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_story_path_idx" ON "design_blocks_story" USING btree ("_path");
  CREATE INDEX "design_blocks_full_photo_order_idx" ON "design_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "design_blocks_full_photo_parent_id_idx" ON "design_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_full_photo_path_idx" ON "design_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "design_blocks_full_photo_photo_idx" ON "design_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "design_blocks_clients_order_idx" ON "design_blocks_clients" USING btree ("_order");
  CREATE INDEX "design_blocks_clients_parent_id_idx" ON "design_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "design_blocks_clients_path_idx" ON "design_blocks_clients" USING btree ("_path");
  CREATE INDEX "design__status_idx" ON "design" USING btree ("_status");
  CREATE INDEX "design_texts_order_parent" ON "design_texts" USING btree ("order","parent_id");
  CREATE INDEX "_design_v_blocks_stats_items_order_idx" ON "_design_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_stats_items_parent_id_idx" ON "_design_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_stats_order_idx" ON "_design_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_stats_parent_id_idx" ON "_design_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_stats_path_idx" ON "_design_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_media_text_order_idx" ON "_design_v_blocks_media_text" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_media_text_parent_id_idx" ON "_design_v_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_media_text_path_idx" ON "_design_v_blocks_media_text" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_media_text_photo_idx" ON "_design_v_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "_design_v_blocks_steps_items_order_idx" ON "_design_v_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_steps_items_parent_id_idx" ON "_design_v_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_steps_order_idx" ON "_design_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_steps_parent_id_idx" ON "_design_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_steps_path_idx" ON "_design_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_specs_rows_order_idx" ON "_design_v_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_specs_rows_parent_id_idx" ON "_design_v_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_specs_order_idx" ON "_design_v_blocks_specs" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_specs_parent_id_idx" ON "_design_v_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_specs_path_idx" ON "_design_v_blocks_specs" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_comparison_rows_order_idx" ON "_design_v_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_comparison_rows_parent_id_idx" ON "_design_v_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_comparison_order_idx" ON "_design_v_blocks_comparison" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_comparison_parent_id_idx" ON "_design_v_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_comparison_path_idx" ON "_design_v_blocks_comparison" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_statement_order_idx" ON "_design_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_statement_parent_id_idx" ON "_design_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_statement_path_idx" ON "_design_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_list_items_order_idx" ON "_design_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_list_items_parent_id_idx" ON "_design_v_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_list_order_idx" ON "_design_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_list_parent_id_idx" ON "_design_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_list_path_idx" ON "_design_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_big_number_order_idx" ON "_design_v_blocks_big_number" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_big_number_parent_id_idx" ON "_design_v_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_big_number_path_idx" ON "_design_v_blocks_big_number" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_columns_items_order_idx" ON "_design_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_columns_items_parent_id_idx" ON "_design_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_columns_items_photo_idx" ON "_design_v_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "_design_v_blocks_columns_order_idx" ON "_design_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_columns_parent_id_idx" ON "_design_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_columns_path_idx" ON "_design_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_story_items_order_idx" ON "_design_v_blocks_story_items" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_story_items_parent_id_idx" ON "_design_v_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_story_items_photo_idx" ON "_design_v_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "_design_v_blocks_story_order_idx" ON "_design_v_blocks_story" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_story_parent_id_idx" ON "_design_v_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_story_path_idx" ON "_design_v_blocks_story" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_full_photo_order_idx" ON "_design_v_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_full_photo_parent_id_idx" ON "_design_v_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_full_photo_path_idx" ON "_design_v_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "_design_v_blocks_full_photo_photo_idx" ON "_design_v_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "_design_v_blocks_clients_order_idx" ON "_design_v_blocks_clients" USING btree ("_order");
  CREATE INDEX "_design_v_blocks_clients_parent_id_idx" ON "_design_v_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "_design_v_blocks_clients_path_idx" ON "_design_v_blocks_clients" USING btree ("_path");
  CREATE INDEX "_design_v_version_version__status_idx" ON "_design_v" USING btree ("version__status");
  CREATE INDEX "_design_v_created_at_idx" ON "_design_v" USING btree ("created_at");
  CREATE INDEX "_design_v_updated_at_idx" ON "_design_v" USING btree ("updated_at");
  CREATE INDEX "_design_v_latest_idx" ON "_design_v" USING btree ("latest");
  CREATE INDEX "_design_v_autosave_idx" ON "_design_v" USING btree ("autosave");
  CREATE INDEX "_design_v_texts_order_parent" ON "_design_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "company_blocks_stats_items_order_idx" ON "company_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "company_blocks_stats_items_parent_id_idx" ON "company_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_stats_order_idx" ON "company_blocks_stats" USING btree ("_order");
  CREATE INDEX "company_blocks_stats_parent_id_idx" ON "company_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_stats_path_idx" ON "company_blocks_stats" USING btree ("_path");
  CREATE INDEX "company_blocks_media_text_order_idx" ON "company_blocks_media_text" USING btree ("_order");
  CREATE INDEX "company_blocks_media_text_parent_id_idx" ON "company_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_media_text_path_idx" ON "company_blocks_media_text" USING btree ("_path");
  CREATE INDEX "company_blocks_media_text_photo_idx" ON "company_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "company_blocks_steps_items_order_idx" ON "company_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "company_blocks_steps_items_parent_id_idx" ON "company_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_steps_order_idx" ON "company_blocks_steps" USING btree ("_order");
  CREATE INDEX "company_blocks_steps_parent_id_idx" ON "company_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_steps_path_idx" ON "company_blocks_steps" USING btree ("_path");
  CREATE INDEX "company_blocks_specs_rows_order_idx" ON "company_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "company_blocks_specs_rows_parent_id_idx" ON "company_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_specs_order_idx" ON "company_blocks_specs" USING btree ("_order");
  CREATE INDEX "company_blocks_specs_parent_id_idx" ON "company_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_specs_path_idx" ON "company_blocks_specs" USING btree ("_path");
  CREATE INDEX "company_blocks_comparison_rows_order_idx" ON "company_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "company_blocks_comparison_rows_parent_id_idx" ON "company_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_comparison_order_idx" ON "company_blocks_comparison" USING btree ("_order");
  CREATE INDEX "company_blocks_comparison_parent_id_idx" ON "company_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_comparison_path_idx" ON "company_blocks_comparison" USING btree ("_path");
  CREATE INDEX "company_blocks_statement_order_idx" ON "company_blocks_statement" USING btree ("_order");
  CREATE INDEX "company_blocks_statement_parent_id_idx" ON "company_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_statement_path_idx" ON "company_blocks_statement" USING btree ("_path");
  CREATE INDEX "company_blocks_list_items_order_idx" ON "company_blocks_list_items" USING btree ("_order");
  CREATE INDEX "company_blocks_list_items_parent_id_idx" ON "company_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_list_order_idx" ON "company_blocks_list" USING btree ("_order");
  CREATE INDEX "company_blocks_list_parent_id_idx" ON "company_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_list_path_idx" ON "company_blocks_list" USING btree ("_path");
  CREATE INDEX "company_blocks_big_number_order_idx" ON "company_blocks_big_number" USING btree ("_order");
  CREATE INDEX "company_blocks_big_number_parent_id_idx" ON "company_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_big_number_path_idx" ON "company_blocks_big_number" USING btree ("_path");
  CREATE INDEX "company_blocks_columns_items_order_idx" ON "company_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "company_blocks_columns_items_parent_id_idx" ON "company_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_columns_items_photo_idx" ON "company_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "company_blocks_columns_order_idx" ON "company_blocks_columns" USING btree ("_order");
  CREATE INDEX "company_blocks_columns_parent_id_idx" ON "company_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_columns_path_idx" ON "company_blocks_columns" USING btree ("_path");
  CREATE INDEX "company_blocks_story_items_order_idx" ON "company_blocks_story_items" USING btree ("_order");
  CREATE INDEX "company_blocks_story_items_parent_id_idx" ON "company_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_story_items_photo_idx" ON "company_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "company_blocks_story_order_idx" ON "company_blocks_story" USING btree ("_order");
  CREATE INDEX "company_blocks_story_parent_id_idx" ON "company_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_story_path_idx" ON "company_blocks_story" USING btree ("_path");
  CREATE INDEX "company_blocks_full_photo_order_idx" ON "company_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "company_blocks_full_photo_parent_id_idx" ON "company_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_full_photo_path_idx" ON "company_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "company_blocks_full_photo_photo_idx" ON "company_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "company_blocks_clients_order_idx" ON "company_blocks_clients" USING btree ("_order");
  CREATE INDEX "company_blocks_clients_parent_id_idx" ON "company_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "company_blocks_clients_path_idx" ON "company_blocks_clients" USING btree ("_path");
  CREATE INDEX "company__status_idx" ON "company" USING btree ("_status");
  CREATE INDEX "company_texts_order_parent" ON "company_texts" USING btree ("order","parent_id");
  CREATE INDEX "_company_v_blocks_stats_items_order_idx" ON "_company_v_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_stats_items_parent_id_idx" ON "_company_v_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_stats_order_idx" ON "_company_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_stats_parent_id_idx" ON "_company_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_stats_path_idx" ON "_company_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_media_text_order_idx" ON "_company_v_blocks_media_text" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_media_text_parent_id_idx" ON "_company_v_blocks_media_text" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_media_text_path_idx" ON "_company_v_blocks_media_text" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_media_text_photo_idx" ON "_company_v_blocks_media_text" USING btree ("photo_id");
  CREATE INDEX "_company_v_blocks_steps_items_order_idx" ON "_company_v_blocks_steps_items" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_steps_items_parent_id_idx" ON "_company_v_blocks_steps_items" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_steps_order_idx" ON "_company_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_steps_parent_id_idx" ON "_company_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_steps_path_idx" ON "_company_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_specs_rows_order_idx" ON "_company_v_blocks_specs_rows" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_specs_rows_parent_id_idx" ON "_company_v_blocks_specs_rows" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_specs_order_idx" ON "_company_v_blocks_specs" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_specs_parent_id_idx" ON "_company_v_blocks_specs" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_specs_path_idx" ON "_company_v_blocks_specs" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_comparison_rows_order_idx" ON "_company_v_blocks_comparison_rows" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_comparison_rows_parent_id_idx" ON "_company_v_blocks_comparison_rows" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_comparison_order_idx" ON "_company_v_blocks_comparison" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_comparison_parent_id_idx" ON "_company_v_blocks_comparison" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_comparison_path_idx" ON "_company_v_blocks_comparison" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_statement_order_idx" ON "_company_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_statement_parent_id_idx" ON "_company_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_statement_path_idx" ON "_company_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_list_items_order_idx" ON "_company_v_blocks_list_items" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_list_items_parent_id_idx" ON "_company_v_blocks_list_items" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_list_order_idx" ON "_company_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_list_parent_id_idx" ON "_company_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_list_path_idx" ON "_company_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_big_number_order_idx" ON "_company_v_blocks_big_number" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_big_number_parent_id_idx" ON "_company_v_blocks_big_number" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_big_number_path_idx" ON "_company_v_blocks_big_number" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_columns_items_order_idx" ON "_company_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_columns_items_parent_id_idx" ON "_company_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_columns_items_photo_idx" ON "_company_v_blocks_columns_items" USING btree ("photo_id");
  CREATE INDEX "_company_v_blocks_columns_order_idx" ON "_company_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_columns_parent_id_idx" ON "_company_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_columns_path_idx" ON "_company_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_story_items_order_idx" ON "_company_v_blocks_story_items" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_story_items_parent_id_idx" ON "_company_v_blocks_story_items" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_story_items_photo_idx" ON "_company_v_blocks_story_items" USING btree ("photo_id");
  CREATE INDEX "_company_v_blocks_story_order_idx" ON "_company_v_blocks_story" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_story_parent_id_idx" ON "_company_v_blocks_story" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_story_path_idx" ON "_company_v_blocks_story" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_full_photo_order_idx" ON "_company_v_blocks_full_photo" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_full_photo_parent_id_idx" ON "_company_v_blocks_full_photo" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_full_photo_path_idx" ON "_company_v_blocks_full_photo" USING btree ("_path");
  CREATE INDEX "_company_v_blocks_full_photo_photo_idx" ON "_company_v_blocks_full_photo" USING btree ("photo_id");
  CREATE INDEX "_company_v_blocks_clients_order_idx" ON "_company_v_blocks_clients" USING btree ("_order");
  CREATE INDEX "_company_v_blocks_clients_parent_id_idx" ON "_company_v_blocks_clients" USING btree ("_parent_id");
  CREATE INDEX "_company_v_blocks_clients_path_idx" ON "_company_v_blocks_clients" USING btree ("_path");
  CREATE INDEX "_company_v_version_version__status_idx" ON "_company_v" USING btree ("version__status");
  CREATE INDEX "_company_v_created_at_idx" ON "_company_v" USING btree ("created_at");
  CREATE INDEX "_company_v_updated_at_idx" ON "_company_v" USING btree ("updated_at");
  CREATE INDEX "_company_v_latest_idx" ON "_company_v" USING btree ("latest");
  CREATE INDEX "_company_v_autosave_idx" ON "_company_v" USING btree ("autosave");
  CREATE INDEX "_company_v_texts_order_parent" ON "_company_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "contact__status_idx" ON "contact" USING btree ("_status");
  CREATE INDEX "contact_texts_order_parent" ON "contact_texts" USING btree ("order","parent_id");
  CREATE INDEX "_contact_v_version_version__status_idx" ON "_contact_v" USING btree ("version__status");
  CREATE INDEX "_contact_v_created_at_idx" ON "_contact_v" USING btree ("created_at");
  CREATE INDEX "_contact_v_updated_at_idx" ON "_contact_v" USING btree ("updated_at");
  CREATE INDEX "_contact_v_latest_idx" ON "_contact_v" USING btree ("latest");
  CREATE INDEX "_contact_v_autosave_idx" ON "_contact_v" USING btree ("autosave");
  CREATE INDEX "_contact_v_texts_order_parent" ON "_contact_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "settings_emails_order_idx" ON "settings_emails" USING btree ("_order");
  CREATE INDEX "settings_emails_parent_id_idx" ON "settings_emails" USING btree ("_parent_id");`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "machines_highlights" CASCADE;
  DROP TABLE "machines_labels" CASCADE;
  DROP TABLE "machines_variants" CASCADE;
  DROP TABLE "machines_blocks_stats_items" CASCADE;
  DROP TABLE "machines_blocks_stats" CASCADE;
  DROP TABLE "machines_blocks_media_text" CASCADE;
  DROP TABLE "machines_blocks_steps_items" CASCADE;
  DROP TABLE "machines_blocks_steps" CASCADE;
  DROP TABLE "machines_blocks_specs_rows" CASCADE;
  DROP TABLE "machines_blocks_specs" CASCADE;
  DROP TABLE "machines_blocks_comparison_rows" CASCADE;
  DROP TABLE "machines_blocks_comparison" CASCADE;
  DROP TABLE "machines_blocks_statement" CASCADE;
  DROP TABLE "machines_blocks_list_items" CASCADE;
  DROP TABLE "machines_blocks_list" CASCADE;
  DROP TABLE "machines_blocks_big_number" CASCADE;
  DROP TABLE "machines_blocks_columns_items" CASCADE;
  DROP TABLE "machines_blocks_columns" CASCADE;
  DROP TABLE "machines_blocks_story_items" CASCADE;
  DROP TABLE "machines_blocks_story" CASCADE;
  DROP TABLE "machines_blocks_full_photo" CASCADE;
  DROP TABLE "machines_blocks_clients" CASCADE;
  DROP TABLE "machines" CASCADE;
  DROP TABLE "machines_texts" CASCADE;
  DROP TABLE "_machines_v_version_highlights" CASCADE;
  DROP TABLE "_machines_v_version_labels" CASCADE;
  DROP TABLE "_machines_v_version_variants" CASCADE;
  DROP TABLE "_machines_v_blocks_stats_items" CASCADE;
  DROP TABLE "_machines_v_blocks_stats" CASCADE;
  DROP TABLE "_machines_v_blocks_media_text" CASCADE;
  DROP TABLE "_machines_v_blocks_steps_items" CASCADE;
  DROP TABLE "_machines_v_blocks_steps" CASCADE;
  DROP TABLE "_machines_v_blocks_specs_rows" CASCADE;
  DROP TABLE "_machines_v_blocks_specs" CASCADE;
  DROP TABLE "_machines_v_blocks_comparison_rows" CASCADE;
  DROP TABLE "_machines_v_blocks_comparison" CASCADE;
  DROP TABLE "_machines_v_blocks_statement" CASCADE;
  DROP TABLE "_machines_v_blocks_list_items" CASCADE;
  DROP TABLE "_machines_v_blocks_list" CASCADE;
  DROP TABLE "_machines_v_blocks_big_number" CASCADE;
  DROP TABLE "_machines_v_blocks_columns_items" CASCADE;
  DROP TABLE "_machines_v_blocks_columns" CASCADE;
  DROP TABLE "_machines_v_blocks_story_items" CASCADE;
  DROP TABLE "_machines_v_blocks_story" CASCADE;
  DROP TABLE "_machines_v_blocks_full_photo" CASCADE;
  DROP TABLE "_machines_v_blocks_clients" CASCADE;
  DROP TABLE "_machines_v" CASCADE;
  DROP TABLE "_machines_v_texts" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_motto" CASCADE;
  DROP TABLE "home_blocks_stats_items" CASCADE;
  DROP TABLE "home_blocks_stats" CASCADE;
  DROP TABLE "home_blocks_media_text" CASCADE;
  DROP TABLE "home_blocks_steps_items" CASCADE;
  DROP TABLE "home_blocks_steps" CASCADE;
  DROP TABLE "home_blocks_specs_rows" CASCADE;
  DROP TABLE "home_blocks_specs" CASCADE;
  DROP TABLE "home_blocks_comparison_rows" CASCADE;
  DROP TABLE "home_blocks_comparison" CASCADE;
  DROP TABLE "home_blocks_statement" CASCADE;
  DROP TABLE "home_blocks_list_items" CASCADE;
  DROP TABLE "home_blocks_list" CASCADE;
  DROP TABLE "home_blocks_big_number" CASCADE;
  DROP TABLE "home_blocks_columns_items" CASCADE;
  DROP TABLE "home_blocks_columns" CASCADE;
  DROP TABLE "home_blocks_story_items" CASCADE;
  DROP TABLE "home_blocks_story" CASCADE;
  DROP TABLE "home_blocks_full_photo" CASCADE;
  DROP TABLE "home_blocks_clients" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_texts" CASCADE;
  DROP TABLE "_home_v_version_motto" CASCADE;
  DROP TABLE "_home_v_blocks_stats_items" CASCADE;
  DROP TABLE "_home_v_blocks_stats" CASCADE;
  DROP TABLE "_home_v_blocks_media_text" CASCADE;
  DROP TABLE "_home_v_blocks_steps_items" CASCADE;
  DROP TABLE "_home_v_blocks_steps" CASCADE;
  DROP TABLE "_home_v_blocks_specs_rows" CASCADE;
  DROP TABLE "_home_v_blocks_specs" CASCADE;
  DROP TABLE "_home_v_blocks_comparison_rows" CASCADE;
  DROP TABLE "_home_v_blocks_comparison" CASCADE;
  DROP TABLE "_home_v_blocks_statement" CASCADE;
  DROP TABLE "_home_v_blocks_list_items" CASCADE;
  DROP TABLE "_home_v_blocks_list" CASCADE;
  DROP TABLE "_home_v_blocks_big_number" CASCADE;
  DROP TABLE "_home_v_blocks_columns_items" CASCADE;
  DROP TABLE "_home_v_blocks_columns" CASCADE;
  DROP TABLE "_home_v_blocks_story_items" CASCADE;
  DROP TABLE "_home_v_blocks_story" CASCADE;
  DROP TABLE "_home_v_blocks_full_photo" CASCADE;
  DROP TABLE "_home_v_blocks_clients" CASCADE;
  DROP TABLE "_home_v" CASCADE;
  DROP TABLE "_home_v_texts" CASCADE;
  DROP TABLE "machines_page_blocks_stats_items" CASCADE;
  DROP TABLE "machines_page_blocks_stats" CASCADE;
  DROP TABLE "machines_page_blocks_media_text" CASCADE;
  DROP TABLE "machines_page_blocks_steps_items" CASCADE;
  DROP TABLE "machines_page_blocks_steps" CASCADE;
  DROP TABLE "machines_page_blocks_specs_rows" CASCADE;
  DROP TABLE "machines_page_blocks_specs" CASCADE;
  DROP TABLE "machines_page_blocks_comparison_rows" CASCADE;
  DROP TABLE "machines_page_blocks_comparison" CASCADE;
  DROP TABLE "machines_page_blocks_statement" CASCADE;
  DROP TABLE "machines_page_blocks_list_items" CASCADE;
  DROP TABLE "machines_page_blocks_list" CASCADE;
  DROP TABLE "machines_page_blocks_big_number" CASCADE;
  DROP TABLE "machines_page_blocks_columns_items" CASCADE;
  DROP TABLE "machines_page_blocks_columns" CASCADE;
  DROP TABLE "machines_page_blocks_story_items" CASCADE;
  DROP TABLE "machines_page_blocks_story" CASCADE;
  DROP TABLE "machines_page_blocks_full_photo" CASCADE;
  DROP TABLE "machines_page_blocks_clients" CASCADE;
  DROP TABLE "machines_page" CASCADE;
  DROP TABLE "machines_page_texts" CASCADE;
  DROP TABLE "_machines_page_v_blocks_stats_items" CASCADE;
  DROP TABLE "_machines_page_v_blocks_stats" CASCADE;
  DROP TABLE "_machines_page_v_blocks_media_text" CASCADE;
  DROP TABLE "_machines_page_v_blocks_steps_items" CASCADE;
  DROP TABLE "_machines_page_v_blocks_steps" CASCADE;
  DROP TABLE "_machines_page_v_blocks_specs_rows" CASCADE;
  DROP TABLE "_machines_page_v_blocks_specs" CASCADE;
  DROP TABLE "_machines_page_v_blocks_comparison_rows" CASCADE;
  DROP TABLE "_machines_page_v_blocks_comparison" CASCADE;
  DROP TABLE "_machines_page_v_blocks_statement" CASCADE;
  DROP TABLE "_machines_page_v_blocks_list_items" CASCADE;
  DROP TABLE "_machines_page_v_blocks_list" CASCADE;
  DROP TABLE "_machines_page_v_blocks_big_number" CASCADE;
  DROP TABLE "_machines_page_v_blocks_columns_items" CASCADE;
  DROP TABLE "_machines_page_v_blocks_columns" CASCADE;
  DROP TABLE "_machines_page_v_blocks_story_items" CASCADE;
  DROP TABLE "_machines_page_v_blocks_story" CASCADE;
  DROP TABLE "_machines_page_v_blocks_full_photo" CASCADE;
  DROP TABLE "_machines_page_v_blocks_clients" CASCADE;
  DROP TABLE "_machines_page_v" CASCADE;
  DROP TABLE "_machines_page_v_texts" CASCADE;
  DROP TABLE "design_blocks_stats_items" CASCADE;
  DROP TABLE "design_blocks_stats" CASCADE;
  DROP TABLE "design_blocks_media_text" CASCADE;
  DROP TABLE "design_blocks_steps_items" CASCADE;
  DROP TABLE "design_blocks_steps" CASCADE;
  DROP TABLE "design_blocks_specs_rows" CASCADE;
  DROP TABLE "design_blocks_specs" CASCADE;
  DROP TABLE "design_blocks_comparison_rows" CASCADE;
  DROP TABLE "design_blocks_comparison" CASCADE;
  DROP TABLE "design_blocks_statement" CASCADE;
  DROP TABLE "design_blocks_list_items" CASCADE;
  DROP TABLE "design_blocks_list" CASCADE;
  DROP TABLE "design_blocks_big_number" CASCADE;
  DROP TABLE "design_blocks_columns_items" CASCADE;
  DROP TABLE "design_blocks_columns" CASCADE;
  DROP TABLE "design_blocks_story_items" CASCADE;
  DROP TABLE "design_blocks_story" CASCADE;
  DROP TABLE "design_blocks_full_photo" CASCADE;
  DROP TABLE "design_blocks_clients" CASCADE;
  DROP TABLE "design" CASCADE;
  DROP TABLE "design_texts" CASCADE;
  DROP TABLE "_design_v_blocks_stats_items" CASCADE;
  DROP TABLE "_design_v_blocks_stats" CASCADE;
  DROP TABLE "_design_v_blocks_media_text" CASCADE;
  DROP TABLE "_design_v_blocks_steps_items" CASCADE;
  DROP TABLE "_design_v_blocks_steps" CASCADE;
  DROP TABLE "_design_v_blocks_specs_rows" CASCADE;
  DROP TABLE "_design_v_blocks_specs" CASCADE;
  DROP TABLE "_design_v_blocks_comparison_rows" CASCADE;
  DROP TABLE "_design_v_blocks_comparison" CASCADE;
  DROP TABLE "_design_v_blocks_statement" CASCADE;
  DROP TABLE "_design_v_blocks_list_items" CASCADE;
  DROP TABLE "_design_v_blocks_list" CASCADE;
  DROP TABLE "_design_v_blocks_big_number" CASCADE;
  DROP TABLE "_design_v_blocks_columns_items" CASCADE;
  DROP TABLE "_design_v_blocks_columns" CASCADE;
  DROP TABLE "_design_v_blocks_story_items" CASCADE;
  DROP TABLE "_design_v_blocks_story" CASCADE;
  DROP TABLE "_design_v_blocks_full_photo" CASCADE;
  DROP TABLE "_design_v_blocks_clients" CASCADE;
  DROP TABLE "_design_v" CASCADE;
  DROP TABLE "_design_v_texts" CASCADE;
  DROP TABLE "company_blocks_stats_items" CASCADE;
  DROP TABLE "company_blocks_stats" CASCADE;
  DROP TABLE "company_blocks_media_text" CASCADE;
  DROP TABLE "company_blocks_steps_items" CASCADE;
  DROP TABLE "company_blocks_steps" CASCADE;
  DROP TABLE "company_blocks_specs_rows" CASCADE;
  DROP TABLE "company_blocks_specs" CASCADE;
  DROP TABLE "company_blocks_comparison_rows" CASCADE;
  DROP TABLE "company_blocks_comparison" CASCADE;
  DROP TABLE "company_blocks_statement" CASCADE;
  DROP TABLE "company_blocks_list_items" CASCADE;
  DROP TABLE "company_blocks_list" CASCADE;
  DROP TABLE "company_blocks_big_number" CASCADE;
  DROP TABLE "company_blocks_columns_items" CASCADE;
  DROP TABLE "company_blocks_columns" CASCADE;
  DROP TABLE "company_blocks_story_items" CASCADE;
  DROP TABLE "company_blocks_story" CASCADE;
  DROP TABLE "company_blocks_full_photo" CASCADE;
  DROP TABLE "company_blocks_clients" CASCADE;
  DROP TABLE "company" CASCADE;
  DROP TABLE "company_texts" CASCADE;
  DROP TABLE "_company_v_blocks_stats_items" CASCADE;
  DROP TABLE "_company_v_blocks_stats" CASCADE;
  DROP TABLE "_company_v_blocks_media_text" CASCADE;
  DROP TABLE "_company_v_blocks_steps_items" CASCADE;
  DROP TABLE "_company_v_blocks_steps" CASCADE;
  DROP TABLE "_company_v_blocks_specs_rows" CASCADE;
  DROP TABLE "_company_v_blocks_specs" CASCADE;
  DROP TABLE "_company_v_blocks_comparison_rows" CASCADE;
  DROP TABLE "_company_v_blocks_comparison" CASCADE;
  DROP TABLE "_company_v_blocks_statement" CASCADE;
  DROP TABLE "_company_v_blocks_list_items" CASCADE;
  DROP TABLE "_company_v_blocks_list" CASCADE;
  DROP TABLE "_company_v_blocks_big_number" CASCADE;
  DROP TABLE "_company_v_blocks_columns_items" CASCADE;
  DROP TABLE "_company_v_blocks_columns" CASCADE;
  DROP TABLE "_company_v_blocks_story_items" CASCADE;
  DROP TABLE "_company_v_blocks_story" CASCADE;
  DROP TABLE "_company_v_blocks_full_photo" CASCADE;
  DROP TABLE "_company_v_blocks_clients" CASCADE;
  DROP TABLE "_company_v" CASCADE;
  DROP TABLE "_company_v_texts" CASCADE;
  DROP TABLE "contact" CASCADE;
  DROP TABLE "contact_texts" CASCADE;
  DROP TABLE "_contact_v" CASCADE;
  DROP TABLE "_contact_v_texts" CASCADE;
  DROP TABLE "settings_emails" CASCADE;
  DROP TABLE "settings" CASCADE;
  DROP TYPE "public"."enum_machines_labels_point";
  DROP TYPE "public"."enum_machines_blocks_media_text_background";
  DROP TYPE "public"."enum_machines_blocks_statement_background";
  DROP TYPE "public"."enum_machines_blocks_list_layout";
  DROP TYPE "public"."enum_machines_blocks_list_background";
  DROP TYPE "public"."enum_machines_family";
  DROP TYPE "public"."enum_machines_model";
  DROP TYPE "public"."enum_machines_status";
  DROP TYPE "public"."enum__machines_v_version_labels_point";
  DROP TYPE "public"."enum__machines_v_blocks_media_text_background";
  DROP TYPE "public"."enum__machines_v_blocks_statement_background";
  DROP TYPE "public"."enum__machines_v_blocks_list_layout";
  DROP TYPE "public"."enum__machines_v_blocks_list_background";
  DROP TYPE "public"."enum__machines_v_version_family";
  DROP TYPE "public"."enum__machines_v_version_model";
  DROP TYPE "public"."enum__machines_v_version_status";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_home_blocks_media_text_background";
  DROP TYPE "public"."enum_home_blocks_statement_background";
  DROP TYPE "public"."enum_home_blocks_list_layout";
  DROP TYPE "public"."enum_home_blocks_list_background";
  DROP TYPE "public"."enum_home_status";
  DROP TYPE "public"."enum__home_v_blocks_media_text_background";
  DROP TYPE "public"."enum__home_v_blocks_statement_background";
  DROP TYPE "public"."enum__home_v_blocks_list_layout";
  DROP TYPE "public"."enum__home_v_blocks_list_background";
  DROP TYPE "public"."enum__home_v_version_status";
  DROP TYPE "public"."enum_machines_page_blocks_media_text_background";
  DROP TYPE "public"."enum_machines_page_blocks_statement_background";
  DROP TYPE "public"."enum_machines_page_blocks_list_layout";
  DROP TYPE "public"."enum_machines_page_blocks_list_background";
  DROP TYPE "public"."enum_machines_page_status";
  DROP TYPE "public"."enum__machines_page_v_blocks_media_text_background";
  DROP TYPE "public"."enum__machines_page_v_blocks_statement_background";
  DROP TYPE "public"."enum__machines_page_v_blocks_list_layout";
  DROP TYPE "public"."enum__machines_page_v_blocks_list_background";
  DROP TYPE "public"."enum__machines_page_v_version_status";
  DROP TYPE "public"."enum_design_blocks_media_text_background";
  DROP TYPE "public"."enum_design_blocks_statement_background";
  DROP TYPE "public"."enum_design_blocks_list_layout";
  DROP TYPE "public"."enum_design_blocks_list_background";
  DROP TYPE "public"."enum_design_status";
  DROP TYPE "public"."enum__design_v_blocks_media_text_background";
  DROP TYPE "public"."enum__design_v_blocks_statement_background";
  DROP TYPE "public"."enum__design_v_blocks_list_layout";
  DROP TYPE "public"."enum__design_v_blocks_list_background";
  DROP TYPE "public"."enum__design_v_version_status";
  DROP TYPE "public"."enum_company_blocks_media_text_background";
  DROP TYPE "public"."enum_company_blocks_statement_background";
  DROP TYPE "public"."enum_company_blocks_list_layout";
  DROP TYPE "public"."enum_company_blocks_list_background";
  DROP TYPE "public"."enum_company_status";
  DROP TYPE "public"."enum__company_v_blocks_media_text_background";
  DROP TYPE "public"."enum__company_v_blocks_statement_background";
  DROP TYPE "public"."enum__company_v_blocks_list_layout";
  DROP TYPE "public"."enum__company_v_blocks_list_background";
  DROP TYPE "public"."enum__company_v_version_status";
  DROP TYPE "public"."enum_contact_status";
  DROP TYPE "public"."enum__contact_v_version_status";`);
}
