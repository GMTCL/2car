const knex = require("../../config/knex.config");
const table = "contracts";

// Get all contracts
const getAll = async () => {
    return await knex.knex(table).select('*').orderBy('uploaded_at', 'desc');
};

// Get contract by id
const getById = async (id) => {
    return await knex.knex(table).where('contract_id', id).first();
};

// Create contract
const create = async (file_name) => {
    const resp = await knex.knex(table).insert({ file_name, uploaded_at: knex.knex.fn.now() });
    const contract_id = Array.isArray(resp) ? resp[0] : resp;
    return { contract_id, file_name };
};

// Update contract
const update = async (id, file_name) => {
    const updated = await knex.knex(table)
        .where('contract_id', id)
        .update({ file_name, uploaded_at: knex.knex.fn.now() });
    if (!updated) throw new Error('Contract not found');
    return { contract_id: id, file_name };
};

// Delete contract (hard delete, ไม่มี is_deleted)
const remove = async (id) => {
    const deleted = await knex.knex(table).where('contract_id', id).del();
    if (!deleted) throw new Error('Contract not found');
    return { message: 'Contract deleted successfully' };
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    delete: remove
}; 