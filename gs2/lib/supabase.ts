
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qsgicwvgdylyponewqjp.supabase.co';
const supabaseKey = 'sb_publishable_XhgT8xrJpYD1bzg6RXP28Q_b_ILhD6P';

export const supabase = createClient(supabaseUrl, supabaseKey);
