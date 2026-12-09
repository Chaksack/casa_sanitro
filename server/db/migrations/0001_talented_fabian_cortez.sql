CREATE TABLE "payment_credential" (
	"provider" text NOT NULL,
	"field" text NOT NULL,
	"ciphertext" text NOT NULL,
	"hint" text NOT NULL,
	"updated_by_id" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "payment_credential_provider_field_pk" PRIMARY KEY("provider","field")
);
