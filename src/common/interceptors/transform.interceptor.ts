import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface PaginatedResponse<T> {
  result: {
    data: T[];
    metadata: {
      page: number;
      perPage: number;
      total: number;
      hasNext: boolean;
      hasPrevious: boolean;
    };
  };
}

export interface SingleResponse<T> {
  result: {
    data: T;
  };
}

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, SingleResponse<T> | PaginatedResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<SingleResponse<T> | PaginatedResponse<T>> {
    return next.handle().pipe(
      map((data) => {
        const transformedData = this.transformIds(data);

        if (transformedData && typeof transformedData === 'object' && 'docs' in transformedData) {
          return {
            result: {
              data: transformedData.docs,
              metadata: {
                page: transformedData.page || 1,
                perPage: transformedData.limit || transformedData.docs.length,
                total: transformedData.total || transformedData.docs.length,
                hasNext: transformedData.hasNext || false,
                hasPrevious: transformedData.hasPrevious || false,
              },
            },
          };
        }

        if (Array.isArray(transformedData)) {
          return {
            result: {
              data: transformedData,
              metadata: {
                page: 1,
                perPage: transformedData.length,
                total: transformedData.length,
                hasNext: false,
                hasPrevious: false,
              },
            },
          };
        }

        // Single item response
        return {
          result: {
            data: transformedData,
          },
        };
      }),
    );
  }

  private transformIds(data: any): any {
    if (data === null || data === undefined) {
      return data;
    }

    if (data instanceof Date) {
      return data.toISOString();
    }

    if (Array.isArray(data)) {
      return data.map((item) => this.transformIds(item));
    }

    if (typeof data === 'object') {
      if (data.toJSON && typeof data.toJSON === 'function') {
        data = data.toJSON();
      }

      const transformed: any = {};

      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          if (key === '_id') {
            transformed.id = data[key].toString();
          } else if (key === '__v') {
            continue;
          } else {
            transformed[key] = this.transformIds(data[key]);
          }
        }
      }

      return transformed;
    }

    return data;
  }
}
