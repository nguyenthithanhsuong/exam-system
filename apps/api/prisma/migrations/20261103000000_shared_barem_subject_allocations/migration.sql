-- Barem shared across subjects inside one campaign. Historical barems stay unchanged.
ALTER TABLE "selection_rules" ADD COLUMN "subject_allocations" JSONB;
