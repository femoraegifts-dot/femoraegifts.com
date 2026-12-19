'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Upload, ImagePlus, FileSpreadsheet, Download, CheckCircle2, AlertCircle, Type, User, Plus, Trash2, Copy } from 'lucide-react';

type StudentRow = { id: string; [k: string]: string | undefined; name: string; admission_no: string; photoDataUrl?: string; photoMatch?: 'auto'|'manual'|'missing' };
type FieldDef = { key: string; label: string };
type ItemType = 'text' | 'field' | 'photo' | 'image' | 'table';
type Item = {
  id: string; type: ItemType; x: number; y: number; w: number; h: number;
  text?: string; fieldKey?: string; label?: string;
  showLabel?: boolean;
  icon?: 'none'|'phone'|'mail'|'location'|'user'|'id';
  fontFamily: 'helvetica'|'times'|'courier'; fontSize: number; color: string; fontWeight: 'normal'|'bold'; align: 'left'|'center'|'right';
  dataUrl?: string;
  shape?: 'rect'|'circle';
  strokeColor?: string;
  strokeWidth?: number;
  radius?: number;
  imgScale?: number;
  imgOffsetX?: number;
  imgOffsetY?: number;
  rotation?: number;
  // table
  tableRows?: string[]; // field keys in order
  tableCols?: 1|2; // 1=value only, 2=label+value
  tableShowLabel?: boolean;
  tableFill?: string;
  tableStroke?: string;
  tableStrokeWidth?: number;
  tablePadding?: number;
  tableRowHeight?: number;
  tableRowHeights?: number[];
  tableColWidths?: number[]; // px for each col
  tableColAligns?: ('left'|'center'|'right')[];
  tableColVAligns?: ('top'|'middle'|'bottom')[];
  tableColOrientations?: ('horizontal'|'vertical')[];
};

