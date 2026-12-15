import { supabase } from "./supabase";
import type { NewOrder, NewOrderItem } from "@/types/catalog";

export async function submitOrder(
  order: NewOrder,
  items: NewOrderItem[],
): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  const { data, error } = await supabase
    .from("orders")
    .insert(order)
    .select("id")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Order insert failed" };
  }

  const orderId = (data as { id: string }).id;

  if (items.length > 0) {
    const rows = items.map((it) => ({ ...it, order_id: orderId }));
    const { error: itemsError } = await supabase.from("order_items").insert(rows);
    if (itemsError) {
      return { ok: false, error: "Order saved but items failed: " + itemsError.message };
    }
  }

  return { ok: true, id: orderId };
}