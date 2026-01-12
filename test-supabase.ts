// Test Supabase Connection
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

console.log('🔍 Testing Supabase Connection...')
console.log('URL:', supabaseUrl)
console.log('Anon Key:', supabaseAnonKey?.substring(0, 20) + '...')

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testConnection() {
    try {
        // Test 1: Check settings table
        const { data: settings, error: settingsError } = await supabase
            .from('settings')
            .select('*')
            .limit(5)

        if (settingsError) {
            console.error('❌ Settings Error:', settingsError.message)
        } else {
            console.log('✅ Settings Table:', settings?.length, 'rows')
        }

        // Test 2: Check properties table
        const { data: properties, error: propertiesError } = await supabase
            .from('properties')
            .select('*')
            .limit(5)

        if (propertiesError) {
            console.error('❌ Properties Error:', propertiesError.message)
        } else {
            console.log('✅ Properties Table:', properties?.length, 'rows')
        }

        console.log('\n🎉 Supabase Connection Test Complete!')
    } catch (err) {
        console.error('❌ Connection Failed:', err)
    }
}

testConnection()
