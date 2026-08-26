# App

![Chat](./public/appscreenchat.png)
![Account page](./public/accountpage.png)
![Appearance page](./public/appearancepage.png)

## NextAuth.js with Google OAuth

- npm i next-auth@beta
- used https://generate-secret.vercel.app/ to create next auth secret key.

# Developer console

- on OAuth consent screen, publish the app so other users can log in.

Change these urls when app is deployed on some domain:

- Authorized JavaScript origins: http://localhost:3000
- Authorized redirect URIs: http://localhost:3000/api/auth/callback/google

# Supabase

- Added realtime updates
- on storage.objects crate RLS policies to allow anon users to upload to a storage bucket

# Backup

"C:\Program Files\PostgreSQL\18\bin\psql.exe" -d postgresql://postgres.wxjppthfvoytyswxczet:[PASSWORD]@aws-1-eu-west-1.pooler.supabase.com:5432/postgres -f "C:\Users\Josip\Downloads\db_cluster-11-02-2025@09-22-17.backup"

# Old project ID hehsvfkumoypagwlignj

# UNABLE_TO_VERIFY_LEAF_SIGNATURE

This is not a bad Google client ID, secret, or NextAuth config. Node on your machine cannot verify the TLS certificate for oauth2.googleapis.com (that is where Auth.js exchanges the OAuth code for tokens). accounts.google.com works; the token host does not.

The cert Node actually sees for oauth2.googleapis.com is:

Subject: upload.video.google.com
Issuer: Avast Web/Mail Shield Root
Avast HTTPS scanning is intercepting that host. Google’s real cert never reaches Node, so you get UNABLE_TO_VERIFY_LEAF_SIGNATURE. Env vars never enter that request.

I pointed the dev/start scripts at Avast’s local CA (C:\ProgramData\Avast Software\Avast\wscert.pem) via NODE_EXTRA_CA_CERTS. That has to be set before Node starts (putting it in .env.local is too late). With that CA loaded, a fetch to oauth2.googleapis.com succeeds.

Restart the app (stop the current terminal, then npm run dev). Old next dev processes will not pick this up. After restart, sign in with Google again.

Longer-term, you can turn off Avast HTTPS/SSL scanning (Web Shield) or exclude Node, and then you would not need the extra CA. Do not ship NODE_TLS_REJECT_UNAUTHORIZED=0. Production (Vercel, etc.) will not have Avast in the path, so this local CA hook is only for your Windows machine.

Avast itself notes that disabling HTTPS scanning reduces protection against malware delivered through HTTPS, so there is a security tradeoff
