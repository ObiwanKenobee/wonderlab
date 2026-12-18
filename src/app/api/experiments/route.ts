import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const CreateExperimentSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  type: z.union([z.literal("language"), z.literal("vision"), z.literal("voice"), z.literal("research"), z.literal("creative"), z.literal("earth")]),
  model_id: z.string().optional(),
  is_public: z.boolean().default(false),
  inputs: z.record(z.string(), z.any()).optional(),
});

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = CreateExperimentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const slug = parsed.data.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

  const { data, error } = await supabase
    .from("experiments")
    .insert([{
      ...parsed.data,
      slug: `${slug}-${Date.now()}`,
      user_id: user.id,
      status: "draft",
    }])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
