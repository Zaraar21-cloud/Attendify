# Attendify

If you’ve attended 48 of 60 classes, how many can you miss and still keep 75%? Four. Attendify works that out for your own numbers, then lets you try a different week.

![Attendify showing 77.42% after two planned absences on desktop and mobile](docs/preview.webp)

[Desktop](docs/desktop.webp) · [Mobile](docs/mobile.webp)

## Try the planner

1. Choose **Try an example** or enter your attended classes, total classes and target.
2. Move the slider to preview up to 20 absences. Two missed classes bring the example to 48 out of 62, or **77.42%**. Reset the slider to return to the current figure.
3. **Save attendance** stores the original counts and target in this browser. The preview never changes those counts.
4. In **Timetable**, load the demo or enter your own classes. Open **Simulator** to try individual days and see how long it might take to reach your target.

The planner uses whole classes and checks the target before rounding the displayed percentage. Attending one more class takes 3 out of 4 to exactly 80%.

## Run locally

Use Node.js 22.18 or newer and npm. The planner, timetable editor and demo work without a database.

~~~sh
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000). Run `node --test planner.test.mjs` to compare the calculator with a class-by-class count across 15,120 cases. Use `npm run lint` for code checks and `npm run build -- --webpack` for a production build.

## Optional services

- **Photo import** sends a PNG, JPEG or WebP file to `/api/ocr`. Crop out personal details first. The server runs [better_ocr.py](better_ocr.py) and removes the temporary image after processing. Install Python with `python -m pip install easyocr opencv-python-headless numpy` in the environment used by Next.js. EasyOCR may download model weights on first use. Review the parsed timetable before relying on it.
- **Shared timetables and holidays** use Supabase. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` for a project with `class_timetables` and `holidays` tables. Restrict writes with database policies.

## License

A Sreenidhi Ascend project. [MIT](LICENSE)
