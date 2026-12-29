"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useMemo, useRef, useState } from "react";

const WHATSAPP_NUMBER = "919478585383";
const DEFAULT_WA_MSG =
  "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ ਆਰਡਰ ਲਿਖਵਾਉਣਾ ਹੈ।";
const MK_STORAGE_KEY = "combo_app_monthly_kirana_v1";

interface FoodItem {
  label: string;
  orderName: string;
  imgUrl: string;
  fallbackText: string;
}

interface BudgetChip {
  id: string;
  label: string;
  active: boolean;
  icon: React.ReactNode;
}

interface KiranaItem {
  id: number;
  title: string;
  qty: string;
  rate: number;
  available: boolean;
  note: string;
}

interface MkState {
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerNote: string;
  discount: number;
  deliveryCharge: number;
  items: KiranaItem[];
  nextId: number;
}

interface SharePayloadItem {
  t: string;
  q: string;
  r: number;
  ok: number;
  m: string;
}

interface SharePayload {
  id: string;
  n: string;
  p: string;
  a: string;
  nt: string;
  d: number;
  dc: number;
  it: SharePayloadItem[];
}

interface ComboItem {
  title: string;
  category: string;
  items: string;
  mrp: string;
  price: string;
  badge: string;
  bg: string;
  svg: React.ReactNode;
}

interface ModalItem {
  emoji?: string;
  img?: string;
  fallback?: string;
  name: string;
  tag?: string;
  waMsg?: string;
  url?: string;
}

interface AppCategoryData {
  title: string;
  subtitle: string;
  headerGradient: string;
  notice: string;
  items: ModalItem[];
  footerWaLabel: string;
  footerWaMsg: string;
  footerJumpLabel?: string;
  footerJumpHref?: string;
}

type AppCategoryKey =
  | "daily"
  | "fastfood"
  | "kirana"
  | "cosmetic"
  | "property"
  | "udyam"
  | "insurance"
  | "pancard"
  | "bijli"
  | "service"
  | "carwash"
  | "more";

type MkTab = "customer" | "shopkeeper" | "confirm";

interface ToastState {
  message: string;
  type: "success" | "error" | "info";
}

const COMBO_4D_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Baloo+Paaji+2:wght@500;700;800&display=swap');

