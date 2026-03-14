// Публичная страница входа.
// Пользователь должен зайти в Telegram-бота магазина
// и отправить команду /login.

export default function LoginPage() {
  return (
    <main className="admin-shell flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-2xl rounded-[28px] border border-zinc-800 bg-[#111317]/90 p-8 shadow-2xl md:p-10">
        <div className="mb-8">
          <div className="mb-4 inline-flex rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
            VisageRENT Admin
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 md:text-5xl">
            Вход в веб-админку
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 md:text-base">
            Для входа открой Telegram-бота своего магазина и отправь команду
            <span className="mx-1 rounded-md bg-zinc-800 px-2 py-1 text-zinc-200">
              /login
            </span>
            . Бот пришлёт magic-ссылку для авторизации.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-800 bg-[#0c0d10] p-5">
            <div className="text-sm font-medium text-zinc-100">Как войти</div>
            <div className="mt-3 space-y-2 text-sm text-zinc-400">
              <p>1. Открой Telegram-бота магазина</p>
              <p>2. Отправь команду /login</p>
              <p>3. Перейди по magic-ссылке</p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-[#0c0d10] p-5">
            <div className="text-sm font-medium text-zinc-100">
              Для кого доступ
            </div>
            <div className="mt-3 space-y-2 text-sm text-zinc-400">
              <p>• владелец магазина</p>
              <p>• сотрудники магазина</p>
              <p>• супер-админ платформы</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}