import React, { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import {
  Upload,
  Download,
  Copy,
  Check,
  ArrowUp,
  ArrowDown,
  Trash2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PROMPTS, PROMPT_CATEGORIES } from '../data/freeToolsAndPrompts';

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve({ img, dataUrl: reader.result });
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

async function compressToTargetKB(img, width, height, minKB, maxKB) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  let low = 0.08;
  let high = 0.96;
  let bestBlob = await canvasToBlob(canvas, 'image/jpeg', 0.85);

  for (let i = 0; i < 9; i++) {
    const mid = (low + high) / 2;
    const blob = await canvasToBlob(canvas, 'image/jpeg', mid);
    if (!blob) break;
    const kb = blob.size / 1024;
    bestBlob = blob;
    if (kb >= minKB && kb <= maxKB) {
      break;
    }
    if (kb > maxKB) {
      high = mid;
    } else {
      low = mid;
    }
  }
  return bestBlob;
}

function TrustLine() {
  return (
    <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0E9F6E]/10 border-2 border-[#0E9F6E] text-xs font-extrabold text-[#0F172A]">
      <ShieldCheck className="w-4 h-4 text-[#0E9F6E] shrink-0" />
      <span>Tumhari file browser se bahar nahi jati — 100% offline processing.</span>
    </div>
  );
}

