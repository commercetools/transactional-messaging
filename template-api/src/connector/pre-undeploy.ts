import 'dotenv/config';
import { reportFailure } from './script-failure';
import { createApiRoot } from '../client/create.client';
import { removeServiceUrl } from './service-url';

async function run(): Promise<void> {
  try {
    const removed = await removeServiceUrl(createApiRoot());
    process.stdout.write(
      removed ? 'Template API address removed.\n' : 'No address to remove.\n'
    );
  } catch (error) {
    reportFailure('Pre-undeploy', error);
  }
}

void run();
