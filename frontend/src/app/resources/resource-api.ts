import {HttpClient, HttpParams} from '@angular/common/http';
import {inject, Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {
  CreateResourceRequest,
  DetailedResourceResponse,
  PageResponse,
  ResourceFilters,
  ResourceResponse,
} from './resource.models';

@Injectable({
  providedIn: 'root',
})
export class ResourceApi {
  private readonly http = inject(HttpClient);

  listResources(
    filters: ResourceFilters,
    page: number,
    size: number
  ): Observable<PageResponse<ResourceResponse>> {
    const params = this.buildParams(filters, page, size);
    return this.http.get<PageResponse<ResourceResponse>>('/api/resources', {
      params,
    });
  }

  listInactiveResources(
    filters: ResourceFilters,
    page: number,
    size: number
  ): Observable<PageResponse<ResourceResponse>> {
    const params = this.buildParams(filters, page, size);
    return this.http.get<PageResponse<ResourceResponse>>('/api/resources/inactive', {
      params,
    });
  }

  getResourceById(id: string): Observable<DetailedResourceResponse> {
    return this.http.get<DetailedResourceResponse>(`/api/resource/${id}`);
  }

  createResource(request: CreateResourceRequest): Observable<ResourceResponse> {
    return this.http.post<ResourceResponse>('/api/admin/resources', request);
  }

  updateResource(
    id: string,
    request: CreateResourceRequest
  ): Observable<ResourceResponse> {
    return this.http.put<ResourceResponse>(`/api/admin/resource/${id}`, request);
  }

  updateStatus(id: string, status: boolean): Observable<void> {
    return this.http.patch<void>(`/api/admin/resource/${id}/status`, { status });
  }

  private buildParams(
    filters: ResourceFilters,
    page: number,
    size: number
  ): HttpParams {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    if (filters.type !== 'ALL') {
      params = params.set('type', filters.type);
    }
    if (filters.name) {
      params = params.set('name', filters.name);
    }
    if (filters.location) {
      params = params.set('location', filters.location);
    }

    return params;
  }
}
