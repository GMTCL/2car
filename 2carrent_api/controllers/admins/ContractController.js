const ContractModel = require('../../models/admins/ContractModel');

exports.getAll = async (req, res) => {
    try {
        const contracts = await ContractModel.getAll();
        res.json({ status: true, data: contracts });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const contract = await ContractModel.getById(req.params.id);
        if (!contract) return res.status(404).json({ status: false, message: 'Not found' });
        res.json({ status: true, data: contract });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

exports.create = async (req, res) => {
    try {
        // รองรับทั้ง multipart (req.file) และ json (req.body.file_name)
        let file_name = req.body.file_name;
        if (req.file) file_name = req.file.filename;
        if (!file_name) return res.status(400).json({ status: false, message: 'file_name is required' });
        const contract = await ContractModel.create(file_name);
        res.status(201).json({ status: true, data: contract });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

exports.update = async (req, res) => {
    try {
        let file_name = req.body.file_name;
        if (req.file) file_name = req.file.filename;
        if (!file_name) return res.status(400).json({ status: false, message: 'file_name is required' });
        await ContractModel.update(req.params.id, file_name);
        res.json({ status: true });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

exports.delete = async (req, res) => {
    try {
        await ContractModel.delete(req.params.id);
        res.json({ status: true });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
}; 