:root {
  --ribbon-bg: linear-gradient(100deg, #0F172A 0%, #1E3A8A 36%, #1E40AF 58%, #C2410C 88%, #EA580C 100%);
  --bezel-bg: linear-gradient(180deg, #FEF08A 0%, #FACC15 38%, #EA580C 100%);
  --parshawa-4d:
    0 5px 0 #172554,
    -6px 12px 20px -10px rgba(30, 64, 175, 0.42),
    6px 12px 20px -10px rgba(234, 88, 12, 0.40);
  --parshawa-tile:
    0 4px 0 #172554,
    -4px 9px 14px -8px rgba(30, 64, 175, 0.34),
    4px 9px 14px -8px rgba(234, 88, 12, 0.32);
  --parshawa-sm:
    0 2.5px 0 #172554,
    -2px 5px 10px -6px rgba(30, 64, 175, 0.32),
    2px 5px 10px -6px rgba(234, 88, 12, 0.28);
}

html, body {
  margin: 0;
  padding: 0;
  width: 100%;
}

body {
  overflow-x: clip;
  font-family: "Baloo Paaji 2", system-ui, -apple-system, sans-serif;
  background-color: #EDF2FF;
  background-image:
    radial-gradient(ellipse 92% 460px at 50% 0%, rgba(37, 99, 235, 0.16) 0%, rgba(237, 242, 255, 0) 72%),
    radial-gradient(ellipse 68% 360px at 94% 210px, rgba(249, 115, 22, 0.13) 0%, rgba(237, 242, 255, 0) 68%),
    radial-gradient(ellipse 64% 320px at 6% 360px, rgba(250, 204, 21, 0.14) 0%, rgba(237, 242, 255, 0) 68%);
  background-repeat: no-repeat;
  color: #0F172A;
  -webkit-tap-highlight-color: transparent;
  -webkit-overflow-scrolling: touch;
}

.combo-root {
  font-family: "Baloo Paaji 2", system-ui, -apple-system, sans-serif;
  overflow-x: clip;
}

.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

.card-4d {
  box-shadow: var(--parshawa-tile);
  transition: transform 0.14s ease;
}
.card-4d:active { transform: translateY(1.5px) scale(0.992); }
.card-panel { box-shadow: var(--parshawa-4d); }
.text-4d-white { text-shadow: 0 1.5px 0 rgba(15, 23, 42, 0.56); }

.top-offer-bar {
  position: relative;
  background: var(--ribbon-bg);
  box-shadow: 0 3px 0 #172554, 0 7px 14px -6px rgba(15, 23, 42, 0.55);
}
.top-offer-bar::before {
  content: "";
  position: absolute;
  inset: 0 0 52% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}

.text-4d-pop {
  letter-spacing: 0.015em;
  text-shadow: 0 1px 0 #0F172A, 0 2px 0 #172554, 0 3px 0 rgba(15, 23, 42, 0.78), 0 4.5px 7px rgba(2, 6, 23, 0.65);
}

.text-4d-50 {
  display: inline-block;
  color: #FFFFFF;
  font-size: 1.48em;
  font-weight: 800;
  line-height: 0.96;
  letter-spacing: -0.01em;
  margin: 0 2px;
  padding: 1px 5px 2px;
  border-radius: 7px;
  background: linear-gradient(180deg, #FB923C 0%, #EA580C 100%);
  border: 1.5px solid #FEF08A;
  vertical-align: -1.5px;
  box-shadow: 0 2.5px 0 #172554, 0 5px 10px -2px rgba(2, 6, 23, 0.60);
}
.text-4d-50-pct { font-size: 0.68em; font-weight: 800; vertical-align: 0.16em; margin-left: 0.5px; }

.badge-4d-same-day {
  position: relative;
  background: linear-gradient(180deg, #FB923C 0%, #F97316 48%, #EA580C 100%);
  border-style: solid;
  border-width: 2px;
  border-color: #FEF08A #FDBA74 #7C2D12 #FDBA74;
  box-shadow: 0 4.5px 0 #172554, -6px 11px 18px -6px rgba(30, 64, 175, 0.48), 6px 11px 18px -6px rgba(234, 88, 12, 0.55);
}
.text-4d-same-day { position: relative; z-index: 10; display: inline-block; color: #FFFFFF; }

.nav-panel-3d {
  background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFF 56%, #E2E8F0 100%);
  border-bottom: 2.5px solid #FACC15;
  box-shadow: 0 4px 0 #172554, -6px 11px 18px -8px rgba(30, 64, 175, 0.44), 6px 11px 18px -8px rgba(234, 88, 12, 0.40);
}
.nav-logo-3d {
  position: relative;
  overflow: hidden;
  background: var(--ribbon-bg);
  border: 1.5px solid #FACC15;
  box-shadow: 0 3.5px 0 #172554;
}
.nav-brand-combo-3d { color: #1E40AF; }
.nav-brand-app-3d { color: #F97316; }

.nav-btn-3d { position: relative; overflow: hidden; border-style: solid; border-width: 1.5px; color: #FFFFFF; }
.nav-btn-kirana-3d { background: linear-gradient(180deg, #34D399 0%, #059669 52%, #047857 100%); border-color: #6EE7B7; box-shadow: 0 3.5px 0 #064E3B; }
.nav-btn-order-3d { background: linear-gradient(180deg, #FDBA74 0%, #F97316 44%, #EA580C 100%); border-color: #FEF08A; box-shadow: 0 3.5px 0 #172554; }
.nav-btn-text-3d { position: relative; z-index: 10; }

.btn-glossy { position: relative; overflow: hidden; transition: transform 0.12s ease; }
.btn-glossy:active { transform: translateY(2px); }

.ribbon-4d-btn, .btn-4d {
  position: relative; overflow: hidden; color: #FFFFFF; border: 1.5px solid rgba(254, 240, 138, 0.72);
  background: linear-gradient(180deg, #3B82F6 0%, #1D4ED8 58%, #1E3A8A 100%);
  box-shadow: var(--parshawa-tile); transition: transform 0.12s ease;
}
.btn-4d-blue { background: linear-gradient(180deg, #3B82F6 0%, #2563EB 52%, #1E40AF 100%); }
.btn-4d-teal { background: linear-gradient(180deg, #14B8A6 0%, #0F766E 52%, #15803D 100%); }
.btn-4d-green { background: linear-gradient(180deg, #22C55E 0%, #16A34A 55%, #15803D 100%); }
.btn-4d-orange { background: linear-gradient(180deg, #FB923C 0%, #F97316 52%, #EA580C 100%); }
.btn-4d-pink { background: linear-gradient(180deg, #F472B6 0%, #DB2777 56%, #9D174D 100%); }
.btn-4d-cyan { background: linear-gradient(180deg, #38BDF8 0%, #0284C7 56%, #0369A1 100%); }
.btn-4d-amber { background: linear-gradient(180deg, #FBBF24 0%, #F59E0B 56%, #D97706 100%); }
.btn-4d-indigo { background: linear-gradient(180deg, #818CF8 0%, #4F46E5 56%, #3730A3 100%); }

.ribbon-4d-pill, .glass-pill-4d { display: inline-flex; align-items: center; background: #FFFFFF; color: #172554; border: 1.5px solid #FACC15; box-shadow: var(--parshawa-sm); }
.chip-4d { background: #FFFFFF; color: #1E3A8A; border: 1px solid #CBD5E1; box-shadow: var(--parshawa-sm); }
.badge-4d-gold { background: linear-gradient(180deg, #FEF08A 0%, #FACC15 55%, #D97706 100%); border: 1.5px solid #FFFFFF; box-shadow: var(--parshawa-sm); }

.banner-4d-ribbon { position: relative; background: var(--bezel-bg); box-shadow: var(--parshawa-4d); }
.banner-4d-ribbon-inner { position: relative; overflow: hidden; background: var(--ribbon-bg); }

.food-express-card, .callback-dock-4d { position: relative; background: var(--bezel-bg); box-shadow: var(--parshawa-4d); }
.food-express-inner, .callback-dock-inner { position: relative; overflow: hidden; background: linear-gradient(180deg, #FFFDF8 0%, #FFFFFF 64%, #F4F7FF 100%); }

.food-tile { position: relative; overflow: hidden; background: #FFFFFF; border: 1.5px solid #FDBA74; box-shadow: var(--parshawa-tile); }
.food-photo-frame { position: relative; z-index: 10; background-color: #FFF7ED; }
.food-photo-frame img { display: block; }

.truck-shell {
  border: 3px solid #FACC15;
  background: linear-gradient(180deg, #93C5FD 0%, #DBEAFE 38%, #EFF6FF 68%, #FFEDD5 100%);
  box-shadow: var(--parshawa-4d);
}

.app-icon-tile { position: relative; overflow: hidden; background: #FFFFFF; border: 1.5px solid #BFDBFE; box-shadow: var(--parshawa-tile); }
.app-icon-orb { position: relative; overflow: hidden; border: 1.5px solid rgba(255, 255, 255, 0.85); }

.combo-card-enter { animation: cardPop 0.18s ease-out both; }
@keyframes cardPop { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
.app-modal-panel { animation: modalUp 0.18s ease-out both; }
@keyframes modalUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
`;

const FOOD_ITEMS: FoodItem[] = [
  { label: "ਬਰਗਰ", orderName: "ਗਰਮ-ਗਰਮ ਬਰਗਰ", imgUrl: "https://images.pexels.com/photos/20722055/pexels-photo-20722055.jpeg?auto=compress&cs=tinysrgb&w=360", fallbackText: "Burger" },
  { label: "ਨੂਡਲਜ਼", orderName: "ਗਰਮ-ਗਰਮ ਨੂਡਲਜ਼", imgUrl: "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=360", fallbackText: "Noodles" },
  { label: "ਨਾਨ", orderName: "ਗਰਮ-ਗਰਮ ਬਟਰ ਨਾਨ", imgUrl: "https://images.pexels.com/photos/20446413/pexels-photo-20446413.jpeg?auto=compress&cs=tinysrgb&w=360", fallbackText: "Naan" },
  { label: "ਛੋਲੇ-ਭਟੂਰੇ", orderName: "ਗਰਮ-ਗਰਮ ਛੋਲੇ-ਭਟੂਰੇ", imgUrl: "https://images.pexels.com/photos/11818239/pexels-photo-11818239.jpeg?auto=compress&cs=tinysrgb&w=360", fallbackText: "Chole+Bhature" },
  { label: "ਖੋਏ ਦੀ ਪਿੰਨੀ", orderName: "ਦੇਸੀ ਘਿਓ ਦੀ ਖੋਏ ਦੀ ਪਿੰਨੀ", imgUrl: "https://images.pexels.com/photos/7986604/pexels-photo-7986604.jpeg?auto=compress&cs=tinysrgb&w=360", fallbackText: "Pinni" },
  { label: "ਗਜਰੇਲਾ", orderName: "ਗਰਮ-ਗਰਮ ਗਜਰੇਲਾ", imgUrl: "https://images.pexels.com/photos/20446409/pexels-photo-20446409.jpeg?auto=compress&cs=tinysrgb&w=360", fallbackText: "Gajrella" },
  { label: "ਗੁਲਾਬ ਜਾਮੁਨ", orderName: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ", imgUrl: "https://images.pexels.com/photos/7406888/pexels-photo-7406888.jpeg?auto=compress&cs=tinysrgb&w=360", fallbackText: "Gulab+Jamun" },
  { label: "ਚਾਕਲੇਟ", orderName: "ਚਾਕਲੇਟ", imgUrl: "https://images.pexels.com/photos/4110100/pexels-photo-4110100.jpeg?auto=compress&cs=tinysrgb&w=360", fallbackText: "Chocolate" },
];

const QUICK_STAPLES = [
  { title: "ਆਟਾ (ਚੱਕੀ / ਬ੍ਰੈਂਡ)", qty: "10 ਕਿਲੋ", sampleRate: 380 },
  { title: "ਬਾਸਮਤੀ ਚੌਲ", qty: "5 ਕਿਲੋ", sampleRate: 450 },
  { title: "ਖੰਡ", qty: "5 ਕਿਲੋ", sampleRate: 215 },
  { title: "ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ", qty: "2 ਲੀਟਰ", sampleRate: 320 },
  { title: "ਰਿਫ਼ਾਇੰਡ ਤੇਲ", qty: "2 ਲੀਟਰ", sampleRate: 260 },
  { title: "ਦੇਸੀ ਘਿਓ", qty: "1 ਕਿਲੋ", sampleRate: 580 },
  { title: "ਮੂੰਗੀ / ਮਸਰ ਦਾਲ", qty: "2 ਕਿਲੋ", sampleRate: 220 },
  { title: "ਚਾਹ ਪੱਤੀ", qty: "500 ਗ੍ਰਾਮ", sampleRate: 210 },
  { title: "ਲੂਣ (ਟੋਟਾ/ਆਇਓਡੀਨ)", qty: "2 ਪੈਕ", sampleRate: 56 },
  { title: "ਕੱਪੜੇ ਧੋਣ ਵਾਲਾ ਸਰਫ਼", qty: "2 ਕਿਲੋ", sampleRate: 240 },
  { title: "ਨਹਾਉਣ ਵਾਲੇ ਸਾਬਣ", qty: "4 ਨਗ", sampleRate: 140 },
  { title: "ਮਸਾਲਾ ਪੈਕ (ਹਲਦੀ/ਮਿਰਚ/ਜੀਰਾ)", qty: "1 ਸੈੱਟ", sampleRate: 195 },
];

const INITIAL_BUDGET_CHIPS: BudgetChip[] = [
  { id: "kirana", label: "ਕਿਰਾਨਾ", active: true, icon: <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /> },
  { id: "clothes", label: "ਕੱਪੜੇ", active: false, icon: <path strokeLinecap="round" strokeLinejoin="round" d="M16 4l4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3 4 2 4-2z" /> },
  { id: "shoes", label: "ਜੁੱਤੇ", active: false, icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 16c2-3 5-5 7-8l3 4c3 1 6 1 8 3 1 1 0 3-2 3H5c-2 0-3-1-2-2z" /> },
  { id: "manihari", label: "ਮਨਿਹਾਰੀ", active: false, icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L12 3z" /> },
  { id: "kites", label: "ਪਤੰਗ", active: false, icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l8 8-8 12-8-12 8-8zm0 0v20M4 10h16" /> },
  { id: "combos", label: "ਕੋਂਬੋ", active: true, icon: <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /> },
];

const SERVICE_BADGES_LIST = [
  { label: "ਪਰੌਂਠੇ", item: "ਗਰਮ ਪਰੌਂਠੇ" },
  { label: "ਸਾਗ", item: "ਸਰ੍ਹੋਂ ਦਾ ਸਾਗ" },
  { label: "ਦੇਸੀ ਘਿਓ", item: "ਦੇਸੀ ਘਿਓ" },
  { label: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ", item: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ" },
  { label: "ਬਰਗਰ", item: "ਬਰਗਰ" },
  { label: "ਪਿੰਨੀ", item: "ਖੋਏ ਦੀ ਪਿੰਨੀ" },
  { label: "ਖੋਇਆ", item: "ਤਾਜ਼ਾ ਖੋਇਆ" },
  { label: "ਪਨੀਰ", item: "ਤਾਜ਼ਾ ਪਨੀਰ" },
  { label: "ਜੂਸ", item: "ਤਾਜ਼ਾ ਜੂਸ" },
  { label: "ਨਿਗ੍ਹਾ ਦੀ ਐਨਕ", item: "ਨਿਗ੍ਹਾ ਦੀ ਐਨਕ / ਫ਼੍ਰੇਮ" },
  { label: "ਹੇਅਰ ਕਲਰਜ਼", item: "ਹੇਅਰ ਕਲਰਜ਼" },
  { label: "ਪਰਫ਼ਿਊਮ", item: "ਪਰਫ਼ਿਊਮ" },
  { label: "ਮੋਬਾਈਲ ਅਸੈੱਸਰੀਜ਼", item: "ਮੋਬਾਈਲ ਅਸੈੱਸਰੀਜ਼" },
  { label: "ਹੈਲਥ ਇਕੁਇਪਮੈਂਟ", item: "ਹੈਲਥ ਇਕੁਇਪਮੈਂਟ" },
  { label: "ਬ੍ਰੇਕਫਾਸਟ / ਲੰਚ / ਡਿਨਰ", item: "ਬ੍ਰੇਕਫਾਸਟ / ਲੰਚ / ਡਿਨਰ" },
];

const COMBO_CATEGORIES = [
  "ਸਭ",
  "ਕਿਰਾਨਾ ਤੇ ਰੋਜ਼ਾਨਾ ਸਮਾਨ",
  "ਮਨਿਹਾਰੀ ਤੇ ਕਾਸਮੈਟਿਕਸ",
  "ਫ਼ੈਸ਼ਨ ਤੇ ਕੱਪੜੇ",
  "ਜੁੱਤੇ ਤੇ ਫ਼ੁਟਵੀਅਰ",
  "ਪਤੰਗ ਤੇ ਸੀਜ਼ਨਲ",
  "ਮੈਗਾ ਕੋਂਬੋ",
];

const COMBOS: ComboItem[] = [
  {
    title: "ਘਰ ਦਾ ਮਹੀਨਾਵਾਰ ਕਿਰਾਨਾ ਕੋਂਬੋ",
    category: "ਕਿਰਾਨਾ ਤੇ ਰੋਜ਼ਾਨਾ ਸਮਾਨ",
    items: "ਆਟਾ, ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ, ਮਸਾਲੇ, ਦਾਲ ਤੇ ਸਨੈਕਸ",
    mrp: "₹1,999",
    price: "₹1,199",
    badge: "40% ਤੱਕ ਛੋਟ",
    bg: "from-amber-100 via-yellow-50 to-orange-100",
    svg: <svg viewBox="0 0 240 130" className="w-full h-36"><rect x="34" y="28" width="60" height="82" rx="14" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" /><rect x="104" y="22" width="40" height="88" rx="12" fill="#FACC15" stroke="#FFFFFF" strokeWidth="3" /><rect x="154" y="44" width="52" height="66" rx="10" fill="#EF4444" stroke="#FFFFFF" strokeWidth="3" /></svg>,
  },
  {
    title: "ਮਨਿਹਾਰੀ ਤੇ ਸ਼ਿੰਗਾਰ ਗਿਫ਼ਟ ਪੈਕ",
    category: "ਮਨਿਹਾਰੀ ਤੇ ਕਾਸਮੈਟਿਕਸ",
    items: "ਲਿਪਸਟਿਕ, ਕੰਪੈਕਟ, ਚੂੜੀਆਂ ਤੇ ਡੇਲੀ ਕੇਅਰ",
    mrp: "₹999",
    price: "₹549",
    badge: "45% ਤੱਕ ਛੋਟ",
    bg: "from-pink-100 via-rose-50 to-purple-100",
    svg: <svg viewBox="0 0 240 130" className="w-full h-36"><circle cx="122" cy="74" r="34" fill="#EC4899" stroke="#FFFFFF" strokeWidth="3" /><circle cx="176" cy="54" r="20" fill="none" stroke="#FACC15" strokeWidth="7" /></svg>,
  },
  {
    title: "ਚਮਕੌਰ ਸਾਹਿਬ ਫ਼ੈਮਿਲੀ ਮੈਗਾ ਕੋਂਬੋ",
    category: "ਮੈਗਾ ਕੋਂਬੋ",
    items: "ਕਿਰਾਨਾ + ਮਨਿਹਾਰੀ + ਫ਼ੈਸ਼ਨ + ਜੁੱਤੇ (ਆਲ-ਇਨ-ਵਨ ਪੈਕ)",
    mrp: "₹3,999",
    price: "₹1,999",
    badge: "50% ਤੱਕ ਛੋਟ",
    bg: "from-blue-100 via-indigo-50 to-orange-100",
    svg: <svg viewBox="0 0 240 130" className="w-full h-36"><rect x="34" y="42" width="172" height="72" rx="18" fill="#1E40AF" stroke="#FFFFFF" strokeWidth="3" /></svg>,
  },
];

const APP_CATEGORIES: Record<AppCategoryKey, AppCategoryData> = {
  daily: { title: "ਰੋਜ਼ਾਨਾ ਸਮਾਨ", subtitle: "ਬੈਲਟ, ਡਰੈੱਸ, ਜੁੱਤੇ ਤੇ ਰੋਜ਼ਾਨਾ ਸਮਾਨ", headerGradient: "linear-gradient(90deg, #1E40AF, #3B82F6)", notice: "", items: [{ emoji: "🎗️", name: "ਬੈਲਟ", tag: "ਮੇਲ ਤੇ ਫ਼ੀਮੇਲ" }, { emoji: "👕", name: "ਡਰੈੱਸ ਤੇ ਕੱਪੜੇ", tag: "ਰੋਜ਼ਾਨਾ" }, { emoji: "👟", name: "ਜੁੱਤੇ ਤੇ ਸਨੀਕਰ", tag: "ਸਾਰੇ ਸਾਈਜ਼" }], footerWaLabel: "WhatsApp 'ਤੇ ਮੰਗਵਾਓ →", footerWaMsg: DEFAULT_WA_MSG },
  fastfood: { title: "ਫ਼ਾਸਟ ਫ਼ੂਡ ਤੇ ਮਠਿਆਈਆਂ", subtitle: "20 ਮਿੰਟਾਂ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਡਿਲੀਵਰੀ", headerGradient: "linear-gradient(90deg, #EA580C, #F97316)", notice: "", items: [{ emoji: "🍔", name: "ਬਰਗਰ", tag: "20 ਮਿੰਟ" }, { emoji: "🍜", name: "ਨੂਡਲਜ਼", tag: "20 ਮਿੰਟ" }, { emoji: "🍮", name: "ਗੁਲਾਬ ਜਾਮੁਨ", tag: "ਮਿੱਠਾ" }], footerWaLabel: "WhatsApp 'ਤੇ ਆਰਡਰ ਕਰੋ →", footerWaMsg: DEFAULT_WA_MSG },
  kirana: { title: "ਕਿਰਾਨਾ ਤੇ ਮਹੀਨਾਵਾਰ ਰਾਸ਼ਨ", subtitle: "ਥੋਕ ਰੇਟ 'ਤੇ ਘਰ ਦਾ ਰਾਸ਼ਨ", headerGradient: "linear-gradient(90deg, #0F766E, #16A34A)", notice: "", items: [{ emoji: "🌾", name: "ਆਟਾ", tag: "10 ਕਿਲੋ" }, { emoji: "🍚", name: "ਬਾਸਮਤੀ ਚੌਲ", tag: "5 ਕਿਲੋ" }], footerJumpLabel: "📝 ਕਿਰਾਨਾ ਪਰਚੀ ਭਰੋ →", footerJumpHref: "#monthly-kirana", footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
  cosmetic: { title: "ਕਾਸਮੈਟਿਕਸ ਤੇ ਮਨਿਹਾਰੀ", subtitle: "ਸ਼ਿੰਗਾਰ ਤੇ ਬਿਊਟੀ ਕੋਂਬੋ", headerGradient: "linear-gradient(90deg, #DB2777, #9333EA)", notice: "", items: [{ emoji: "💄", name: "ਲਿਪਸਟਿਕ", tag: "ਮੈਟ" }, { emoji: "💎", name: "ਝੁਮਕੇ ਤੇ ਚੂੜੀਆਂ", tag: "ਕੋਂਬੋ" }], footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
  property: { title: "ਪ੍ਰਾਪਰਟੀ ਨੋਟਿਸ ਬੋਰਡ", subtitle: "ਖਰੀਦੋ • ਵੇਚੋ • ਕਿਰਾਏ 'ਤੇ", headerGradient: "linear-gradient(90deg, #B45309, #F59E0B)", notice: "", items: [{ emoji: "🏠", name: "ਘਰ / ਕੋਠੀ", tag: "ਸਿੱਧੀ ਲਿਸਟ" }], footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
  udyam: { title: "ਆਧਾਰ ਉਦਯੋਗ", subtitle: "ਉਦਯਮ / MSME ਮਦਦ", headerGradient: "linear-gradient(90deg, #4338CA, #6366F1)", notice: "", items: [{ emoji: "🌐", name: "ਸਰਕਾਰੀ ਪੋਰਟਲ", tag: "₹0 ਮੁਫ਼ਤ", url: "https://udyamregistration.gov.in/" }], footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
  insurance: { title: "ਇੰਸ਼ੋਰੈਂਸ ਸੇਵਾਵਾਂ", subtitle: "ਮੋਟਰ ਤੇ ਹੈਲਥ", headerGradient: "linear-gradient(90deg, #0F766E, #0891B2)", notice: "", items: [{ emoji: "🚗", name: "ਕਾਰ / ਬਾਈਕ ਬੀਮਾ", tag: "ਕੋਟ" }], footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
  pancard: { title: "PAN ਕਾਰਡ ਸੇਵਾ", subtitle: "ਨਵਾਂ / ਸੋਧ ਮਦਦ", headerGradient: "linear-gradient(90deg, #1E3A8A, #475569)", notice: "", items: [{ emoji: "⚡", name: "Instant e-PAN", tag: "₹0", url: "https://www.incometax.gov.in/" }], footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
  bijli: { title: "ਬਿਜਲੀ ਬਿੱਲ (PSPCL)", subtitle: "ਬਿੱਲ ਦੇਖੋ ਤੇ ਭਰੋ", headerGradient: "linear-gradient(90deg, #D97706, #F59E0B)", notice: "", items: [{ emoji: "⚡", name: "PSPCL ਬਿੱਲ", tag: "ਸਿੱਧਾ", url: "https://billpayment.pspcl.in/" }], footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
  service: { title: "ਗੱਡੀ / ਬਾਈਕ ਸਰਵਿਸ", subtitle: "ਮਕੈਨਿਕ ਤੇ ਪੰਕਚਰ", headerGradient: "linear-gradient(90deg, #172554, #1D4ED8)", notice: "", items: [{ emoji: "🛞", name: "ਪੰਕਚਰ ਮਦਦ", tag: "ਤੁਰੰਤ" }], footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
  carwash: { title: "ਕਾਰ ਤੇ ਬਾਈਕ ਵਾਸ਼", subtitle: "ਡੋਰਸਟੈੱਪ ਵਾਸ਼", headerGradient: "linear-gradient(90deg, #0284C7, #06B6D4)", notice: "", items: [{ emoji: "🚿", name: "ਫ਼ੋਮ ਵਾਸ਼", tag: "ਘਰ ਦੇ ਬਾਹਰ" }], footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
  more: { title: "ਹੋਰ ਸੇਵਾਵਾਂ", subtitle: "RO, ਦੁੱਧ ਤੇ ਆਟੋ", headerGradient: "linear-gradient(90deg, #7C3AED, #A855F7)", notice: "", items: [{ emoji: "💧", name: "20L RO ਕੈਂਪਰ", tag: "ਸਪਲਾਈ" }], footerWaLabel: "WhatsApp →", footerWaMsg: DEFAULT_WA_MSG },
};

const LAUNCHER_TILES: Array<{ key: AppCategoryKey; title: string; sub: string; subColor: string; orbGradient: string }> = [
  { key: "daily", title: "ਰੋਜ਼ਾਨਾ ਸਮਾਨ", sub: "ਬੈਲਟ, ਜੁੱਤੇ", subColor: "#1D4ED8", orbGradient: "linear-gradient(135deg, #1E40AF, #3B82F6)" },
  { key: "fastfood", title: "ਫ਼ਾਸਟ ਫ਼ੂਡ", sub: "20 ਮਿੰਟ", subColor: "#EA580C", orbGradient: "linear-gradient(135deg, #EA580C, #FB923C)" },
  { key: "kirana", title: "ਕਿਰਾਨਾ", sub: "ਰਾਸ਼ਨ ਤੇ ਪਰਚੀ", subColor: "#047857", orbGradient: "linear-gradient(135deg, #0F766E, #16A34A)" },
  { key: "cosmetic", title: "ਕਾਸਮੈਟਿਕਸ", sub: "ਸ਼ਿੰਗਾਰ", subColor: "#DB2777", orbGradient: "linear-gradient(135deg, #DB2777, #EC4899)" },
  { key: "property", title: "ਪ੍ਰਾਪਰਟੀ", sub: "ਖਰੀਦ • ਕਿਰਾਇਆ", subColor: "#B45309", orbGradient: "linear-gradient(135deg, #B45309, #F59E0B)" },
  { key: "udyam", title: "ਆਧਾਰ ਉਦਯੋਗ", sub: "ਉਦਯਮ • ₹0*", subColor: "#4338CA", orbGradient: "linear-gradient(135deg, #4338CA, #6366F1)" },
  { key: "insurance", title: "ਇੰਸ਼ੋਰੈਂਸ", sub: "ਮੋਟਰ ਤੇ ਹੈਲਥ", subColor: "#0F766E", orbGradient: "linear-gradient(135deg, #0F766E, #0891B2)" },
  { key: "pancard", title: "PAN ਕਾਰਡ", sub: "₹0* / ₹140", subColor: "#475569", orbGradient: "linear-gradient(135deg, #1E3A8A, #475569)" },
  { key: "bijli", title: "ਬਿਜਲੀ ਬਿੱਲ", sub: "PSPCL", subColor: "#D97706", orbGradient: "linear-gradient(135deg, #D97706, #FACC15)" },
  { key: "service", title: "ਗੱਡੀ ਸਰਵਿਸ", sub: "ਮਕੈਨਿਕ", subColor: "#1E3A8A", orbGradient: "linear-gradient(135deg, #172554, #1D4ED8)" },
  { key: "carwash", title: "ਕਾਰ ਵਾਸ਼", sub: "ਫ਼ੋਮ ਵਾਸ਼", subColor: "#0369A1", orbGradient: "linear-gradient(135deg, #0284C7, #06B6D4)" },
  { key: "more", title: "ਹੋਰ ਸੇਵਾਵਾਂ", sub: "RO, ਦੁੱਧ", subColor: "#7E22CE", orbGradient: "linear-gradient(135deg, #7C3AED, #A855F7)" },
];

function buildWhatsAppUrl(message: string, customPhone?: string | null): string {
  const cleaned = customPhone ? String(customPhone).replace(/\D/g, "") : "";
  if (cleaned.length === 10 && /^[6-9]/.test(cleaned)) return `https://wa.me/91${cleaned}?text=${encodeURIComponent(message)}`;
  if (cleaned.length === 12 && cleaned.startsWith("91")) return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
  if (customPhone === null) return `https://wa.me/?text=${encodeURIComponent(message)}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function getDefaultMkState(orderId = "CB-1001"): MkState {
  return {
    orderId,
    customerName: "",
    customerPhone: "",
    customerAddress: "ਚਮਕੌਰ ਸਾਹਿਬ",
    customerNote: "",
    discount: 0,
    deliveryCharge: 0,
    items: [
      { id: 1, title: "ਆਟਾ (ਚੱਕੀ / ਬ੍ਰੈਂਡ)", qty: "10 ਕਿਲੋ", rate: 380, available: true, note: "" },
      { id: 2, title: "ਬਾਸਮਤੀ ਚੌਲ", qty: "5 ਕਿਲੋ", rate: 450, available: true, note: "" },
      { id: 3, title: "ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ", qty: "2 ਲੀਟਰ", rate: 320, available: true, note: "" },
    ],
    nextId: 4,
  };
}

function createOrderId(): string {
  return `CB-${Math.floor(1000 + Math.random() * 9000)}`;
}

function computeBillSummary(bill: MkState) {
  let subtotal = 0;
  let availCount = 0;
  bill.items.forEach((it) => {
    if (it.available) {
      availCount++;
      subtotal += Math.max(0, Number(it.rate) || 0);
    }
  });
  const discount = Math.max(0, Number(bill.discount) || 0);
  const delivery = Math.max(0, Number(bill.deliveryCharge) || 0);
  const finalTotal = Math.max(0, subtotal - discount + delivery);
  return { subtotal, discount, delivery, finalTotal, availCount, totalCount: bill.items.length };
}

export default function ComboAppPage() {
  const [promoToast, setPromoToast] = useState<string | null>(null);
  const showPromoToast = (msg: string) => {
    setPromoToast(msg);
    setTimeout(() => setPromoToast(null), 2600);
  };

  const handlePromoShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "https://combo-lac-six.vercel.app/";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "Combo — ਸ੍ਰੀ ਚਮਕੌਰ ਸਾਹਿਬ / ਰੂਪਨਗਰ", url: shareUrl });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showPromoToast("ਲਿੰਕ ਕਾਪੀ ਹੋ ਗਿਆ");
    } catch {
      showPromoToast("ਲਿੰਕ ਸ਼ੇਅਰ ਕਰਨ ਲਈ ਤਿਆਰ ਹੈ");
    }
  };

  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackError, setCallbackError] = useState("");
  const [callbackReadyPhone, setCallbackReadyPhone] = useState<string | null>(null);

  const [budgetChips, setBudgetChips] = useState<BudgetChip[]>(INITIAL_BUDGET_CHIPS);
  const [budgetInput, setBudgetInput] = useState("1000");
  const [budgetError, setBudgetError] = useState("");
  const [budgetResult, setBudgetResult] = useState<{ discountPct: number; itemsText: string; budget: number; savings: number; estimatedMrp: number; waUrl: string } | null>(null);

  const [mkState, setMkState] = useState<MkState>(() => getDefaultMkState("CB-1001"));
  const [mkTab, setMkTab] = useState<MkTab>("customer");
  const [mkToast, setMkToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [customName, setCustomName] = useState("");
  const [customQty, setCustomQty] = useState("");
  const [pasteBox, setPasteBox] = useState("");
  const [shopAddName, setShopAddName] = useState("");
  const [shopAddQty, setShopAddQty] = useState("");
  const [shopAddRate, setShopAddRate] = useState("");
  const [confirmBannerText, setConfirmBannerText] = useState("");
  const [showChangeNote, setShowChangeNote] = useState(false);
  const [changeNoteText, setChangeNoteText] = useState("");
  const [activeCategory, setActiveCategory] = useState("ਸਭ");
  const [activeModalKey, setActiveModalKey] = useState<AppCategoryKey | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MK_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MkState;
        if (parsed && Array.isArray(parsed.items)) setMkState(parsed);
      } else {
        setMkState(getDefaultMkState(createOrderId()));
      }
    } catch {}
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message: string, type: ToastState["type"] = "info") => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setMkToast({ message, type });
    toastTimerRef.current = setTimeout(() => setMkToast(null), 3200);
  };

  const defaultWaUrl = useMemo(() => buildWhatsAppUrl(DEFAULT_WA_MSG), []);
  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>, label: string, size = "320x320") => {
    const img = e.currentTarget;
    img.onerror = null;
    img.src = `https://placehold.co/${size}/FFF7ED/EA580C?text=${encodeURIComponent(label)}`;
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = callbackPhone.replace(/\D/g, "").slice(0, 10);
    if (!/^[6-9]\d{9}$/.test(raw)) {
      setCallbackError("ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ 10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।");
      setCallbackReadyPhone(null);
      return;
    }
    setCallbackError("");
    setCallbackReadyPhone(raw);
  };

  const toggleBudgetChip = (id: string) => {
    setBudgetChips((prev) => {
      const activeCount = prev.filter((c) => c.active).length;
      return prev.map((c) => (c.id === id && !(c.active && activeCount === 1) ? { ...c, active: !c.active } : c));
    });
  };

  const calculateOffer = () => {
    const budget = Math.floor(Number(budgetInput));
    if (!budget || budget < 100) {
      setBudgetError("ਕਿਰਪਾ ਕਰਕੇ ਘੱਟੋ-ਘੱਟ ₹100 ਦਾ ਬਜਟ ਲਿਖੋ।");
      return;
    }
    setBudgetError("");
    const selectedLabels = budgetChips.filter((i) => i.active).map((i) => i.label);
    const discountPct = budget >= 3000 ? 38 : budget >= 1500 ? 30 : budget >= 750 ? 22 : 15;
    const estimatedMrp = Math.round(budget / (1 - discountPct / 100));
    setBudgetResult({
      discountPct,
      itemsText: selectedLabels.join(", "),
      budget,
      savings: estimatedMrp - budget,
      estimatedMrp,
      waUrl: buildWhatsAppUrl(`ਬਜਟ ₹${budget} (${selectedLabels.join(", ")})`),
    });
  };

  const shopSummary = useMemo(() => computeBillSummary(mkState), [mkState]);
  const filteredCombos = useMemo(() => (activeCategory === "ਸਭ" ? COMBOS : COMBOS.filter((c) => c.category === activeCategory)), [activeCategory]);
  const activeModalData = activeModalKey ? APP_CATEGORIES[activeModalKey] : null;

  return (
    <div className="combo-root min-h-screen w-full text-[#0F172A]">
      <style dangerouslySetInnerHTML={{ __html: COMBO_4D_CSS }} />

      {/* TOP 3 NEW SECTIONS (NO WHATSAPP NUMBER SHOWN) */}
      <div className="w-full bg-[#0a1428] text-slate-50 px-3 sm:px-6 pt-4 pb-8 space-y-6 border-b-4 border-[#ffd700]">
        <div className="max-w-lg mx-auto space-y-6">
          <section className="bg-[#112244] rounded-3xl p-4 sm:p-5 border border-[#ffd700]/35 shadow-2xl space-y-4">
            <div className="flex justify-center">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#ffd700]/15 border border-[#ffd700]/45 text-[#ffd700] text-xs font-bold">
                ਸਵੀਪ ਰੂਪਨਗਰ • ਸਰਕਾਰੀ ਜਾਣਕਾਰੀ ਵੀਡੀਓ
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-white text-center leading-snug">
              ਜ਼ਿਲ੍ਹਾ ਚੋਣ ਦਫ਼ਤਰ, ਰੂਪਨਗਰ — <span className="text-[#ffd700]">ਇੰਸਟਾਗ੍ਰਾਮ ਰੀਲ ਮੁਕਾਬਲਾ (₹50,000 ਤੱਕ ਇਨਾਮ)</span>
            </h1>
            <div className="relative w-full max-w-[260px] mx-auto aspect-[9/16] bg-[#070f1f] rounded-2xl overflow-hidden border-2 border-[#ffd700]/45 shadow-2xl">
              <video className="w-full h-full object-cover" controls playsInline preload="metadata" src="/Video_1.mp4" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-gradient-to-br from-[#ffd700] to-amber-500 text-[#0a1428] rounded-2xl p-2 text-center font-black text-sm">₹50,000</div>
              <div className="bg-white text-[#0a1428] rounded-2xl p-2 text-center font-black text-sm">₹25,000</div>
              <div className="bg-white text-[#0a1428] rounded-2xl p-2 text-center font-black text-sm">₹10,000</div>
            </div>
            <div className="space-y-2.5">
              <a href="#order-food" className="flex items-center justify-center w-full bg-red-600 text-white font-black py-3 rounded-full">ਫਾਸਟ ਫੂਡ ਆਰਡਰ ਕਰੋ</a>
              <button type="button" onClick={handlePromoShare} className="flex items-center justify-center w-full bg-emerald-600 text-white font-black py-3 rounded-full cursor-pointer">ਸ਼ੇਅਰ ਕਰੋ ਅਤੇ ਲੱਕੀ ਪ੍ਰਾਈਜ਼ ਜਿੱਤੋ</button>
            </div>
          </section>

          <section id="order-food" className="relative bg-[#112244] rounded-3xl p-5 border border-[#ffd700]/35 shadow-xl space-y-4">
            <div title="ਤਾਜ਼ਾ ਗੁੜ ਦੀ ਗੱਚਕ" className="absolute top-3.5 right-3.5 w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400/50 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-amber-300" fill="currentColor"><rect x="3" y="6" width="18" height="12" rx="2" fill="currentColor" opacity="0.25" stroke="currentColor" strokeWidth="1.5" /><circle cx="8" cy="10" r="1.2" /><circle cx="15" cy="13" r="1.2" /></svg>
            </div>
            <h2 className="text-xl font-black text-[#ffd700]">ਤਾਜ਼ਾ ਗਰਮ ਗੁੜ — 35 ਕਿਲੋਮੀਟਰ ਡਿਲੀਵਰੀ</h2>
            <button type="button" onClick={() => showPromoToast("ਆਰਡਰ ਬੇਨਤੀ ਦਰਜ ਕਰਨ ਲਈ ਸੇਵਾਵਾਂ ਸੈਕਸ਼ਨ ਦੇਖੋ")} className="bg-gradient-to-br from-[#ffd700] to-amber-500 text-[#0a1428] font-black py-3 rounded-full w-full cursor-pointer">ਗਰਮ ਗੁੜ ਆਰਡਰ ਕਰੋ</button>
          </section>

          <section className="relative bg-[#112244] rounded-3xl p-5 border border-[#ffd700]/35 shadow-xl space-y-4">
            <div title="Hotel Room Stay" className="absolute top-3.5 right-3.5 w-7 h-7 rounded-lg bg-[#ffd700]/15 border border-[#ffd700]/50 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#ffd700]" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" /><path d="M3 14h18" /></svg>
            </div>
            <h2 className="text-xl font-black text-white text-center">Diljit Dosanjh — <span className="text-[#ffd700]">31 DEC COMBO31</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a href="/ludhiana_concert.html" className="bg-gradient-to-br from-[#ffd700] to-amber-500 text-[#0a1428] font-black py-3 rounded-full text-center">Book Concert Combo</a>
              <button type="button" onClick={() => showPromoToast("COMBO31 ਪੈਕਜ ਉਪਲਬਧ ਹੈ")} className="bg-[#0a1428] border border-[#ffd700]/50 text-[#ffd700] font-black py-3 rounded-full cursor-pointer">COMBO31 Details</button>
            </div>
          </section>
