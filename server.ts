import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  console.log("Starting server.ts...");
  console.log("NODE_ENV:", process.env.NODE_ENV);
  console.log("PORT:", 3000);
  console.log("GEMINI_API_KEY present:", !!process.env.GEMINI_API_KEY);

  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for AI announcement generation
  app.post("/api/generate-announcement", async (req, res) => {
    console.log("Received POST request to /api/generate-announcement");
    console.log("Request body:", JSON.stringify(req.body));
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY is missing on server!");
        return res.status(400).json({ 
          error: "GEMINI_API_KEY belum dikonfigurasi di Pengaturan Aplikasi. Silakan masukkan kunci API Anda di menu Pengaturan." 
        });
      }

      const { target, deadline, content, schoolProfile } = req.body;

      if (!content) {
        return res.status(400).json({ error: "Isi pengumuman harus ditentukan." });
      }

      // Initialize Google GenAI client lazily
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const schoolName = schoolProfile?.schoolName || "Sekolah";
      const operatorName = schoolProfile?.operatorName || "Operator Sekolah";
      const npsn = schoolProfile?.npsn || "";

      const prompt = `Anda adalah asisten AI profesional untuk operator sekolah di Indonesia. 
Buat draf pengumuman resmi sekolah yang terstruktur rapi, santun, dan profesional dalam bahasa Indonesia.

Informasi Pengumuman:
- Satuan Pendidikan: ${schoolName}
- NPSN: ${npsn}
- Ditulis oleh Operator: ${operatorName}
- Tujuan/Target Pengumuman: ${target || "Semua Guru / Staf / Siswa"}
- Batas Waktu / Deadline: ${deadline || "Segera"}
- Isi/Poin Pokok Pengumuman: ${content}

Gunakan struktur formal Indonesia yang baik:
1. Pembuka formal dan ramah (misalnya salam, menyapa Bapak/Ibu atau Penerima pengumuman dengan sopan).
2. Isi pengumuman yang dijabarkan dalam poin-poin yang mudah dipahami (rapi, lugas, tidak bertele-tele).
3. Batas waktu (deadline) tindakan yang ditekankan secara jelas menggunakan penulisan tebal (misal: *Batas Waktu: ...*).
4. Catatan tambahan (jika relevan).
5. Penutup formal yang santun mengucapkan terima kasih.
6. Salam penutup, nama pengirim (${operatorName}), peran (Operator Sekolah), NPSN, dan nama sekolah (${schoolName}).

Format akhir draf ini harus cocok untuk dibagikan di grup komunikasi (seperti WhatsApp) menggunakan tanda bintang (*) untuk teks tebal dan garis bawah (_) untuk teks miring.

Contoh format WA:
*PENGUMUMAN PENTING: [JUDUL]*

Kepada Yth. Bapak/Ibu [Tujuan]
di *${schoolName}*

... (isi) ...

*Batas Waktu:* [Deadline]

Terima kasih atas kerja samanya.

Hormat kami,
*${operatorName}*
Operator Sekolah
_${schoolName}_

Tolong berikan HANYA teks pengumuman yang sudah rapi, tanpa ada teks penjelasan pembuka/penutup dari Anda di luar pengumuman tersebut.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      const generatedText = response.text || "";
      res.json({ text: generatedText.trim() });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({ error: error.message || "Gagal menghasilkan pengumuman menggunakan AI." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
