import { NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase-server'
import type { Listing, Service } from '@/lib/types'

type LeadPayload = {
  type: 'listing' | 'service'
  sourceId: string
  wechat: string
  name?: string
}

const propertyTypeLabels: Record<Listing['property_type'], string> = {
  commercial: 'коммерческая недвижимость',
  residential: 'жилая недвижимость',
  land: 'земля',
}

const dealTypeLabels: Record<Listing['deal_type'], string> = {
  rent: 'аренда',
}

const serviceLabelsBySlug: Record<string, string> = {
  'currency-exchange': 'обмен валюты',
  'business-registration': 'регистрация бизнеса',
  'legal-support': 'юридическое сопровождение',
  'product-marketing': 'маркетинг продукта',
}

const serviceLabelsByTitle: Record<string, string> = {
  货币兑换: 'обмен валюты',
  企业注册: 'регистрация бизнеса',
  法律支持: 'юридическое сопровождение',
  产品营销: 'маркетинг продукта',
}

function formatLeadDate(date: Date) {
  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'Asia/Yekaterinburg',
  }).format(date)
}

async function getListingSourceName(sourceId: string) {
  const { data, error } = await supabaseServer
    .from('listings')
    .select('property_type, deal_type')
    .eq('id', sourceId)
    .single<Pick<Listing, 'property_type' | 'deal_type'>>()

  if (error || !data) {
    return null
  }

  return `${dealTypeLabels[data.deal_type]} / ${propertyTypeLabels[data.property_type]}`
}

async function getServiceSourceName(sourceId: string) {
  const { data, error } = await supabaseServer
    .from('services')
    .select('slug, title')
    .eq('id', sourceId)
    .single<Pick<Service, 'slug' | 'title'>>()

  if (error || !data) {
    return null
  }

  return serviceLabelsBySlug[data.slug] || serviceLabelsByTitle[data.title] || data.title
}

async function sendTelegramLeadMessage(message: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!token || !chatId) {
    console.warn('Telegram env vars are missing, skip sending lead notification')
    return
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
    }),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Telegram API error: ${response.status} ${errorText}`)
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload
    const wechat = body.wechat?.trim()
    const name = body.name?.trim() || null

    if (!body.type || !body.sourceId || !wechat) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    if (wechat.length < 2) {
      return NextResponse.json(
        { error: 'Wechat is too short' },
        { status: 400 }
      )
    }

    const sourceName =
      body.type === 'listing'
        ? await getListingSourceName(body.sourceId)
        : await getServiceSourceName(body.sourceId)

    if (!sourceName) {
      return NextResponse.json(
        { error: 'Source not found' },
        { status: 404 }
      )
    }

    const { error } = await supabaseServer.from('leads').insert({
      type: body.type,
      source_id: body.sourceId,
      source_name: sourceName,
      wechat,
      name,
      phone: null,
      comment: null,
    })

    if (error) {
      console.error('Error saving lead:', error)
      return NextResponse.json(
        { error: 'Failed to save lead' },
        { status: 500 }
      )
    }

    const message = [
      'Новая заявка',
      `Источник: ${body.type === 'listing' ? 'Недвижимость' : 'Услуга'}`,
      `Тип: ${sourceName}`,
      `Имя: ${name || 'Не указано'}`,
      `WeChat: ${wechat}`,
      `Дата: ${formatLeadDate(new Date())}`,
    ].join('\n')

    try {
      await sendTelegramLeadMessage(message)
    } catch (telegramError) {
      console.error('Error sending Telegram lead message:', telegramError)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error handling lead request:', error)
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    )
  }
}
