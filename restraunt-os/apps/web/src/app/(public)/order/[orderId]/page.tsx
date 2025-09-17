export default function OrderSummaryPage({ params }: { params: { orderId: string } }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Order Summary - {params.orderId}</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Order summary will be displayed here.</p>
      </div>
    </div>
  );
}
