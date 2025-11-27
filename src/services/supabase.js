
import { createClient } from '@supabase/supabase-js'
export const supabaseUrl = 'https://hloylunlvqbobszvqsrt.supabase.co'
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhsb3lsdW5sdnFib2JzenZxc3J0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2MzQ5MDUsImV4cCI6MjA3OTIxMDkwNX0.nCwqv7yK4AaXno6bh3Ou273fLGVWT1epR6TAIT4s9UM";
const supabase = createClient(supabaseUrl, supabaseKey);


export default supabase;
