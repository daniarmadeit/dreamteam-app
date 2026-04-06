import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-neutral-200 border-t border-neutral-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {/* О нас */}
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">关于我们</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-neutral-700 hover:text-neutral-900">
                  公司简介
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-sm text-neutral-700 hover:text-neutral-900">
                  团队介绍
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-neutral-700 hover:text-neutral-900">
                  联系我们
                </Link>
              </li>
            </ul>
          </div>

          {/* Услуги */}
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">服务</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services" className="text-sm text-neutral-700 hover:text-neutral-900">
                  全部服务
                </Link>
              </li>
              <li>
                <Link href="/services/currency-exchange" className="text-sm text-neutral-700 hover:text-neutral-900">
                  货币兑换
                </Link>
              </li>
              <li>
                <Link href="/services/business-registration" className="text-sm text-neutral-700 hover:text-neutral-900">
                  企业注册
                </Link>
              </li>
            </ul>
          </div>

          {/* Поддержка */}
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">支持</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-sm text-neutral-700 hover:text-neutral-900">
                  帮助中心
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-neutral-700 hover:text-neutral-900">
                  常见问题
                </Link>
              </li>
            </ul>
          </div>

          {/* Правовая информация */}
          <div>
            <h3 className="font-semibold text-neutral-900 mb-3">法律信息</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-sm text-neutral-700 hover:text-neutral-900">
                  隐私政策
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-neutral-700 hover:text-neutral-900">
                  使用条款
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-300 text-center">
          <p className="text-sm text-neutral-600">
            © 2026 房地产目录. 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  )
}
