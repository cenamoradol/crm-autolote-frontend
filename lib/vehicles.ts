import { apiFetch } from "@/lib/api";

/** Backend enums */
export type VehicleStatus = "AVAILABLE" | "RESERVED" | "SOLD" | "ARCHIVED";

/** UI/back compat payload name */
export type VehicleUpsertPayload = {
  branchId: string;
  brandId: string;
  modelId: string;
  vehicleTypeId?: string;

  title?: string;
  description?: string;
  year?: number;
  price?: string | number | null;
  mileage?: number;
  vin?: string;
  stockNumber?: string; // existe en prisma, backend aún no lo setea en service
  colorId?: string;
  transmission?: string;
  fuelType?: string;
  engineSize?: number;
  offerPrice?: string | number | null;
  clearancePrice?: string | number | null;
  plate?: string;

  purchasePrice?: string | number | null;
  repairCosts?: string | number | null;
  paperworkCosts?: string | number | null;
  otherCosts?: string | number | null;

  isPublished?: boolean;
  isClearance?: boolean;
  consignorId?: string;
  maxPublishDate?: string | null;
};

export type Brand = { id: string; name: string };
export type Model = { id: string; name: string; brandId?: string; brand?: Brand };
export type Branch = { id: string; name: string; address?: string | null; isPrimary?: boolean };

export type VehicleMedia = {
  id: string;
  kind: "IMAGE" | "VIDEO";
  url: string;
  isCover?: boolean;
  position?: number;
};

export type Vehicle = {
  id: string;
  storeId: string;
  branchId: string;
  publicId: string;

  status: VehicleStatus;
  isPublished: boolean;
  isClearance: boolean;
  whatsappClicks?: number;

  brandId: string;
  modelId: string;
  vehicleTypeId?: string | null;

  title?: string | null;
  description?: string | null;
  year?: number | null;
  price?: string | number | null; // Prisma Decimal suele venir como string
  mileage?: number | null;
  vin?: string | null;
  stockNumber?: string | null;
  color?: string | null;
  colorRef?: { id: string; name: string } | null;
  transmission?: string | null;
  fuelType?: string | null;
  engineSize?: number | null;
  offerPrice?: string | number | null;
  clearancePrice?: string | number | null;
  plate?: string | null;

  purchasePrice?: number | string | null;
  repairCosts?: number | string | null;
  paperworkCosts?: number | string | null;
  otherCosts?: number | string | null;

  createdAt?: string;
  updatedAt?: string;

  brand?: Brand;
  model?: Model;
  vehicleType?: { id: string; name: string };
  branch?: Branch;
  media?: VehicleMedia[];
  consignor?: { id: string; fullName: string; phone?: string; email?: string } | null;

  reservation?: any;
  createdBy?: { id: string; fullName: string | null; email: string } | null;
  sale?: { soldPrice?: string | number | null; status?: "COMPLETED" | "CANCELLED"; [key: string]: any } | null;
  soldPrice?: string | number | null;
  consignorId?: string | null;
  maxPublishDate?: string | null;
};

function buildQuery(params: Record<string, any>) {
  const s = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v === undefined || v === null || v === "") return;
    s.set(k, String(v));
  });
  const q = s.toString();
  return q ? `?${q}` : "";
}

/** LIST */
export async function listVehicles(opts?: { status?: VehicleStatus; published?: boolean; search?: string; clearance?: boolean; vehicleTypeId?: string }) {
  const q = buildQuery({
    status: opts?.status,
    published: typeof opts?.published === "boolean" ? String(opts.published) : undefined,
    search: opts?.search,
    clearance: typeof opts?.clearance === "boolean" ? String(opts.clearance) : undefined,
    vehicleTypeId: opts?.vehicleTypeId,
  });
  return apiFetch<Vehicle[]>(`/vehicles${q}`, { method: "GET" });
}

/** GET */
export async function getVehicle(id: string) {
  return apiFetch<Vehicle>(`/vehicles/${encodeURIComponent(id)}`, { method: "GET" });
}

