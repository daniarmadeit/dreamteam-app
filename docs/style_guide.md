# Design System — MVP (Real Estate + Services)

---

## 1. Принцип

Минимальный дизайн-системный слой:

- только нужные токены
- консистентность
- mobile-first
- чистый интерфейс без визуального шума

---

# 2. Colors

## Primary

| Token | Hex |
|------|------|
| primary-300 | #4CA6FE |
| primary-400 | #1B8BFE |
| primary-500 | #015AB2 |

---

## Secondary (редко)

| Token | Hex |
|------|------|
| secondary-300 | #F17B2B |
| secondary-400 | #C2540A |

---

## Neutral (основа UI)

| Token | Hex |
|------|------|
| neutral-100 | #FFFFFF |
| neutral-200 | #F6F8FA |
| neutral-300 | #ECEFF3 |
| neutral-400 | #DFE1E7 |
| neutral-600 | #9CA6B8 |
| neutral-700 | #666D80 |
| neutral-900 | #161922 |

---

## Status

| Token | Hex |
|------|------|
| error-300 | #DF1C41 |
| warning-300 | #F2AE40 |

---

## Использование

- CTA → primary-400
- hover → primary-500
- фон → neutral-100
- карточки → neutral-100 + border neutral-300
- текст основной → neutral-900
- вторичный текст → neutral-700
- мета → neutral-600

---

# 3. Typography

## Используем только это

### Headings

| Token | Size | Weight |
|------|------|--------|
| h1 | 48px | 600–700 |
| h3 | 36px | 600 |
| h5 | 24px | 600 |

---

### Body

| Token | Size | Line-height |
|------|------|------------|
| text-lg | 18px | 160% |
| text-md | 16px | 160% |
| text-sm | 14px | 160% |
| text-xs | 12px | 160% |

---

### Weights

- 400 — regular  
- 500 — medium  
- 600 — semibold  
- 700 — только акценты (цена, CTA)

---

### Ограничения

- максимум 3 размера на экран
- не использовать < 12px
- не использовать лишние heading уровни

---

# 4. Spacing

## Tokens

| Token | Value |
|------|------|
| spacing-xs | 4px |
| spacing-sm | 8px |
| spacing-md | 12px |
| spacing-lg | 16px |
| spacing-xl | 24px |
| spacing-2xl | 32px |

---

## Использование

- page padding → 16px  
- card padding → 16px  
- между элементами → 8–12px  
- между блоками → 24px  
- между секциями → 32px  

---

## Правило

держим ритм:
> 16 / 24 / 32

---

# 5. Radius

## Tokens

| Token | Value |
|------|------|
| radius-sm | 8px |
| radius-md | 12px |
| radius-lg | 16px |
| radius-xl | 24px |
| radius-full | 9999px |

---

## Использование

- inputs / buttons → 12px  
- cards → 16px  
- modal → 24px  
- badges → full  

---

# 6. Shadow

## Tokens

| Token | Use |
|------|-----|
| shadow-sm | default |
| shadow-md | hover / modal |
| none | основной стиль |

---

## Использование

- карточки → border + optional shadow-sm  
- hover → shadow-md  
- модалки → shadow-md  

---

## Правило

> сначала border, потом shadow

---

# 7. Общие ограничения

Не использовать:

- сложные градиенты  
- heavy shadows  
- много цветов  
- дробную типографику  
- хаотичные отступы  

---

# 8. Ключевое правило

**UI должен помогать быстро принять решение (оставить заявку), а не отвлекать**