type BgTemplate = { id: string; name: string; src?: string; note?: string; group?: string };
const TEMPLATE_PRESETS: Record<string, Item[]> = {
  'template-1': [
    { id:'sch_name', type:'text', x:80, y:18, w:200, h:28, text:'FEMORAE ENGLISH MEDIUM SCHOOL', fontFamily:'helvetica', fontSize:14, color:'#ffffff', fontWeight:'bold', align:'left', rotation:0 },
    { id:'photo1', type:'photo', x:18, y:140, w:90, h:115, fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', shape:'rect', strokeColor:'#d1d5db', strokeWidth:1, radius:4, imgScale:1, imgOffsetX:0, imgOffsetY:0, rotation:0 },
    { id:'f_name', type:'field', x:125, y:140, w:160, h:26, fieldKey:'name', label:'Name', showLabel:false, icon:'none', fontFamily:'helvetica', fontSize:18, color:'#1f2937', fontWeight:'bold', align:'left', rotation:0 },
    { id:'f_class', type:'field', x:125, y:175, w:160, h:18, fieldKey:'class', label:'Class', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:11, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'f_house', type:'field', x:125, y:195, w:160, h:18, fieldKey:'house', label:'House', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:11, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'f_father', type:'field', x:125, y:215, w:160, h:18, fieldKey:'father_name', label:'Father', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:11, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'f_mother', type:'field', x:125, y:235, w:160, h:18, fieldKey:'mother_name', label:'Mother', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:11, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'f_place', type:'field', x:125, y:255, w:160, h:18, fieldKey:'place', label:'Place', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:11, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'f_mobile', type:'field', x:125, y:275, w:160, h:18, fieldKey:'mobile', label:'Mobile', showLabel:true, icon:'phone', fontFamily:'helvetica', fontSize:11, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'sign', type:'text', x:185, y:360, w:100, h:18, text:'Issuing Authority', fontFamily:'helvetica', fontSize:9, color:'#374151', fontWeight:'normal', align:'center', rotation:0 },
    { id:'addr', type:'text', x:20, y:415, w:260, h:16, text:'Vengara, Malappuram district, Kerala State', fontFamily:'helvetica', fontSize:8, color:'#ffffff', fontWeight:'normal', align:'center', rotation:0 },
    { id:'phone', type:'text', x:20, y:432, w:260, h:14, text:'7994527200', fontFamily:'helvetica', fontSize:8, color:'#ffffff', fontWeight:'normal', align:'center', rotation:0 },
  ],
  'school-bg-1': [
    { id:'sch_name', type:'text', x:20, y:18, w:260, h:28, text:'SCHOOL NAME', fontFamily:'helvetica', fontSize:18, color:'#1f2937', fontWeight:'bold', align:'center', rotation:0 },
    { id:'photo1', type:'photo', x:20, y:90, w:90, h:110, fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', shape:'rect', strokeColor:'#d1d5db', strokeWidth:1, radius:4, imgScale:1, imgOffsetX:0, imgOffsetY:0, rotation:0 },
    { id:'f_name', type:'field', x:125, y:95, w:160, h:24, fieldKey:'name', label:'Name', showLabel:false, icon:'none', fontFamily:'helvetica', fontSize:16, color:'#1f2937', fontWeight:'bold', align:'left', rotation:0 },
    { id:'f_adm', type:'field', x:125, y:125, w:160, h:18, fieldKey:'admission_no', label:'Admission No', showLabel:true, icon:'id', fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'f_class', type:'field', x:125, y:145, w:160, h:18, fieldKey:'class', label:'Class', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'f_parent', type:'field', x:125, y:165, w:160, h:18, fieldKey:'parent_name', label:'Parent', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'f_mobile', type:'field', x:125, y:185, w:160, h:18, fieldKey:'mobile', label:'Mobile', showLabel:true, icon:'phone', fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
    { id:'addr', type:'text', x:20, y:420, w:260, h:16, text:'School Address', fontFamily:'helvetica', fontSize:9, color:'#374151', fontWeight:'normal', align:'center', rotation:0 },
  ],
};
TEMPLATE_PRESETS['school-bg-2'] = TEMPLATE_PRESETS['school-bg-1'];
TEMPLATE_PRESETS['school-bg-3'] = TEMPLATE_PRESETS['school-bg-1'];
TEMPLATE_PRESETS['school-bg-4'] = TEMPLATE_PRESETS['school-bg-1'];
TEMPLATE_PRESETS['corporate-bg'] = [
  { id:'org', type:'text', x:20, y:20, w:260, h:28, text:'COMPANY NAME', fontFamily:'helvetica', fontSize:18, color:'#1f2937', fontWeight:'bold', align:'center', rotation:0 },
  { id:'photo1', type:'photo', x:100, y:70, w:100, h:110, fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', shape:'rect', strokeColor:'#d1d5db', strokeWidth:1, radius:4, imgScale:1, imgOffsetX:0, imgOffsetY:0, rotation:0 },
  { id:'f_name', type:'field', x:20, y:200, w:260, h:24, fieldKey:'name', label:'Name', showLabel:false, icon:'none', fontFamily:'helvetica', fontSize:18, color:'#1f2937', fontWeight:'bold', align:'center', rotation:0 },
  { id:'f_role', type:'field', x:20, y:230, w:260, h:18, fieldKey:'designation', label:'Designation', showLabel:false, icon:'none', fontFamily:'helvetica', fontSize:11, color:'#374151', fontWeight:'normal', align:'center', rotation:0 },
  { id:'f_id', type:'field', x:20, y:255, w:260, h:18, fieldKey:'employee_id', label:'Employee ID', showLabel:true, icon:'id', fontFamily:'helvetica', fontSize:10, color:'#374151', fontWeight:'normal', align:'center', rotation:0 },
  { id:'f_phone', type:'field', x:20, y:275, w:260, h:18, fieldKey:'mobile', label:'Mobile', showLabel:true, icon:'phone', fontFamily:'helvetica', fontSize:10, color:'#374151', fontWeight:'normal', align:'center', rotation:0 },
];
TEMPLATE_PRESETS['event-guest-bg'] = [
  { id:'ev', type:'text', x:20, y:20, w:260, h:28, text:'EVENT NAME', fontFamily:'helvetica', fontSize:20, color:'#1f2937', fontWeight:'bold', align:'center', rotation:0 },
  { id:'role', type:'text', x:20, y:55, w:260, h:20, text:'GUEST', fontFamily:'helvetica', fontSize:14, color:'#374151', fontWeight:'bold', align:'center', rotation:0 },
  { id:'photo1', type:'photo', x:95, y:100, w:110, h:120, fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', shape:'rect', strokeColor:'#d1d5db', strokeWidth:1, radius:6, imgScale:1, imgOffsetX:0, imgOffsetY:0, rotation:0 },
  { id:'f_name', type:'field', x:20, y:245, w:260, h:26, fieldKey:'name', label:'Name', showLabel:false, icon:'none', fontFamily:'helvetica', fontSize:20, color:'#1f2937', fontWeight:'bold', align:'center', rotation:0 },
  { id:'f_org', type:'field', x:20, y:275, w:260, h:18, fieldKey:'organization', label:'Organization', showLabel:false, icon:'none', fontFamily:'helvetica', fontSize:11, color:'#374151', fontWeight:'normal', align:'center', rotation:0 },
];
TEMPLATE_PRESETS['event-judge-bg'] = JSON.parse(JSON.stringify(TEMPLATE_PRESETS['event-guest-bg'])).map((i:any)=> i.id==='role'?{...i,text:'JUDGE'}:i);
TEMPLATE_PRESETS['event-media-bg'] = JSON.parse(JSON.stringify(TEMPLATE_PRESETS['event-guest-bg'])).map((i:any)=> i.id==='role'?{...i,text:'MEDIA'}:i);
TEMPLATE_PRESETS['event-mashap-bg'] = JSON.parse(JSON.stringify(TEMPLATE_PRESETS['event-guest-bg'])).map((i:any)=> i.id==='role'?{...i,text:'MASHAP'}:i);

TEMPLATE_PRESETS['darussalam'] = [
  { id:'d_school', type:'text', x:20, y:14, w:260, h:30, text:'DARUSSALAM', fontFamily:'times', fontSize:24, color:'#680D39', fontWeight:'bold', align:'center', rotation:0 },
  { id:'d_sub', type:'text', x:20, y:44, w:260, h:16, text:'ENGLISH MEDIUM SCHOOL', fontFamily:'helvetica', fontSize:9, color:'#E75B9E', fontWeight:'bold', align:'center', rotation:0 },
  { id:'d_phones', type:'text', x:20, y:62, w:260, h:14, text:'8138981994  |  9645569493  |  8891334151', fontFamily:'helvetica', fontSize:7, color:'#374151', fontWeight:'normal', align:'center', rotation:0 },
  { id:'d_photo', type:'photo', x:95, y:88, w:110, h:130, fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', shape:'rect', strokeColor:'#E75B9E', strokeWidth:2, radius:4, imgScale:1, imgOffsetX:0, imgOffsetY:0, rotation:0 },
  { id:'d_name', type:'field', x:20, y:228, w:260, h:24, fieldKey:'name', label:'Name', showLabel:false, icon:'none', fontFamily:'helvetica', fontSize:18, color:'#111111', fontWeight:'bold', align:'center', rotation:0 },
  { id:'d_adm', type:'field', x:90, y:252, w:120, h:18, fieldKey:'admission_no', label:'Ad.No', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:10, color:'#ffffff', fontWeight:'bold', align:'center', rotation:0 },
  { id:'d_batch', type:'field', x:20, y:282, w:260, h:16, fieldKey:'batch', label:'Batch', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:10, color:'#111111', fontWeight:'normal', align:'left', rotation:0 },
  { id:'d_parent', type:'field', x:20, y:300, w:260, h:16, fieldKey:'parent_name', label:'Parent', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:10, color:'#111111', fontWeight:'normal', align:'left', rotation:0 },
  { id:'d_addr', type:'field', x:20, y:318, w:260, h:16, fieldKey:'address', label:'Address', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:10, color:'#111111', fontWeight:'normal', align:'left', rotation:0 },
  { id:'d_bus', type:'field', x:20, y:336, w:260, h:16, fieldKey:'bus_point', label:'Bus Point', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:10, color:'#111111', fontWeight:'normal', align:'left', rotation:0 },
  { id:'d_dob', type:'field', x:20, y:354, w:260, h:16, fieldKey:'dob', label:'DoB', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:10, color:'#111111', fontWeight:'normal', align:'left', rotation:0 },
  { id:'d_mobile', type:'field', x:20, y:372, w:260, h:16, fieldKey:'mobile', label:'Mobile', showLabel:true, icon:'phone', fontFamily:'helvetica', fontSize:10, color:'#111111', fontWeight:'normal', align:'left', rotation:0 },
  { id:'d_footer1', type:'text', x:20, y:418, w:260, h:14, text:'Vengara Achanambalam road', fontFamily:'helvetica', fontSize:8, color:'#374151', fontWeight:'normal', align:'center', rotation:0 },
  { id:'d_footer2', type:'text', x:20, y:432, w:260, h:14, text:'Cherur PO, Malappuram - 676304', fontFamily:'helvetica', fontSize:8, color:'#374151', fontWeight:'normal', align:'center', rotation:0 },
];

const BG_TEMPLATES: BgTemplate[] = [
  { id: 'blank', name: 'Blank', note: 'Start from empty canvas', group: 'Basic' },
  { id: 'school-bg-1', name: 'School BG 1', src: '/templates/school-school-1-school-1-background-01.png', note: 'Editable background', group: 'School' },
  { id: 'school-bg-2', name: 'School BG 2', src: '/templates/school-school-1-school-1-background-02.png', note: 'Editable background', group: 'School' },
  { id: 'school-bg-3', name: 'School BG 3', src: '/templates/school-school-1-school-1-background-03.png', note: 'Editable background', group: 'School' },
  { id: 'school-bg-4', name: 'School BG 4', src: '/templates/school-school-1-school-1-background-04.png', note: 'Editable background', group: 'School' },
  { id: 'school-1', name: 'School Design 1', src: '/templates/school-school-1-schoola-1.png', note: 'Use as background / overlay fields', group: 'School' },
  { id: 'school-2', name: 'School Design 2', src: '/templates/school-school-1-schoola-12.png', note: 'Use as background / overlay fields', group: 'School' },
  { id: 'school-3', name: 'School Design 3', src: '/templates/school-school-1-schoola-13.png', note: 'Use as background / overlay fields', group: 'School' },
  { id: 'school-4', name: 'School Design 4', src: '/templates/school-school-1-schoola-14.png', note: 'Use as background / overlay fields', group: 'School' },
  { id: 'corporate-bg', name: 'Corporate BG', src: '/templates/corporate-corporate-1-corporate-background.png', note: 'Editable background', group: 'Corporate' },
  { id: 'corporate', name: 'Corporate Design', src: '/templates/corporate-corporate-1-corporate.png', note: 'Use as background / overlay fields', group: 'Corporate' },
  { id: 'event-guest-bg', name: 'Guest BG', src: '/templates/event-event-1-guest-background.png', note: 'Editable background', group: 'Event' },
  { id: 'event-guest', name: 'Guest Design', src: '/templates/event-event-1-guest.png', note: 'Use as background / overlay fields', group: 'Event' },
  { id: 'event-judge-bg', name: 'Judge BG', src: '/templates/event-event-1-judge-background.png', note: 'Editable background', group: 'Event' },
  { id: 'event-judge', name: 'Judge Design', src: '/templates/event-event-1-judge.png', note: 'Use as background / overlay fields', group: 'Event' },
  { id: 'event-media-bg', name: 'Media BG', src: '/templates/event-event-1-media-background.png', note: 'Editable background', group: 'Event' },
  { id: 'event-media', name: 'Media Design', src: '/templates/event-event-1-media.png', note: 'Use as background / overlay fields', group: 'Event' },
  { id: 'event-mashap-bg', name: 'Mashap BG', src: '/templates/event-event-1-mashap-background.png', note: 'Editable background', group: 'Event' },
  { id: 'event-mashap', name: 'Mashap Design', src: '/templates/event-event-1-mashap.png', note: 'Use as background / overlay fields', group: 'Event' },
  { id: 'template-1', name: 'Template 1', src: '/templates/template-1.png', note: 'Original template', group: 'Other' },
  { id: 'darussalam', name: 'Darussalam (Editable)', note: 'Editable preset with CSV-bound fields', group: 'School' },
];

const CARD_W = 300; // preview px
const CARD_H = 460;

const DEFAULT_FIELDS: FieldDef[] = [
  { key: 'class', label: 'Class' },
  { key: 'division', label: 'Division' },
  { key: 'father_name', label: 'Father' },
  { key: 'mother_name', label: 'Mother' },
  { key: 'mobile', label: 'Mobile' },
];

const DEFAULT_STUDENTS: StudentRow[] = [
  { id:'s1', name:'STUDENT NAME', admission_no:'A1001', class:'UKG', division:'A', father_name:'Father name', mother_name:'Mother Name', mobile:'8138981994', photoMatch:'missing' },
  { id:'s2', name:'Diya Menon', admission_no:'A1002', class:'LKG', division:'B', father_name:'Rajesh Menon', mother_name:'Anitha Menon', mobile:'9876543210', photoMatch:'missing' },
];

const normalizeKey = (v:string) => (v||'').toLowerCase().trim().replace(/[\s\-]+/g,'_').replace(/[^a-z0-9_]/g,'');
const normalizeMatch = (v:string) => (v||'').toLowerCase().replace(/[\s_\-]/g,'').trim();
const prettyLabel = (key:string) => key.replace(/_/g,' ').replace(/\b\w/g,m=>m.toUpperCase()).trim() || 'Field';
const readFileAsDataUrl = (file:File) => new Promise<string>((resolve,reject)=>{ const r=new FileReader(); r.onload=()=>resolve(String(r.result)); r.onerror=()=>reject(r.error); r.readAsDataURL(file); });
const hexToRgb = (hex:string) => { const m=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex||''); return m?{r:parseInt(m[1],16),g:parseInt(m[2],16),b:parseInt(m[3],16)}:{r:31,g:41,b:55}; };

export function IdCardStudio() {
  const [bgId, setBgId] = useState<string>('blank');
  const bg = BG_TEMPLATES.find(b=>b.id===bgId) || BG_TEMPLATES[0];
  const [fields, setFields] = useState<FieldDef[]>(DEFAULT_FIELDS);
  const [students, setStudents] = useState<StudentRow[]>(DEFAULT_STUDENTS);
  const [selectedStudent, setSelectedStudent] = useState(0);
  const [items, setItems] = useState<Item[]>([
    { id:'t1', type:'text', x:20, y:6, w:260, h:28, text:'SCHOOL NAME', fontFamily:'helvetica', fontSize:20, color:'#1f2937', fontWeight:'bold', align:'center', rotation:0 },
    { id:'p1', type:'photo', x:20, y:80, w:90, h:110, fontFamily:'helvetica', fontSize:10, color:'#1f2937', fontWeight:'normal', align:'left', shape:'rect', strokeColor:'#d1d5db', strokeWidth:1, radius:6, imgScale:1, imgOffsetX:0,imgOffsetY:0,rotation:0 },
    { id:'f_name', type:'field', x:130, y:85, w:150, h:24, fieldKey:'name', label:'Name', showLabel:false, icon:'none', fontFamily:'helvetica', fontSize:16, color:'#1f2937', fontWeight:'bold', align:'left', rotation:0 },
    { id:'f_class', type:'field', x:130, y:120, w:150, h:18, fieldKey:'class', label:'Class', showLabel:true, icon:'none', fontFamily:'helvetica', fontSize:11, color:'#1f2937', fontWeight:'normal', align:'left', rotation:0 },
  ]);
  const [selectedId, setSelectedId] = useState<string | null>('t1');
  const historyRef = useRef<Item[][]>([]);
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const pushHistory = () => { historyRef.current.push(JSON.parse(JSON.stringify(itemsRef.current))); if (historyRef.current.length > 80) historyRef.current.shift(); };
  const undo = () => { const prev = historyRef.current.pop(); if (prev) setItems(prev); };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target as HTMLElement)?.isContentEditable) return;
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
      if ((e.key === 'Backspace' || e.key === 'Delete') && selectedId) { e.preventDefault(); pushHistory(); setItems(prev=>prev.filter(i=>i.id!==selectedId)); setSelectedId(null); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId]);
  const [csvError, setCsvError] = useState<string | null>(null);
  const [photoReport, setPhotoReport] = useState<{matched:number;missing:number;extras:string[];duplicates:string[]}|null>(null);
  const [generating, setGenerating] = useState(false);
  const [generateMsg, setGenerateMsg] = useState<string | null>(null);
  const [guides, setGuides] = useState<{x?:number;y?:number}>({});

  const dragRef = useRef<{id:string; ox:number; oy:number; mode:'move'|'resize'}|null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const csvRef = useRef<HTMLInputElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);
  const photosRef = useRef<HTMLInputElement>(null);
  const rowPhotoRef = useRef<HTMLInputElement>(null);
  const imageItemRef = useRef<HTMLInputElement>(null);
  const [assigningRowId, setAssigningRowId] = useState<string | null>(null);
  const [pendingImageItem, setPendingImageItem] = useState(false);

  const selected = students[selectedStudent] || students[0];
  const selectedItem = items.find(i=>i.id===selectedId) || null;

  const stats = useMemo(()=>{ const matched=students.filter(s=>!!s.photoDataUrl).length; return {total:students.length,matched,missing:students.length-matched}; },[students]);

  const addText = () => { pushHistory(); const id=`t_${Date.now()}`; setItems(p=>[...p,{id,type:'text',x:30,y:30,w:180,h:24,text:'New text',fontFamily:'helvetica',fontSize:12,color:'#1f2937',fontWeight:'normal',align:'left',rotation:0}]); setSelectedId(id); };
  const addPhoto = () => { pushHistory(); const id=`p_${Date.now()}`; setItems(p=>[...p,{id,type:'photo',x:20,y:80,w:90,h:110,fontFamily:'helvetica',fontSize:10,color:'#1f2937',fontWeight:'normal',align:'left',shape:'rect',strokeColor:'#d1d5db',strokeWidth:1,radius:6,imgScale:1,imgOffsetX:0,imgOffsetY:0,rotation:0}]); setSelectedId(id); };
  const addTable = () => { pushHistory(); const id=`tbl_${Date.now()}`; const rows = fields.slice(0,4).map(f=>f.key); setItems(p=>[...p,{id,type:'table',x:120,y:120,w:170,h:80,fontFamily:'helvetica',fontSize:10,color:'#1f2937',fontWeight:'normal',align:'left',rotation:0,tableRows: rows, tableCols:2, tableShowLabel:true, tableFill:'#ffffff', tableStroke:'#9ca3af', tableStrokeWidth:1, tablePadding:4, tableRowHeight:22, tableRowHeights: rows.map(()=>22), tableColWidths:[70,100], tableColAligns:['left','left'], tableColVAligns:['middle','middle'], tableColOrientations:['horizontal','horizontal'] }]); setSelectedId(id); };
  const addFieldItem = (field:FieldDef) => { pushHistory(); const id=`f_${field.key}_${Date.now()}`; setItems(p=>[...p,{id,type:'field',x:130,y:120,w:150,h:20,fieldKey:field.key,label:field.label,showLabel:true,icon:'none',fontFamily:'helvetica',fontSize:11,color:'#1f2937',fontWeight:'normal',align:'left',rotation:0}]); setSelectedId(id); };
  const addImageItem = () => { setPendingImageItem(true); imageItemRef.current?.click(); };

  const onImageItemFile = async (file?: File|null) => { if(!file) return; pushHistory(); const dataUrl=await readFileAsDataUrl(file); const id=`img_${Date.now()}`; setItems(p=>[...p,{id,type:'image',x:10,y:10,w:60,h:30,dataUrl,fontFamily:'helvetica',fontSize:10,color:'#1f2937',fontWeight:'normal',align:'left',shape:'rect',strokeColor:'#d1d5db',strokeWidth:0,radius:4,imgScale:1,imgOffsetX:0,imgOffsetY:0,rotation:0}]); setSelectedId(id); setPendingImageItem(false); };
  const replaceSelectedImage = async (file?: File|null) => { if(!file || !selectedItem || selectedItem.type!=='image') return; const dataUrl=await readFileAsDataUrl(file); updateItem(selectedItem.id,{dataUrl}); };

  const updateItem = (id:string, patch:Partial<Item>) => setItems(prev=>prev.map(i=>i.id===id?{...i,...patch}:i));
  const deleteSelected = () => { if(!selectedId) return; pushHistory(); setItems(prev=>prev.filter(i=>i.id!==selectedId)); setSelectedId(null); };
  const duplicateSelected = () => { if(!selectedItem) return; pushHistory(); const id=`${selectedItem.type}_${Date.now()}`; setItems(prev=>[...prev,{...selectedItem,id,x:selectedItem.x+10,y:selectedItem.y+10}]); setSelectedId(id); };

  const onPointerDown = (e: React.PointerEvent, id:string, mode:'move'|'resize') => {
    e.stopPropagation(); e.preventDefault();
    const item = items.find(i=>i.id===id); if(!item) return;
    const rect = canvasRef.current?.getBoundingClientRect(); if(!rect) return;
    setSelectedId(id);
    pushHistory(); dragRef.current = { id, mode, ox: e.clientX - rect.left - item.x, oy: e.clientY - rect.top - item.y };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current; if(!d) return;
    const rect = canvasRef.current?.getBoundingClientRect(); if(!rect) return;
    const item = itemsRef.current.find(i=>i.id===d.id); if(!item) return;
    if (d.mode==='move') {
      let x = Math.min(CARD_W - 20, Math.max(0, e.clientX - rect.left - d.ox));
      let y = Math.min(CARD_H - 20, Math.max(0, e.clientY - rect.top - d.oy));
      // snap to grid/center/other items
      const snap = 5;
      const gx: number[] = [0, CARD_W/2 - item.w/2, CARD_W - item.w];
      const gy: number[] = [0, CARD_H/2 - item.h/2, CARD_H - item.h];
      itemsRef.current.forEach(o => { if(o.id===d.id) return; gx.push(o.x, o.x+o.w, o.x+o.w/2 - item.w/2); gy.push(o.y, o.y+o.h, o.y+o.h/2 - item.h/2); });
      let snappedX: number|undefined; let snappedY: number|undefined;
      for(const v of gx){ if(Math.abs(x-v) <= snap){ x=v; snappedX=v; break; } }
      for(const v of gy){ if(Math.abs(y-v) <= snap){ y=v; snappedY=v; break; } }
      setGuides({x: snappedX !== undefined ? snappedX : undefined, y: snappedY !== undefined ? snappedY : undefined});
      updateItem(d.id,{x,y});
    } else {
      const w = Math.max(30, e.clientX - rect.left - item.x);
      const h = Math.max(18, e.clientY - rect.top - item.y);
      updateItem(d.id,{w,h});
    }
  };
  const onPointerUp = () => { dragRef.current = null; setGuides({}); };

  const onCsvUpload = async (file?: File|null) => {
    if(!file) return; setCsvError(null);
    try {
      const Papa = (await import('papaparse')).default;
      const parsed = Papa.parse<Record<string,string>>(await file.text(), { header:true, skipEmptyLines:true });
      if (parsed.errors?.length) setCsvError(parsed.errors[0].message);
      const rawRows = (parsed.data||[]).filter(r=>Object.values(r||{}).some(v=>String(v??'').trim()!==''));
      if(!rawRows.length){ setCsvError('No valid rows found.'); return; }
      const headers = (parsed.meta.fields || Object.keys(rawRows[0]||[])).map(h=>normalizeKey(h)).filter(Boolean);
      const nameKey = headers.find(h=>['name','student_name','studentname'].includes(h)) || 'name';
      const admKey = headers.find(h=>['admission_no','admission_number','admissionno','adm_no','id_no','roll_no','id'].includes(h)) || 'admission_no';
      const fieldKeys = headers.filter(h=>![nameKey,admKey,'photo','photo_filename','photofilename'].includes(h));

      const rows: StudentRow[] = rawRows.map((r,i)=>{
        const norm:Record<string,string>={}; Object.keys(r||{}).forEach(k=>{ norm[normalizeKey(k)] = String((r as any)[k] ?? '').trim(); });
        const row: StudentRow = { id:`r${i+1}`, name:norm[nameKey]||norm['name']||'', admission_no:norm[admKey]||norm['admission_no']||'', photoMatch:'missing' };
        headers.forEach(h=>{ if(!(h in row)) row[h]=norm[h]||''; });
        return row;
      });

      // auto-create/merge field placeholders list (NOT forcing onto canvas; user drags)
      setFields(prev => {
        const existing = new Map(prev.map(f=>[f.key,f]));
        const merged: FieldDef[] = [];
        fieldKeys.forEach(k=> merged.push(existing.get(k) || {key:k,label:prettyLabel(k)}));
        // keep name/admission as available system fields
        const hasName = merged.find(f=>f.key==='name');
        const hasAdm = merged.find(f=>f.key==='admission_no');
        const final = [...(hasName?[]:[{key:'name',label:'Name'} as FieldDef]), ...(hasAdm?[]:[{key:'admission_no',label:'Admission No'} as FieldDef]), ...merged];
        return final.length?final:prev;
      });

      setStudents(rows); setSelectedStudent(0); setPhotoReport(null); setGenerateMsg(null);
    } catch(e:any){ setCsvError(e?.message||'Failed to parse CSV'); }
  };

  const applyPhotoMap = (photoMap: Map<string,string>) => {
    const used=new Set<string>(); const extras:string[]=[];
    const next = students.map(s=>{ const key=normalizeMatch(s.admission_no||''); const match=key?photoMap.get(key):undefined; if(match){used.add(key); return {...s,photoDataUrl:match,photoMatch:'auto' as const}; } return s; });
    for(const [k] of photoMap.entries()) if(!used.has(k)) extras.push(k);
    const matched=next.filter(s=>!!s.photoDataUrl).length; setStudents(next); setPhotoReport({matched,missing:next.length-matched,extras,duplicates:[]}); setGenerateMsg(null);
  };

  const onZipUpload = async (file?: File|null) => {
    if(!file) return; setCsvError(null);
    try{
      const JSZip=(await import('jszip')).default; const zip=await JSZip.loadAsync(file);
      const entries = Object.values(zip.files).filter(f=>!f.dir && /\.(jpe?g|png|webp)$/i.test(f.name));
      const photoMap=new Map<string,string>(); const duplicates:string[]=[];
      for(const entry of entries){ const base=entry.name.split('/').pop()||entry.name; const key=normalizeMatch(base.replace(/\.(jpe?g|png|webp)$/i,'')); if(!key) continue; if(photoMap.has(key)){duplicates.push(base); continue;} const blob=await entry.async('blob'); photoMap.set(key, await readFileAsDataUrl(new File([blob],base,{type:blob.type||'image/jpeg'}))); }
      const used=new Set<string>();
      const next = students.map(s=>{ const key=normalizeMatch(s.admission_no||''); const match=key?photoMap.get(key):undefined; if(match){used.add(key); return {...s,photoDataUrl:match,photoMatch:'auto' as const}; } return {...s, photoMatch:s.photoDataUrl?s.photoMatch:('missing' as const)}; });
      const extras:string[]=[]; for(const [k] of photoMap.entries()) if(!used.has(k)) extras.push(k);
      const matched=next.filter(s=>!!s.photoDataUrl).length; setStudents(next); setPhotoReport({matched,missing:next.length-matched,extras,duplicates}); setGenerateMsg(null);
    }catch(e:any){ setCsvError(e?.message||'Failed to read ZIP'); }
  };

  const onPhotosUpload = async (files: FileList|null) => {
    if(!files || !files.length) return;
    try{ const photoMap=new Map<string,string>(); for(const file of Array.from(files)){ const key=normalizeMatch(file.name.replace(/\.(jpe?g|png|webp)$/i,'')); if(!key||photoMap.has(key)) continue; photoMap.set(key, await readFileAsDataUrl(file)); } applyPhotoMap(photoMap); } catch(e:any){ setCsvError(e?.message||'Failed to read photos'); }
  };

  const assignPhotoToStudent = async (studentId:string, file?: File|null) => {
    if(!file) return; const dataUrl=await readFileAsDataUrl(file);
    setStudents(prev=>{ const next=prev.map(s=>s.id===studentId?{...s,photoDataUrl:dataUrl,photoMatch:'manual' as const}:s); const matched=next.filter(s=>!!s.photoDataUrl).length; setPhotoReport(r=>({matched,missing:next.length-matched,extras:r?.extras||[],duplicates:r?.duplicates||[]})); return next; });
  };

  const generatePdf = async () => {
    setGenerating(true); setGenerateMsg(null);
    try{
      const { jsPDF } = await import('jspdf');
      const W=60,H=92; // mm
      const doc = new jsPDF({ orientation:'portrait', unit:'mm', format:[W,H] });
      let bgDataUrl: string | null = null;
      if (bg.src) { try { const res = await fetch(bg.src); const blob = await res.blob(); bgDataUrl = await readFileAsDataUrl(new File([blob],'bg.png',{type:blob.type||'image/png'})); } catch {} }
      const draw = async (s:StudentRow, idx:number) => {
        if(idx>0) doc.addPage([W,H],'portrait');
        doc.setFillColor(255,255,255); doc.rect(0,0,W,H,'F');
        if (bgDataUrl) { try { doc.addImage(bgDataUrl,'PNG',0,0,W,H,undefined,'FAST'); } catch {} }
        for(const item of items){
          const x = (item.x/CARD_W)*W; const y=(item.y/CARD_H)*H; const w=(item.w/CARD_W)*W; const h=(item.h/CARD_H)*H;
          const maskImage = async (dataUrl:string, targetW:number, targetH:number, shape:'rect'|'circle', radius:number, scale:number, offX:number, offY:number, mode:'cover'|'contain') => {
            const img = await new Promise<HTMLImageElement>((resolve, reject) => { const im = new Image(); im.onload=()=>resolve(im); im.onerror=reject; im.src=dataUrl; });
            const c = document.createElement('canvas');
            const pxW = Math.max(50, Math.round(targetW * 8)); const pxH = Math.max(50, Math.round(targetH * 8));
            c.width = pxW; c.height = pxH;
            const ctx = c.getContext('2d')!;
            ctx.clearRect(0,0,pxW,pxH);
            // clip
            ctx.save();
            if (shape === 'circle') {
              ctx.beginPath(); ctx.ellipse(pxW/2, pxH/2, pxW/2, pxH/2, 0, 0, Math.PI*2); ctx.closePath(); ctx.clip();
            } else {
              const r = Math.max(0, radius) * 8;
              const rr = Math.min(r, pxW/2, pxH/2);
              ctx.beginPath();
              ctx.moveTo(rr,0); ctx.arcTo(pxW,0,pxW,pxH,rr); ctx.arcTo(pxW,pxH,0,pxH,rr); ctx.arcTo(0,pxH,0,0,rr); ctx.arcTo(0,0,pxW,0,rr); ctx.closePath(); ctx.clip();
            }
            // draw image
            const ir = mode === 'contain' ? Math.min(pxW/img.width, pxH/img.height) : Math.max(pxW/img.width, pxH/img.height);
            const dw = img.width * ir * scale;
            const dh = img.height * ir * scale;
            const dx = (pxW - dw)/2 + (offX/100)*pxW;
            const dy = (pxH - dh)/2 + (offY/100)*pxH;
            ctx.drawImage(img, dx, dy, dw, dh);
            ctx.restore();
            return c.toDataURL('image/png');
          };

          if(item.type==='image'){
            if(item.dataUrl){
              try{
                const masked = await maskImage(item.dataUrl, w, h, (item.shape as any)||'rect', item.radius||0, item.imgScale||1, item.imgOffsetX||0, item.imgOffsetY||0, 'contain');
                doc.addImage(masked, 'PNG', x, y, w, h, undefined, 'FAST');
              }catch{
                try{ const fmt=item.dataUrl.includes('image/png')?'PNG':'JPEG'; doc.addImage(item.dataUrl,fmt,x,y,w,h,undefined,'FAST'); }catch{}
              }
            }
            if((item.strokeWidth||0) > 0){ const sc=hexToRgb(item.strokeColor||'#d1d5db'); doc.setDrawColor(sc.r,sc.g,sc.b); doc.setLineWidth(Math.max(0.1,(item.strokeWidth||0)*0.2)); if(item.shape==='circle'){ doc.circle(x+w/2,y+h/2,Math.min(w,h)/2,'S'); } else { doc.roundedRect(x,y,w,h,(item.radius||0)*0.2,(item.radius||0)*0.2,'S'); } }
          }
          if(item.type==='photo'){
            if(s.photoDataUrl){
              try{
                const masked = await maskImage(s.photoDataUrl, w, h, (item.shape as any)||'rect', item.radius||0, item.imgScale||1, item.imgOffsetX||0, item.imgOffsetY||0, 'cover');
                doc.addImage(masked, 'PNG', x, y, w, h, undefined, 'FAST');
              }catch{
                try{ const fmt=s.photoDataUrl.includes('image/png')?'PNG':'JPEG'; doc.addImage(s.photoDataUrl,fmt,x,y,w,h,undefined,'FAST'); }catch{}
              }
            } else {
              const sc=hexToRgb(item.strokeColor||'#d1d5db');
              doc.setDrawColor(sc.r,sc.g,sc.b); doc.setLineWidth(Math.max(0.1,(item.strokeWidth||0)*0.2)); doc.setFillColor(245,245,245);
              if(item.shape==='circle'){ doc.circle(x+w/2,y+h/2,Math.min(w,h)/2,'FD'); } else { doc.roundedRect(x,y,w,h,(item.radius||0)*0.2,(item.radius||0)*0.2,'FD'); }
              doc.setTextColor(160); doc.setFontSize(5); doc.text('PHOTO', x+w/2, y+h/2, {align:'center'});
            }
            if((item.strokeWidth||0) > 0){ const sc=hexToRgb(item.strokeColor||'#d1d5db'); doc.setDrawColor(sc.r,sc.g,sc.b); doc.setLineWidth(Math.max(0.1,(item.strokeWidth||0)*0.2)); if(item.shape==='circle'){ doc.circle(x+w/2,y+h/2,Math.min(w,h)/2,'S'); } else { doc.roundedRect(x,y,w,h,(item.radius||0)*0.2,(item.radius||0)*0.2,'S'); } }
          }
          if(item.type==='table'){
            const rows = (item.tableRows||[]).map(k => fields.find(f=>f.key===k) || {key:k,label:prettyLabel(k)});
            const cols = item.tableCols || 2;
            const defaultColW = cols===2 ? [w*0.45, w*0.55] : [w];
            const colWs = (item.tableColWidths && item.tableColWidths.length===cols) ? item.tableColWidths.map(cw => (cw/CARD_W)*W) : defaultColW;
            const pad = ((item.tablePadding||4)/CARD_W)*W;
            const stroke = hexToRgb(item.tableStroke||'#9ca3af');
            const fillOn = item.tableFill && item.tableFill !== 'transparent';
            const fill = hexToRgb(item.tableFill||'#ffffff');
            doc.setDrawColor(stroke.r,stroke.g,stroke.b);
            doc.setLineWidth(Math.max(0.1,(item.tableStrokeWidth||1)*0.2));
            let ry = y;
            rows.forEach((f,ri)=>{
              const baseRh = ((item.tableRowHeights && item.tableRowHeights[ri]) || item.tableRowHeight || 0);
              const vals = cols===2 ? [f.label, String((s as any)[f.key] || '-')] : [String((s as any)[f.key] || '-')];
              // estimate auto height using jsPDF wrapping
              let neededMm = 6;
              vals.forEach((val,ci)=>{
                const orient = (item.tableColOrientations && item.tableColOrientations[ci]) || 'horizontal';
                const cwMm = ((item.tableColWidths && item.tableColWidths[ci]) || (cols===2?(ci===0?item.w*0.45:item.w*0.55):item.w)) / CARD_W * W;
                const fontSizePt = Math.max(5, item.fontSize * 0.5);
                doc.setFont(item.fontFamily, (cols===2 && ci===0) ? 'bold' : (item.fontWeight==='bold'?'bold':'normal'));
                doc.setFontSize(fontSizePt);
                const maxW = Math.max(4, cwMm - pad*2);
                const lines = orient==='vertical' ? [String(val||'')] : (doc.splitTextToSize(String(val||''), maxW) as string[]);
                const lineH = fontSizePt * 0.45;
                neededMm = Math.max(neededMm, lines.length * lineH + pad*2 + 1.5);
              });
              const baseMm = (baseRh || 0) / CARD_H * H;
              const rowH = Math.max(baseMm, neededMm);
              let cx = x;
              vals.forEach((val,ci)=>{
                const cw = colWs[ci] || w/cols;
                if (fillOn) { doc.setFillColor(fill.r,fill.g,fill.b); doc.rect(cx, ry, cw, rowH, 'FD'); }
                else { doc.rect(cx, ry, cw, rowH, 'S'); }
                const align = ((item.tableColAligns && item.tableColAligns[ci]) || item.align || 'left') as any;
                const v = (item.tableColVAligns && item.tableColVAligns[ci]) || 'middle';
                const orient = (item.tableColOrientations && item.tableColOrientations[ci]) || 'horizontal';
                const rgb = hexToRgb(item.color);
                doc.setTextColor(rgb.r,rgb.g,rgb.b);
                doc.setFont(item.fontFamily, (cols===2 && ci===0) ? 'bold' : (item.fontWeight==='bold'?'bold':'normal'));
                const fontSizePt = Math.max(5, item.fontSize * 0.5);
                doc.setFontSize(fontSizePt);
                const tx = align==='center' ? cx + cw/2 : align==='right' ? cx + cw - pad : cx + pad;
                if (orient==='vertical') {
                  doc.text(String(val), cx + cw/2, ry + rowH/2, {align:'center', maxWidth: rowH-pad*2, angle:90});
                } else {
                  const maxW = Math.max(4, cw - pad*2);
                  const lines = doc.splitTextToSize(String(val||''), maxW) as string[];
                  const lineH = fontSizePt * 0.45; // mm approx
                  const textH = Math.max(lineH, lines.length * lineH);
                  let startY = v==='top' ? ry + pad + lineH : v==='bottom' ? ry + rowH - pad - textH + lineH : ry + (rowH - textH)/2 + lineH;
                  for (const line of lines) {
                    doc.text(String(line), tx, startY, {align, maxWidth: maxW});
                    startY += lineH;
                  }
                }
                cx += cw;
              });
              ry += rowH;
            });
          }
          if(item.type==='text' || item.type==='field'){
            const value = item.type==='field' ? (s[item.fieldKey||''] || '') : (item.text||'');
            const iconMap: any = { phone:'Tel ', mail:'@ ', location:'Loc ', user:'', id:'# ', none:'' };
            const iconPrefix = iconMap[item.icon || 'none'] || '';
            const txt = item.type==='field'
              ? `${iconPrefix}${item.showLabel === false ? '' : `${item.label || prettyLabel(item.fieldKey||'')}: `}${value || '-'}`
              : `${iconPrefix}${value || ''}`;
            const rgb = hexToRgb(item.color);
            doc.setTextColor(rgb.r,rgb.g,rgb.b);
            doc.setFont(item.fontFamily, item.fontWeight==='bold'?'bold':'normal');
            doc.setFontSize(Math.max(5, item.fontSize*0.5));
            const lines = doc.splitTextToSize(txt || '', Math.max(5,w));
            let ty = y + Math.max(3, item.fontSize*0.35);
            const angle = -(item.rotation || 0);
            for(const line of lines.slice(0,8)){
              const tx = item.align==='center' ? x+w/2 : item.align==='right' ? x+w-1 : x+0.5;
              if (angle) doc.text(String(line), tx, ty, {align:item.align, maxWidth:Math.max(5,w), angle});
              else doc.text(String(line), tx, ty, {align:item.align, maxWidth:Math.max(5,w)});
              ty += Math.max(3, item.fontSize*0.35);
            }
          }
        }
      };
      for(let i=0;i<students.length;i++){ await draw(students[i], i); }
      doc.save(`femorae-id-cards-${students.length}.pdf`);
      setGenerateMsg(`Generated PDF for ${students.length} card(s).`);
    }catch(e:any){ setGenerateMsg(e?.message||'Failed to generate PDF'); }
    finally{ setGenerating(false); }
  };

  return (
    <div className="mx-auto max-w-[1700px] px-4 py-6 sm:px-6">
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-700">Phase 1 · ID Card Studio</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-brand-green sm:text-4xl">Drag & drop ID card builder</h1>
        <p className="mt-2 text-sm text-gray-600">Blank canvas. Upload CSV → field placeholders appear automatically. Drag fields, photo, text and images onto the card.</p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[320px_minmax(0,1fr)_320px]">
        {/* LEFT toolbox */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-bold text-brand-green">Background / Template</h2>
          <p className="mt-1 text-[11px] text-gray-500">Pick a template background, then drag fields/logo/photo on top to make it editable.</p>
          <div className="mt-3 max-h-[360px] overflow-auto pr-1">
            {(['Basic','School','Corporate','Event','Other'] as const).map(group => {
              const items = BG_TEMPLATES.filter(t => t.group === group);
              if (!items.length) return null;
              return (
                <div key={group} className="mb-3">
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-gray-400">{group}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {items.map(t => (
                      <button key={t.id} type="button" onClick={()=>setBgId(t.id)} className={`rounded-xl border p-2 text-left ${bgId===t.id?'border-primary-500 bg-primary-50':'border-gray-200 hover:border-gray-300'}`}>
                        <div className="aspect-[3/4] w-full overflow-hidden rounded-md bg-gray-100 border border-gray-100">
                          {t.src ? <img src={t.src} alt={t.name} className="h-full w-full object-cover" /> : <div className="h-full w-full bg-white" />}
                        </div>
                        <p className="mt-1 text-[10px] font-semibold text-gray-800 leading-tight">{t.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          {bg.src && <p className="mt-2 text-[11px] text-gray-500">Selected: {bg.name}. Drag/edit elements over it.</p>}
          {TEMPLATE_PRESETS[bgId] && (
            <button type="button" onClick={()=>{ pushHistory(); setItems(JSON.parse(JSON.stringify(TEMPLATE_PRESETS[bgId]))); setSelectedId(null); }} className="mt-2 w-full rounded-lg bg-primary-50 border border-primary-200 px-3 py-2 text-xs font-semibold text-primary-800 hover:bg-primary-100">
              Apply editable layout (pre-placed fields)
            </button>
          )}

          <h2 className="mt-5 text-sm font-bold text-brand-green">Toolbox</h2>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" onClick={addText} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"><Type className="h-4 w-4"/>Text</button>
            <button type="button" onClick={addPhoto} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"><User className="h-4 w-4"/>Photo</button>
            <button type="button" onClick={addImageItem} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"><ImagePlus className="h-4 w-4"/>Logo/Image</button>
            <button type="button" onClick={addTable} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2">▦ Table</button>
            <button type="button" onClick={duplicateSelected} disabled={!selectedItem} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50 flex items-center gap-2 disabled:opacity-40"><Copy className="h-4 w-4"/>Duplicate</button>
            <button type="button" onClick={undo} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">Undo (⌘Z)</button>
          </div>
          <input ref={imageItemRef} type="file" accept="image/*" className="hidden" onChange={async (e)=>{ await onImageItemFile(e.target.files?.[0]); e.target.value=''; }} />

          <div className="mt-5 border-t border-gray-100 pt-4">
            <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-gray-800">CSV field placeholders</h3><span className="text-[11px] text-gray-400">auto</span></div>
            <p className="mt-1 text-xs text-gray-500">Upload CSV below. Fields appear here — click to add onto canvas.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {fields.map((f)=> (
                <button key={f.key} type="button" onClick={()=>addFieldItem(f)} className="rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-medium text-primary-800 hover:bg-primary-100">
                  + {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-gray-100 pt-4">
            <h3 className="text-sm font-semibold text-gray-800">CSV & Photos</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={()=>csvRef.current?.click()} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium hover:bg-gray-50 inline-flex items-center gap-2"><FileSpreadsheet className="h-4 w-4"/>Upload CSV</button>
              <input ref={csvRef} type="file" accept=".csv,text/csv" className="hidden" onChange={(e)=>onCsvUpload(e.target.files?.[0])} />
              <button type="button" onClick={()=>zipRef.current?.click()} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium hover:bg-gray-50 inline-flex items-center gap-2"><Upload className="h-4 w-4"/>Photo ZIP</button>
              <input ref={zipRef} type="file" accept=".zip,application/zip" className="hidden" onChange={(e)=>onZipUpload(e.target.files?.[0])} />
              <button type="button" onClick={()=>photosRef.current?.click()} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium hover:bg-gray-50 inline-flex items-center gap-2"><ImagePlus className="h-4 w-4"/>Photos</button>
              <input ref={photosRef} type="file" accept="image/*" multiple className="hidden" onChange={(e)=>onPhotosUpload(e.target.files)} />
            </div>
            <p className="mt-2 text-xs text-gray-500">{students.length} students · {stats.matched}/{stats.total} photos matched</p>
            {csvError && <p className="mt-2 text-xs text-red-600">{csvError}</p>}
            {photoReport && <p className="mt-2 text-xs text-gray-500">Matched {photoReport.matched}, missing {photoReport.missing}, extras {photoReport.extras.length}</p>}
          </div>
        </div>

        {/* CENTER canvas */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-brand-green">Canvas (blank template)</h2>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <button type="button" onClick={()=>setSelectedStudent(i=>Math.max(0,i-1))} className="rounded border border-gray-200 px-2 py-1">Prev</button>
              <span>{students.length ? selectedStudent+1 : 0}/{students.length}</span>
              <button type="button" onClick={()=>setSelectedStudent(i=>Math.min(students.length-1,i+1))} className="rounded border border-gray-200 px-2 py-1">Next</button>
            </div>
          </div>
          <div className="mt-5 flex justify-center overflow-auto">
            <div ref={canvasRef} className="relative bg-white shadow-xl border border-gray-300 overflow-hidden" style={{ width: CARD_W, height: CARD_H }}
              onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerLeave={onPointerUp} onPointerDown={()=>setSelectedId(null)}>
              {bg.src ? <img src={bg.src} alt="background" className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none" /> : <div className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{backgroundImage:'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg,#000 1px, transparent 1px)', backgroundSize:'20px 20px'}} />}
              {guides.x !== undefined && <div className="pointer-events-none absolute top-0 bottom-0 border-l border-primary-500/70" style={{left: guides.x}} />}
              {guides.y !== undefined && <div className="pointer-events-none absolute left-0 right-0 border-t border-primary-500/70" style={{top: guides.y}} />}
              {items.map(item => {
                const isSel = item.id===selectedId;
                const value = item.type==='field' ? (selected?.[item.fieldKey||''] || '') : (item.text||'');
                const iconMap: any = { phone:'☎ ', mail:'✉ ', location:'📍 ', user:'👤 ', id:'# ' , none:'' };
                const iconPrefix = iconMap[item.icon || 'none'] || '';
                const display = item.type==='field'
                  ? `${iconPrefix}${item.showLabel === false ? '' : `${item.label || prettyLabel(item.fieldKey||'')}: `}${value || '—'}`
                  : `${iconPrefix}${value}`;
                const tableAutoH = (() => {
                  if (item.type !== 'table') return item.h;
                  const rows = (item.tableRows||[]).map(k => fields.find(f=>f.key===k) || {key:k,label:prettyLabel(k)});
                  const cols = item.tableCols || 2;
                  const defaultColW = cols===2 ? [Math.round(item.w*0.45), Math.round(item.w*0.55)] : [Math.round(item.w)];
                  const colWs = (item.tableColWidths && item.tableColWidths.length===cols) ? item.tableColWidths : defaultColW;
                  const pad = item.tablePadding ?? 4;
                  const rhs = rows.map((f,i)=>{
                    const base = (item.tableRowHeights && item.tableRowHeights[i]) || item.tableRowHeight || 0;
                    const vals = cols===2 ? [f.label, (selected as any)?.[f.key] || '-'] : [(selected as any)?.[f.key] || '-'];
                    let needed = 20;
                    vals.forEach((val, ci) => {
                      const orient = (item.tableColOrientations && item.tableColOrientations[ci]) || 'horizontal';
                      const cw = (colWs[ci] || 80) - pad*2 - 4;
                      const charsPerLine = Math.max(3, Math.floor(cw / Math.max(6, item.fontSize * 0.62)));
                      const txt = String(val || '');
                      let lines = 1, lineLen = 0;
                      if (orient==='vertical') { lines = 1; }
                      else {
                        for (const w of txt.split(/\s+/)) {
                          const wl = w.length;
                          if (lineLen === 0) { lineLen = wl; }
                          else if (lineLen + 1 + wl <= charsPerLine) { lineLen += 1 + wl; }
                          else { lines++; lineLen = wl; }
                        }
                        if (!txt.trim()) lines = 1;
                      }
                      const h = lines * (item.fontSize * 1.45) + pad*2 + 6;
                      needed = Math.max(needed, h);
                    });
                    return Math.max(base || 0, Math.ceil(needed));
                  });
                  return Math.max(20, rhs.reduce((a,b)=>a+b,0));
                })();
                const commonStyle: any = { left:item.x, top:item.y, width:item.w, height: item.type==='table' ? tableAutoH : item.h, transform:`rotate(${item.rotation||0}deg)`, transformOrigin:'center center' };
                const shapeStyle: any = { borderRadius: item.shape==='circle' ? '9999px' : `${item.radius ?? 0}px`, border: `${item.strokeWidth ?? 0}px solid ${item.strokeColor || '#d1d5db'}` };
                const imgStyle: any = { transform: `translate(${item.imgOffsetX ?? 0}%, ${item.imgOffsetY ?? 0}%) scale(${item.imgScale ?? 1})`, transformOrigin:'center center' };
                return (
                  <div key={item.id} className={`absolute cursor-move select-none ${isSel ? 'ring-2 ring-primary-500' : 'hover:ring-1 hover:ring-primary-300'}`}
                    style={commonStyle}
                    onPointerDown={(e)=>onPointerDown(e,item.id,'move')}>
                    {item.type==='photo' && (
                      <div className="h-full w-full bg-gray-50 overflow-hidden flex items-center justify-center" style={shapeStyle}>
                        {selected?.photoDataUrl ? <img src={selected.photoDataUrl} alt="student" className="h-full w-full object-cover" style={imgStyle} /> : <div className="text-[10px] text-gray-400 flex flex-col items-center"><User className="h-6 w-6"/>Photo</div>}
                      </div>
                    )}
                    {item.type==='image' && (
                      <div className="h-full w-full bg-transparent overflow-hidden flex items-center justify-center" style={shapeStyle}>
                        {item.dataUrl ? <img src={item.dataUrl} alt="img" className="h-full w-full object-contain" style={imgStyle} /> : <span className="text-[10px] text-gray-400">Image</span>}
                      </div>
                    )}
                    {item.type==='table' && (() => {
                      const rows = (item.tableRows||[]).map(k => fields.find(f=>f.key===k) || {key:k,label:prettyLabel(k)});
                      const cols = item.tableCols || 2;
                      const defaultColW = cols===2 ? [Math.round(item.w*0.45), Math.round(item.w*0.55)] : [Math.round(item.w)];
                      const colWs = (item.tableColWidths && item.tableColWidths.length===cols) ? item.tableColWidths : defaultColW;
                      const pad = item.tablePadding ?? 4;
                      const vAlignCss = (v?:string) => v==='top'?'flex-start':v==='bottom'?'flex-end':'center';
                      const rowHs = rows.map((f, i) => {
                        const base = (item.tableRowHeights && item.tableRowHeights[i]) || item.tableRowHeight || 0;
                        const vals = cols===2 ? [f.label, (selected as any)?.[f.key] || '-'] : [(selected as any)?.[f.key] || '-'];
                        let needed = 20;
                        vals.forEach((val, ci) => {
                          const orient = (item.tableColOrientations && item.tableColOrientations[ci]) || 'horizontal';
                          const cw = (colWs[ci] || 80) - pad*2 - 4;
                          const charsPerLine = Math.max(3, Math.floor(cw / Math.max(6, item.fontSize * 0.62)));
                          const txt = String(val || '');
                          let lines = 1, lineLen = 0;
                          if (orient==='vertical') { lines = 1; }
                          else {
                            for (const w of txt.split(/\s+/)) {
                              const wl = w.length;
                              if (lineLen === 0) { lineLen = wl; }
                              else if (lineLen + 1 + wl <= charsPerLine) { lineLen += 1 + wl; }
                              else { lines++; lineLen = wl; }
                            }
                            if (!txt.trim()) lines = 1;
                          }
                          const h = lines * (item.fontSize * 1.45) + pad*2 + 6;
                          needed = Math.max(needed, h);
                        });
                        return Math.max(base || 0, Math.ceil(needed));
                      });
                      const totalH = Math.max(20, rowHs.reduce((a,b)=>a+b,0));
                      return (
                        <div className="w-full" style={{ minHeight: totalH, fontFamily: item.fontFamily==='times'?'Times New Roman,serif':item.fontFamily==='courier'?'Courier New,monospace':'Helvetica,Arial,sans-serif', fontSize:item.fontSize, color:item.color, background:item.tableFill && item.tableFill !== 'transparent' ? item.tableFill : 'transparent' }}>
                          {rows.map((f,ri)=> {
                            const rh = rowHs[ri] || 22;
                            const vals = cols===2 ? [f.label, (selected as any)?.[f.key] || '-'] : [(selected as any)?.[f.key] || '-'];
                            return (
                              <div key={f.key+ri} style={{ display:'flex', minHeight: rh }}>
                                {vals.map((val,ci)=>{
                                  const align = (item.tableColAligns && item.tableColAligns[ci]) || item.align || 'left';
                                  const vAlign = (item.tableColVAligns && item.tableColVAligns[ci]) || 'middle';
                                  const orient = (item.tableColOrientations && item.tableColOrientations[ci]) || 'horizontal';
                                  return (
                                    <div key={ci} style={{ width: colWs[ci] || 80, minWidth:20, border:`${item.tableStrokeWidth??1}px solid ${item.tableStroke||'#999'}`, padding:pad, display:'flex', alignItems:vAlignCss(vAlign), justifyContent: align==='center'?'center':align==='right'?'flex-end':'flex-start', overflow:'visible', fontWeight: (cols===2 && ci===0) ? 700 : (item.fontWeight as any) }}>
                                      <span style={{ display:'block', width:'100%', transform: orient==='vertical' ? 'rotate(-90deg)' : 'none', transformOrigin:'center center', whiteSpace: orient==='vertical' ? 'nowrap' : 'normal', wordBreak:'break-word', lineHeight:1.25, textAlign:align as any }}>{val}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}
                    {(item.type==='text' || item.type==='field') && (
                      <div className="h-full w-full overflow-hidden px-0.5" style={{ color:item.color, fontSize:item.fontSize, fontWeight:item.fontWeight, textAlign:item.align, fontFamily: item.fontFamily==='times'?'Times New Roman,serif':item.fontFamily==='courier'?'Courier New,monospace':'Helvetica,Arial,sans-serif', lineHeight:1.2 }}>
                        {display || (item.type==='field' ? item.label : 'Text')}
                      </div>
                    )}
                    {isSel && (
                      <div onPointerDown={(e)=>onPointerDown(e,item.id,'resize')} className="absolute -right-1.5 -bottom-1.5 h-3 w-3 rounded-sm bg-primary-600 cursor-se-resize" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500">Drag items to move. Drag the blue handle to resize. Click canvas to deselect.</p>
          <div className="mt-4 flex justify-center">
            <button type="button" onClick={generatePdf} disabled={generating || students.length===0} className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-50"><Download className="h-4 w-4"/>{generating?'Generating…':`Generate PDF (${students.length})`}</button>
          </div>
          {generateMsg && <p className="mt-2 text-center text-sm text-gray-700">{generateMsg}</p>}
        </div>

        {/* RIGHT properties */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <h2 className="text-sm font-bold text-brand-green">Properties</h2>
          {!selectedItem ? (
            <p className="mt-3 text-sm text-gray-500">Select an item on the canvas to edit its properties.</p>
          ) : (
            <div className="mt-3 space-y-3 text-sm">
              <p className="text-xs uppercase tracking-wide text-gray-400">{selectedItem.type}</p>
              {selectedItem.type==='text' && (
                <>
                  <label className="block"><span className="mb-1 block text-gray-700">Text</span><textarea value={selectedItem.text||''} onChange={(e)=>updateItem(selectedItem.id,{text:e.target.value})} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" rows={3}/></label>
                  <label className="block"><span className="mb-1 block text-gray-700">Icon</span>
                    <select value={selectedItem.icon||'none'} onChange={(e)=>updateItem(selectedItem.id,{icon:e.target.value as any})} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm">
                      <option value="none">None</option>
                      <option value="phone">Phone</option>
                      <option value="mail">Mail</option>
                      <option value="location">Location</option>
                      <option value="user">User</option>
                      <option value="id">ID</option>
                    </select>
                  </label>
                </>
              )}
              {selectedItem.type==='field' && (
                <>
                  <label className="block"><span className="mb-1 block text-gray-700">CSV field</span>
                    <select value={selectedItem.fieldKey||''} onChange={(e)=>updateItem(selectedItem.id,{fieldKey:e.target.value, label: fields.find(f=>f.key===e.target.value)?.label || prettyLabel(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm">
                      {fields.map(f=><option key={f.key} value={f.key}>{f.label} ({f.key})</option>)}
                    </select>
                  </label>
                  <label className="block"><span className="mb-1 block text-gray-700">Label</span><input value={selectedItem.label||''} onChange={(e)=>updateItem(selectedItem.id,{label:e.target.value})} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"/></label>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={selectedItem.showLabel !== false} onChange={(e)=>updateItem(selectedItem.id,{showLabel:e.target.checked})} /> Show label (e.g. Name:)</label>
                  <label className="block"><span className="mb-1 block text-gray-700">Icon</span>
                    <select value={selectedItem.icon||'none'} onChange={(e)=>updateItem(selectedItem.id,{icon:e.target.value as any})} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm">
                      <option value="none">None</option>
                      <option value="phone">Phone</option>
                      <option value="mail">Mail</option>
                      <option value="location">Location</option>
                      <option value="user">User</option>
                      <option value="id">ID</option>
                    </select>
                  </label>
                </>
              )}
              {selectedItem.type==='image' && (
                <button type="button" onClick={()=>{ setSelectedId(selectedItem.id); const inp=document.createElement('input'); inp.type='file'; inp.accept='image/*'; inp.onchange=async()=>{ const f=(inp.files||[])[0]; if(f){ const d=await readFileAsDataUrl(f); updateItem(selectedItem.id,{dataUrl:d}); } }; inp.click(); }} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">Replace image</button>
              )}
              {selectedItem.type==='table' && (() => {
                const cols = selectedItem.tableCols || 2;
                const rows = selectedItem.tableRows || [];
                const rowHs = rows.map((_,i)=> (selectedItem.tableRowHeights && selectedItem.tableRowHeights[i]) || selectedItem.tableRowHeight || 22);
                const colWs = (selectedItem.tableColWidths && selectedItem.tableColWidths.length===cols) ? selectedItem.tableColWidths : (cols===2 ? [70,100] : [160]);
                const colAligns = (selectedItem.tableColAligns && selectedItem.tableColAligns.length===cols) ? selectedItem.tableColAligns : Array(cols).fill(selectedItem.align||'left');
                const colVAligns = (selectedItem.tableColVAligns && selectedItem.tableColVAligns.length===cols) ? selectedItem.tableColVAligns : Array(cols).fill('middle');
                const colOrients = (selectedItem.tableColOrientations && selectedItem.tableColOrientations.length===cols) ? selectedItem.tableColOrientations : Array(cols).fill('horizontal');
                const setCol = (i:number, patch:any) => {
                  const widths=[...colWs]; const aligns=[...colAligns]; const vAligns=[...colVAligns]; const orients=[...colOrients];
                  if(patch.w!==undefined) widths[i]=patch.w; if(patch.a!==undefined) aligns[i]=patch.a; if(patch.v!==undefined) vAligns[i]=patch.v; if(patch.o!==undefined) orients[i]=patch.o;
                  updateItem(selectedItem.id,{tableColWidths:widths, tableColAligns:aligns as any, tableColVAligns:vAligns as any, tableColOrientations:orients as any});
                };
                return (
                <div className="space-y-2 rounded-lg border border-gray-100 p-2">
                  <p className="text-xs font-semibold text-gray-700">Table (fields auto)</p>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block"><span className="mb-1 block text-gray-700">Columns</span>
                      <select value={cols} onChange={(e)=>{ const n=Number(e.target.value) as 1|2; updateItem(selectedItem.id,{tableCols:n, tableColWidths: n===2?[70,100]:[160], tableColAligns: n===2?['left','left']:['left'], tableColVAligns:n===2?['middle','middle']:['middle'], tableColOrientations:n===2?['horizontal','horizontal']:['horizontal']}); }} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"><option value={2}>Label + Value</option><option value={1}>Value only</option></select>
                    </label>
                    <label className="block"><span className="mb-1 block text-gray-700">Padding</span><input type="number" value={selectedItem.tablePadding??4} onChange={(e)=>updateItem(selectedItem.id,{tablePadding:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                    <label className="block"><span className="mb-1 block text-gray-700">Stroke</span><input type="color" value={selectedItem.tableStroke||'#9ca3af'} onChange={(e)=>updateItem(selectedItem.id,{tableStroke:e.target.value})} className="h-10 w-full rounded border border-gray-200"/></label>
                    <label className="block"><span className="mb-1 block text-gray-700">Stroke W</span><input type="number" min={0} value={selectedItem.tableStrokeWidth??1} onChange={(e)=>updateItem(selectedItem.id,{tableStrokeWidth:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                    <label className="block col-span-2"><span className="mb-1 block text-gray-700">Fill</span>
                      <div className="flex gap-2">
                        <input type="color" value={(!selectedItem.tableFill || selectedItem.tableFill==='transparent') ? '#ffffff' : selectedItem.tableFill} onChange={(e)=>updateItem(selectedItem.id,{tableFill:e.target.value})} className="h-10 w-full rounded border border-gray-200"/>
                        <button type="button" onClick={()=>updateItem(selectedItem.id,{tableFill:'transparent'})} className={`rounded border px-2 text-xs ${selectedItem.tableFill==='transparent'?'border-primary-500 bg-primary-50':'border-gray-200'}`}>None</button>
                      </div>
                    </label>
                  </div>

                  <div className="mt-2">
                    <p className="mb-1 text-xs font-semibold text-gray-600">Columns (width / align / vertical / orientation)</p>
                    {Array.from({length:cols}).map((_,ci)=>(
                      <div key={ci} className="mb-2 rounded border border-gray-100 p-1.5">
                        <p className="text-[10px] text-gray-500 mb-1">{cols===2 ? (ci===0?'Label column':'Value column') : 'Value column'}</p>
                        <div className="grid grid-cols-2 gap-1">
                          <label className="text-[10px]">Width<input type="number" value={Math.round(colWs[ci]||80)} onChange={(e)=>setCol(ci,{w:Number(e.target.value)})} className="w-full rounded border border-gray-200 px-1 py-1"/></label>
                          <label className="text-[10px]">Align<select value={colAligns[ci]||'left'} onChange={(e)=>setCol(ci,{a:e.target.value})} className="w-full rounded border border-gray-200 px-1 py-1"><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></label>
                          <label className="text-[10px]">Vertical<select value={colVAligns[ci]||'middle'} onChange={(e)=>setCol(ci,{v:e.target.value})} className="w-full rounded border border-gray-200 px-1 py-1"><option value="top">Top</option><option value="middle">Middle</option><option value="bottom">Bottom</option></select></label>
                          <label className="text-[10px]">Orientation<select value={colOrients[ci]||'horizontal'} onChange={(e)=>setCol(ci,{o:e.target.value})} className="w-full rounded border border-gray-200 px-1 py-1"><option value="horizontal">Horizontal</option><option value="vertical">Vertical</option></select></label>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2">
                    <p className="mb-1 text-xs font-semibold text-gray-600">Rows (field + height)</p>
                    <div className="max-h-44 overflow-auto space-y-1">
                      {rows.map((k,ri)=>(
                        <div key={k+ri} className="grid grid-cols-[1fr_56px_24px] items-center gap-1">
                          <select value={k} onChange={(e)=>{ const nr=[...rows]; nr[ri]=e.target.value; updateItem(selectedItem.id,{tableRows:nr}); }} className="min-w-0 rounded border border-gray-200 px-1 py-1 text-xs">
                            {fields.map(f=><option key={f.key} value={f.key}>{f.label}</option>)}
                          </select>
                          <input type="number" min={0} value={Math.round(rowHs[ri]||0)} onChange={(e)=>{ const rhs=[...rowHs]; rhs[ri]=Math.max(0, Number(e.target.value)||0); updateItem(selectedItem.id,{tableRowHeights:rhs}); }} className="rounded border border-gray-200 px-1 py-1 text-xs" title="Row height (0=auto)" placeholder="auto" />
                          <button type="button" onClick={()=>{ const nr=[...rows]; const rhs=[...rowHs]; nr.splice(ri,1); rhs.splice(ri,1); updateItem(selectedItem.id,{tableRows:nr, tableRowHeights:rhs}); }} className="text-red-500 text-xs px-1">✕</button>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button type="button" onClick={()=>{ const nr=[...rows, fields[0]?.key || 'name']; const rhs=[...rowHs, 0]; updateItem(selectedItem.id,{tableRows:nr, tableRowHeights:rhs}); }} className="rounded border border-gray-200 px-2 py-1 text-xs">+ Row</button>
                      <button type="button" onClick={()=>{ const nr=fields.map(f=>f.key); updateItem(selectedItem.id,{tableRows:nr, tableRowHeights:nr.map(()=>selectedItem.tableRowHeight||22)}); }} className="rounded border border-gray-200 px-2 py-1 text-xs">Use all CSV fields</button>
                    </div>
                  </div>
                </div>
                );
              })()}
              {(selectedItem.type==='photo' || selectedItem.type==='image') && (
                <div className="space-y-2 rounded-lg border border-gray-100 p-2">
                  <p className="text-xs font-semibold text-gray-700">Shape & image fit</p>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block"><span className="mb-1 block text-gray-700">Shape</span>
                      <select value={selectedItem.shape||'rect'} onChange={(e)=>updateItem(selectedItem.id,{shape:e.target.value as any})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"><option value="rect">Rectangle</option><option value="circle">Circle</option></select>
                    </label>
                    <label className="block"><span className="mb-1 block text-gray-700">Radius</span><input type="number" value={selectedItem.radius ?? 0} onChange={(e)=>updateItem(selectedItem.id,{radius:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                    <label className="block"><span className="mb-1 block text-gray-700">Stroke</span><input type="color" value={selectedItem.strokeColor||'#d1d5db'} onChange={(e)=>updateItem(selectedItem.id,{strokeColor:e.target.value})} className="h-10 w-full rounded border border-gray-200"/></label>
                    <label className="block"><span className="mb-1 block text-gray-700">Stroke W</span><input type="number" min={0} max={10} value={selectedItem.strokeWidth ?? 1} onChange={(e)=>updateItem(selectedItem.id,{strokeWidth:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                    <label className="block"><span className="mb-1 block text-gray-700">Image scale</span><input type="number" step="0.1" min={0.2} max={4} value={selectedItem.imgScale ?? 1} onChange={(e)=>updateItem(selectedItem.id,{imgScale:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                    <label className="block"><span className="mb-1 block text-gray-700">Offset X%</span><input type="number" value={selectedItem.imgOffsetX ?? 0} onChange={(e)=>updateItem(selectedItem.id,{imgOffsetX:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                    <label className="block"><span className="mb-1 block text-gray-700">Offset Y%</span><input type="number" value={selectedItem.imgOffsetY ?? 0} onChange={(e)=>updateItem(selectedItem.id,{imgOffsetY:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                  </div>
                  <p className="text-[10px] text-gray-400">Use scale/offset to crop-position photo (content-aware auto-placement can be Phase 2).</p>
                </div>
              )}
              {(selectedItem.type==='text' || selectedItem.type==='field') && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block"><span className="mb-1 block text-gray-700">Font</span>
                      <select value={selectedItem.fontFamily} onChange={(e)=>updateItem(selectedItem.id,{fontFamily:e.target.value as any})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm">
                        <option value="helvetica">Helvetica</option><option value="times">Times</option><option value="courier">Courier</option>
                      </select>
                    </label>
                    <label className="block"><span className="mb-1 block text-gray-700">Size</span><input type="number" min={6} max={48} value={selectedItem.fontSize} onChange={(e)=>updateItem(selectedItem.id,{fontSize:Number(e.target.value)||12})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block"><span className="mb-1 block text-gray-700">Color</span><input type="color" value={selectedItem.color} onChange={(e)=>updateItem(selectedItem.id,{color:e.target.value})} className="h-10 w-full rounded border border-gray-200"/></label>
                    <label className="block"><span className="mb-1 block text-gray-700">Align</span>
                      <select value={selectedItem.align} onChange={(e)=>updateItem(selectedItem.id,{align:e.target.value as any})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm">
                        <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option>
                      </select>
                    </label>
                  </div>
                  <label className="block"><span className="mb-1 block text-gray-700">Weight</span>
                    <select value={selectedItem.fontWeight} onChange={(e)=>updateItem(selectedItem.id,{fontWeight:e.target.value as any})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm">
                      <option value="normal">Normal</option><option value="bold">Bold</option>
                    </select>
                  </label>
                </>
              )}
              <div className="grid grid-cols-2 gap-2">
                <label className="block"><span className="mb-1 block text-gray-700">X</span><input type="number" value={Math.round(selectedItem.x)} onChange={(e)=>updateItem(selectedItem.id,{x:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                <label className="block"><span className="mb-1 block text-gray-700">Y</span><input type="number" value={Math.round(selectedItem.y)} onChange={(e)=>updateItem(selectedItem.id,{y:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                <label className="block"><span className="mb-1 block text-gray-700">W</span><input type="number" value={Math.round(selectedItem.w)} onChange={(e)=>updateItem(selectedItem.id,{w:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                <label className="block"><span className="mb-1 block text-gray-700">H</span><input type="number" value={Math.round(selectedItem.h)} onChange={(e)=>updateItem(selectedItem.id,{h:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
                <label className="block col-span-2"><span className="mb-1 block text-gray-700">Rotate (deg)</span><input type="number" value={Math.round(selectedItem.rotation||0)} onChange={(e)=>updateItem(selectedItem.id,{rotation:Number(e.target.value)})} className="w-full rounded-lg border border-gray-200 px-2 py-2 text-sm"/></label>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={duplicateSelected} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50">Duplicate</button>
                <button type="button" onClick={deleteSelected} className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50">Delete</button>
              </div>
            </div>
          )}

          <div className="mt-6 border-t border-gray-100 pt-4">
            <h3 className="text-sm font-semibold text-gray-800">Students</h3>
            <div className="mt-2 max-h-52 overflow-auto rounded-lg border border-gray-100">
              <table className="min-w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-500"><tr><th className="px-2 py-2">Name</th><th className="px-2 py-2">Adm</th><th className="px-2 py-2">Photo</th><th className="px-2 py-2"></th></tr></thead>
                <tbody>
                  {students.map((s,idx)=>(
                    <tr key={s.id} className={`border-t border-gray-100 ${idx===selectedStudent?'bg-primary-50/40':''}`}>
                      <td className="px-2 py-1.5"><button type="button" onClick={()=>setSelectedStudent(idx)} className="text-left hover:text-primary-700">{s.name||'—'}</button></td>
                      <td className="px-2 py-1.5 text-gray-500">{s.admission_no||'—'}</td>
                      <td className="px-2 py-1.5">{s.photoDataUrl ? <span className="text-green-700 inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5"/></span> : <span className="text-amber-600 inline-flex items-center gap-1"><AlertCircle className="h-3.5 w-3.5"/></span>}</td>
                      <td className="px-2 py-1.5"><button type="button" onClick={()=>{setAssigningRowId(s.id); rowPhotoRef.current?.click();}} className="text-[11px] underline">Pick</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <input ref={rowPhotoRef} type="file" accept="image/*" className="hidden" onChange={async (e)=>{ const f=e.target.files?.[0]; if(assigningRowId && f) await assignPhotoToStudent(assigningRowId,f); setAssigningRowId(null); e.target.value=''; }} />
          </div>
        </div>
      </div>
    </div>
  );
}