/* 1 & 2. Photo Resizer & Signature Resizer */
function FormResizerTool({ mode }) {
  const isSig = mode === 'signature-resizer';
  const presets = isSig
    ? [
        { id: 'sig-ssc', label: 'SSC / Exam (10–20 KB)', w: 280, h: 120, minKB: 10, maxKB: 20 },
        { id: 'sig-upsc', label: 'UPSC / Bank (15–30 KB)', w: 300, h: 140, minKB: 15, maxKB: 30 },
        { id: 'custom', label: 'Custom Size', w: 280, h: 120, minKB: 10, maxKB: 25 },
      ]
    : [
        { id: 'ssc', label: 'SSC Form (20–50 KB)', w: 200, h: 230, minKB: 20, maxKB: 50 },
        { id: 'passport', label: 'Passport (30–80 KB)', w: 413, h: 531, minKB: 30, maxKB: 80 },
        { id: 'custom', label: 'Custom Size', w: 300, h: 350, minKB: 20, maxKB: 60 },
      ];

  const [presetId, setPresetId] = useState(presets[0].id);
  const [width, setWidth] = useState(presets[0].w);
  const [height, setHeight] = useState(presets[0].h);
  const [targetKB, setTargetKB] = useState(presets[0].maxKB);
  const [minKB, setMinKB] = useState(presets[0].minKB);
  const [origFile, setOrigFile] = useState(null);
  const [origImg, setOrigImg] = useState(null);
  const [resultUrl, setResultUrl] = useState('');
  const [resultBytes, setResultBytes] = useState(0);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);

  const applyPreset = (p) => {
    setPresetId(p.id);
    setWidth(p.w);
    setHeight(p.h);
    setMinKB(p.minKB);
    setTargetKB(p.maxKB);
  };

  const handleFile = async (file) => {
    if (!file) return;
    setOrigFile(file);
    const { img } = await loadImageFile(file);
    setOrigImg(img);
    await runResize(img, width, height, minKB, targetKB);
  };

  const runResize = async (imgObj = origImg, w = width, h = height, mn = minKB, mx = targetKB) => {
    if (!imgObj) return;
    setBusy(true);
    const blob = await compressToTargetKB(imgObj, Number(w) || 200, Number(h) || 230, Number(mn) || 10, Number(mx) || 50);
    if (blob) {
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      setResultUrl(URL.createObjectURL(blob));
      setResultBytes(blob.size);
    }
    setBusy(false);
  };

  return (
    <div className="space-y-4">
      <TrustLine />

      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p)}
            className={`px-3.5 py-2 rounded-full border-2 border-[#0F172A] text-xs font-extrabold cursor-pointer transition ${
              presetId === p.id ? 'bg-[#FFB800] text-[#0F172A]' : 'bg-white text-[#0F172A] hover:bg-[#FFF9EF]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <label className="block text-xs font-bold">
          Width (px)
          <input
            type="number"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-[#0F172A] bg-white font-bold text-sm"
          />
        </label>
        <label className="block text-xs font-bold">
          Height (px)
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-[#0F172A] bg-white font-bold text-sm"
          />
        </label>
        <label className="block text-xs font-bold">
          Max KB
          <input
            type="number"
            value={targetKB}
            onChange={(e) => setTargetKB(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-[#0F172A] bg-white font-bold text-sm"
          />
        </label>
      </div>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-[#0F172A] rounded-2xl bg-[#FFF9EF] p-6 text-center cursor-pointer hover:bg-[#FFB800]/15 transition"
      >
        <Upload className="w-7 h-7 mx-auto mb-2 text-[#0F172A]" />
        <p className="font-extrabold text-sm text-[#0F172A]">
          {origFile ? origFile.name : isSig ? 'Signature image upload karein (Tap or Drop)' : 'Photo upload karein (Tap or Drop)'}
        </p>
        <p className="text-xs text-[#0F172A]/65 mt-1">JPG, PNG, WebP supported</p>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>

      {origImg && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => runResize()}
            disabled={busy}
            className="ink-btn w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#0F172A] text-[#FFB800] font-extrabold text-sm cursor-pointer"
          >
            {busy ? 'Resizing...' : 'Apply New Size & Compress'}
          </button>

          {resultUrl && (
            <div className="p-4 rounded-2xl bg-white border-2 border-[#0F172A] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={resultUrl}
                  alt="Resized output preview"
                  className="w-20 h-20 object-contain rounded-xl border-2 border-[#0F172A] bg-[#FFF9EF]"
                />
                <div className="text-xs sm:text-sm space-y-1">
                  <div className="font-bold text-[#0F172A]/70">
                    Before: <span className="text-[#0F172A]">{formatKB(origFile.size)}</span>
                  </div>
                  <div className="font-extrabold text-[#0E9F6E]">
                    After: {formatKB(resultBytes)} ({width}×{height} px JPG)
                  </div>
                </div>
              </div>

              <a
                href={resultUrl}
                download={isSig ? 'signature-resized.jpg' : 'photo-resized.jpg'}
                className="ink-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FFB800] text-[#0F172A] font-extrabold text-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download JPG</span>
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* 3. Image Compressor */
function ImageCompressorTool() {
  const [quality, setQuality] = useState(72);
  const [origFile, setOrigFile] = useState(null);
  const [origImg, setOrigImg] = useState(null);
  const [outUrl, setOutUrl] = useState('');
  const [outBytes, setOutBytes] = useState(0);
  const fileRef = useRef(null);

  const compressWithQuality = async (imgObj, q) => {
    if (!imgObj) return;
    const canvas = document.createElement('canvas');
    canvas.width = imgObj.naturalWidth;
    canvas.height = imgObj.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imgObj, 0, 0);
    const blob = await canvasToBlob(canvas, 'image/jpeg', q / 100);
    if (blob) {
      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutUrl(URL.createObjectURL(blob));
      setOutBytes(blob.size);
    }
  };

  const handleFile = async (file) => {
    if (!file) return;
    setOrigFile(file);
    const { img } = await loadImageFile(file);
    setOrigImg(img);
    await compressWithQuality(img, quality);
  };

  return (
    <div className="space-y-4">
      <TrustLine />

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFile(e.dataTransfer.files?.[0]);
        }}
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-[#0F172A] rounded-2xl bg-[#FFF9EF] p-6 text-center cursor-pointer hover:bg-[#FFB800]/15 transition"
      >
        <Upload className="w-7 h-7 mx-auto mb-2 text-[#0F172A]" />
        <p className="font-extrabold text-sm">
          {origFile ? origFile.name : 'Compress karne ke liye image chunein'}
        </p>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>

      <div>
        <div className="flex justify-between text-xs font-extrabold mb-1">
          <span>JPEG Quality</span>
          <span>{quality}%</span>
        </div>
        <input
          type="range"
          min="10"
          max="95"
          value={quality}
          onChange={(e) => {
            const q = Number(e.target.value);
            setQuality(q);
            if (origImg) compressWithQuality(origImg, q);
          }}
          className="w-full accent-[#FFB800]"
        />
      </div>

      {outUrl && (
        <div className="p-4 rounded-2xl bg-white border-2 border-[#0F172A] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={outUrl}
              alt="Compressed preview"
              className="w-20 h-20 object-cover rounded-xl border-2 border-[#0F172A]"
            />
            <div className="text-xs sm:text-sm space-y-1">
              <div className="font-bold text-[#0F172A]/70">Original: {formatKB(origFile.size)}</div>
              <div className="font-extrabold text-[#0E9F6E]">Compressed: {formatKB(outBytes)}</div>
            </div>
          </div>
          <a
            href={outUrl}
            download="compressed-freetvtags.jpg"
            className="ink-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FFB800] text-[#0F172A] font-extrabold text-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download JPG</span>
          </a>
        </div>
      )}
    </div>
  );
}

/* 4. Image to PDF */
function ImageToPdfTool() {
  const [items, setItems] = useState([]);
  const [building, setBuilding] = useState(false);
  const fileRef = useRef(null);

  const handleFiles = async (files) => {
    const arr = Array.from(files || []);
    const loaded = [];
    for (const f of arr) {
      const { img, dataUrl } = await loadImageFile(f);
      loaded.push({
        id: `${Date.now()}-${Math.random()}`,
        name: f.name,
        dataUrl,
        w: img.naturalWidth,
        h: img.naturalHeight,
      });
    }
    setItems((prev) => [...prev, ...loaded]);
  };

  const move = (idx, dir) => {
    const next = [...items];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setItems(next);
  };

  const generatePdf = async () => {
    if (items.length === 0) return;
    setBuilding(true);
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const margin = 10;

    items.forEach((it, idx) => {
      if (idx > 0) pdf.addPage();
      const maxW = pageW - margin * 2;
      const maxH = pageH - margin * 2;
      const ratio = Math.min(maxW / it.w, maxH / it.h);
      const drawW = it.w * ratio;
      const drawH = it.h * ratio;
      const x = (pageW - drawW) / 2;
      const y = (pageH - drawH) / 2;
      pdf.addImage(it.dataUrl, 'JPEG', x, y, drawW, drawH);
    });

    pdf.save('freetvtags-images.pdf');
    setBuilding(false);
  };

  return (
    <div className="space-y-4">
      <TrustLine />

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-[#0F172A] rounded-2xl bg-[#FFF9EF] p-6 text-center cursor-pointer hover:bg-[#FFB800]/15 transition"
      >
        <Upload className="w-7 h-7 mx-auto mb-2 text-[#0F172A]" />
        <p className="font-extrabold text-sm">Multiple images select karein (Tap or Drop)</p>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {items.length > 0 && (
        <div className="space-y-2">
          {items.map((it, idx) => (
            <div
              key={it.id}
              className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white border-2 border-[#0F172A]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 h-6 rounded-full bg-[#0F172A] text-[#FFB800] text-xs font-extrabold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <img src={it.dataUrl} alt={it.name} className="w-10 h-10 object-cover rounded-lg border border-[#0F172A]" />
                <span className="text-xs font-bold truncate">{it.name}</span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  aria-label="Move up"
                  className="p-1.5 rounded-lg border border-[#0F172A] hover:bg-[#FFF9EF] cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  aria-label="Move down"
                  className="p-1.5 rounded-lg border border-[#0F172A] hover:bg-[#FFF9EF] cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setItems(items.filter((x) => x.id !== it.id))}
                  aria-label="Remove image"
                  className="p-1.5 rounded-lg border border-[#0F172A] text-[#E02424] hover:bg-[#E02424]/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={generatePdf}
            disabled={building}
            className="ink-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FFB800] text-[#0F172A] font-extrabold text-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{building ? 'Creating PDF...' : `Merge ${items.length} Image(s) & Download PDF`}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* 5. Resume Builder */
function ResumeBuilderTool() {
  const [form, setForm] = useState({
    name: 'Aarav Verma',
    contact: 'aarav.verma@email.com · +91 98765 43210 · Lucknow, UP',
    summary:
      'B.Tech CSE fresher with strong foundation in React, JavaScript, and SQL. Built 2 responsive web apps and looking for an entry-level frontend or QA role.',
    education: 'B.Tech in Computer Science — AKTU (2022–2026) · 8.1 CGPA',
    skills: 'React, Tailwind CSS, JavaScript, Python, Git, Canva, Excel',
    experience:
      'Web Intern (Remote) — Built landing pages, fixed mobile responsiveness, and improved page load speed.',
    projects:
      'Student Task Tracker — React + localStorage app for daily study goals and exam countdowns.',
  });

  const downloadResumePdf = () => {
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const margin = 16;
    const maxW = 178;
    let y = 20;

    // Navy Header Bar
    pdf.setFillColor(15, 23, 42);
    pdf.rect(0, 0, 210, 32, 'F');
    pdf.setTextColor(255, 249, 239);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(20);
    pdf.text(form.name || 'Your Name', margin, 15);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    pdf.setTextColor(255, 184, 0);
    pdf.text(form.contact || '', margin, 23);

    y = 44;
    const addSection = (title, body) => {
      if (!body.trim()) return;
      pdf.setTextColor(15, 23, 42);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(11);
      pdf.text(title.toUpperCase(), margin, y);
      y += 2;
      pdf.setDrawColor(15, 23, 42);
      pdf.setLineWidth(0.5);
      pdf.line(margin, y, margin + maxW, y);
      y += 6;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      const lines = pdf.splitTextToSize(body, maxW);
      pdf.text(lines, margin, y);
      y += lines.length * 5 + 6;
    };

    addSection('Summary', form.summary);
    addSection('Education', form.education);
    addSection('Skills', form.skills);
    addSection('Experience', form.experience);
    addSection('Projects', form.projects);

    pdf.save(`${(form.name || 'resume').toLowerCase().replace(/\s+/g, '-')}-ats.pdf`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Form */}
      <div className="space-y-3">
        {[
          { key: 'name', label: 'Full Name' },
          { key: 'contact', label: 'Email · Phone · City' },
          { key: 'summary', label: 'Profile Summary', multi: true },
          { key: 'education', label: 'Education', multi: true },
          { key: 'skills', label: 'Skills' },
          { key: 'experience', label: 'Experience / Internship', multi: true },
          { key: 'projects', label: 'Projects', multi: true },
        ].map((f) => (
          <label key={f.key} className="block text-xs font-extrabold text-[#0F172A]">
            {f.label}
            {f.multi ? (
              <textarea
                rows={2}
                value={form[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-[#0F172A] bg-white text-xs sm:text-sm font-medium"
              />
            ) : (
              <input
                type="text"
                value={form[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-[#0F172A] bg-white text-xs sm:text-sm font-medium"
              />
            )}
          </label>
        ))}

        <button
          type="button"
          onClick={downloadResumePdf}
          className="ink-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#FFB800] text-[#0F172A] font-extrabold text-sm cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download ATS Resume PDF</span>
        </button>
      </div>

      {/* Live Single-Column Navy Preview */}
      <div className="border-2 border-[#0F172A] rounded-2xl overflow-hidden bg-white shadow-[4px_4px_0_#0F172A]">
        <div className="bg-[#0F172A] text-[#FFF9EF] p-5">
          <div className="text-xl font-extrabold">{form.name || 'Your Name'}</div>
          <div className="text-xs font-bold text-[#FFB800] mt-1 break-words">{form.contact}</div>
        </div>
        <div className="p-5 space-y-4 text-xs sm:text-sm text-[#0F172A]">
          {[
            ['Summary', form.summary],
            ['Education', form.education],
            ['Skills', form.skills],
            ['Experience', form.experience],
            ['Projects', form.projects],
          ].map(
            ([title, val]) =>
              val.trim() && (
                <div key={title}>
                  <h4 className="font-extrabold uppercase tracking-wider text-[11px] border-b-2 border-[#0F172A] pb-1 mb-1.5">
                    {title}
                  </h4>
                  <p className="leading-relaxed text-[#0F172A]/85 whitespace-pre-line">{val}</p>
                </div>
              )
          )}
        </div>
      </div>
    </div>
  );
}

/* 6. Age Calculator */
function AgeCalculatorTool() {
  const [dob, setDob] = useState('2003-08-15');
  const [asOf, setAsOf] = useState(new Date().toISOString().slice(0, 10));

  const calc = () => {
    const d1 = new Date(dob);
    const d2 = new Date(asOf);
    if (isNaN(d1) || isNaN(d2) || d1 > d2) return null;

    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
      days += prevMonth;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((d2 - d1) / (1000 * 60 * 60 * 24));
    let nextBday = new Date(d2.getFullYear(), d1.getMonth(), d1.getDate());
    if (nextBday <= d2) {
      nextBday = new Date(d2.getFullYear() + 1, d1.getMonth(), d1.getDate());
    }
    const daysToBday = Math.ceil((nextBday - d2) / (1000 * 60 * 60 * 24));
    return { years, months, days, totalDays, daysToBday };
  };

  const res = calc();

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block text-xs font-extrabold">
          Date of Birth
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="mt-1 w-full px-3 py-2.5 rounded-xl border-2 border-[#0F172A] bg-white font-bold text-sm"
          />
        </label>
        <label className="block text-xs font-extrabold">
          Age as on Date (Exam Cutoff)
          <input
            type="date"
            value={asOf}
            onChange={(e) => setAsOf(e.target.value)}
            className="mt-1 w-full px-3 py-2.5 rounded-xl border-2 border-[#0F172A] bg-white font-bold text-sm"
          />
        </label>
      </div>

      {res ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-[#0F172A] text-[#FFF9EF] border-2 border-[#0F172A]">
            <div className="text-2xl font-extrabold text-[#FFB800]">{res.years}</div>
            <div className="text-xs font-bold">Years</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border-2 border-[#0F172A]">
            <div className="text-2xl font-extrabold">{res.months}</div>
            <div className="text-xs font-bold">Months</div>
          </div>
          <div className="p-4 rounded-2xl bg-white border-2 border-[#0F172A]">
            <div className="text-2xl font-extrabold">{res.days}</div>
            <div className="text-xs font-bold">Days</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFB800] text-[#0F172A] border-2 border-[#0F172A]">
            <div className="text-2xl font-extrabold">{res.daysToBday}d</div>
            <div className="text-xs font-bold">Next Birthday</div>
          </div>
        </div>
      ) : (
        <p className="text-sm font-bold text-[#E02424]">DOB cutoff date se pehle ki honi chahiye.</p>
      )}
    </div>
  );
}

/* 7. Percentage / CGPA Calculator */
function CgpaCalculatorTool() {
  const [obtained, setObtained] = useState('428');
  const [total, setTotal] = useState('500');
  const [cgpa, setCgpa] = useState('8.4');

  const obtNum = parseFloat(obtained) || 0;
  const totNum = parseFloat(total) || 1;
  const pctFromMarks = totNum > 0 ? ((obtNum / totNum) * 100).toFixed(2) : '0.00';
  const cgpaFromMarks = (parseFloat(pctFromMarks) / 9.5).toFixed(2);
  const pctFromCgpa = ((parseFloat(cgpa) || 0) * 9.5).toFixed(2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#0F172A] space-y-3">
        <h4 className="font-extrabold text-sm">Marks → Percentage &amp; CGPA</h4>
        <div className="grid grid-cols-2 gap-2">
          <label className="block text-xs font-bold">
            Marks Obtained
            <input
              type="number"
              value={obtained}
              onChange={(e) => setObtained(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-[#0F172A] bg-white font-bold text-sm"
            />
          </label>
          <label className="block text-xs font-bold">
            Total Marks
            <input
              type="number"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-[#0F172A] bg-white font-bold text-sm"
            />
          </label>
        </div>
        <div className="p-3 rounded-xl bg-white border-2 border-[#0F172A] flex justify-between text-sm font-extrabold">
          <span>Percentage: {pctFromMarks}%</span>
          <span className="text-[#0E9F6E]">CGPA: {cgpaFromMarks}</span>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#0F172A] space-y-3">
        <h4 className="font-extrabold text-sm">CGPA → Percentage (× 9.5)</h4>
        <label className="block text-xs font-bold">
          Enter CGPA (out of 10)
          <input
            type="number"
            step="0.01"
            max="10"
            min="0"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-xl border-2 border-[#0F172A] bg-white font-bold text-sm"
          />
        </label>
        <div className="p-3 rounded-xl bg-[#0F172A] text-[#FFB800] border-2 border-[#0F172A] text-sm font-extrabold">
          Equivalent Percentage: {pctFromCgpa}%
        </div>
      </div>
    </div>
  );
}

/* 8. Prompt Library */
function PromptLibraryTool() {
  const [cat, setCat] = useState('All');
  const [copiedId, setCopiedId] = useState('');

  const filtered = cat === 'All' ? PROMPTS : PROMPTS.filter((p) => p.category === cat);

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 1800);
    } catch {
      setCopiedId(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PROMPT_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-3.5 py-1.5 rounded-full border-2 border-[#0F172A] text-xs font-extrabold cursor-pointer transition ${
              cat === c ? 'bg-[#FFB800] text-[#0F172A]' : 'bg-white text-[#0F172A] hover:bg-[#FFF9EF]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="p-4 rounded-2xl bg-white border-2 border-[#0F172A] shadow-[4px_4px_0_#0F172A] flex flex-col justify-between gap-3"
          >
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0F172A] text-[#FFB800] text-[10px] font-extrabold uppercase tracking-wider mb-2">
                {p.category}
              </span>
              <h4 className="font-extrabold text-sm text-[#0F172A] mb-1.5">{p.title}</h4>
              <p className="text-xs text-[#0F172A]/80 leading-relaxed whitespace-pre-line">{p.prompt}</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(p.id, p.prompt)}
              className="ink-btn inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#FFB800] text-[#0F172A] text-xs font-extrabold cursor-pointer self-start"
            >
              {copiedId === p.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0E9F6E]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Prompt</span>
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FreeToolRunner({ slug }) {
  switch (slug) {
    case 'photo-resizer':
    case 'signature-resizer':
      return <FormResizerTool mode={slug} />;
    case 'image-compressor':
      return <ImageCompressorTool />;
    case 'image-to-pdf':
      return <ImageToPdfTool />;
    case 'resume-builder':
      return <ResumeBuilderTool />;
    case 'age-calculator':
      return <AgeCalculatorTool />;
    case 'cgpa-calculator':
      return <CgpaCalculatorTool />;
    case 'prompt-library':
      return <PromptLibraryTool />;
    default:
      return (
        <div className="p-6 text-center font-bold text-sm">
          <Sparkles className="w-6 h-6 mx-auto mb-2" />
          Tool not found.
        </div>
      );
  }
}
