import { hashPassword } from '../lib/auth.ts';

const password = process.argv[2];
if (!password) {
  process.stderr.write('Usage: pnpm hash-password <password>\n');
  process.exit(1);
}
process.stdout.write(`${await hashPassword(password)}\n`);
