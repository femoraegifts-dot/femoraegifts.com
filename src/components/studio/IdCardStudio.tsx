'use client';

import { useMemo, useRef, useState } from 'react';
import { Upload, ImagePlus, FileSpreadsheet, Download, CheckCircle2, AlertCircle, User, ChevronLeft, ChevronRight } from 'lucide-react';

type StudentRow = {
  id: string;
  photo?: string;
  name: string;
  admission_no: string;
  class_name: string;
  division: string;
  dob?: string;
  blood_group?: string;
  phone?: string;
  photoFileName?: string;
  photoDataUrl?: string;
  photoMatch?: 'auto' | 'manual' | 'missing';
};

type Template = {
  id: string;
  name: string;
  note: string;
};

const TEMPLATES: Template[] = [
  { id: 'generic-1', name: 'Generic School ID', note: 'Clean premium layout (Phase 1)' },
];

const DEFAULT_STUDENTS: StudentRow[] = [
  { id: 's1', name: 'Aarav Nair', admission_no: 'A1001', class_name: '10', division: 'A', blood_group: 'B+', photoMatch: 'missing' },
  { id: 's2', name: 'Diya Menon', admission_no: 'A1002', class_name: '10', division: 'A', blood_group: 'O+', photoMatch: 'missing' },
  { id: 's3', name: 'Rahul Kumar', admission_no: 'A1003', class_name: '9', division: 'B', blood_group: 'A+', photoMatch: 'missing' },
];