/** CREATE */
export async function createVehicle(payload: VehicleUpsertPayload) {
  const body: any = {
    branchId: payload.branchId,
    brandId: payload.brandId,
    modelId: payload.modelId,
    vehicleTypeId: payload.vehicleTypeId ?? undefined,
    title: payload.title ?? undefined,
    description: payload.description ?? undefined,
    year: payload.year ?? undefined,
    price: payload.price ?? undefined,
    mileage: payload.mileage ?? undefined,
    vin: payload.vin ?? undefined,
    colorId: payload.colorId ?? undefined,
    transmission: payload.transmission ?? undefined,
    fuelType: payload.fuelType ?? undefined,
    engineSize: payload.engineSize ?? undefined,
    offerPrice: payload.offerPrice ?? undefined,
    clearancePrice: payload.clearancePrice ?? undefined,
    plate: payload.plate ?? undefined,
    purchasePrice: payload.purchasePrice ?? undefined,
    repairCosts: payload.repairCosts ?? undefined,
    paperworkCosts: payload.paperworkCosts ?? undefined,
    otherCosts: payload.otherCosts ?? undefined,
    isPublished: typeof payload.isPublished === "boolean" ? payload.isPublished : undefined,
    isClearance: typeof payload.isClearance === "boolean" ? payload.isClearance : undefined,
    consignorId: payload.consignorId ?? undefined,
    maxPublishDate: payload.maxPublishDate ?? undefined,
  };

  return apiFetch<Vehicle>(`/vehicles`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

/** UPDATE */
export async function updateVehicle(id: string, payload: Partial<VehicleUpsertPayload>) {
  const body: any = {
    branchId: payload.branchId ?? undefined,
    brandId: payload.brandId ?? undefined,
    modelId: payload.modelId ?? undefined,
    vehicleTypeId: payload.vehicleTypeId ?? undefined,
    title: payload.title ?? undefined,
    description: payload.description ?? undefined,
    year: payload.year ?? undefined,
    price: payload.price ?? undefined,
    mileage: payload.mileage ?? undefined,
    vin: payload.vin ?? undefined,
    colorId: payload.colorId ?? undefined,
    transmission: payload.transmission ?? undefined,
    fuelType: payload.fuelType ?? undefined,
    engineSize: payload.engineSize ?? undefined,
    offerPrice: payload.offerPrice ?? undefined,
    clearancePrice: payload.clearancePrice ?? undefined,
    plate: payload.plate ?? undefined,
    purchasePrice: payload.purchasePrice ?? undefined,
    repairCosts: payload.repairCosts ?? undefined,
    paperworkCosts: payload.paperworkCosts ?? undefined,
    otherCosts: payload.otherCosts ?? undefined,
    isPublished: typeof payload.isPublished === "boolean" ? payload.isPublished : undefined,
    isClearance: typeof payload.isClearance === "boolean" ? payload.isClearance : undefined,
    consignorId: payload.consignorId ?? undefined,
    maxPublishDate: payload.maxPublishDate ?? undefined,
  };

  return apiFetch<Vehicle>(`/vehicles/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
}


/**
 * DELETE en backend = ARCHIVE (status=ARCHIVED)
 * Dejamos deleteVehicle + archiveVehicle como alias.
 */
export async function deleteVehicle(id: string) {
  return apiFetch<Vehicle>(`/vehicles/${encodeURIComponent(id)}`, { method: "DELETE" });
}
export async function archiveVehicle(id: string) {
  return deleteVehicle(id);
}

/** Desarchivar: devuelve el vehículo al inventario activo conservando sus datos y fotos. */
export async function unarchiveVehicle(id: string) {
  return apiFetch<Vehicle>(`/vehicles/${encodeURIComponent(id)}/unarchive`, {
    method: "PATCH",
  });
}

/** Publish/unpublish */
export async function setVehiclePublish(id: string, isPublished: boolean) {
  return apiFetch<Vehicle>(`/vehicles/${encodeURIComponent(id)}/publish`, {
    method: "PATCH",
    body: JSON.stringify({ isPublished }),
  });
}
// alias con el nombre que tu page.tsx está importando:
export async function setVehiclePublished(id: string, isPublished: boolean) {
  return setVehiclePublish(id, isPublished);
}

/** Quick sale - marca el vehículo como SOLD con datos mínimos (precio obligatorio) */
export type QuickSalePayload = {
  soldPrice: number;
  customerId?: string;
  leadId?: string;
  notes?: string;
};

export type QuickSaleResult = {
  id: string;
  storeId: string;
  vehicleId: string;
  soldByUserId: string;
  createdByUserId?: string | null;
  customerId?: string | null;
  leadId?: string | null;
  soldAt: string;
  soldPrice?: string | null;
  notes?: string | null;
  source: "NORMAL" | "QUICK";
  [key: string]: any;
};

export async function quickSellVehicle(vehicleId: string, payload: QuickSalePayload) {
  return apiFetch<QuickSaleResult>(
    `/vehicles/${encodeURIComponent(vehicleId)}/quick-sale`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );
}
