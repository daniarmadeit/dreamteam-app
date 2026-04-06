import { ListingForm } from '@/components/admin/ListingForm'

export default function CreateListingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold text-neutral-900 mb-6">添加房源</h2>
      <div className="bg-white rounded-xl p-6">
        <ListingForm />
      </div>
    </div>
  )
}
