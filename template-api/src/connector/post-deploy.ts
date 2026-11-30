import 'dotenv/config';
import { reportFailure } from './script-failure';
import { createApiRoot } from '../client/create.client';
import { normaliseServiceUrl, saveServiceUrl } from './service-url';

async function run(): Promise<void> {
  try {
    const url = normaliseServiceUrl(process.env.CONNECT_SERVICE_URL);
    await saveServiceUrl(createApiRoot(), url);
    process.stdout.write(
      'Template API address saved for the Merchant Center.\n'
    );
  } catch (error) {
    reportFailure('Post-deploy', error);
  }
}

void run();
