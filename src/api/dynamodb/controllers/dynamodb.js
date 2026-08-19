const dynamodbService = require("../services/dynamodb");

module.exports = {
  async create(ctx) {
    try {
      const result = await dynamodbService.create(ctx.request.body);
      ctx.body = result;
    } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
    }
  },

  async find(ctx) {
    try {
      const result = await dynamodbService.find();
      ctx.body = result;
    } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
    }
  },

  async update(ctx) {
    try {
      const result = await dynamodbService.update(
        ctx.params.id,
        ctx.request.body
      );
      ctx.body = result;
    } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
    }
  },

  async delete(ctx) {
    try {
      const result = await dynamodbService.delete(ctx.params.id);
      ctx.body = result;
    } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
    }
  },
};
