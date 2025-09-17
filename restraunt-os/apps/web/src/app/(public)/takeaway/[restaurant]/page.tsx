export default function TakeawayPage({ params }: { params: { restaurant: string } }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Takeaway - {params.restaurant}</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Takeaway ordering interface will be implemented here.</p>
      </div>
    </div>
  );
}
