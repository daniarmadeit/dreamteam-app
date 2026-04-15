'use client'

import { ServiceForm } from '@/components/admin/ServiceForm'

export default function CreateServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold text-neutral-900 mb-6">创建服务</h2>
      <div className="bg-white rounded-xl p-6">
        <ServiceForm />
      </div>
    </div>
  )
}
