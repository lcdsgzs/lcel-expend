module.exports = (app) => {
	const BaseController = require('@licheng99/lcel-framework').Controller.Base(app);
	return class BusinessController extends BaseController {
		async create(ctx) {
			const {
				product_name: productName,
				price,
				inventory
			} = ctx.request.body;

			const productItem = await app.service.product.create({
				projKey: ctx.projKey,
				productName,
				price,
				inventory
			});

			this.success(ctx, productItem);
		}

		async update(ctx) {
			const {
				product_id: productId,
				product_name: productName,
				price,
				inventory
			} = ctx.request.body;

			const affectedRows = await app.service.product.update({
				projKey: ctx.projKey,
				productId,
				productName,
				price,
				inventory
			});

			if (!affectedRows) {
				return this.fail(ctx, '商品不存在', 40400);
			}

			this.success(ctx, {
				product_id: productId,
				product_name: productName,
				price,
				inventory
			});
		}

		async remove(ctx) {
			const { product_id: productId } = ctx.request.body;

			const affectedRows = await app.service.product.remove({
				projKey: ctx.projKey,
				productId
			});

			if (!affectedRows) {
				return this.fail(ctx, '商品不存在', 40400);
			}

			this.success(ctx, { product_id: productId });
		}

		async get(ctx) {
			const { product_id: productId } = ctx.request.query;

			const productItem = await app.service.product.get({
				projKey: ctx.projKey,
				productId
			});

			this.success(ctx, productItem ?? {});
		}

		async getList(ctx) {
			const { product_name: productName, page, size } = ctx.request.query;

			const { list, total } = await app.service.product.getList({
				projKey: ctx.projKey,
				productName,
				page: Number(page) || 1,
				size: Number(size) || 10
			});

			this.success(ctx, list, {
				total,
				page,
				size
			});
		}

		async getProductEnumList(ctx) {
			const productNameList = await app.service.product.getEnumList({
				projKey: ctx.projKey
			});

			this.success(ctx, [{
				label: '全部',
				value: 'all'
			}, ...productNameList.map(productName => ({
				label: productName,
				value: productName
			}))]);
		}
	}
}
