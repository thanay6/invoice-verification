
const { EntitySchema } = require('typeorm');

const Invoice = new EntitySchema({
  name: 'Invoice',

  tableName: 'invoices',

  columns: {
    id: {
      type: 'int',
      primary: true,
      generated: true,
    },

    file_name: {
      type: 'varchar',
      length: 255,
      nullable: false,
    },

    file_url: {
      type: 'text',
      nullable: false,
    },

    file_size: {
      type: 'int',
      nullable: false,
    },

    file_type: {
      type: 'varchar',
      length: 100,
      nullable: true,
    },

    mimetype: {
      type: 'varchar',
      length: 100,
      nullable: false,
    },

    created_at: {
      type: 'timestamp',
      createDate: true,
      default: () => 'CURRENT_TIMESTAMP',
    },

    updated_at: {
      type: 'timestamp',
      updateDate: true,
      default: () => 'CURRENT_TIMESTAMP',
    },
  },
});

module.exports = Invoice;
