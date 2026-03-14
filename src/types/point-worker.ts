// Типы для привязки сотрудников к точкам.

export type PointWorker = {
  id: number;
  point_id: number;
  worker_id: number;
  is_primary: boolean;
  created_at?: string;
};

export type CreatePointWorkerPayload = {
  worker_id: number;
  is_primary: boolean;
};