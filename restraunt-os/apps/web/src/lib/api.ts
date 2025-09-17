const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

interface CreateOrderPayload {
  type: 'DINE_IN' | 'TAKEAWAY';
  restaurant: string;
  tableCode?: string;
  items: Array<{
    menuItemId: string;
    quantity: number;
    notes?: string;
  }>;
  customerInfo?: {
    name?: string;
    phone?: string;
    email?: string;
  };
}

export async function createOrder(payload: CreateOrderPayload) {
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Failed to create order');
  }

  return response.json();
}

export async function getMenu(restaurantId: string) {
  const response = await fetch(`${API_BASE_URL}/restaurants/${restaurantId}/menu`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch menu');
  }

  return response.json();
}

export async function getOrderStatus(orderId: string) {
  const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch order status');
  }

  return response.json();
}
