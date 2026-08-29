const { execSync } = require('child_process');

const env = {
  NEXT_PUBLIC_SUPABASE_URL: "https://cwyktjxyrfmxzauexbny.supabase.co",
  VITE_SUPABASE_URL: "https://cwyktjxyrfmxzauexbny.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3eWt0anh5cmZteHphdWV4Ym55Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU2ODgzMjUsImV4cCI6MjEwMTI2NDMyNX0.GlNRqgHDH6cFsL9d1ub27ayYsooQQx9eBTbOJpU59Fk",
  VITE_SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3eWt0anh5cmZteHphdWV4Ym55Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU2ODgzMjUsImV4cCI6MjEwMTI2NDMyNX0.GlNRqgHDH6cFsL9d1ub27ayYsooQQx9eBTbOJpU59Fk",
  SUPABASE_SERVICE_ROLE_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN3eWt0anh5cmZteHphdWV4Ym55Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4NTY4ODMyNSwiZXhwIjoyMTAxMjY0MzI1fQ.c9IoxctU8FXVCYZZTJVaYh-N0IjRc0XMOi3BIBvfQRo"
};

for (const [key, val] of Object.entries(env)) {
  console.log(`Setting ${key}...`);
  try {
    execSync(`npx vercel env rm ${key} production -y`, { stdio: 'ignore' });
  } catch (e) {}
  try {
    execSync(`npx vercel env rm ${key} preview -y`, { stdio: 'ignore' });
  } catch (e) {}
  try {
    execSync(`npx vercel env rm ${key} development -y`, { stdio: 'ignore' });
  } catch (e) {}
  
  try {
    execSync(`npx vercel env add ${key} production --value "${val}" --yes`, { stdio: 'pipe' });
    execSync(`npx vercel env add ${key} preview --value "${val}" --yes`, { stdio: 'pipe' });
    execSync(`npx vercel env add ${key} development --value "${val}" --yes`, { stdio: 'pipe' });
    console.log(`Success: ${key}`);
  } catch (e) {
    console.error(`Error setting ${key}`);
  }
}
