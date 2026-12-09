
class CreateInvoicesTable1765300000000 {
  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TABLE "invoices" (
        "id" SERIAL PRIMARY KEY,
        "file_name" VARCHAR(255) NOT NULL,
        "file_url" TEXT NOT NULL,
        "file_size" INTEGER NOT NULL,
        "file_type" VARCHAR(100),
        "mimetype" VARCHAR(100) NOT NULL,
        "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updated_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);
  }

  async down(queryRunner) {
    await queryRunner.query(`
      DROP TABLE "invoices";
    `);
  }
}

module.exports = {
  CreateInvoicesTable1765300000000,
};
