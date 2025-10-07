import { config } from 'dotenv';
config();

import '@/ai/flows/automated-alerting.ts';
import '@/ai/flows/occupancy-prediction';
import '@/ai/flows/intelligent-slot-recommendation';
import '@/ai/flows/lost-and-found-flow';
