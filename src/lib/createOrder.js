import supabase from './supabase';

// Giá và tổng tiền được tính lại trên server (hàm create_order), không tin dữ liệu từ trình duyệt.
export async function createOrder(form, cartItems) {
  const { data, error } = await supabase.rpc('create_order', {
    p_name: form.name,
    p_phone: form.phone,
    p_email: form.email,
    p_address: form.address,
    p_note: form.note,
    p_items: cartItems.map((i) => ({
      product_id: i.id,
      size: i.size,
      color: i.color,
      quantity: i.quantity,
    })),
  });
  if (error) throw error;
  return data; // mã đơn
}
