'use client';

import { useMemo, useRef, useState } from 'react';
import { Upload, ImagePlus, FileSpreadsheet, Download, CheckCircle2, AlertCircle, User, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';

type StudentRow = {
  id: string;
  [key: string]: string | undefined;
  name: string;
  admission_no: string;
  photoDataUrl?: string;
  photoMatch?: 'auto' | 'manual' | 'missing';
};

type FieldDef = { key: string; label: string; enabled: boolean };

type Template = { id: string; name: string; note: string; bg?: string };

const TEMPLATES: Template[] = [
  { id: 'template-1', name: 'Template 1', note: 'Uploaded school template', bg: '/templates/template-1.png' },
  { id: 'generic-1', name: 'Generic School ID', note: 'Clean premium layout', bg: undefined },
];

type ImageSlot = { id: string; label: string; dataUrl?: string; x: number; y: number; w: number; h: number };

const DEFAULT_FIELDS: FieldDef[] = [
  { key: 'class', label: 'Class', enabled: true },
  { key: 'house', label: 'House', enabled: true },
  { key: 'father_name', label: 'Father', enabled: true },
  { key: 'mother_name', label: 'Mother', enabled: true },
  { key: 'place', label: 'Place', enabled: true },
  { key: 'mobile', label: 'Mobile', enabled: true },
];

const DEFAULT_STUDENTS: StudentRow[] = [
  { id: 's1', name: 'STUDENT NAME', admission_no: 'A1001', class: 'UKG', house: 'Student house', father_name: 'Father name', mother_name: 'Mother Name', place: 'Student Place', mobile: '8138981994', photoMatch: 'missing' },
  { id: 's2', name: 'Diya Menon', admission_no: 'A1002', class: 'LKG', house: 'Blue', father_name: 'Rajesh Menon', mother_name: 'Anitha Menon', place: 'Vengara', mobile: '9876543210', photoMatch: 'missing' },
];

const normalizeKey = (v: string) => (v || '').toLowerCase().trim().replace(/[\s\-]+/g, '_').replace(/[^a-z0-9_]/g, '');
const normalizeMatch = (v: string) => (v || '').toLowerCase().replace(/[\s_\-]/g, '').trim();

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function prettyLabel(key: string) {
  return key.replace(/_/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase()).trim() || 'Field';
}

function hexToRgb(hex: string) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || '');
  return m ? { r: parseInt(m[1],16), g: parseInt(m[2],16), b: parseInt(m[3],16) } : { r: 31, g: 41, b: 55 };
}

