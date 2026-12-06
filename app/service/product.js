module.exports = (app) => {
  const moment = require('moment');
  const BaseService = require('@licheng99/lcel-framework').Service.Base(app);

  const formatRow = (row) => {
    if (!row) { return row; }
    return {
      product_id: row.product_id,
      product_name: row.product_name,
      price: Number(row.price),
      inventory: Number(row.inventory),
      create_time: moment(row.create_time).format('YYYY-MM-DD HH:mm:ss')
    };
  };

  return class ProductService extends BaseService {
    async create({ projKey, productName, price, inventory }) {
      const productId = `${projKey}_${Date.now()}`;
      const createTime = moment().format('YYYY-MM-DD HH:mm:ss');

      await app.database('t_product').insert({
        product_id: productId,
        proj_key: projKey,
        product_name: productName,
        price: price ?? 0,
        inventory: inventory ?? 0,
        create_time: createTime
      });

      return {
        product_id: productId,
        product_name: productName,
        price,
        inventory,
        create_time: createTime
      };
    }

    async update({ projKey, productId, productName, price, inventory }) {
      const updateObj = {
        product_name: productName,
        update_time: moment().format('YYYY-MM-DD HH:mm:ss')
      };
      if (price !== undefined && price !== null) { updateObj.price = price; }
      if (inventory !== undefined && inventory !== null) { updateObj.inventory = inventory; }

      return await app.database('t_product').where({
        product_id: productId,
        proj_key: projKey
      }).update(updateObj);
    }

    async remove({ projKey, productId }) {
      return await app.database('t_product').where({
        product_id: productId,
        proj_key: projKey
      }).del();
    }

    async get({ projKey, productId }) {
      const result = await app.database('t_product').select('*').where({
        product_id: productId,
        proj_key: projKey
      }).limit(1);

      return formatRow(result[0]);
    }

    async getList({ projKey, productName, page, size }) {
      const buildQuery = () => {
        let sql = app.database('t_product').where({ proj_key: projKey });
        if (productName && productName !== 'all') {
          sql = sql.andWhere({ product_name: productName });
        }
        return sql;
      };

      const countResult = await buildQuery().count({ total: 'product_id' });
      const total = Number(countResult[0].total);

      const list = await buildQuery()
        .select('*')
        .orderBy('create_time', 'desc')
        .limit(size)
        .offset((page - 1) * size);

      return { list: list.map(formatRow), total };
    }

    async getEnumList({ projKey }) {
      const result = await app.database('t_product')
        .distinct('product_name')
        .where({ proj_key: projKey })
        .orderBy('product_name', 'asc');

      return result.map(item => item.product_name);
    }
  }
}
