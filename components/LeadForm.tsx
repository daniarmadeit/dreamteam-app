'use client'

import { useState, FormEvent } from 'react'
import { Modal, Input, Button } from '@/components/ui'

interface LeadFormProps {
  isOpen: boolean
  onClose: () => void
  type: 'listing' | 'service'
  sourceId: string
  sourceName: string
}

export function LeadForm({ isOpen, onClose, type, sourceId, sourceName }: LeadFormProps) {
  const [wechat, setWechat] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!wechat.trim()) {
      alert('请输入微信号')
      return
    }

    setLoading(true)

    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type,
        sourceId,
        sourceName,
        wechat: wechat.trim(),
        name: name.trim(),
      }),
    })

    setLoading(false)

    if (!response.ok) {
      const payload = await response.json().catch(() => null)
      console.error('Error submitting lead:', payload)
      alert('提交失败,请重试')
      return
    }

    setSuccess(true)

    setTimeout(() => {
      setSuccess(false)
      onClose()
      setWechat('')
      setName('')
    }, 2000)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="提交申请">
      {success ? (
        <div className="py-8 text-center">
          <div className="text-4xl mb-4">✓</div>
          <p className="text-lg font-medium text-neutral-900">提交成功!</p>
          <p className="text-sm text-neutral-600 mt-2">我们会尽快联系您</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-2">
              微信号 <span className="text-error-300">*</span>
            </label>
            <Input
              type="text"
              value={wechat}
              onChange={(e) => setWechat(e.target.value)}
              placeholder="请输入您的微信号"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-900 mb-2">
              姓名
            </label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="请输入您的姓名 (可选)"
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? '提交中...' : '提交'}
          </Button>
        </form>
      )}
    </Modal>
  )
}