const normalizeKey = (v: string) => (v || '').toLowerCase().replace(/[\s_\-]/g, '').trim();

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function IdCardStudio() {
  const [templateId, setTemplateId] = useState(TEMPLATES[0].id);
  const [schoolName, setSchoolName] = useState('GREENWOOD PUBLIC SCHOOL');
  const [schoolTagline, setSchoolTagline] = useState('Excellence in Education');
  const [schoolAddress, setSchoolAddress] = useState('Chennai, Tamil Nadu');
  const [schoolContact, setSchoolContact] = useState('+91 98765 43210 | school@example.com');
  const [accent, setAccent] = useState('#3B471D');
  const [accent2, setAccent2] = useState('#C6F172');
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);

  const [showPhoto, setShowPhoto] = useState(true);
  const [showName, setShowName] = useState(true);
  const [showAdmission, setShowAdmission] = useState(true);
  const [showClass, setShowClass] = useState(true);
  const [showDivision, setShowDivision] = useState(true);
  const [labelAdmission, setLabelAdmission] = useState('Admission No');
  const [labelClass, setLabelClass] = useState('Class');
  const [labelDivision, setLabelDivision] = useState('Division');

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
  const template = TEMPLATES.find(t => t.id === templateId) || TEMPLATES[0];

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
      if (parsed.errors?.length) {
        setCsvError(parsed.errors[0].message);
      }
      const rows: StudentRow[] = (parsed.data || [])
        .map((r, i) => {
          const norm: Record<string, string> = {};
          Object.keys(r || {}).forEach(k => { norm[normalizeKey(k)] = String((r as any)[k] ?? '').trim(); });
          const name = norm['name'] || norm['studentname'] || norm['student_name'] || '';
          const admission_no = norm['admissionno'] || norm['admissionnumber'] || norm['admission_no'] || norm['admno'] || norm['id'] || norm['rollno'] || '';
          const class_name = norm['class'] || norm['classname'] || norm['class_name'] || '';
          const division = norm['division'] || norm['section'] || norm['div'] || '';
          const dob = norm['dob'] || norm['dateofbirth'] || '';
          const blood_group = norm['bloodgroup'] || norm['blood_group'] || '';
          const phone = norm['phone'] || norm['mobile'] || '';
          const photoFileName = norm['photo'] || norm['photofilename'] || norm['photo_filename'] || '';
          return { id: `r${i+1}`, name, admission_no, class_name, division, dob, blood_group, phone, photoFileName, photoMatch: 'missing' as const };
        })
        .filter(r => r.name || r.admission_no);
      if (!rows.length) { setCsvError('No valid rows found. Expected columns like name, admission_no, class, division.'); return; }
      setStudents(rows);
      setSelectedIndex(0);
      setPhotoReport(null);
      setGenerateMsg(null);
    } catch (e: any) {
      setCsvError(e?.message || 'Failed to parse CSV');
    }
  };

  const onPhotosUpload = async (files: FileList | null) => {
    if (!files || !files.length) return;
    try {
      const extras: string[] = [];
      const duplicates: string[] = [];
      const photoMap = new Map<string, string>();
      for (const file of Array.from(files)) {
        const base = file.name;
        const key = normalizeKey(base.replace(/\.(jpe?g|png|webp)$/i, ''));
        if (!key) continue;
        if (photoMap.has(key)) { duplicates.push(base); continue; }
        photoMap.set(key, await readFileAsDataUrl(file));
      }
      const used = new Set<string>();
      const next = students.map(s => {
        const key = normalizeKey(s.admission_no);
        const match = key ? photoMap.get(key) : undefined;
        if (match) { used.add(key); return { ...s, photoDataUrl: match, photoMatch: 'auto' as const }; }
        return s;
      });
      for (const [key] of photoMap.entries()) if (!used.has(key)) extras.push(key);
      const matched = next.filter(s => !!s.photoDataUrl).length;
      setStudents(next);
      setPhotoReport({ matched, missing: next.length - matched, extras, duplicates });
      setGenerateMsg(null);
    } catch (e: any) {
      setCsvError(e?.message || 'Failed to read photos');
    }
  };

  const onZipUpload = async (file?: File | null) => {
    if (!file) return;
    setCsvError(null);
    try {
      const JSZip = (await import('jszip')).default;
      const zip = await JSZip.loadAsync(file);
      const entries = Object.values(zip.files).filter(f => !f.dir && /\.(jpe?g|png|webp)$/i.test(f.name));
      const extras: string[] = [];
      const duplicates: string[] = [];
      const used = new Set<string>();

      // map filename (without ext, normalized) -> dataUrl
      const photoMap = new Map<string, string>();
      for (const entry of entries) {
        const base = entry.name.split('/').pop() || entry.name;
        const key = normalizeKey(base.replace(/\.(jpe?g|png|webp)$/i, ''));
        if (!key) continue;
        if (photoMap.has(key)) { duplicates.push(base); continue; }
        const blob = await entry.async('blob');
        const dataUrl = await readFileAsDataUrl(new File([blob], base, { type: blob.type || 'image/jpeg' }));
        photoMap.set(key, dataUrl);
      }

      const next = students.map(s => {
        const key = normalizeKey(s.admission_no);
        const match = key ? photoMap.get(key) : undefined;
        if (match) { used.add(key); return { ...s, photoDataUrl: match, photoMatch: 'auto' as const }; }
        return { ...s, photoMatch: s.photoDataUrl ? s.photoMatch : ('missing' as const) };
      });

      for (const [key] of photoMap.entries()) {
        if (!used.has(key)) extras.push(key);
      }

      const matched = next.filter(s => !!s.photoDataUrl).length;
      setStudents(next);
      setPhotoReport({ matched, missing: next.length - matched, extras, duplicates });
      setGenerateMsg(null);
    } catch (e: any) {
      setCsvError(e?.message || 'Failed to read ZIP');
    }
  };

  const assignPhotoToStudent = async (studentId: string, file?: File | null) => {
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setStudents(prev => {
      const next = prev.map(s => s.id === studentId ? { ...s, photoDataUrl: dataUrl, photoMatch: 'manual' as const } : s);
      const matched = next.filter(s => !!s.photoDataUrl).length;
      setPhotoReport(r => r ? { ...r, matched, missing: next.length - matched } : { matched, missing: next.length - matched, extras: [], duplicates: [] });
      return next;
    });
  };

  const generatePdf = async () => {
    setGenerating(true);
    setGenerateMsg(null);
    try {
      const { jsPDF } = await import('jspdf');
      // 54x86 + 3mm bleed each side => 60x92
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [60, 92] });
      const W = 60, H = 92;
      const drawCard = async (s: StudentRow, index: number) => {
        if (index > 0) doc.addPage([60, 92], 'portrait');
        // background
        doc.setFillColor(255, 255, 255);
        doc.rect(0, 0, W, H, 'F');
        // header band
        doc.setFillColor(accent);
        doc.rect(0, 0, W, 18, 'F');
        // accent strip
        doc.setFillColor(accent2);
        doc.rect(0, 18, W, 2, 'F');

        // logo
        if (logoDataUrl) {
          try { const fmt = logoDataUrl.includes('image/png') ? 'PNG' : 'JPEG'; doc.addImage(logoDataUrl, fmt, 3, 3.5, 10, 10, undefined, 'FAST'); } catch {}
        }
        // school name
        doc.setTextColor(255, 255, 255);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(7.5);
        const nameX = logoDataUrl ? 15 : 5;
        doc.text((schoolName || 'SCHOOL NAME').toUpperCase(), nameX, 7, { maxWidth: W - nameX - 3 });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(4.5);
        doc.text(schoolTagline || '', nameX, 11, { maxWidth: W - nameX - 3 });
        doc.text(schoolAddress || '', nameX, 14.5, { maxWidth: W - nameX - 3 });

        // photo box
        const photoX = 18, photoY = 25, photoW = 24, photoH = 30;
        doc.setDrawColor(220);
        doc.setFillColor(245, 245, 245);
        doc.roundedRect(photoX, photoY, photoW, photoH, 1.5, 1.5, 'FD');
        if (showPhoto && s.photoDataUrl) {
          try { const fmt = s.photoDataUrl.includes('image/png') ? 'PNG' : 'JPEG'; doc.addImage(s.photoDataUrl, fmt, photoX, photoY, photoW, photoH, undefined, 'FAST'); } catch {}
        } else if (showPhoto) {
          doc.setTextColor(160);
          doc.setFontSize(5);
          doc.text('PHOTO', photoX + 7, photoY + 16);
        }

        // student details
        let y = 61;
        doc.setTextColor(40, 40, 40);
        if (showName) {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8);
          doc.text(s.name || 'Student Name', W / 2, y, { align: 'center', maxWidth: W - 10 });
          y += 6;
        }
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(5.8);
        const lines: string[] = [];
        if (showAdmission) lines.push(`${labelAdmission}: ${s.admission_no || '-'}`);
        if (showClass) lines.push(`${labelClass}: ${s.class_name || '-'}`);
        if (showDivision) lines.push(`${labelDivision}: ${s.division || '-'}`);
        lines.forEach((line) => { doc.text(line, W / 2, y, { align: 'center', maxWidth: W - 10 }); y += 4.5; });

        // footer
        doc.setFillColor(accent);
        doc.rect(0, H - 10, W, 10, 'F');
        doc.setTextColor(255,255,255);
        doc.setFontSize(4.2);
        doc.text(schoolContact || '', W / 2, H - 4.5, { align: 'center', maxWidth: W - 8 });
      };

      for (let i = 0; i < students.length; i++) {
        // eslint-disable-next-line no-await-in-loop
        await drawCard(students[i], i);
      }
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
        {/* LEFT: controls */}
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
            <Field label="School name" value={schoolName} onChange={setSchoolName} />
            <Field label="Tagline" value={schoolTagline} onChange={setSchoolTagline} />
            <Field label="Address" value={schoolAddress} onChange={setSchoolAddress} />
            <Field label="Contact (footer)" value={schoolContact} onChange={setSchoolContact} />
            <div className="grid grid-cols-2 gap-3">
              <ColorField label="Primary color" value={accent} onChange={setAccent} />
              <ColorField label="Accent color" value={accent2} onChange={setAccent2} />
            </div>
            <div className="border-t border-gray-100 pt-4">
              <p className="mb-2 font-medium text-gray-700">Fields / placeholders</p>
              <div className="space-y-2">
                <Toggle label="Photo" checked={showPhoto} onChange={setShowPhoto} />
                <Toggle label="Student name" checked={showName} onChange={setShowName} />
                <Toggle label="Admission No" checked={showAdmission} onChange={setShowAdmission} />
                <Toggle label="Class" checked={showClass} onChange={setShowClass} />
                <Toggle label="Division" checked={showDivision} onChange={setShowDivision} />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2">
                <Field label="Admission label" value={labelAdmission} onChange={setLabelAdmission} />
                <Field label="Class label" value={labelClass} onChange={setLabelClass} />
                <Field label="Division label" value={labelDivision} onChange={setLabelDivision} />
              </div>
            </div>
          </div>
        </div>

        {/* CENTER: preview */}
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
              {/* Card preview 60:92 aspect */}
              <div className="relative overflow-hidden rounded-[10px] bg-white shadow-xl" style={{ width: 280, height: 429 }}>
                <div style={{ backgroundColor: accent, height: 84 }} className="relative px-4 pt-3 text-white">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-md bg-white/15">
                      {logoDataUrl ? <img src={logoDataUrl} alt="Logo" className="h-full w-full object-contain" /> : <span className="text-[9px] opacity-70">LOGO</span>}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[12px] font-extrabold uppercase leading-tight tracking-wide">{schoolName || 'SCHOOL NAME'}</p>
                      <p className="mt-1 text-[8px] opacity-90">{schoolTagline}</p>
                      <p className="text-[7px] opacity-80">{schoolAddress}</p>
                    </div>
                  </div>
                  <div style={{ backgroundColor: accent2 }} className="absolute bottom-0 left-0 right-0 h-2" />
                </div>

                <div className="px-5 pt-5">
                  {showPhoto && (
                    <div className="mx-auto flex h-36 w-28 items-center justify-center overflow-hidden rounded-md border border-gray-200 bg-gray-100">
                      {selected?.photoDataUrl ? <img src={selected.photoDataUrl} alt={selected.name} className="h-full w-full object-cover" /> : <User className="h-10 w-10 text-gray-300" />}
                    </div>
                  )}
                  <div className="mt-5 text-center">
                    {showName && <p className="text-[18px] font-extrabold text-gray-900">{selected?.name || 'Student Name'}</p>}
                    <div className="mt-3 space-y-1 text-[11px] text-gray-700">
                      {showAdmission && <p><span className="font-semibold">{labelAdmission}:</span> {selected?.admission_no || '-'}</p>}
                      {showClass && <p><span className="font-semibold">{labelClass}:</span> {selected?.class_name || '-'}</p>}
                      {showDivision && <p><span className="font-semibold">{labelDivision}:</span> {selected?.division || '-'}</p>}
                    </div>
                  </div>
                </div>

                <div style={{ backgroundColor: accent }} className="absolute bottom-0 left-0 right-0 px-3 py-2 text-center text-[8px] text-white">
                  {schoolContact}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500">Preview is approximate. PDF export uses print size 54×86mm + 3mm bleed.</p>
        </div>

        {/* RIGHT: templates */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-bold text-brand-green">Template Library</h2>
          <div className="mt-4 space-y-3">
            {TEMPLATES.map(t => (
              <button key={t.id} type="button" onClick={() => setTemplateId(t.id)} className={`w-full rounded-xl border p-3 text-left transition ${templateId === t.id ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="flex items-center gap-3">
                  <div className="h-16 w-11 rounded-md border border-gray-200 bg-gradient-to-b from-[#3B471D] to-[#6a7a3a]" />
                  <div>
                    <p className="text-sm font-semibold text-brand-green">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.note}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-gray-50 p-3 text-xs text-gray-600">
            <p className="font-semibold text-gray-800">Phase 1 locked</p>
            <p className="mt-1">1 generic template, CSV upload, photo ZIP auto-match + manual assign, PDF generate.</p>
          </div>
        </div>
      </div>

      {/* DATA / PHOTOS / GENERATE */}
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold text-brand-green">1. Student data (CSV)</h2>
          <p className="mt-1 text-xs text-gray-500">Columns: name, admission_no, class, division (optional: dob, blood_group, phone, photo)</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={() => csvRef.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-50"><FileSpreadsheet className="h-4 w-4" /> Upload CSV</button>
            <input ref={csvRef} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => onCsvUpload(e.target.files?.[0])} />
            <span className="text-sm text-gray-500 self-center">{students.length} student(s)</span>
          </div>
          {csvError && <p className="mt-3 text-sm text-red-600">{csvError}</p>}

          <div className="mt-5 border-t border-gray-100 pt-4">
            <h2 className="text-sm font-bold text-brand-green">2. Photos (ZIP / manual)</h2>
            <p className="mt-1 text-xs text-gray-500">Auto-match by Admission Number. Unmatched: open a student and pick photo from gallery.</p>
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
                  <th className="px-3 py-2">Class</th>
                  <th className="px-3 py-2">Photo</th>
                  <th className="px-3 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, idx) => (
                  <tr key={s.id} className={`border-t border-gray-100 ${idx===selectedIndex ? 'bg-primary-50/40' : ''}`}>
                    <td className="px-3 py-2">
                      <button type="button" className="font-medium text-gray-800 hover:text-primary-700" onClick={() => setSelectedIndex(idx)}>{s.name || '—'}</button>
                    </td>
                    <td className="px-3 py-2 text-gray-600">{s.admission_no || '—'}</td>
                    <td className="px-3 py-2 text-gray-600">{s.class_name}{s.division ? `-${s.division}` : ''}</td>
                    <td className="px-3 py-2">
                      {s.photoDataUrl ? <span className="inline-flex items-center gap-1 text-green-700"><CheckCircle2 className="h-4 w-4" /> {s.photoMatch === 'auto' ? 'Auto' : 'Manual'}</span> : <span className="inline-flex items-center gap-1 text-amber-700"><AlertCircle className="h-4 w-4" /> Missing</span>}
                    </td>
                    <td className="px-3 py-2">
                      <button type="button" onClick={() => { setAssigningRowId(s.id); rowPhotoRef.current?.click(); }} className="rounded-md border border-gray-200 px-2 py-1 text-xs hover:bg-gray-50">Pick photo</button>
                    </td>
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
            <span className="text-xs text-gray-500">Generates one ID card per page (54×86mm + 3mm bleed).</span>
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
