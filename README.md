# NOVA Life OS — wellness module starter

A mobile-first, installable-web-app-ready Life OS module with local-first profile, BMI screening calculation, wellbeing check-ins, meal idea starter, food photo capture/preview and food journal, bodyweight/dumbbell workouts, reflection prompts, and daily habits.

## What works now
- Responsive dashboard and compartmentalized Health, Nutrition, Training, Mind and Goals screens.
- Weight in pounds and height in feet/inches input. BMI is calculated as a basic adult screening measure only.
- Food photo capture/selection and local preview; meal descriptions and optional manually entered calorie values can be logged.
- Three starter workouts using bodyweight and dumbbells, with suggested sets/reps.
- Daily habits, water check-ins, wellbeing sliders and private reflection notes.
- Browser-local storage. No account sync or server upload is performed.

## Important boundaries
- Food-photo calorie and nutrition analysis is **not connected** in this starter. A photo cannot reliably reveal ingredients, cooking fats, portion weight or recipe details. The UI deliberately does not fabricate estimates. A secure server-side vision endpoint must be configured to provide AI estimates, with user confirmation and uncertainty ranges.
- BMI is a rough adult screening tool, not a diagnosis or a full health assessment. It is not suitable for children/teens and has limitations for muscular people, pregnancy and many other contexts.
- Workouts are general examples, not individualized medical or rehabilitation advice. Start comfortably, adapt to ability, and seek qualified guidance for medical conditions, pain or injury.
- This is supportive wellness software, not a clinician, therapist or crisis service.
- Sensitive profile and reflection data is stored in this browser's localStorage. It is not encrypted, does not sync, and can be lost when browser data is cleared. Do not use on a shared device for private notes.

## Add to the existing NOVA project
1. Copy this folder into the existing repository as `life-os/`.
2. Add a navigation link in the main NOVA sidebar pointing to `life-os/index.html` (or merge the Life OS navigation/view into the existing shell).
3. Deploy through the same hosting setup as the rest of NOVA.
4. Test on iPhone Safari and add the site to the Home Screen if desired.

This package is a standalone module because the prior full NOVA source ZIP was not available in the current build workspace. It does not overwrite or replace the rest of NOVA.

## Secure AI food-photo analysis — next stage
Use a server-side endpoint (Cloudflare Worker or Supabase Edge Function). Keep the provider API key in server secrets only; never put it in browser JavaScript, HTML, GitHub, or a public `.env` file. The endpoint should accept an uploaded image, return candidate foods with estimated portion ranges and calorie/macronutrient ranges, state uncertainty, and require the user to confirm/edit before saving. Avoid sending images to a provider without clear user consent. Add authentication, upload-size limits, rate limiting, deletion controls and a privacy notice before production.

## Next stages
- Authenticated multi-device sync and encrypted server storage.
- AI photo analysis with explicit consent and editable portion estimates.
- Personal meal plans after collecting dietary restrictions, preferences, budget and cooking time.
- Workout progression and exercise substitutions after understanding experience, available days and any movement limitations.
- Optional health-data integrations with explicit user authorization.

## Apple Watch / Apple Health data

The Health HQ now includes a local Apple Health export importer and activity charts. It can read the `export.xml` file produced by Apple Health and summarize supported records such as step count, active energy, heart rate, resting heart rate, walking/running distance, body mass, sleep and workouts. The import is processed in the browser and the derived summaries are stored in the same browser-local NOVA data store.

### Import steps on iPhone
1. Open the **Health** app.
2. Tap your profile picture, then choose **Export All Health Data**.
3. Wait for the export to finish and save/share the resulting ZIP to the Files app.
4. In Files, extract the ZIP and locate `apple_health_export/export.xml` (folder naming can vary).
5. Open NOVA Life OS in Safari, go to **Health HQ → Activity & health trends**, and choose **Import Apple Health export.xml**.
6. Select the XML file. NOVA will create daily charts and a recent workout log.

### Direct Apple Watch syncing limitation
A web app/PWA running in Safari cannot directly access Apple Watch or Apple Health's HealthKit database. This importer is a user-initiated file import, not automatic live sync. True automatic/background syncing requires a native iOS companion app with Apple's HealthKit capability, explicit per-data-type user authorization, an Apple Developer account/team and a secure authenticated sync endpoint. HealthKit permissions must be requested separately for each data type; users can revoke them in iOS settings. Do not imply that the import is live or continuous.

### Privacy
The XML is read locally in the browser; the original file is not uploaded. Only parsed daily summaries and workout summaries are saved in local browser storage. This is still sensitive health information and localStorage is not encrypted. Avoid shared devices. A production native companion should minimize data collection, use encrypted transport and protected server storage, support deletion/export, and never send health data to AI services without explicit informed consent.
