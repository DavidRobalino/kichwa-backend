import { Injectable } from '@nestjs/common';
import { Repository, SelectQueryBuilder } from 'typeorm';

export interface IPaginationResult<T> {
  items: T[];
  page: number;
  limit: number;
  totalCount: number;
}

interface IPaginateParams<T> {
  repository: Repository<T>;
  page: number;
  limit: number;
  sort?: string;
  order?: 'ASC' | 'DESC';
  searchParams?: Record<string, any>;
  /** query builder used the alias **'entity'** to refer the main entity. */
  customQueryCallback?: (queryBuilder: SelectQueryBuilder<T>) => void;
}

@Injectable()
export class QueryPaginatorService {
  async paginate<T>({
    repository,
    page = 1,
    limit = 10,
    searchParams,
    sort = 'id',
    order = 'ASC',
    customQueryCallback,
  }: IPaginateParams<T>): Promise<IPaginationResult<T>> {
    const skip = (page - 1) * limit;
    const query = repository.createQueryBuilder('entity');

    if (searchParams) {
      Object.keys(searchParams).forEach((key) => {
        const value = searchParams[key];
        if (value) {
          query.orWhere(`entity.${key} LIKE :${key}`, { [key]: `%${value}%` });
        }
      });
    }

    if (customQueryCallback) {
      customQueryCallback(query);
    }

    const [data, total] = await query
      .orderBy(`entity.${sort}`, order)
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { items: data, page, limit, totalCount: total };
  }
}
