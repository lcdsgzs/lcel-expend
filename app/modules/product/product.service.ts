import { Injectable } from '@nestjs/common';
import { DatabaseProvider } from '@licheng99/lcel-framework/nest';
import moment from 'moment';

@Injectable()
export class ProductService {
  constructor(private readonly databaseProvider: DatabaseProvider) {}

  private get db() {
    return this.databaseProvider.db;
  }

  private formatRow(row: any) {
    if (!row) {
      return row;
    }
    return {
      product_id: row.product_id,
      product_name: row.product_name,
      price: Number(row.price),
      inventory: Number(row.inventory),
      create_time: moment(row.create_time).format('YYYY-MM-DD HH:mm:ss'),
    };
  }

  async create(
    projKey: string,
    {
      product_name: productName,
      price,
      inventory,
    }: {
      product_name: string;
      price?: number;
      inventory?: number;
    },
  ) {
    const productId = `${projKey}_${Date.now()}`;
    const createTime = moment().format('YYYY-MM-DD HH:mm:ss');

    await this.db!('t_product').insert({
      product_id: productId,
      proj_key: projKey,
      product_name: productName,
      price: price ?? 0,
      inventory: inventory ?? 0,
      create_time: createTime,
    });

    return {
      product_id: productId,
      product_name: productName,
      price,
      inventory,
      create_time: createTime,
    };
  }

  async update(
    projKey: string,
    {
      product_id: productId,
      product_name: productName,
      price,
      inventory,
    }: {
      product_id: string;
      product_name: string;
      price?: number;
      inventory?: number;
    },
  ) {
    const updateObj: Record<string, unknown> = {
      product_name: productName,
      update_time: moment().format('YYYY-MM-DD HH:mm:ss'),
    };
    if (price !== undefined && price !== null) {
      updateObj.price = price;
    }
    if (inventory !== undefined && inventory !== null) {
      updateObj.inventory = inventory;
    }

    return await this.db!('t_product')
      .where({
        product_id: productId,
        proj_key: projKey,
      })
      .update(updateObj);
  }

  async remove(projKey: string, productId: string) {
    return await this.db!('t_product')
      .where({
        product_id: productId,
        proj_key: projKey,
      })
      .del();
  }

  async get(projKey: string, productId: string) {
    const result = await this.db!('t_product')
      .select('*')
      .where({
        product_id: productId,
        proj_key: projKey,
      })
      .limit(1);

    return this.formatRow(result[0]);
  }

  async getList(
    projKey: string,
    {
      product_name: productName,
      page,
      size,
    }: {
      product_name?: string;
      page: string;
      size: string;
    },
  ) {
    const pageNum = Number(page) || 1;
    const sizeNum = Number(size) || 10;

    const buildQuery = () => {
      let sql = this.db!('t_product').where({ proj_key: projKey });
      if (productName && productName !== 'all') {
        sql = sql.andWhere({ product_name: productName });
      }
      return sql;
    };

    const countResult = await buildQuery().count({ total: 'product_id' });
    const total = Number((countResult[0] as { total: string | number }).total);

    const list = await buildQuery()
      .select('*')
      .orderBy('create_time', 'desc')
      .limit(sizeNum)
      .offset((pageNum - 1) * sizeNum);

    return {
      list: list.map((item: any) => this.formatRow(item)),
      total,
      page,
      size,
    };
  }

  async getProductEnumList(projKey: string) {
    const result = await this.db!('t_product')
      .distinct('product_name')
      .where({ proj_key: projKey })
      .orderBy('product_name', 'asc');

    return result.map((item: any) => item.product_name);
  }
}
