// Типы для авторизации и текущей сессии.
// Здесь описываем то, что frontend ожидает от backend после verify.

export type UserType = "worker" | "super_admin" | "global" | null;

export type PermissionMap = Record<string, boolean>;

export type AuthUser = {
  id: number;
  full_name?: string | null;
  telegram_id?: number | null;
};

export type AuthOrg = {
  id: number;
  name: string;
};

export type VerifyAuthResponse = {
  access_token: string;
  token_type: string;

  // Тип пользователя:
  // worker — сотрудник / владелец магазина
  // super_admin — владелец платформы
  // global — покупатель (для веб-админки пока не нужен, но тип оставим)
  user_type?: UserType;

  // Профиль пользователя
  user?: AuthUser | null;

  // Организация, если вход связан с магазином
  org?: AuthOrg | null;

  // Карта прав сотрудника
  permissions?: PermissionMap;

  // Куда frontend должен редиректить пользователя после входа
  redirect_to?: string | null;
};