export function IdCardStudio() {
  const [templateId, setTemplateId] = useState(TEMPLATES[0].id);
  const template = TEMPLATES.find(t => t.id === templateId) || TEMPLATES[0];
  const [imageSlots, setImageSlots] = useState<ImageSlot[]>([
    { id: 'logo-1', label: 'Logo 1', dataUrl: undefined, x: 5, y: 4, w: 18, h: 10 },
    { id: 'sign-1', label: 'Signature', dataUrl: undefined, x: 68, y: 72, w: 24, h: 8 },
  ]);
  const slotFileRef = useRef<HTMLInputElement>(null);
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);
  const [textPos, setTextPos] = useState({ x: 42, y: 30, w: 52 }); // percent
  const [schoolName, setSchoolName] = useState('FEMORAE ENGLISH MEDIUM SCHOOL');
  const [schoolTagline, setSchoolTagline] = useState('');
  const [schoolAddress, setSchoolAddress] = useState('Vengara, Malappuram district, Kerala State');
  const [schoolContact, setSchoolContact] = useState('7994527200');
  const [accent, setAccent] = useState('#3B471D');
  const [accent2, setAccent2] = useState('#C6F172');
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [authorityLabel, setAuthorityLabel] = useState('Issuing Authority');
  const [fontFamily, setFontFamily] = useState<'helvetica' | 'times' | 'courier'>('helvetica');
  const [fontColor, setFontColor] = useState('#1f2937');
  const [nameFontSize, setNameFontSize] = useState(18);
  const [fieldFontSize, setFieldFontSize] = useState(10);

  const [showPhoto, setShowPhoto] = useState(true);
  const [showName, setShowName] = useState(true);
  const [fields, setFields] = useState<FieldDef[]>(DEFAULT_FIELDS);

  const [students, setStudents] = useState<StudentRow[]>(DEFAULT_STUDENTS);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [photoReport, setPhotoReport] = useState<{ matched: number; missing: number; extras: string[]; duplicates: string[] } | null>(null);
  const [csvError, setCsvError] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [generateMsg, setGenerateMsg] = useState<string | null>(null);

  const csvRef = useRef<HTMLInputElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);
  const photosRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);
  const rowPhotoRef = useRef<HTMLInputElement>(null);
  const [assigningRowId, setAssigningRowId] = useState<string | null>(null);

  const selected = students[selectedIndex] || students[0];

  const stats = useMemo(() => {
    const matched = students.filter(s => !!s.photoDataUrl).length;
    return { total: students.length, matched, missing: students.length - matched };
  }, [students]);

  const onLogoUpload = async (file?: File | null) => {
    if (!file) return;
    setLogoDataUrl(await readFileAsDataUrl(file));
  };

  const onCsvUpload = async (file?: File | null) => {
    if (!file) return;
    setCsvError(null);
    try {
      const Papa = (await import('papaparse')).default;
      const text = await file.text();
      const parsed = Papa.parse<Record<string, string>>(text, { header: true, skipEmptyLines: true });
      if (parsed.errors?.length) setCsvError(parsed.errors[0].message);
      const rawRows = (parsed.data || []).filter(r => Object.values(r || {}).some(v => String(v ?? '').trim() !== ''));
      if (!rawRows.length) { setCsvError('No valid rows found in CSV.'); return; }

      const headers = (parsed.meta.fields || Object.keys(rawRows[0] || [])).map(h => normalizeKey(h)).filter(Boolean);
      const reserved = new Set(['name', 'student_name', 'studentname', 'admission_no', 'admission_number', 'admissionno', 'adm_no', 'id_no', 'roll_no', 'photo', 'photo_filename', 'photofilename']);
      const nameKey = headers.find(h => ['name', 'student_name', 'studentname'].includes(h)) || 'name';
      const admKey = headers.find(h => ['admission_no','admission_number','admissionno','adm_no','id_no','roll_no','id'].includes(h)) || 'admission_no';
      const fieldKeys = headers.filter(h => h !== nameKey && h !== admKey && !['photo','photo_filename','photofilename'].includes(h));

      const rows: StudentRow[] = rawRows.map((r, i) => {
        const norm: Record<string, string> = {};
        Object.keys(r || {}).forEach(k => { norm[normalizeKey(k)] = String((r as any)[k] ?? '').trim(); });
        const row: StudentRow = {
          id: `r${i+1}`,
          name: norm[nameKey] || norm['name'] || '',
          admission_no: norm[admKey] || norm['admission_no'] || '',
          photoMatch: 'missing',
        };
        headers.forEach(h => { if (!(h in row)) row[h] = norm[h] || ''; });
        return row;
      });

      // build/merge fields from headers
      setFields(prev => {
        const existing = new Map(prev.map(f => [f.key, f]));
        const merged: FieldDef[] = [];
        fieldKeys.forEach(k => { merged.push(existing.get(k) || { key: k, label: prettyLabel(k), enabled: true }); });
        // keep any previously custom-enabled fields not in CSV at end
        prev.forEach(f => { if (!merged.find(m => m.key === f.key) && !reserved.has(f.key) && f.key !== nameKey && f.key !== admKey) merged.push(f); });
        return merged.length ? merged : prev;
      });

      setStudents(rows);
      setSelectedIndex(0);
      setPhotoReport(null);
      setGenerateMsg(null);
    } catch (e: any) {
      setCsvError(e?.message || 'Failed to parse CSV');
    }
  };

  const applyPhotoMap = (photoMap: Map<string, string>) => {
    const used = new Set<string>();
    const extras: string[] = [];
    const next = students.map(s => {
      const key = normalizeMatch(s.admission_no || '');
      const match = key ? photoMap.get(key) : undefined;
      if (match) { used.add(key); return { ...s, photoDataUrl: match, photoMatch: 'auto' as const }; }
      return s;
    });
    for (const [key] of photoMap.entries()) if (!used.has(key)) extras.push(key);
    const matched = next.filter(s => !!s.photoDataUrl).length;
    setStudents(next);
    setPhotoReport({ matched, missing: next.length - matched, extras, duplicates: [] });
    setGenerateMsg(null);
  };

  const onZipUpload = async (file?: File | null) => {
    if (!file) return;
    setCsvError(null);
    try {
      const JSZip = (await import('jszip')).default;
      const zip = await JSZip.loadAsync(file);
      const entries = Object.values(zip.files).filter(f => !f.dir && /\.(jpe?g|png|webp)$/i.test(f.name));
      const photoMap = new Map<string, string>();
      const duplicates: string[] = [];
      for (const entry of entries) {
        const base = entry.name.split('/').pop() || entry.name;
        const key = normalizeMatch(base.replace(/\.(jpe?g|png|webp)$/i, ''));
        if (!key) continue;
        if (photoMap.has(key)) { duplicates.push(base); continue; }
        const blob = await entry.async('blob');
        const dataUrl = await readFileAsDataUrl(new File([blob], base, { type: blob.type || 'image/jpeg' }));
        photoMap.set(key, dataUrl);
      }
      const used = new Set<string>();
      const next = students.map(s => {
        const key = normalizeMatch(s.admission_no || '');
        const match = key ? photoMap.get(key) : undefined;
        if (match) { used.add(key); return { ...s, photoDataUrl: match, photoMatch: 'auto' as const }; }
        return { ...s, photoMatch: s.photoDataUrl ? s.photoMatch : ('missing' as const) };
      });
      const extras: string[] = [];
      for (const [key] of photoMap.entries()) if (!used.has(key)) extras.push(key);
      const matched = next.filter(s => !!s.photoDataUrl).length;
      setStudents(next);
      setPhotoReport({ matched, missing: next.length - matched, extras, duplicates });
      setGenerateMsg(null);
    } catch (e: any) {
      setCsvError(e?.message || 'Failed to read ZIP');
    }
  };

  const onPhotosUpload = async (files: FileList | null) => {
    if (!files || !files.length) return;
    try {
      const photoMap = new Map<string, string>();
      for (const file of Array.from(files)) {
        const key = normalizeMatch(file.name.replace(/\.(jpe?g|png|webp)$/i, ''));
        if (!key || photoMap.has(key)) continue;
        photoMap.set(key, await readFileAsDataUrl(file));
      }
      applyPhotoMap(photoMap);
    } catch (e: any) {
      setCsvError(e?.message || 'Failed to read photos');
    }
  };

  const assignPhotoToStudent = async (studentId: string, file?: File | null) => {
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setStudents(prev => {
      const next = prev.map(s => s.id === studentId ? { ...s, photoDataUrl: dataUrl, photoMatch: 'manual' as const } : s);
      const matched = next.filter(s => !!s.photoDataUrl).length;
      setPhotoReport(r => ({ matched, missing: next.length - matched, extras: r?.extras || [], duplicates: r?.duplicates || [] }));
      return next;
    });
  };

  const addField = () => {
    const key = `field_${fields.length + 1}`;
    setFields(prev => [...prev, { key, label: `Field ${prev.length + 1}`, enabled: true }]);
  };
  const updateField = (idx: number, patch: Partial<FieldDef>) => setFields(prev => prev.map((f, i) => i === idx ? { ...f, ...patch } : f));
  const removeField = (idx: number) => setFields(prev => prev.filter((_, i) => i !== idx));

  const updateSlot = (id: string, patch: Partial<ImageSlot>) => setImageSlots(prev => prev.map(s => s.id === id ? { ...s, ...patch } : s));
  const addSlot = () => setImageSlots(prev => [...prev, { id: `slot-${Date.now()}`, label: `Logo ${prev.length + 1}`, dataUrl: undefined, x: 5, y: 5, w: 18, h: 10 }]);
  const duplicateSlot = (id: string) => setImageSlots(prev => { const src = prev.find(s => s.id === id); if (!src) return prev; return [...prev, { ...src, id: `slot-${Date.now()}`, label: `${src.label} copy`, x: Math.min(75, src.x + 3), y: Math.min(85, src.y + 3) }]; });
  const removeSlot = (id: string) => setImageSlots(prev => prev.filter(s => s.id !== id));
  const onSlotFile = async (file?: File | null) => { if (!file || !activeSlotId) return; const dataUrl = await readFileAsDataUrl(file); updateSlot(activeSlotId, { dataUrl }); setActiveSlotId(null); };

  const activeFields = fields.filter(f => f.enabled);

  const generatePdf = async () => {
    setGenerating(true);
    setGenerateMsg(null);
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [60, 92] });
      const W = 60, H = 92;
      const toDataUrl = async (url: string) => {
        const res = await fetch(url); const blob = await res.blob();
        return await readFileAsDataUrl(new File([blob], 'bg.png', { type: blob.type || 'image/png' }));
      };
      let bgDataUrl: string | null = null;
      if (template.bg) { try { bgDataUrl = await toDataUrl(template.bg); } catch {} }

      const drawCard = async (s: StudentRow, index: number) => {
        if (index > 0) doc.addPage([60, 92], 'portrait');
        doc.setFillColor(255, 255, 255);
        doc.rect(0, 0, W, H, 'F');

        if (bgDataUrl) {
          try { doc.addImage(bgDataUrl, 'PNG', 0, 0, W, H, undefined, 'FAST'); } catch {}
          // image slots
          for (const slot of imageSlots) {
            if (!slot.dataUrl) continue;
            try { const fmt = slot.dataUrl.includes('image/png') ? 'PNG' : 'JPEG'; doc.addImage(slot.dataUrl, fmt, (slot.x/100)*W, (slot.y/100)*H, (slot.w/100)*W, (slot.h/100)*H, undefined, 'FAST'); } catch {}
          }
          // photo
          if (showPhoto) {
            const px = 0.07*W, py = 0.31*H, pw = 0.28*W, ph = 0.30*H;
            if (s.photoDataUrl) { try { const fmt = s.photoDataUrl.includes('image/png') ? 'PNG' : 'JPEG'; doc.addImage(s.photoDataUrl, fmt, px, py, pw, ph, undefined, 'FAST'); } catch {} }
          }
          // text
          const tx = (textPos.x/100)*W;
          let y = (textPos.y/100)*H;
          const maxW = (textPos.w/100)*W;
          const rgb = hexToRgb(fontColor);
          doc.setTextColor(rgb.r, rgb.g, rgb.b);
          if (showName) {
            doc.setFont(fontFamily, 'bold'); doc.setFontSize(Math.max(10, nameFontSize * 0.47));
            const nm = doc.splitTextToSize((s.name || 'STUDENT NAME').toUpperCase(), maxW);
            doc.text(nm, tx, y);
            y += (Array.isArray(nm) ? nm.length : 1) * 4 + 2;
          }
          doc.setFontSize(Math.max(6, fieldFontSize * 0.52));
          activeFields.forEach((f) => {
            const val = (s[f.key] || '').trim() || '-';
            doc.setFont(fontFamily, 'bold'); doc.text(`${f.label} :`, tx, y);
            doc.setFont(fontFamily, 'normal'); doc.text(String(val), tx + 16, y, { maxWidth: Math.max(10, maxW - 16) });
            y += 4.2;
          });
          doc.setDrawColor(120); doc.line(W - 28, H - 18, W - 5, H - 18);
          doc.setFontSize(4); doc.setTextColor(70);
          doc.text(authorityLabel || 'Issuing Authority', W - 16.5, H - 15.5, { align: 'center' });
          return;
        }

        // fallback generic layout
        doc.setFillColor(accent); doc.rect(0, 0, W, 18, 'F');
        doc.setFillColor(accent2); doc.rect(0, 18, W, 1.8, 'F');
        if (logoDataUrl) { try { const fmt = logoDataUrl.includes('image/png') ? 'PNG' : 'JPEG'; doc.addImage(logoDataUrl, fmt, 3, 3, 11, 11, undefined, 'FAST'); } catch {} }
        doc.setTextColor(255,255,255); doc.setFont('helvetica', 'bold'); doc.setFontSize(7.2);
        const nameX = logoDataUrl ? 16 : 5;
        doc.text((schoolName || 'SCHOOL NAME').toUpperCase(), nameX, 8, { maxWidth: W - nameX - 3 });
        const photoX = 4.5, photoY = 25, photoW = 20, photoH = 26;
        if (showPhoto) { doc.setDrawColor(220); doc.setFillColor(245,245,245); doc.roundedRect(photoX, photoY, photoW, photoH, 1.5, 1.5, 'FD'); if (s.photoDataUrl) { try { const fmt = s.photoDataUrl.includes('image/png') ? 'PNG' : 'JPEG'; doc.addImage(s.photoDataUrl, fmt, photoX, photoY, photoW, photoH, undefined, 'FAST'); } catch {} } }
        const tx = showPhoto ? 28 : 6; let y = 28; const rgb = hexToRgb(fontColor); doc.setTextColor(rgb.r,rgb.g,rgb.b);
        if (showName) { doc.setFont(fontFamily,'bold'); doc.setFontSize(Math.max(10,nameFontSize*0.47)); const nm = doc.splitTextToSize((s.name||'STUDENT NAME').toUpperCase(), W-tx-4); doc.text(nm, tx, y); y += (Array.isArray(nm)?nm.length:1)*4+2; }
        doc.setFontSize(Math.max(6, fieldFontSize*0.52));
        activeFields.forEach((f)=>{ const val=(s[f.key]||'').trim()||'-'; doc.setFont(fontFamily,'bold'); doc.text(`${f.label} :`, tx, y); doc.setFont(fontFamily,'normal'); doc.text(String(val), tx+16, y, {maxWidth:W-tx-20}); y+=4.2; });
        doc.setDrawColor(120); doc.line(W-28,H-18,W-5,H-18); doc.setFontSize(4); doc.setTextColor(70); doc.text(authorityLabel||'Issuing Authority',W-16.5,H-15.5,{align:'center'});
        doc.setFillColor(accent); doc.rect(0,H-10,W,10,'F'); doc.setTextColor(255,255,255); doc.setFontSize(3.8); doc.text(schoolAddress||'',W/2,H-6.3,{align:'center',maxWidth:W-8}); doc.text(schoolContact||'',W/2,H-2.8,{align:'center',maxWidth:W-8});
      };

      for (let i = 0; i < students.length; i++) { await drawCard(students[i], i); }
      doc.save(`femorae-id-cards-${students.length}.pdf`);
      setGenerateMsg(`Generated PDF for ${students.length} card(s).`);
    } catch (e: any) {
      setGenerateMsg(e?.message || 'Failed to generate PDF');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-700">Phase 1 · ID Card Studio</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-brand-green sm:text-4xl">Design & generate ID cards</h1>
          <p className="mt-2 text-sm text-gray-600">Select template, customize details, upload CSV + photos, preview, then generate PDF.</p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-800">
          Output: 54×86mm + 3mm bleed · one card per page
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[340px_minmax(0,1fr)_300px]">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-bold text-brand-green">Customize</h2>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <label className="mb-1 block font-medium text-gray-700">School logo</label>
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                  {logoDataUrl ? <img src={logoDataUrl} alt="Logo" className="h-full w-full object-contain" /> : <ImagePlus className="h-5 w-5 text-gray-400" />}
                </div>
                <button type="button" onClick={() => logoRef.current?.click()} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50">Upload logo</button>
                <input ref={logoRef} type="file" accept="image/*" className="hidden" onChange={(e) => onLogoUpload(e.target.files?.[0])} />
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium text-gray-700">Image slots (logos / signature)</p>
                <button type="button" onClick={addSlot} className="inline-flex items-center gap-1 rounded-lg border border-dashed border-gray-300 px-2 py-1 text-xs hover:bg-gray-50"><Plus className="h-3.5 w-3.5" /> Add</button>
              </div>
              <div className="mt-3 space-y-3">
                {imageSlots.map((slot) => (
                  <div key={slot.id} className="rounded-lg border border-gray-100 p-2">
                    <div className="flex items-center gap-2">
                      <div className="h-10 w-10 overflow-hidden rounded border border-gray-200 bg-gray-50 flex items-center justify-center">
                        {slot.dataUrl ? <img src={slot.dataUrl} alt={slot.label} className="h-full w-full object-contain" /> : <ImagePlus className="h-4 w-4 text-gray-400" />}
                      </div>
                      <input value={slot.label} onChange={(e)=>updateSlot(slot.id,{label:e.target.value})} className="min-w-0 flex-1 rounded border border-gray-200 px-2 py-1 text-xs" />
                      <button type="button" onClick={()=>{setActiveSlotId(slot.id); slotFileRef.current?.click();}} className="rounded border border-gray-200 px-2 py-1 text-[11px]">Upload</button>
                      <button type="button" onClick={()=>duplicateSlot(slot.id)} className="rounded border border-gray-200 px-2 py-1 text-[11px]">Duplicate</button>
                      <button type="button" onClick={()=>removeSlot(slot.id)} className="text-gray-400 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <div className="mt-2 grid grid-cols-4 gap-1 text-[10px]">
                      <label>X<input type="number" value={slot.x} onChange={(e)=>updateSlot(slot.id,{x:Number(e.target.value)})} className="w-full rounded border border-gray-200 px-1 py-0.5" /></label>
                      <label>Y<input type="number" value={slot.y} onChange={(e)=>updateSlot(slot.id,{y:Number(e.target.value)})} className="w-full rounded border border-gray-200 px-1 py-0.5" /></label>
                      <label>W<input type="number" value={slot.w} onChange={(e)=>updateSlot(slot.id,{w:Number(e.target.value)})} className="w-full rounded border border-gray-200 px-1 py-0.5" /></label>
                      <label>H<input type="number" value={slot.h} onChange={(e)=>updateSlot(slot.id,{h:Number(e.target.value)})} className="w-full rounded border border-gray-200 px-1 py-0.5" /></label>
                    </div>
                  </div>
                ))}
              </div>
              <input ref={slotFileRef} type="file" accept="image/*" className="hidden" onChange={async (e)=>{ await onSlotFile(e.target.files?.[0]); e.target.value=''; }} />
              <p className="mt-2 text-[10px] text-gray-400">Use X/Y/W/H (%) to position logo/signature on template.</p>
            </div>
            <Field label="School name" value={schoolName} onChange={setSchoolName} />
            <Field label="Tagline (optional)" value={schoolTagline} onChange={setSchoolTagline} />
            <Field label="Footer address" value={schoolAddress} onChange={setSchoolAddress} />
            <Field label="Footer contact" value={schoolContact} onChange={setSchoolContact} />
            <div className="grid grid-cols-2 gap-3">
              <ColorField label="Primary color" value={accent} onChange={setAccent} />
              <ColorField label="Accent color" value={accent2} onChange={setAccent2} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block font-medium text-gray-700">Font</span>
                <select value={fontFamily} onChange={(e)=>setFontFamily(e.target.value as any)} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm">
                  <option value="helvetica">Helvetica</option>
                  <option value="times">Times</option>
                  <option value="courier">Courier</option>
                </select>
              </label>
              <ColorField label="Font color" value={fontColor} onChange={setFontColor} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block font-medium text-gray-700">Name size</span>
                <input type="number" min={12} max={28} value={nameFontSize} onChange={(e)=>setNameFontSize(Number(e.target.value)||18)} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
              </label>
              <label className="block">
                <span className="mb-1 block font-medium text-gray-700">Field size</span>
                <input type="number" min={8} max={16} value={fieldFontSize} onChange={(e)=>setFieldFontSize(Number(e.target.value)||10)} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" />
              </label>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="mb-2 font-medium text-gray-700">Fields (from CSV / custom)</p>
              <div className="space-y-2">
                <Toggle label="Photo" checked={showPhoto} onChange={setShowPhoto} />
                <Toggle label="Student name" checked={showName} onChange={setShowName} />
              </div>
              <div className="mt-3 space-y-2">
                {fields.map((f, idx) => (
                  <div key={f.key + idx} className="rounded-lg border border-gray-100 p-2">
                    <div className="flex items-center gap-2">
                      <input type="checkbox" checked={f.enabled} onChange={(e) => updateField(idx, { enabled: e.target.checked })} />
                      <input value={f.label} onChange={(e) => updateField(idx, { label: e.target.value })} className="min-w-0 flex-1 rounded border border-gray-200 px-2 py-1 text-xs" placeholder="Label" />
                      <button type="button" onClick={() => removeField(idx)} className="text-gray-400 hover:text-red-600" aria-label="Remove field"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <p className="mt-1 text-[10px] text-gray-400">CSV key: {f.key}</p>
                  </div>
                ))}
              </div>
              <button type="button" onClick={addField} className="mt-3 inline-flex items-center gap-1 rounded-lg border border-dashed border-gray-300 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"><Plus className="h-3.5 w-3.5" /> Add field</button>
              <div className="mt-3"><Field label="Authority label" value={authorityLabel} onChange={setAuthorityLabel} /></div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-brand-green">Live Preview</h2>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <button type="button" onClick={() => setSelectedIndex(i => Math.max(0, i - 1))} className="rounded-md border border-gray-200 p-1 hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /></button>
              <span>Student {students.length ? selectedIndex + 1 : 0}/{students.length}</span>
              <button type="button" onClick={() => setSelectedIndex(i => Math.min(students.length - 1, i + 1))} className="rounded-md border border-gray-200 p-1 hover:bg-gray-50"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <div className="rounded-[18px] border border-gray-200 bg-gray-100 p-4 shadow-inner">
              <div className="relative overflow-hidden rounded-[10px] bg-white shadow-xl" style={{ width: 300, height: 460 }}>
                {template.bg ? (
                  <>
                    <img src={template.bg} alt="Template background" className="absolute inset-0 h-full w-full object-cover" />
                    {imageSlots.map((slot) => (
                      <div key={slot.id} className="absolute overflow-hidden" style={{ left: `${slot.x}%`, top: `${slot.y}%`, width: `${slot.w}%`, height: `${slot.h}%` }}>
                        {slot.dataUrl ? <img src={slot.dataUrl} alt={slot.label} className="h-full w-full object-contain" /> : <div className="h-full w-full rounded border border-dashed border-primary-300/70 bg-primary-50/20 text-[8px] text-primary-700 flex items-center justify-center">{slot.label}</div>}
                      </div>
                    ))}
                    {showPhoto && (
                      <div className="absolute overflow-hidden rounded-md border border-white/60 bg-gray-100/70" style={{ left: '7%', top: '31%', width: '28%', height: '30%' }}>
                        {selected?.photoDataUrl ? <img src={selected.photoDataUrl} alt={selected.name} className="h-full w-full object-cover" /> : <div className="flex h-full w-full items-center justify-center"><User className="h-10 w-10 text-gray-300" /></div>}
                      </div>
                    )}
                    <div className="absolute" style={{ left: `${textPos.x}%`, top: `${textPos.y}%`, width: `${textPos.w}%`, fontFamily: fontFamily === 'times' ? 'Times New Roman, serif' : fontFamily === 'courier' ? 'Courier New, monospace' : 'Helvetica, Arial, sans-serif', color: fontColor }}>
                      {showName && <p className="font-black uppercase leading-tight" style={{ fontSize: `${nameFontSize}px`, color: fontColor }}>{selected?.name || 'STUDENT NAME'}</p>}
                      <div className="mt-2 space-y-1" style={{ fontSize: `${fieldFontSize}px`, color: fontColor }}>
                        {activeFields.map((f) => (<p key={f.key}><span className="font-semibold">{f.label} :</span> {selected?.[f.key] || '-'}</p>))}
                      </div>
                    </div>
                    <div className="absolute text-center" style={{ left: '58%', top: '79%', width: '35%', color: fontColor }}>
                      <div className="h-6 border-b border-gray-500" />
                      <p className="mt-1 text-[8px]">{authorityLabel}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ backgroundColor: accent }} className="relative px-4 py-3 text-white">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-md bg-white/15">
                          {logoDataUrl ? <img src={logoDataUrl} alt="Logo" className="h-full w-full object-contain" /> : <span className="text-[9px] opacity-70">LOGO</span>}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-black uppercase leading-tight tracking-wide">{schoolName || 'SCHOOL NAME'}</p>
                          {schoolTagline && <p className="mt-0.5 text-[8px] opacity-90">{schoolTagline}</p>}
                        </div>
                      </div>
                    </div>
                    <div style={{ backgroundColor: accent2, height: 4 }} />
                    <div className="px-4 pt-5">
                      <div className="flex gap-4">
                        {showPhoto && (
                          <div className="flex h-32 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-gray-100">
                            {selected?.photoDataUrl ? <img src={selected.photoDataUrl} alt={selected.name} className="h-full w-full object-cover" /> : <User className="h-10 w-10 text-gray-300" />}
                          </div>
                        )}
                        <div className="min-w-0 flex-1" style={{ fontFamily: fontFamily === 'times' ? 'Times New Roman, serif' : fontFamily === 'courier' ? 'Courier New, monospace' : 'Helvetica, Arial, sans-serif', color: fontColor }}>
                          {showName && <p className="font-black uppercase leading-tight" style={{ fontSize: `${nameFontSize}px`, color: fontColor }}>{selected?.name || 'STUDENT NAME'}</p>}
                          <div className="mt-3 space-y-1.5" style={{ fontSize: `${fieldFontSize}px`, color: fontColor }}>
                            {activeFields.map((f) => (<p key={f.key}><span className="font-semibold">{f.label} :</span> {selected?.[f.key] || '-'}</p>))}
                          </div>
                        </div>
                      </div>
                      <div className="mt-8 flex justify-end">
                        <div className="text-center"><div className="h-8 w-28 border-b border-gray-400" /><p className="mt-1 text-[9px] text-gray-600">{authorityLabel}</p></div>
                      </div>
                    </div>
                    <div style={{ backgroundColor: accent }} className="absolute bottom-0 left-0 right-0 px-3 py-2 text-center text-[8px] leading-relaxed text-white">
                      <p>{schoolAddress}</p><p>{schoolContact}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          {template.bg && (
            <div className="mt-4 grid grid-cols-3 gap-2 max-w-md mx-auto text-xs">
              <label className="block"><span className="text-gray-500">Text X%</span><input type="number" value={textPos.x} onChange={(e)=>setTextPos(p=>({...p,x:Number(e.target.value)}))} className="w-full rounded border border-gray-200 px-2 py-1" /></label>
              <label className="block"><span className="text-gray-500">Text Y%</span><input type="number" value={textPos.y} onChange={(e)=>setTextPos(p=>({...p,y:Number(e.target.value)}))} className="w-full rounded border border-gray-200 px-2 py-1" /></label>
              <label className="block"><span className="text-gray-500">Text W%</span><input type="number" value={textPos.w} onChange={(e)=>setTextPos(p=>({...p,w:Number(e.target.value)}))} className="w-full rounded border border-gray-200 px-2 py-1" /></label>
            </div>
          )}
          <p className="mt-4 text-center text-xs text-gray-500">Preview is approximate. PDF export uses 54×86mm + 3mm bleed.</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-bold text-brand-green">Template Library</h2>
          <div className="mt-4 space-y-3">
            {TEMPLATES.map(t => (
              <button key={t.id} type="button" onClick={() => setTemplateId(t.id)} className={`w-full rounded-xl border p-3 text-left transition ${templateId === t.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="flex items-center gap-3">
                  <div className="h-16 w-11 overflow-hidden rounded-md border border-gray-200 bg-gray-100">
                    {t.bg ? <img src={t.bg} alt={t.name} className="h-full w-full object-cover" /> : <div className="h-full w-full bg-gradient-to-b from-[#3B471D] to-[#6a7a3a]" />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-green">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.note}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-gray-50 p-3 text-xs text-gray-600">
            <p className="font-semibold text-gray-800">Tip</p>
            <p className="mt-1">Upload your CSV to auto-create fields from your column headings. You can rename, hide, or remove any field.</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-brand-green">1. Student data (CSV)</h2>
          <p className="mt-1 text-xs text-gray-500">Upload CSV. Columns become fields automatically (e.g. name, admission_no, class, father, mother, mobile...).</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => csvRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-50"><FileSpreadsheet className="h-4 w-4" /> Upload CSV</button>
            <input ref={csvRef} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => onCsvUpload(e.target.files?.[0])} />
            <span className="text-sm text-gray-500 self-center">{students.length} student(s)</span>
          </div>
          {csvError && <p className="mt-3 text-sm text-red-600">{csvError}</p>}

          <div className="mt-5 border-t border-gray-100 pt-4">
            <h2 className="text-sm font-bold text-brand-green">2. Photos (ZIP / manual)</h2>
            <p className="mt-1 text-xs text-gray-500">Auto-match by Admission Number. For unmatched, open student and pick from gallery.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={() => zipRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-50"><Upload className="h-4 w-4" /> Upload photo ZIP</button>
              <input ref={zipRef} type="file" accept=".zip,application/zip" className="hidden" onChange={(e) => onZipUpload(e.target.files?.[0])} />
              <button type="button" onClick={() => photosRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-50"><ImagePlus className="h-4 w-4" /> Upload photos</button>
              <input ref={photosRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => onPhotosUpload(e.target.files)} />
            </div>
            {photoReport && (
              <div className="mt-4 rounded-xl bg-gray-50 p-3 text-sm">
                <p className="font-medium text-gray-800">Match report</p>
                <p className="mt-1 text-green-700">Matched: {photoReport.matched}</p>
                <p className="text-amber-700">Missing: {photoReport.missing}</p>
                {photoReport.duplicates.length > 0 && <p className="text-red-700">Duplicates: {photoReport.duplicates.slice(0,5).join(', ')}</p>}
                {photoReport.extras.length > 0 && <p className="text-gray-500">Extra photos (no CSV row): {photoReport.extras.slice(0,5).join(', ')}{photoReport.extras.length>5?'…':''}</p>}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-brand-green">3. Students & photo assignment</h2>
            <span className="text-xs text-gray-500">{stats.matched}/{stats.total} photos assigned</span>
          </div>
          <div className="mt-4 max-h-[360px] overflow-auto rounded-xl border border-gray-100">
            <table className="min-w-full text-left text-sm">
              <thead className="sticky top-0 bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-3 py-2">Student</th>
                  <th className="px-3 py-2">Adm No</th>
                  <th className="px-3 py-2">Photo</th>
                  <th className="px-3 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, idx) => (
                  <tr key={s.id} className={`border-t border-gray-100 ${idx===selectedIndex ? 'bg-primary-50/40' : ''}`}>
                    <td className="px-3 py-2"><button type="button" className="font-medium text-gray-800 hover:text-primary-700" onClick={() => setSelectedIndex(idx)}>{s.name || '—'}</button></td>
                    <td className="px-3 py-2 text-gray-600">{s.admission_no || '—'}</td>
                    <td className="px-3 py-2">{s.photoDataUrl ? <span className="inline-flex items-center gap-1 text-green-700"><CheckCircle2 className="h-4 w-4" /> {s.photoMatch === 'auto' ? 'Auto' : 'Manual'}</span> : <span className="inline-flex items-center gap-1 text-amber-700"><AlertCircle className="h-4 w-4" /> Missing</span>}</td>
                    <td className="px-3 py-2"><button type="button" onClick={() => { setAssigningRowId(s.id); rowPhotoRef.current?.click(); }} className="rounded-md border border-gray-200 px-2 py-1 text-xs hover:bg-gray-50">Pick photo</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <input ref={rowPhotoRef} type="file" accept="image/*" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (assigningRowId && f) await assignPhotoToStudent(assigningRowId, f); setAssigningRowId(null); e.target.value=''; }} />
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4">
            <button type="button" onClick={generatePdf} disabled={generating || students.length === 0} className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-50">
              <Download className="h-4 w-4" /> {generating ? 'Generating…' : `Generate PDF (${students.length})`}
            </button>
            <span className="text-xs text-gray-500">One ID card per page (54×86mm + 3mm bleed).</span>
          </div>
          {generateMsg && <p className="mt-3 text-sm text-gray-700">{generateMsg}</p>}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="mb-1 block font-medium text-gray-700">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-primary-400" />
    </label>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="mb-1 block font-medium text-gray-700">{label}</span>
      <div className="flex items-center gap-2">
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-10 w-10 rounded border border-gray-200 bg-white p-0.5" />
        <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-primary-400" />
      </div>
    </label>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span className="text-gray-700">{label}</span>
      <button type="button" onClick={() => onChange(!checked)} className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-primary-600' : 'bg-gray-300'}`} aria-pressed={checked}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${checked ? 'left-5' : 'left-0.5'}`} />
      </button>
    </label>
  );
}
