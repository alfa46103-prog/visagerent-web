// Базовый набор прав сотрудников.
// В backend permissions хранятся как JSON,
// а в UI мы показываем их как чекбоксы.

export const WORKER_PERMISSION_OPTIONS = [
  { key: "is_admin", label: "Полный доступ" },

  { key: "can_view_products", label: "Просмотр товаров" },
  { key: "can_edit_products", label: "Редактирование товаров" },

  { key: "can_view_orders", label: "Просмотр заказов" },
  { key: "can_confirm_orders", label: "Подтверждение заказов" },
  { key: "can_cancel_orders", label: "Отмена заказов" },

  { key: "can_manage_stock", label: "Управление складом" },

  { key: "can_manage_staff", label: "Управление сотрудниками" },

  { key: "can_view_reports", label: "Просмотр отчётов" },
  { key: "can_view_finance", label: "Просмотр финансов" },

  { key: "can_send_notifications", label: "Отправка уведомлений" },

  { key: "can_view_purchases", label: "Просмотр закупок" },
  { key: "can_create_purchases", label: "Создание закупок" },

  { key: "can_view_clients", label: "Просмотр клиентов" },
] as const;