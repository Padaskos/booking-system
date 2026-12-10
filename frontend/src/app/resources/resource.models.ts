export type ResourceType = 'ROOM' | 'LAPTOP' | 'CAMERA' | 'CAR';
export type ResourceStatusFilter = 'ACTIVE' | 'INACTIVE';

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface ResourceResponse {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  type: ResourceType;
}

export interface DetailedResourceResponse {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  type: ResourceType;
  isActive: boolean;
  creationTimestamp: string;
  updatedTimestamp: string;
}

export interface CreateResourceRequest {
  name: string;
  description: string | null;
  location: string | null;
  type: ResourceType;
}

export interface UpdateStatusRequest {
  status: boolean;
}

export interface ResourceSummary {
  id: string;
  name: string;
  description: string;
  location: string;
  type: ResourceType;
  active: boolean;
}

export interface ResourceFilters {
  type: ResourceType | 'ALL';
  name: string;
  location: string;
  status: ResourceStatusFilter;
}

export interface ResourcePageState {
  page: number;
  totalPages: number;
}
