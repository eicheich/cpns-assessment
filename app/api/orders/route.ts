import { NextResponse } from "next/server";
import { orderInputSchema } from "@/lib/validation";
import { getActivePackageById } from "@/lib/packages";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { OrderResponse } from "@/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }

  const parsed = orderInputSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstError =
      fieldErrors.email?.[0] ??
      fieldErrors.package_id?.[0] ??
      "Data pemesanan tidak valid.";
    return NextResponse.json(
      { error: firstError, details: fieldErrors },
      { status: 400 }
    );
  }

  const { package_id, assessment_id, email } = parsed.data;
  const { pkg, source } = await getActivePackageById(package_id);

  if (!pkg) {
    return NextResponse.json(
      { error: "Paket tryout tidak ditemukan atau sudah tidak aktif." },
      { status: 404 }
    );
  }

  let orderId: string | null = null;
  let persisted = false;

  const supabase = getSupabaseServerClient({ requireServiceRole: true });
  if (supabase && source === "supabase") {
    try {
      const { data, error } = await supabase
        .from("orders")
        .insert({
          package_id: pkg.id,
          assessment_id: assessment_id ?? null,
          email,
          amount: pkg.price,
          status: "pending",
        })
        .select("id")
        .single();

      if (!error && data?.id) {
        orderId = data.id;
        persisted = true;
      }
    } catch {
      // Graceful fallback when database write fails
    }
  }

  const responsePayload: OrderResponse = {
    order_id: orderId,
    persisted,
    package_name: pkg.name,
    amount: pkg.price,
    status: "pending",
    message: "Minat pemesananmu berhasil dicatat.",
  };

  return NextResponse.json(responsePayload, { status: 201 });
}
