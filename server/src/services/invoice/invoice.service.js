
const AppDataSource = require('../../config/database');
const Invoice = require('../../entities/Invoice');

const createInvoice = async (file) => {
  try {
    const invoiceRepository = AppDataSource.getRepository(Invoice);

    const invoiceData = invoiceRepository.create({
      file_name: file.originalname,

      file_url: `uploads/invoice/${file.filename}`,

      file_size: file.size,

      file_type: 'pdf',

      mimetype: file.mimetype,
    });

    const savedInvoice = await invoiceRepository.save(invoiceData);

    return savedInvoice;

  } catch (error) {
    throw error;
  }
};

module.exports = {
  createInvoice,
};
