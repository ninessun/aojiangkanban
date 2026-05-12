import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://spb-tmu32hs2qdqwne1z.supabase.opentrust.net'
const supabaseKey = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiYW5vbiIsInJlZiI6InNwYi10bXUzMmhzMnFkcXduZTF6IiwiaXNzIjoic3VwYWJhc2UiLCJpYXQiOjE3Nzg0ODkzNDYsImV4cCI6MjA5NDA2NTM0Nn0.7upu2-xbI3u2UzPhjlTW2jdEzBnqxwmP5Dfru-qtVtg'

export const supabase = createClient(supabaseUrl, supabaseKey)