"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useMemo, useRef, useState } from "react";

// ============================================================================
// CONSTANTS & TYPES
// ============================================================================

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

// ============================================================================
// EMBEDDED 4D DESIGN CSS (Self-Contained — Works on Tailwind v3 & v4)
// ============================================================================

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

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Clean White Cards Carrying Double-Shade 4D Parshawa */
.card-4d {
  box-shadow: var(--parshawa-tile);
  transition: transform 0.14s ease;
}
.card-4d:active {
  transform: translateY(1.5px) scale(0.992);
}

.card-panel {
  box-shadow: var(--parshawa-4d);
}

.text-4d-white {
  text-shadow: 0 1.5px 0 rgba(15, 23, 42, 0.56);
}

/* Top Announcement Bar (Zero-Lag 4D Gloss + Big 50% Pill) */
.top-offer-bar {
  position: relative;
  background: var(--ribbon-bg);
  box-shadow:
    0 3px 0 #172554,
    0 7px 14px -6px rgba(15, 23, 42, 0.55);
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
  text-shadow:
    0 1px 0 #0F172A,
    0 2px 0 #172554,
    0 3px 0 rgba(15, 23, 42, 0.78),
    0 4.5px 7px rgba(2, 6, 23, 0.65);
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
  text-shadow:
    0 1px 0 #7C2D12,
    0 2px 0 #431407,
    0 3.5px 5px rgba(2, 6, 23, 0.65);
  box-shadow:
    0 2.5px 0 #172554,
    0 5px 10px -2px rgba(2, 6, 23, 0.60);
  transform: translateY(-0.5px);
}
.text-4d-50-pct {
  font-size: 0.68em;
  font-weight: 800;
  vertical-align: 0.16em;
  margin-left: 0.5px;
}

/* Center "Same Day Delivery" Modern 4D Pop Badge */
.badge-4d-same-day {
  position: relative;
  background: linear-gradient(180deg, #FB923C 0%, #F97316 48%, #EA580C 100%);
  border-style: solid;
  border-width: 2px;
  border-color: #FEF08A #FDBA74 #7C2D12 #FDBA74;
  box-shadow:
    0 4.5px 0 #172554,
    -6px 11px 18px -6px rgba(30, 64, 175, 0.48),
    6px 11px 18px -6px rgba(234, 88, 12, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.48);
}
.badge-4d-same-day::before {
  content: "";
  position: absolute;
  inset: 0 0 50% 0;
  border-radius: 9999px 9999px 18px 18px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}
.text-4d-same-day {
  position: relative;
  z-index: 10;
  display: inline-block;
  color: #FFFFFF;
  letter-spacing: 0.025em;
  text-shadow:
    0 1px 0 #7C2D12,
    0 2px 0 #172554,
    0 3px 0 rgba(15, 23, 42, 0.78),
    0 5px 8px rgba(2, 6, 23, 0.58);
  transform: translateY(-0.5px);
}

/* 3D Pop-Out Sticky Header Panel */
.nav-panel-3d {
  background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFF 56%, #E2E8F0 100%);
  border-bottom: 2.5px solid #FACC15;
  box-shadow:
    inset 0 1.5px 0 rgba(255, 255, 255, 1),
    inset 0 -1px 0 rgba(254, 240, 138, 0.85),
    0 4px 0 #172554,
    -6px 11px 18px -8px rgba(30, 64, 175, 0.44),
    6px 11px 18px -8px rgba(234, 88, 12, 0.40);
}
.nav-panel-3d::before {
  content: "";
  position: absolute;
  inset: 0 0 54% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}

.nav-logo-3d {
  position: relative;
  overflow: hidden;
  background: var(--ribbon-bg);
  border-style: solid;
  border-width: 1.5px;
  border-color: #FEF08A #FACC15 #0F172A #FACC15;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.48),
    0 3.5px 0 #172554,
    -3px 7px 11px -4px rgba(30, 64, 175, 0.48),
    3px 7px 11px -4px rgba(234, 88, 12, 0.42);
  transform: translateY(-1px);
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.nav-logo-3d::before {
  content: "";
  position: absolute;
  inset: 0 0 50% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}
.nav-logo-3d:active {
  transform: translateY(1.5px);
  box-shadow: 0 1.5px 0 #172554;
}

.nav-brand-combo-3d {
  display: inline-block;
  color: #1E40AF;
  letter-spacing: 0.015em;
  text-shadow:
    0 1px 0 #172554,
    0 2px 0 #0F172A,
    0 4px 6px rgba(15, 23, 42, 0.30);
  transform: translateY(-1px);
}
.nav-brand-app-3d {
  display: inline-block;
  color: #F97316;
  letter-spacing: 0.015em;
  text-shadow:
    0 1px 0 #C2410C,
    0 2px 0 #7C2D12,
    0 4px 6px rgba(124, 45, 18, 0.32);
  transform: translateY(-1px);
}

.nav-btn-3d {
  position: relative;
  overflow: hidden;
  border-style: solid;
  border-width: 1.5px;
  color: #FFFFFF;
  transform: translateY(-1px);
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.nav-btn-3d::before {
  content: "";
  position: absolute;
  inset: 0 0 50% 0;
  border-radius: 9999px 9999px 12px 12px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}
.nav-btn-3d:active {
  transform: translateY(2px);
  box-shadow: 0 1.5px 0 #0F172A;
}
.nav-btn-kirana-3d {
  background: linear-gradient(180deg, #34D399 0%, #059669 52%, #047857 100%);
  border-color: #D1FAE5 #6EE7B7 #064E3B #6EE7B7;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.50),
    0 3.5px 0 #064E3B,
    0 7px 12px -4px rgba(4, 120, 87, 0.52);
}
.nav-btn-order-3d {
  background: linear-gradient(180deg, #FDBA74 0%, #F97316 44%, #EA580C 100%);
  border-color: #FEF08A #FDBA74 #7C2D12 #FDBA74;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.52),
    0 3.5px 0 #172554,
    -3px 7px 12px -4px rgba(30, 64, 175, 0.36),
    3px 7px 12px -4px rgba(234, 88, 12, 0.55);
}
.nav-btn-text-3d {
  position: relative;
  z-index: 10;
  letter-spacing: 0.015em;
  text-shadow:
    0 1px 0 rgba(15, 23, 42, 0.72),
    0 2px 3px rgba(2, 6, 23, 0.45);
}

/* Tactile Glossy Buttons */
.btn-glossy {
  position: relative;
  overflow: hidden;
  transition: transform 0.12s ease;
}
.btn-glossy:active {
  transform: translateY(2px);
}

.ribbon-4d-btn,
.btn-4d {
  position: relative;
  overflow: hidden;
  color: #FFFFFF;
  border-style: solid;
  border-width: 1.5px;
  border-color: rgba(254, 240, 138, 0.72) rgba(250, 204, 21, 0.55) rgba(234, 88, 12, 0.65) rgba(250, 204, 21, 0.55);
  background: linear-gradient(180deg, #3B82F6 0%, #1D4ED8 58%, #1E3A8A 100%);
  text-shadow: 0 1px 0 rgba(15, 23, 42, 0.36);
  box-shadow: var(--parshawa-tile);
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.btn-4d {
  border-width: 2px;
  box-shadow: var(--parshawa-4d);
}
.ribbon-4d-btn::before,
.btn-4d::before {
  content: "";
  position: absolute;
  inset: 0 0 52% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}
.ribbon-4d-btn:active,
.btn-4d:active {
  transform: translateY(2.5px);
  box-shadow: 0 2px 0 #172554;
}

.btn-4d-blue {
  background: linear-gradient(180deg, #3B82F6 0%, #2563EB 52%, #1E40AF 100%);
  border-color: #BFDBFE #60A5FA #1E3A8A #60A5FA;
}
.btn-4d-teal {
  background: linear-gradient(180deg, #14B8A6 0%, #0F766E 52%, #15803D 100%);
  border-color: #99F6E4 #2DD4BF #065F46 #2DD4BF;
}
.btn-4d-green {
  background: linear-gradient(180deg, #22C55E 0%, #16A34A 55%, #15803D 100%);
  border-color: #BBF7D0 #4ADE80 #14532D #4ADE80;
}
.btn-4d-orange {
  background: linear-gradient(180deg, #FB923C 0%, #F97316 52%, #EA580C 100%);
  border-color: #FEF08A #FDBA74 #C2410C #FDBA74;
}
.btn-4d-pink {
  background: linear-gradient(180deg, #F472B6 0%, #DB2777 56%, #9D174D 100%);
  border-color: #FBCFE8 #F472B6 #831843 #F472B6;
}
.btn-4d-cyan {
  background: linear-gradient(180deg, #38BDF8 0%, #0284C7 56%, #0369A1 100%);
  border-color: #BAE6FD #38BDF8 #075985 #38BDF8;
}
.btn-4d-amber {
  background: linear-gradient(180deg, #FBBF24 0%, #F59E0B 56%, #D97706 100%);
  border-color: #FEF3C7 #FCD34D #B45309 #FCD34D;
}
.btn-4d-indigo {
  background: linear-gradient(180deg, #818CF8 0%, #4F46E5 56%, #3730A3 100%);
  border-color: #C7D2FE #818CF8 #312E81 #818CF8;
}

/* Soft Pills, Chips & Gold Badge */
.ribbon-4d-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  background: #FFFFFF;
  color: #172554;
  border: 1.5px solid #FACC15;
  box-shadow: var(--parshawa-sm);
}

.glass-pill-4d {
  position: relative;
  background: #FFFFFF;
  color: #0F172A;
  border: 1.5px solid #FACC15;
  box-shadow: var(--parshawa-sm);
}

.chip-4d {
  position: relative;
  background: #FFFFFF;
  color: #1E3A8A;
  border: 1px solid #CBD5E1;
  box-shadow: var(--parshawa-sm);
}

.badge-4d-gold {
  background: linear-gradient(180deg, #FEF08A 0%, #FACC15 55%, #D97706 100%);
  border: 1.5px solid #FFFFFF;
  box-shadow: var(--parshawa-sm);
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.72);
}

/* Signature Double-Shade Heading Ribbons */
.banner-4d-ribbon {
  position: relative;
  background: var(--bezel-bg);
  box-shadow: var(--parshawa-4d);
}
.banner-4d-ribbon-inner {
  position: relative;
  overflow: hidden;
  background: var(--ribbon-bg);
}
.banner-4d-ribbon-inner::before {
  content: "";
  position: absolute;
  inset: 0 0 54% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}

/* Food Stage & Callback Dock */
.food-express-card,
.callback-dock-4d {
  position: relative;
  background: var(--bezel-bg);
  box-shadow: var(--parshawa-4d);
}
.food-express-inner,
.callback-dock-inner {
  position: relative;
  overflow: hidden;
  background: linear-gradient(180deg, #FFFDF8 0%, #FFFFFF 64%, #F4F7FF 100%);
}

/* 8 Fast Food Tiles */
.food-tile {
  position: relative;
  overflow: hidden;
  background: #FFFFFF;
  border-style: solid;
  border-width: 1.5px;
  border-color: #FEF08A #FDBA74 #F97316 #FDBA74;
  box-shadow: var(--parshawa-tile);
  transition: transform 0.12s ease;
}
.food-tile:active {
  transform: translateY(2px) scale(0.97);
}
.food-photo-frame {
  position: relative;
  z-index: 10;
  background-color: #FFF7ED;
}
.food-photo-frame img {
  display: block;
}

/* Tata Ace 4D Studio Stage */
.truck-shell {
  border-style: solid;
  border-width: 3px;
  border-color: #FEF08A #FACC15 #EA580C #FACC15;
  background:
    radial-gradient(ellipse 68% 58% at 50% 42%, rgba(254, 243, 199, 0.90) 0%, rgba(219, 234, 254, 0.35) 55%, rgba(191, 219, 254, 0) 100%),
    linear-gradient(180deg, #93C5FD 0%, #DBEAFE 38%, #EFF6FF 68%, #FFEDD5 100%);
  box-shadow: var(--parshawa-4d);
}

/* 12 App Icon Tiles */
.app-icon-tile {
  position: relative;
  overflow: hidden;
  background: #FFFFFF;
  border-style: solid;
  border-width: 1.5px;
  border-color: #DBEAFE #BFDBFE #FDBA74 #BFDBFE;
  box-shadow: var(--parshawa-tile);
  transition: transform 0.12s ease;
}
.app-icon-tile:active {
  transform: translateY(2px) scale(0.97);
}
@media (hover: hover) {
  .food-tile:hover,
  .app-icon-tile:hover {
    transform: translateY(-2px);
  }
}

.app-icon-orb {
  position: relative;
  overflow: hidden;
  border: 1.5px solid rgba(255, 255, 255, 0.85);
  box-shadow:
    0 3px 0 rgba(23, 37, 84, 0.20),
    0 7px 14px -6px rgba(23, 37, 84, 0.40);
}
.app-icon-orb::before {
  content: "";
  position: absolute;
  inset: 0 0 50% 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.32) 0%, rgba(255, 255, 255, 0) 100%);
  pointer-events: none;
}

.combo-card-enter {
  animation: cardPop 0.18s ease-out both;
}
@keyframes cardPop {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.app-modal-panel {
  animation: modalUp 0.18s ease-out both;
}
@keyframes modalUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
`;

// ============================================================================
// STATIC DATA
// ============================================================================

const FOOD_ITEMS: FoodItem[] = [
  {
    label: "ਬਰਗਰ",
    orderName: "ਗਰਮ-ਗਰਮ ਬਰਗਰ",
    imgUrl:
      "https://images.pexels.com/photos/20722055/pexels-photo-20722055.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Burger",
  },
  {
    label: "ਨੂਡਲਜ਼",
    orderName: "ਗਰਮ-ਗਰਮ ਨੂਡਲਜ਼",
    imgUrl:
      "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Noodles",
  },
  {
    label: "ਨਾਨ",
    orderName: "ਗਰਮ-ਗਰਮ ਬਟਰ ਨਾਨ",
    imgUrl:
      "https://images.pexels.com/photos/20446413/pexels-photo-20446413.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Naan",
  },
  {
    label: "ਛੋਲੇ-ਭਟੂਰੇ",
    orderName: "ਗਰਮ-ਗਰਮ ਛੋਲੇ-ਭਟੂਰੇ",
    imgUrl:
      "https://images.pexels.com/photos/11818239/pexels-photo-11818239.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Chole+Bhature",
  },
  {
    label: "ਖੋਏ ਦੀ ਪਿੰਨੀ",
    orderName: "ਦੇਸੀ ਘਿਓ ਦੀ ਖੋਏ ਦੀ ਪਿੰਨੀ",
    imgUrl:
      "https://images.pexels.com/photos/7986604/pexels-photo-7986604.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Pinni",
  },
  {
    label: "ਗਜਰੇਲਾ",
    orderName: "ਗਰਮ-ਗਰਮ ਗਜਰੇਲਾ",
    imgUrl:
      "https://images.pexels.com/photos/20446409/pexels-photo-20446409.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Gajrella",
  },
  {
    label: "ਗੁਲਾਬ ਜਾਮੁਨ",
    orderName: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ",
    imgUrl:
      "https://images.pexels.com/photos/7406888/pexels-photo-7406888.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Gulab+Jamun",
  },
  {
    label: "ਚਾਕਲੇਟ",
    orderName: "ਚਾਕਲੇਟ",
    imgUrl:
      "https://images.pexels.com/photos/4110100/pexels-photo-4110100.jpeg?auto=compress&cs=tinysrgb&w=360",
    fallbackText: "Chocolate",
  },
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
  {
    id: "kirana",
    label: "ਕਿਰਾਨਾ",
    active: true,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
      />
    ),
  },
  {
    id: "clothes",
    label: "ਕੱਪੜੇ",
    active: false,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 4l4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3 4 2 4-2z"
      />
    ),
  },
  {
    id: "shoes",
    label: "ਜੁੱਤੇ",
    active: false,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 16c2-3 5-5 7-8l3 4c3 1 6 1 8 3 1 1 0 3-2 3H5c-2 0-3-1-2-2z"
      />
    ),
  },
  {
    id: "manihari",
    label: "ਮਨਿਹਾਰੀ",
    active: false,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L12 3z"
      />
    ),
  },
  {
    id: "kites",
    label: "ਪਤੰਗ",
    active: false,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 2l8 8-8 12-8-12 8-8zm0 0v20M4 10h16"
      />
    ),
  },
  {
    id: "combos",
    label: "ਕੋਂਬੋ",
    active: true,
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      />
    ),
  },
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
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <rect x="34" y="28" width="60" height="82" rx="14" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="44" y="48" width="40" height="32" rx="6" fill="#FEF3C7" />
        <text x="64" y="69" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800">ਆਟਾ</text>
        <rect x="104" y="22" width="40" height="88" rx="12" fill="#FACC15" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="114" y="10" width="20" height="14" rx="4" fill="#DC2626" />
        <circle cx="124" cy="68" r="12" fill="#FFFBEB" />
        <rect x="154" y="44" width="52" height="66" rx="10" fill="#EF4444" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="162" y="62" width="36" height="18" rx="4" fill="#FACC15" />
      </svg>
    ),
  },
  {
    title: "ਮਨਿਹਾਰੀ ਤੇ ਸ਼ਿੰਗਾਰ ਗਿਫ਼ਟ ਪੈਕ",
    category: "ਮਨਿਹਾਰੀ ਤੇ ਕਾਸਮੈਟਿਕਸ",
    items: "ਲਿਪਸਟਿਕ, ਕੰਪੈਕਟ, ਚੂੜੀਆਂ ਤੇ ਡੇਲੀ ਕੇਅਰ",
    mrp: "₹999",
    price: "₹549",
    badge: "45% ਤੱਕ ਛੋਟ",
    bg: "from-pink-100 via-rose-50 to-purple-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <rect x="50" y="54" width="28" height="58" rx="6" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2.5" />
        <path d="M54 54L74 30V54H54Z" fill="#E11D48" />
        <circle cx="122" cy="74" r="34" fill="#EC4899" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="122" cy="74" r="24" fill="#FBCFE8" />
        <circle cx="176" cy="54" r="20" fill="none" stroke="#FACC15" strokeWidth="7" />
        <circle cx="182" cy="84" r="20" fill="none" stroke="#9333EA" strokeWidth="7" />
      </svg>
    ),
  },
  {
    title: "ਟ੍ਰੈਂਡੀ ਫ਼ੈਸ਼ਨ ਤੇ ਪਰਫ਼ਿਊਮ ਕੋਂਬੋ",
    category: "ਫ਼ੈਸ਼ਨ ਤੇ ਕੱਪੜੇ",
    items: "ਸਟਾਈਲਿਸ਼ ਟੀ-ਸ਼ਰਟ/ਸ਼ਰਟ + ਲੌਂਗ-ਲਾਸਟਿੰਗ ਪਰਫ਼ਿਊਮ",
    mrp: "₹1,799",
    price: "₹999",
    badge: "44% ਤੱਕ ਛੋਟ",
    bg: "from-indigo-100 via-blue-50 to-purple-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <path d="M62 28L40 46L54 66L66 58V108H126V58L138 66L152 46L130 28H110C106 38 86 38 82 28H62Z" fill="#1E40AF" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        <path d="M164 44H198V104C198 110 194 112 188 112H174C168 112 164 110 164 104V44Z" fill="#A855F7" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="172" y="26" width="18" height="18" rx="4" fill="#FACC15" />
        <rect x="170" y="64" width="22" height="24" rx="4" fill="#FFFFFF" opacity="0.9" />
      </svg>
    ),
  },
  {
    title: "ਸਟਾਈਲਿਸ਼ ਸਨੀਕਰ + ਚਸ਼ਮੇ ਸੈੱਟ",
    category: "ਜੁੱਤੇ ਤੇ ਫ਼ੁਟਵੀਅਰ",
    items: "ਕੰਫ਼ਰਟੇਬਲ ਸਪੋਰਟਸ ਸਨੀਕਰ + UV ਧੁੱਪ ਵਾਲੇ ਚਸ਼ਮੇ",
    mrp: "₹1,899",
    price: "₹949",
    badge: "50% ਤੱਕ ਛੋਟ",
    bg: "from-orange-100 via-amber-50 to-blue-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <g transform="translate(26, 36)">
          <path d="M8 52C20 38 44 26 60 12L80 30C96 38 116 42 130 48C140 52 140 66 126 68H14C4 68 4 58 8 52Z" fill="#F97316" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="8" y="58" width="128" height="14" rx="7" fill="#FFFFFF" />
        </g>
        <g transform="translate(130, 18)">
          <rect x="0" y="0" width="32" height="22" rx="8" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
          <rect x="42" y="0" width="32" height="22" rx="8" fill="#0F172A" stroke="#FACC15" strokeWidth="3" />
          <path d="M32 9H42" stroke="#FACC15" strokeWidth="3" />
        </g>
      </svg>
    ),
  },
  {
    title: "ਪਤੰਗਾਂ ਤੇ ਫਿਰਕੀ ਤਿਉਹਾਰ ਪੈਕ",
    category: "ਪਤੰਗ ਤੇ ਸੀਜ਼ਨਲ",
    items: "20 ਰੰਗ-ਬਿਰੰਗੀਆਂ ਪਤੰਗਾਂ + ਮਜ਼ਬੂਤ ਫਿਰਕੀ ਡੋਰ",
    mrp: "₹799",
    price: "₹449",
    badge: "44% ਤੱਕ ਛੋਟ",
    bg: "from-yellow-100 via-orange-50 to-green-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <polygon points="88,12 136,56 88,100 40,56" fill="#F97316" stroke="#FFFFFF" strokeWidth="3" />
        <polygon points="88,12 136,56 88,56" fill="#FACC15" />
        <polygon points="40,56 88,100 88,56" fill="#2563EB" />
        <polygon points="88,100 74,118 102,118" fill="#EC4899" />
        <g transform="translate(158, 32)">
          <rect x="6" y="8" width="28" height="62" rx="6" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
          <rect x="0" y="6" width="40" height="8" rx="3" fill="#78350F" />
          <rect x="0" y="64" width="40" height="8" rx="3" fill="#78350F" />
          <line x1="8" y1="24" x2="32" y2="24" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="8" y1="36" x2="32" y2="36" stroke="#EF4444" strokeWidth="3" />
          <line x1="8" y1="48" x2="32" y2="48" stroke="#FFFFFF" strokeWidth="3" />
        </g>
      </svg>
    ),
  },
  {
    title: "ਚਮਕੌਰ ਸਾਹਿਬ ਫ਼ੈਮਿਲੀ ਮੈਗਾ ਕੋਂਬੋ",
    category: "ਮੈਗਾ ਕੋਂਬੋ",
    items: "ਕਿਰਾਨਾ + ਮਨਿਹਾਰੀ + ਫ਼ੈਸ਼ਨ + ਜੁੱਤੇ (ਆਲ-ਇਨ-ਵਨ ਪੈਕ)",
    mrp: "₹3,999",
    price: "₹1,999",
    badge: "50% ਤੱਕ ਛੋਟ",
    bg: "from-blue-100 via-indigo-50 to-orange-100",
    svg: (
      <svg viewBox="0 0 240 130" className="w-full h-36">
        <rect x="34" y="42" width="172" height="72" rx="18" fill="#1E40AF" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="34" y="42" width="172" height="24" rx="10" fill="#2563EB" />
        <rect x="112" y="42" width="16" height="72" fill="#FACC15" />
        <circle cx="120" cy="40" r="14" fill="#F97316" stroke="#FFFFFF" strokeWidth="2.5" />
        <path d="M123 26L113 41H120L117 54L128 38H121L123 26Z" fill="#FACC15" />
        <text x="74" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">ਕਿਰਾਨਾ</text>
        <text x="166" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">ਫ਼ੈਸ਼ਨ</text>
      </svg>
    ),
  },
];

// All 12 Interactive App-Launcher Categories & Items
const APP_CATEGORIES: Record<AppCategoryKey, AppCategoryData> = {
  daily: {
    title: "ਰੋਜ਼ਾਨਾ ਸਮਾਨ (Daily Use • 12 ਚੀਜ਼ਾਂ)",
    subtitle: "ਬੈਲਟ, ਡਰੈੱਸ, ਜੁੱਤੇ ਤੇ ਹਰ ਰੋਜ਼ ਦੀਆਂ ਜ਼ਰੂਰੀ ਚੀਜ਼ਾਂ — ਟੈਪ ਕਰਕੇ WhatsApp 'ਤੇ ਮੰਗਵਾਓ!",
    headerGradient: "linear-gradient(90deg, #1E40AF, #3B82F6)",
    notice: "",
    items: [
      { emoji: "🎗️", name: "ਬੈਲਟ (Leather / Casual)", tag: "ਮੇਲ ਤੇ ਫ਼ੀਮੇਲ", waMsg: "ਬੈਲਟ (Leather / Casual)" },
      { emoji: "👕", name: "ਡਰੈੱਸ, ਟੀ-ਸ਼ਰਟ ਤੇ ਕੱਪੜੇ", tag: "ਰੋਜ਼ਾਨਾ ਤੇ ਫ਼ੈਸ਼ਨ", waMsg: "ਡਰੈੱਸ, ਟੀ-ਸ਼ਰਟ ਜਾਂ ਕੱਪੜੇ" },
      { emoji: "👟", name: "ਜੁੱਤੇ, ਸਨੀਕਰ ਤੇ ਚੱਪਲਾਂ", tag: "ਸਾਰੇ ਸਾਈਜ਼", waMsg: "ਜੁੱਤੇ, ਸਨੀਕਰ ਜਾਂ ਚੱਪਲਾਂ" },
      { emoji: "🕶️", name: "ਧੁੱਪ ਤੇ ਨਿਗ੍ਹਾ ਦੇ ਚਸ਼ਮੇ", tag: "UV ਤੇ ਫ਼੍ਰੇਮ", waMsg: "ਧੁੱਪ ਵਾਲੇ ਜਾਂ ਨਿਗ੍ਹਾ ਦੇ ਚਸ਼ਮੇ" },
      { emoji: "🧴", name: "ਪਰਫ਼ਿਊਮ ਤੇ ਡੀਓ", tag: "ਲੌਂਗ-ਲਾਸਟਿੰਗ", waMsg: "ਪਰਫ਼ਿਊਮ ਜਾਂ ਡੀਓ" },
      { emoji: "📱", name: "ਮੋਬਾਈਲ ਚਾਰਜਰ ਤੇ ਕਵਰ", tag: "ਅਸੈੱਸਰੀਜ਼", waMsg: "ਮੋਬਾਈਲ ਚਾਰਜਰ, ਕੇਬਲ ਜਾਂ ਕਵਰ" },
      { emoji: "👜", name: "ਪਰਸ, ਵਾਲਿਟ ਤੇ ਬੈਗ", tag: "ਸਕੂਲ ਤੇ ਆਫ਼ਿਸ", waMsg: "ਪਰਸ, ਵਾਲਿਟ ਜਾਂ ਬੈਗ" },
      { emoji: "⌚", name: "ਘੜੀ ਤੇ ਗਿਫ਼ਟ ਆਈਟਮ", tag: "ਟ੍ਰੈਂਡੀ ਡਿਜ਼ਾਈਨ", waMsg: "ਘੜੀ ਜਾਂ ਗਿਫ਼ਟ ਆਈਟਮ" },
      { emoji: "✏️", name: "ਕਿਡਜ਼ ਸਟੇਸ਼ਨਰੀ ਕੋਂਬੋ", tag: "ਯੂਨੀਕੌਰਨ / ਪੈਨ", waMsg: "ਕਿਡਜ਼ ਸਟੇਸ਼ਨਰੀ ਕੋਂਬੋ" },
      { emoji: "🍱", name: "ਕਿਚਨ ਡੱਬੇ ਤੇ ਟਿਫ਼ਿਨ", tag: "ਪਾਣੀ ਬੋਤਲ ਸਣੇ", waMsg: "ਕਿਚਨ ਡੱਬੇ, ਟਿਫ਼ਿਨ ਜਾਂ ਬੋਤਲ" },
      { emoji: "🧼", name: "ਸਾਬਣ, ਸਰਫ਼ ਤੇ ਸਫ਼ਾਈ", tag: "ਘਰੇਲੂ ਵਰਤੋਂ", waMsg: "ਸਾਬਣ, ਸਰਫ਼ ਤੇ ਘਰੇਲੂ ਸਫ਼ਾਈ ਸਮਾਨ" },
      { emoji: "🛏️", name: "ਤੌਲੀਆ, ਰੁਮਾਲ ਤੇ ਬੈੱਡਸ਼ੀਟ", tag: "ਕਾਟਨ ਸਟਾਕ", waMsg: "ਤੌਲੀਆ, ਰੁਮਾਲ ਜਾਂ ਬੈੱਡਸ਼ੀਟ" },
    ],
    footerWaLabel: "ਕੋਈ ਹੋਰ ਰੋਜ਼ਾਨਾ ਸਮਾਨ ਲਿਖ ਕੇ ਮੰਗਵਾਓ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਰੋਜ਼ਾਨਾ ਵਰਤੋਂ ਦਾ ਸਮਾਨ (ਬੈਲਟ/ਡਰੈੱਸ/ਜੁੱਤੇ ਆਦਿ) ਮੰਗਵਾਉਣਾ ਹੈ।",
  },
  fastfood: {
    title: "ਫ਼ਾਸਟ ਫ਼ੂਡ ਤੇ ਮਠਿਆਈਆਂ (12 ਚੀਜ਼ਾਂ)",
    subtitle: "20 ਮਿੰਟਾਂ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਡਿਲੀਵਰੀ • ਚਮਕੌਰ ਸਾਹਿਬ ਪਾਰਟਨਰ ਰਸੋਈ ਤੋਂ",
    headerGradient: "linear-gradient(90deg, #EA580C, #F97316)",
    notice: "*ਖਾਣੇ ਦੀ ਡਿਲੀਵਰੀ ਚਮਕੌਰ ਸਾਹਿਬ ਦੇ ਲੋਕਲ ਪਾਰਟਨਰ ਹੋਟਲ / ਹਲਵਾਈ ਦੇ ਸਮੇਂ ਤੇ ਰੇਟ ਮੁਤਾਬਕ।",
    items: [
      { img: "https://images.pexels.com/photos/20722055/pexels-photo-20722055.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Burger", name: "ਗਰਮ-ਗਰਮ ਬਰਗਰ", tag: "20 ਮਿੰਟ", waMsg: "20 ਮਿੰਟ ਡਿਲੀਵਰੀ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਬਰਗਰ" },
      { img: "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Noodles", name: "ਗਰਮ-ਗਰਮ ਨੂਡਲਜ਼", tag: "20 ਮਿੰਟ", waMsg: "20 ਮਿੰਟ ਡਿਲੀਵਰੀ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਨੂਡਲਜ਼" },
      { img: "https://images.pexels.com/photos/20446413/pexels-photo-20446413.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Naan", name: "ਬਟਰ ਨਾਨ", tag: "ਤਾਜ਼ਾ", waMsg: "ਗਰਮ-ਗਰਮ ਬਟਰ ਨਾਨ" },
      { img: "https://images.pexels.com/photos/11818239/pexels-photo-11818239.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Chole+Bhature", name: "ਛੋਲੇ-ਭਟੂਰੇ", tag: "ਸੁਪਰਫ਼ਾਸਟ", waMsg: "ਗਰਮ-ਗਰਮ ਛੋਲੇ-ਭਟੂਰੇ" },
      { img: "https://images.pexels.com/photos/7986604/pexels-photo-7986604.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Pinni", name: "ਖੋਏ ਦੀ ਪਿੰਨੀ", tag: "ਦੇਸੀ ਘਿਓ", waMsg: "ਦੇਸੀ ਘਿਓ ਦੀ ਖੋਏ ਦੀ ਪਿੰਨੀ" },
      { img: "https://images.pexels.com/photos/20446409/pexels-photo-20446409.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Gajrella", name: "ਗਰਮ ਗਜਰੇਲਾ", tag: "ਸਰਦੀਆਂ ਖ਼ਾਸ", waMsg: "ਗਰਮ-ਗਰਮ ਗਜਰੇਲਾ" },
      { img: "https://images.pexels.com/photos/7406888/pexels-photo-7406888.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Gulab+Jamun", name: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ", tag: "ਮਿੱਠਾ", waMsg: "ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ" },
      { img: "https://images.pexels.com/photos/4110100/pexels-photo-4110100.jpeg?auto=compress&cs=tinysrgb&w=360", fallback: "Chocolate", name: "ਚਾਕਲੇਟ", tag: "ਗਿਫ਼ਟ/ਬੱਚੇ", waMsg: "ਚਾਕਲੇਟ" },
      { emoji: "🫓", name: "ਗਰਮ ਪਰੌਂਠੇ", tag: "ਆਲੂ/ਗੋਭੀ/ਪਨੀਰ", waMsg: "ਗਰਮ ਪਰੌਂਠੇ" },
      { emoji: "🥘", name: "ਸਰ੍ਹੋਂ ਦਾ ਸਾਗ", tag: "ਮੱਕੀ ਰੋਟੀ ਨਾਲ", waMsg: "ਸਰ੍ਹੋਂ ਦਾ ਸਾਗ ਤੇ ਮੱਕੀ ਦੀ ਰੋਟੀ" },
      { emoji: "🧃", name: "ਤਾਜ਼ਾ ਜੂਸ / ਸ਼ੇਕ", tag: "ਠੰਡਾ ਤੇ ਤਾਜ਼ਾ", waMsg: "ਤਾਜ਼ਾ ਫ਼ਰੂਟ ਜੂਸ ਜਾਂ ਸ਼ੇਕ" },
      { emoji: "🍽️", name: "ਬ੍ਰੇਕਫਾਸਟ/ਲੰਚ/ਡਿਨਰ", tag: "ਪੂਰੀ ਥਾਲੀ", waMsg: "ਬ੍ਰੇਕਫਾਸਟ, ਲੰਚ ਜਾਂ ਡਿਨਰ ਥਾਲੀ" },
    ],
    footerWaLabel: "ਪੂਰਾ ਖਾਣਾ ਆਰਡਰ WhatsApp 'ਤੇ ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ 20 ਮਿੰਟ ਡਿਲੀਵਰੀ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਖਾਣਾ ਆਰਡਰ ਕਰਨਾ ਹੈ।",
  },
  kirana: {
    title: "ਕਿਰਾਨਾ ਤੇ ਮਹੀਨਾਵਾਰ ਰਾਸ਼ਨ",
    subtitle: "ਥੋਕ ਰੇਟ 'ਤੇ ਘਰ ਦਾ ਪੂਰਾ ਰਾਸ਼ਨ — ਆਪਣੀ ਲਿਸਟ ਭੇਜੋ ਜਾਂ ਸਿੱਧਾ ਚੁਣੋ!",
    headerGradient: "linear-gradient(90deg, #0F766E, #16A34A)",
    notice: '💡 ਪੂਰੀ ਲਿਸਟ ਲਈ ਥੱਲੇ ਦਿੱਤਾ "ਮਹੀਨੇ ਦੀ ਕਿਰਾਨਾ ਪਰਚੀ ਭਰੋ" ਬਟਨ ਦਬਾਓ — ਦੁਕਾਨਦਾਰ ਰੇਟ ਲਾ ਕੇ ਵਾਪਸ ਭੇਜੇਗਾ!',
    items: [
      { emoji: "🌾", name: "ਆਟਾ (ਚੱਕੀ/ਬ੍ਰੈਂਡ)", tag: "10 ਕਿਲੋ / 5 ਕਿਲੋ", waMsg: "ਆਟਾ (ਕਿਰਾਨਾ)" },
      { emoji: "🍚", name: "ਬਾਸਮਤੀ ਚੌਲ", tag: "5 ਕਿਲੋ", waMsg: "ਬਾਸਮਤੀ ਚੌਲ" },
      { emoji: "🍯", name: "ਖੰਡ ਤੇ ਗੁੜ", tag: "ਰੋਜ਼ਾਨਾ ਪੈਕ", waMsg: "ਖੰਡ ਜਾਂ ਦੇਸੀ ਗੁੜ" },
      { emoji: "🛢️", name: "ਸਰ੍ਹੋਂ ਤੇ ਰਿਫ਼ਾਇੰਡ ਤੇਲ", tag: "1L / 2L / 5L", waMsg: "ਸਰ੍ਹੋਂ ਦਾ ਤੇਲ ਜਾਂ ਰਿਫ਼ਾਇੰਡ ਤੇਲ" },
      { emoji: "🧈", name: "ਦੇਸੀ ਘਿਓ ਤੇ ਪਨੀਰ", tag: "ਸ਼ੁੱਧ ਡੇਅਰੀ", waMsg: "ਦੇਸੀ ਘਿਓ ਜਾਂ ਤਾਜ਼ਾ ਪਨੀਰ" },
      { emoji: "🫘", name: "ਦਾਲਾਂ (ਮੂੰਗੀ/ਮਸਰ/ਛੋਲੇ)", tag: "ਵਧੀਆ ਕੁਆਲਿਟੀ", waMsg: "ਮੂੰਗੀ, ਮਸਰ ਜਾਂ ਛੋਲੇ ਦੀ ਦਾਲ" },
      { emoji: "🍵", name: "ਚਾਹ ਪੱਤੀ", tag: "250g / 500g", waMsg: "ਚਾਹ ਪੱਤੀ" },
      { emoji: "🧂", name: "ਲੂਣ ਤੇ ਮਸਾਲਾ ਸੈੱਟ", tag: "ਹਲਦੀ/ਮਿਰਚ/ਜੀਰਾ", waMsg: "ਲੂਣ ਤੇ ਮਸਾਲਾ ਸੈੱਟ" },
      { emoji: "🧺", name: "ਸਰਫ਼ ਤੇ ਡਿਸ਼ਵਾਸ਼", tag: "ਘਰੇਲੂ ਪੈਕ", waMsg: "ਕੱਪੜੇ ਧੋਣ ਵਾਲਾ ਸਰਫ਼ ਤੇ ਡਿਸ਼ਵਾਸ਼" },
      { emoji: "🧴", name: "ਨਹਾਉਣ ਵਾਲੇ ਸਾਬਣ", tag: "ਫ਼ੈਮਿਲੀ ਪੈਕ", waMsg: "ਨਹਾਉਣ ਵਾਲੇ ਸਾਬਣ ਪੈਕ" },
    ],
    footerJumpLabel: "📝 ਮਹੀਨੇ ਦੀ ਪੂਰੀ ਕਿਰਾਨਾ ਪਰਚੀ ਭਰੋ →",
    footerJumpHref: "#monthly-kirana",
    footerWaLabel: "ਕਿਰਾਨਾ WhatsApp →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਕਿਰਾਨਾ ਸਮਾਨ / ਰਾਸ਼ਨ ਦਾ ਆਰਡਰ ਲਿਖਵਾਉਣਾ ਹੈ।",
  },
  cosmetic: {
    title: "ਕਾਸਮੈਟਿਕਸ ਤੇ ਮਨਿਹਾਰੀ",
    subtitle: "ਕੁੜੀਆਂ, ਔਰਤਾਂ ਤੇ ਬੱਚਿਆਂ ਲਈ ਟ੍ਰੈਂਡੀ ਸ਼ਿੰਗਾਰ ਤੇ ਬਿਊਟੀ ਕੋਂਬੋ",
    headerGradient: "linear-gradient(90deg, #DB2777, #9333EA)",
    notice: "",
    items: [
      { emoji: "🦋", name: "ਕੋਰੀਅਨ ਹੇਅਰ ਕਲਿੱਪਸ", tag: "ਕਲੌ ਕਲਿੱਪ/ਸਕ੍ਰੰਚੀ", waMsg: "ਕੋਰੀਅਨ ਹੇਅਰ ਕਲਿੱਪਸ ਤੇ ਸਕ੍ਰੰਚੀ ਕੋਂਬੋ" },
      { emoji: "💎", name: "ਝੁਮਕੇ ਤੇ ਚੂੜੀਆਂ", tag: "ਸੂਟ ਮੈਚਿੰਗ", waMsg: "ਝੁਮਕੇ ਤੇ ਚੂੜੀਆਂ ਦਾ ਕੋਂਬੋ" },
      { emoji: "🎁", name: "ਮਿੰਨੀ ਬਿਊਟੀ ਗਿਫ਼ਟ ਬਾਕਸ", tag: "ਟ੍ਰੈਂਡੀ ਪੈਕ", waMsg: "ਮਿੰਨੀ ਬਿਊਟੀ ਗਿਫ਼ਟ ਬਾਕਸ" },
      { emoji: "💄", name: "ਲਿਪਸਟਿਕ ਤੇ ਲਿਪ ਟਿੰਟ", tag: "ਮੈਟ / ਗਲੌਸੀ", waMsg: "ਲਿਪਸਟਿਕ ਜਾਂ ਲਿਪ ਟਿੰਟ" },
      { emoji: "🪞", name: "ਕੰਪੈਕਟ ਤੇ ਫ਼ਾਊਂਡੇਸ਼ਨ", tag: "ਡੇਲੀ ਗਲੋ", waMsg: "ਕੰਪੈਕਟ ਪਾਊਡਰ ਜਾਂ ਫ਼ਾਊਂਡੇਸ਼ਨ" },
      { emoji: "💅", name: "ਨੇਲ ਪੇਂਟ ਸੈੱਟ", tag: "ਰੰਗ-ਬਿਰੰਗੇ", waMsg: "ਨੇਲ ਪੇਂਟ ਸੈੱਟ" },
      { emoji: "💇‍♀️", name: "ਹੇਅਰ ਕਲਰਜ਼ ਤੇ ਤੇਲ", tag: "ਸਭ ਬ੍ਰੈਂਡ", waMsg: "ਹੇਅਰ ਕਲਰਜ਼ ਜਾਂ ਹੇਅਰ ਆਇਲ" },
      { emoji: "🌸", name: "ਫ਼ੇਸ ਵਾਸ਼ ਤੇ ਕਰੀਮ", tag: "ਸਕਿਨ ਕੇਅਰ", waMsg: "ਫ਼ੇਸ ਵਾਸ਼ ਜਾਂ ਡੇਲੀ ਕਰੀਮ" },
      { emoji: "✨", name: "ਬਿੰਦੀ ਤੇ ਮਨਿਹਾਰੀ ਪੈਕ", tag: "ਪੂਰਾ ਸੈੱਟ", waMsg: "ਬਿੰਦੀ ਤੇ ਮਨਿਹਾਰੀ ਸੈੱਟ" },
      { emoji: "🎀", name: "ਪਰਫ਼ਿਊਮ ਤੇ ਰੋਲ-ਆਨ", tag: "ਪਾਕੇਟ ਪੈਕ", waMsg: "ਲੇਡੀਜ਼ ਪਰਫ਼ਿਊਮ ਜਾਂ ਰੋਲ-ਆਨ" },
    ],
    footerWaLabel: "ਬਿਊਟੀ / ਮਨਿਹਾਰੀ ਕੋਂਬੋ WhatsApp 'ਤੇ ਪੁੱਛੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਕਾਸਮੈਟਿਕਸ / ਹੇਅਰ ਕਲਿੱਪ / ਝੁਮਕੇ ਕੋਂਬੋ ਦੇਖਣੇ ਹਨ।",
  },
  property: {
    title: "ਪ੍ਰਾਪਰਟੀ ਨੋਟਿਸ ਬੋਰਡ",
    subtitle: "ਖਰੀਦੋ • ਵੇਚੋ • ਕਿਰਾਏ 'ਤੇ (ਚਮਕੌਰ ਸਾਹਿਬ ਤੇ ਪਿੰਡ)",
    headerGradient: "linear-gradient(90deg, #B45309, #F59E0B)",
    notice: "⚠️ ਸੂਚਨਾ: COMBO APP ਸਿਰਫ਼ ਨੋਟਿਸ ਬੋਰਡ ਹੈ, ਕੋਈ ਬ੍ਰੋਕਰ/ਡੀਲਰ ਨਹੀਂ। ਅਸੀਂ ਕੋਈ ਬਿਆਨਾ ਜਾਂ ਕਮਿਸ਼ਨ ਨਹੀਂ ਲੈਂਦੇ। ਸੌਦੇ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ਰਦ, NOC ਤੇ RERA ਨੰਬਰ ਖੁਦ ਚੈੱਕ ਕਰੋ।",
    items: [
      { emoji: "🏠", name: "ਘਰ / ਕੋਠੀ ਖਰੀਦ-ਵੇਚ", tag: "ਸਿੱਧੀ ਮਾਲਕ ਲਿਸਟ", waMsg: "ਘਰ / ਕੋਠੀ ਖਰੀਦਣ ਜਾਂ ਵੇਚਣ ਦੀ ਪ੍ਰਾਪਰਟੀ ਸੂਚਨਾ" },
      { emoji: "🏪", name: "ਦੁਕਾਨ / ਕਮਰਾ ਕਿਰਾਏ 'ਤੇ", tag: "Rent ਲਿਸਟਿੰਗ", waMsg: "ਦੁਕਾਨ ਜਾਂ ਕਮਰਾ ਕਿਰਾਏ 'ਤੇ (Rent) ਲੈਣਾ/ਦੇਣਾ" },
      { emoji: "🌾", name: "ਖੇਤੀਬਾੜੀ ਜ਼ਮੀਨ / ਠੇਕਾ", tag: "ਪਿੰਡਾਂ ਦੀ ਜ਼ਮੀਨ", waMsg: "ਖੇਤੀਬਾੜੀ ਜ਼ਮੀਨ ਜਾਂ ਠੇਕੇ ਦੀ ਸੂਚਨਾ" },
      { emoji: "📢", name: "ਮੁਫ਼ਤ ਪ੍ਰਾਪਰਟੀ ਐਡ ਲਗਾਓ", tag: "ਬੇਸਿਕ ਪੋਸਟ ₹0", waMsg: "ਮੈਂ ਆਪਣੀ ਪ੍ਰਾਪਰਟੀ ਦੀ ਐਡ ਨੋਟਿਸ ਬੋਰਡ 'ਤੇ ਲਗਾਉਣੀ ਹੈ" },
      { emoji: "📄", name: "ਫ਼ਰਦ / ਜਮਾਂਬੰਦੀ ਚੈੱਕ", tag: "ਅਸਲੀ ਸਰਕਾਰੀ ਲਿੰਕ", url: "https://jamabandi.punjab.gov.in/" },
      { emoji: "🛡️", name: "RERA ਪੰਜਾਬ ਚੈੱਕ", tag: "ਅਸਲੀ ਸਰਕਾਰੀ ਲਿੰਕ", url: "https://rera.punjab.gov.in/" },
    ],
    footerWaLabel: "ਪ੍ਰਾਪਰਟੀ ਦੀ ਮਸ਼ਹੂਰੀ WhatsApp 'ਤੇ ਭੇਜੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP ਪ੍ਰਾਪਰਟੀ ਨੋਟਿਸ ਬੋਰਡ 'ਤੇ ਐਡ ਲਗਾਉਣੀ ਹੈ।",
  },
  udyam: {
    title: "ਆਧਾਰ ਉਦਯੋਗ (ਉਦਯਮ / MSME)",
    subtitle: "ਦੁਕਾਨਦਾਰਾਂ ਤੇ ਛੋਟੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਸਹਾਇਤਾ",
    headerGradient: "linear-gradient(90deg, #4338CA, #6366F1)",
    notice: "ℹ️ ਸੂਚਨਾ: COMBO APP ਕੋਈ ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ। ਸਰਕਾਰੀ ਪੋਰਟਲ 'ਤੇ ਉਦਯਮ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਫ਼ੀਸ ₹0 (ਮੁਫ਼ਤ) ਹੈ — ਫ਼ਾਰਮ ਟਾਈਪਿੰਗ/NIC ਕੋਡ ਮਦਦ ਲਈ ਸੇਵਾ ਚਾਰਜ ₹200–₹300।",
    items: [
      { emoji: "🌐", name: "ਸਰਕਾਰੀ ਪੋਰਟਲ (₹0 ਮੁਫ਼ਤ)", tag: "udyamregistration.gov.in", url: "https://udyamregistration.gov.in/" },
      { emoji: "📝", name: "ਨਵਾਂ ਉਦਯਮ ਫ਼ਾਰਮ ਮਦਦ", tag: "ਸੇਵਾ ਚਾਰਜ ₹200–₹300", waMsg: "ਨਵਾਂ ਉਦਯਮ (MSME) ਫ਼ਾਰਮ ਭਰਨ ਵਿੱਚ ਮਦਦ (ਸਰਕਾਰੀ ਫ਼ੀਸ ₹0)" },
      { emoji: "🔄", name: "ਉਦਯਮ ਸੋਧ / PDF ਪ੍ਰਿੰਟ", tag: "ਅੱਪਡੇਟ ਸਹਾਇਤਾ", waMsg: "ਉਦਯਮ ਸਰਟੀਫਿਕੇਟ ਸੋਧ ਜਾਂ PDF ਪ੍ਰਿੰਟ ਮਦਦ" },
      { emoji: "📲", name: "ਦੁਕਾਨ ਕੈਟਾਲਾਗ ਤੇ AI ਐਡ", tag: "WhatsApp ਸੈੱਟਅੱਪ", waMsg: "ਮੇਰੀ ਦੁਕਾਨ ਲਈ WhatsApp ਕੈਟਾਲਾਗ ਤੇ AI ਵੀਡੀਓ ਐਡ ਬਣਵਾਉਣੀ ਹੈ" },
    ],
    footerWaLabel: "ਉਦਯਮ ਫ਼ਾਰਮ ਮਦਦ ਲਈ WhatsApp ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਉਦਯਮ / MSME (ਆਧਾਰ ਉਦਯੋਗ) ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਵਿੱਚ ਮਦਦ ਚਾਹੀਦੀ ਹੈ।",
  },
  insurance: {
    title: "ਇੰਸ਼ੋਰੈਂਸ ਸੇਵਾਵਾਂ (ਮੋਟਰ ਤੇ ਹੈਲਥ)",
    subtitle: "Authorized Turtlemint Advisor (PoSP) • ਕਈ ਕੰਪਨੀਆਂ ਦੇ ਰੇਟ ਤੁਲਨਾ",
    headerGradient: "linear-gradient(90deg, #0F766E, #0891B2)",
    notice: "🛡️ ਸੂਚਨਾ: Turtlemint IRDAI-ਰਜਿਸਟਰਡ ਬ੍ਰੋਕਰ ਰਾਹੀਂ ਪਾਲਿਸੀ। ਅਸੀਂ ਕਈ ਕੰਪਨੀਆਂ ਦੇ ਪਲਾਨ ਤੁਲਨਾ ਕਰਕੇ ਵਧੀਆ ਕੋਟ ਦੱਸਦੇ ਹਾਂ — ਕੋਈ ਲੁਕਵੀਂ ਫ਼ੀਸ ਨਹੀਂ।",
    items: [
      { emoji: "🏍️", name: "ਬਾਈਕ / ਸਕੂਟਰ ਇੰਸ਼ੋਰੈਂਸ", tag: "ਤੁਲਨਾ ਤੇ ਕੋਟ", waMsg: "ਬਾਈਕ / ਸਕੂਟਰ ਇੰਸ਼ੋਰੈਂਸ ਦਾ ਕੋਟ ਜਾਣਨਾ ਹੈ" },
      { emoji: "🚗", name: "ਕਾਰ ਇੰਸ਼ੋਰੈਂਸ", tag: "ਨਵੀਂ ਤੇ ਰਿਨਿਊ", waMsg: "ਕਾਰ ਇੰਸ਼ੋਰੈਂਸ ਦੇ ਕਈ ਕੰਪਨੀਆਂ ਦੇ ਰੇਟ ਤੁਲਨਾ ਕਰਨੇ ਹਨ" },
      { emoji: "🚚", name: "ਆਟੋ / ਟੈਂਪੂ / ਕਮਰਸ਼ੀਅਲ", tag: "ਕਮਰਸ਼ੀਅਲ ਗੱਡੀ", waMsg: "ਕਮਰਸ਼ੀਅਲ ਗੱਡੀ / ਆਟੋ ਇੰਸ਼ੋਰੈਂਸ ਦਾ ਕੋਟ" },
      { emoji: "🏥", name: "ਪਰਿਵਾਰਕ ਹੈਲਥ ਇੰਸ਼ੋਰੈਂਸ", tag: "Mediclaim ਪਲਾਨ", waMsg: "ਪਰਿਵਾਰਕ ਹੈਲਥ ਇੰਸ਼ੋਰੈਂਸ (Mediclaim) ਪਲਾਨ ਤੁਲਨਾ" },
      { emoji: "⏰", name: "ਰਿਨਿਊਅਲ ਰਿਮਾਈਂਡਰ", tag: "ਮਿਆਦ ਖ਼ਤਮ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ", waMsg: "ਮੈਨੂੰ ਆਪਣੀ ਪਾਲਿਸੀ ਦਾ ਰਿਨਿਊਅਲ ਚੈੱਕ ਕਰਵਾਉਣਾ ਹੈ" },
    ],
    footerWaLabel: "ਆਪਣਾ ਇੰਸ਼ੋਰੈਂਸ ਕੋਟ WhatsApp 'ਤੇ ਲਓ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ Turtlemint ਰਾਹੀਂ ਇੰਸ਼ੋਰੈਂਸ ਪਲਾਨ ਤੁਲਨਾ ਕਰਵਾਉਣਾ ਹੈ।",
  },
  pancard: {
    title: "PAN ਕਾਰਡ ਸੇਵਾ ਤੇ ਅਸਲੀ ਲਿੰਕ",
    subtitle: "ਮੁਫ਼ਤ Instant e-PAN ਜਾਂ ਨਵਾਂ / ਸੋਧ ਫ਼ਾਰਮ ਮਦਦ",
    headerGradient: "linear-gradient(90deg, #1E3A8A, #475569)",
    notice: "ℹ️ ਸੂਚਨਾ: COMBO APP ਕੋਈ ਸਰਕਾਰੀ ਸਾਈਟ ਨਹੀਂ। Instant e-PAN: ₹0 • ਸਰਕਾਰੀ ਫ਼ੀਸ: ₹101–₹107 • ਫ਼ਾਰਮ ਮਦਦ ਕੁੱਲ ₹140। ਅਸੀਂ ਕੋਈ ਦਸਤਾਵੇਜ਼/OTP ਸੇਵ ਨਹੀਂ ਕਰਦੇ।",
    items: [
      { emoji: "⚡", name: "Instant e-PAN (₹0)", tag: "incometax.gov.in", url: "https://www.incometax.gov.in/" },
      { emoji: "🏛️", name: "UTIITSL ਪੋਰਟਲ", tag: "pan.utiitsl.com", url: "https://www.pan.utiitsl.com/" },
      { emoji: "🌐", name: "Protean (NSDL) ਪੋਰਟਲ", tag: "₹101–₹107 ਸਰਕਾਰੀ", url: "https://onlineservices.proteantech.in/paam/endUserRegisterContact.html" },
      { emoji: "🆕", name: "ਨਵਾਂ PAN ਮਦਦ (₹140*)", tag: "ਸਰਕਾਰੀ ਫ਼ੀਸ ਸ਼ਾਮਲ", waMsg: "ਨਵਾਂ PAN ਕਾਰਡ ਅਪਲਾਈ ਕਰਨ ਵਿੱਚ ਮਦਦ (₹140*)" },
      { emoji: "✏️", name: "PAN ਸੋਧ / ਰੀ-ਪ੍ਰਿੰਟ", tag: "ਨਾਮ/ਜਨਮ ਤਰੀਕ", waMsg: "PAN ਕਾਰਡ ਸੋਧ / ਰੀ-ਪ੍ਰਿੰਟ ਵਿੱਚ ਮਦਦ" },
    ],
    footerWaLabel: "PAN ਕਾਰਡ ਮਦਦ ਲਈ WhatsApp ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ PAN ਕਾਰਡ ਅਪਲਾਈ/ਸੋਧ ਬਾਰੇ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ।",
  },
  bijli: {
    title: "ਬਿਜਲੀ ਬਿੱਲ (PSPCL ਪੰਜਾਬ)",
    subtitle: "ਸਿੱਧਾ ਸਰਕਾਰੀ ਪੋਰਟਲ 'ਤੇ ਬਿੱਲ ਦੇਖੋ ਤੇ ਭਰੋ",
    headerGradient: "linear-gradient(90deg, #D97706, #F59E0B)",
    notice: "ℹ️ ਸੂਚਨਾ: COMBO APP ਕੋਈ ਸਰਕਾਰੀ ਵੈੱਬਸਾਈਟ ਨਹੀਂ। ਆਪਣਾ PSPCL ਬਿਜਲੀ ਬਿੱਲ ਸਿੱਧਾ billpayment.pspcl.in 'ਤੇ ₹0 ਵਾਧੂ ਫ਼ੀਸ ਨਾਲ ਭਰੋ।",
    items: [
      { emoji: "⚡", name: "PSPCL ਬਿੱਲ ਭਰੋ (ਸਿੱਧਾ)", tag: "billpayment.pspcl.in", url: "https://billpayment.pspcl.in/" },
      { emoji: "🧾", name: "ਬਿੱਲ ਭਰਨ ਵਿੱਚ ਮਦਦ", tag: "WhatsApp ਸਹਾਇਤਾ", waMsg: "ਮੈਨੂੰ ਆਪਣਾ PSPCL ਬਿਜਲੀ ਬਿੱਲ ਦੇਖਣ / ਭਰਨ ਵਿੱਚ ਮਦਦ ਚਾਹੀਦੀ ਹੈ" },
      { emoji: "🔌", name: "ਨਵਾਂ ਮੀਟਰ / ਲੋਡ / ਨਾਮ", tag: "ਜਾਣਕਾਰੀ ਮਦਦ", waMsg: "ਮੈਨੂੰ ਨਵੇਂ ਬਿਜਲੀ ਮੀਟਰ ਜਾਂ ਲੋਡ ਵਧਾਉਣ ਬਾਰੇ ਮਦਦ ਚਾਹੀਦੀ ਹੈ" },
      { emoji: "📞", name: "ਬਿਜਲੀ ਸ਼ਿਕਾਇਤ ਜਾਣਕਾਰੀ", tag: "1912 ਹੈਲਪਲਾਈਨ", waMsg: "ਬਿਜਲੀ ਬਿੱਲ ਜਾਂ ਮੀਟਰ ਸ਼ਿਕਾਇਤ ਬਾਰੇ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ" },
    ],
    footerWaLabel: "ਬਿਜਲੀ ਬਿੱਲ ਮਦਦ ਲਈ WhatsApp ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ PSPCL ਬਿਜਲੀ ਬਿੱਲ ਬਾਰੇ ਮਦਦ ਚਾਹੀਦੀ ਹੈ।",
  },
  service: {
    title: "ਗੱਡੀ / ਬਾਈਕ ਸਰਵਿਸ ਤੇ ਪੰਕਚਰ",
    subtitle: "ਪਾਰਕਿੰਗ 'ਚ ਖੜ੍ਹੀ ਗੱਡੀ ਦੀ ਸਰਵਿਸ ਤੇ ਆਨ-ਰੋਡ ਐਮਰਜੈਂਸੀ ਮਦਦ",
    headerGradient: "linear-gradient(90deg, #172554, #1D4ED8)",
    notice: "📍 ਤੁਰੰਤ ਮਦਦ ਲਈ WhatsApp 'ਤੇ ਆਪਣੀ Live Location ਤੇ ਗੱਡੀ/ਬਾਈਕ ਦਾ ਨਾਮ ਭੇਜੋ!",
    items: [
      { emoji: "🚗", name: "ਕਾਰ ਪਾਰਕਿੰਗ ਸਰਵਿਸ", tag: "ਘਰ / ਪਾਰਕਿੰਗ 'ਚ", waMsg: "ਕਾਰ ਦੀ ਪਾਰਕਿੰਗ 'ਚ ਖੜ੍ਹੀ ਸਰਵਿਸ" },
      { emoji: "🏍️", name: "ਬਾਈਕ / ਸਕੂਟਰ ਸਰਵਿਸ", tag: "ਹੋਮ ਸਰਵਿਸ", waMsg: "ਬਾਈਕ / ਸਕੂਟਰ ਦੀ ਘਰ ਬੈਠੇ ਸਰਵਿਸ" },
      { emoji: "🛞", name: "ਆਨ-ਰੋਡ ਪੰਕਚਰ ਮਦਦ", tag: "ਤੁਰੰਤ ਮਕੈਨਿਕ", waMsg: "ਆਨ-ਰੋਡ ਐਮਰਜੈਂਸੀ ਪੰਕਚਰ ਮਦਦ (Live Location ਭੇਜ ਰਿਹਾ ਹਾਂ)" },
      { emoji: "🔧", name: "ਐਮਰਜੈਂਸੀ ਮਕੈਨਿਕ", tag: "ਰਸਤੇ 'ਚ ਖ਼ਰਾਬ", waMsg: "ਰਸਤੇ 'ਚ ਗੱਡੀ/ਬਾਈਕ ਖ਼ਰਾਬ ਹੋ ਗਈ ਹੈ — ਮਕੈਨਿਕ ਚਾਹੀਦਾ ਹੈ" },
      { emoji: "🔋", name: "ਬੈਟਰੀ ਜੰਪ-ਸਟਾਰਟ", tag: "ਡੇਡ ਬੈਟਰੀ ਮਦਦ", waMsg: "ਗੱਡੀ/ਬਾਈਕ ਬੈਟਰੀ ਜੰਪ-ਸਟਾਰਟ ਜਾਂ ਚੈੱਕ" },
      { emoji: "🛢️", name: "ਇੰਜਣ ਆਇਲ ਤੇ ਫ਼ਿਲਟਰ", tag: "ਬ੍ਰੈਂਡਿਡ ਸਰਵਿਸ", waMsg: "ਇੰਜਣ ਆਇਲ ਤੇ ਫ਼ਿਲਟਰ ਚੇਂਜ" },
    ],
    footerWaLabel: "ਤੁਰੰਤ ਮਕੈਨਿਕ / ਪੰਕਚਰ ਬੁਲਾਓ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਗੱਡੀ/ਬਾਈਕ ਸਰਵਿਸ ਜਾਂ ਪੰਕਚਰ ਮਦਦ ਚਾਹੀਦੀ ਹੈ।",
  },
  carwash: {
    title: "ਕਾਰ ਤੇ ਬਾਈਕ ਵਾਸ਼ ਸੇਵਾ",
    subtitle: "ਘਰ ਬੈਠੇ ਚਮਕਦੀ ਗੱਡੀ — ਲੋਕਲ ਵਾਸ਼ ਪਾਰਟਨਰ ਰਾਹੀਂ!",
    headerGradient: "linear-gradient(90deg, #0284C7, #06B6D4)",
    notice: "*ਸਲਾਟ ਤੇ ਰੇਟ ਗੱਡੀ ਦੇ ਸਾਈਜ਼ (Hatchback/SUV/Bike) ਤੇ ਏਰੀਆ ਮੁਤਾਬਕ।",
    items: [
      { emoji: "🚿", name: "ਡੋਰਸਟੈੱਪ ਕਾਰ ਵਾਸ਼", tag: "ਘਰ ਦੇ ਬਾਹਰ", waMsg: "ਡੋਰਸਟੈੱਪ ਕਾਰ ਵਾਸ਼ ਬੁਕਿੰਗ" },
      { emoji: "🫧", name: "ਫ਼ੋਮ ਵਾਸ਼ ਤੇ ਸ਼ਾਈਨ", tag: "ਡੀਪ ਕਲੀਨ", waMsg: "ਕਾਰ ਫ਼ੋਮ ਵਾਸ਼ ਤੇ ਸ਼ਾਈਨ" },
      { emoji: "🧹", name: "ਇੰਟੀਰੀਅਰ ਵੈਕਿਊਮ", tag: "ਸੀਟਾਂ ਤੇ ਮੈਟ", waMsg: "ਕਾਰ ਇੰਟੀਰੀਅਰ ਵੈਕਿਊਮ ਤੇ ਸਫ਼ਾਈ" },
      { emoji: "🏍️", name: "ਬਾਈਕ / ਸਕੂਟਰ ਵਾਸ਼", tag: "ਫ਼ੋਮ + ਪੋਲਿਸ਼", waMsg: "ਬਾਈਕ / ਸਕੂਟਰ ਵਾਸ਼" },
      { emoji: "✨", name: "ਵੈਕਸ ਤੇ ਬਾਡੀ ਪੋਲਿਸ਼", tag: "ਸ਼ੋਅਰੂਮ ਚਮਕ", waMsg: "ਕਾਰ ਵੈਕਸ ਤੇ ਬਾਡੀ ਪੋਲਿਸ਼" },
      { emoji: "📅", name: "ਮਹੀਨਾਵਾਰ ਵਾਸ਼ ਪੈਕ", tag: "ਬੱਚਤ ਆਫ਼ਰ", waMsg: "ਮਹੀਨਾਵਾਰ ਕਾਰ ਵਾਸ਼ ਪੈਕ ਦਾ ਰੇਟ ਦੱਸੋ" },
    ],
    footerWaLabel: "ਕਾਰ / ਬਾਈਕ ਵਾਸ਼ ਬੁੱਕ ਕਰੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ ਕਾਰ / ਬਾਈਕ ਵਾਸ਼ ਬੁੱਕ ਕਰਨੀ ਹੈ।",
  },
  more: {
    title: "ਹੋਰ ਸਾਰੀਆਂ ਜ਼ਰੂਰੀ ਸੇਵਾਵਾਂ",
    subtitle: "ਰੋਜ਼ਾਨਾ ਲੋੜ, ਸੇਵਾ ਕੇਂਦਰ ਤੇ ₹0 ਪਿੰਡ ਪਾਰਟਨਰ",
    headerGradient: "linear-gradient(90deg, #7C3AED, #A855F7)",
    notice: "✨ ਹੇਠਾਂ ਸਾਰੇ ਸਰਕਾਰੀ ਲਿੰਕ ਅਸਲੀ .gov.in ਪੋਰਟਲ 'ਤੇ ਖੁੱਲ੍ਹਦੇ ਹਨ (COMBO APP ਕੋਈ ਸਰਕਾਰੀ ਸਾਈਟ ਨਹੀਂ)।",
    items: [
      { emoji: "🥛", name: "ਤਾਜ਼ਾ ਦੁੱਧ, ਦਹੀਂ ਤੇ ਸਬਜ਼ੀ", tag: "ਸਵੇਰ ਦੀ ਸੇਵਾ", waMsg: "ਰੋਜ਼ਾਨਾ ਤਾਜ਼ਾ ਦੁੱਧ, ਦਹੀਂ ਤੇ ਸਬਜ਼ੀ-ਫ਼ਲ ਸਪਲਾਈ" },
      { emoji: "🔌", name: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ / ਪਲੰਬਰ", tag: "ਗੀਜ਼ਰ ਤੇ RO ਰਿਪੇਅਰ", waMsg: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ, ਪਲੰਬਰ, ਗੀਜ਼ਰ ਜਾਂ RO ਰਿਪੇਅਰ" },
      { emoji: "💧", name: "20L RO ਪਾਣੀ ਦਾ ਕੈਂਪਰ", tag: "ਘਰ ਤੇ ਪ੍ਰੋਗਰਾਮ", waMsg: "20L RO ਪਾਣੀ ਦਾ ਕੈਂਪਰ" },
      { emoji: "🛺", name: "ਆਟੋ / ਈ-ਰਿਕਸ਼ਾ / ਟੈਕਸੀ", tag: "ਮੋਰਿੰਡਾ/ਰੋਪੜ/ਸ਼ਹਿਰ", waMsg: "ਆਟੋ, ਈ-ਰਿਕਸ਼ਾ ਜਾਂ ਟੈਕਸੀ ਬੁਕਿੰਗ" },
      { emoji: "👗", name: "ਵਿਆਹ ਲਈ ਰੈਂਟ ਡਰੈੱਸਾਂ", tag: "ਲਹਿੰਗਾ / ਸ਼ੇਰਵਾਨੀ", waMsg: "ਵਿਆਹ-ਸ਼ਾਦੀ ਲਈ ਰੈਂਟ 'ਤੇ ਡਰੈੱਸਾਂ" },
      { emoji: "🤝", name: "ਪਿੰਡ ਪਾਰਟਨਰ ਬਣੋ (₹0)", tag: "ਘਰ ਬੈਠੇ ਕਮਾਈ", waMsg: "ਮੈਂ COMBO APP ਪਿੰਡ ਪਾਰਟਨਰ (₹0 ਫ਼ੀਸ) ਬਣਨਾ ਚਾਹੁੰਦਾ/ਚਾਹੁੰਦੀ ਹਾਂ" },
      { emoji: "🏥", name: "₹10 ਲੱਖ ਸਿਹਤ ਕਾਰਡ", tag: "sha.punjab.gov.in", url: "https://sha.punjab.gov.in/" },
      { emoji: "🔎", name: "ਸੇਵਾ ਕੇਂਦਰ / ਸਕੀਮਾਂ", tag: "eservices / myScheme", url: "https://www.myscheme.gov.in/" },
    ],
    footerWaLabel: "ਕੋਈ ਵੀ ਹੋਰ ਸੇਵਾ WhatsApp 'ਤੇ ਪੁੱਛੋ →",
    footerWaMsg: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP ਦੀਆਂ ਹੋਰ ਸੇਵਾਵਾਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ।",
  },
};

const LAUNCHER_TILES: Array<{
  key: AppCategoryKey;
  title: string;
  sub: string;
  subColor: string;
  orbGradient: string;
  iconColor?: string;
  icon: React.ReactNode;
}> = [
  {
    key: "daily",
    title: "ਰੋਜ਼ਾਨਾ ਸਮਾਨ",
    sub: "ਬੈਲਟ, ਜੁੱਤੇ • 12+",
    subColor: "#1D4ED8",
    orbGradient: "linear-gradient(135deg, #1E40AF, #3B82F6)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 8h12l1 12H5L6 8z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 8V6a3 3 0 016 0v2" />
      </svg>
    ),
  },
  {
    key: "fastfood",
    title: "ਫ਼ਾਸਟ ਫ਼ੂਡ",
    sub: "20 ਮਿੰਟ • 12 ਚੀਜ਼ਾਂ",
    subColor: "#EA580C",
    orbGradient: "linear-gradient(135deg, #EA580C, #FB923C)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 11a8 8 0 0116 0H4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 14h18" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 17h14a2 2 0 01-2 2H7a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    key: "kirana",
    title: "ਕਿਰਾਨਾ",
    sub: "ਰਾਸ਼ਨ ਤੇ ਪਰਚੀ",
    subColor: "#047857",
    orbGradient: "linear-gradient(135deg, #0F766E, #16A34A)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h2l2.4 10.5a2 2 0 002 1.5h8.2a2 2 0 002-1.6L21 8H6" />
        <circle cx="9.5" cy="19.5" r="1.5" />
        <circle cx="17.5" cy="19.5" r="1.5" />
      </svg>
    ),
  },
  {
    key: "cosmetic",
    title: "ਕਾਸਮੈਟਿਕਸ",
    sub: "ਸ਼ਿੰਗਾਰ ਤੇ ਕਲਿੱਪ",
    subColor: "#DB2777",
    orbGradient: "linear-gradient(135deg, #DB2777, #EC4899)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
      </svg>
    ),
  },
  {
    key: "property",
    title: "ਪ੍ਰਾਪਰਟੀ",
    sub: "ਖਰੀਦ • ਕਿਰਾਇਆ",
    subColor: "#B45309",
    orbGradient: "linear-gradient(135deg, #B45309, #F59E0B)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 21v-6h5v6" />
      </svg>
    ),
  },
  {
    key: "udyam",
    title: "ਆਧਾਰ ਉਦਯੋਗ",
    sub: "ਉਦਯਮ • ₹0*",
    subColor: "#4338CA",
    orbGradient: "linear-gradient(135deg, #4338CA, #6366F1)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 9l1.5-5h13L20 9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 9a2.6 2.6 0 005.3 0A2.6 2.6 0 0014.7 9 2.6 2.6 0 0020 9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 11.5V20h14v-8.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20v-4.5h4V20" />
      </svg>
    ),
  },
  {
    key: "insurance",
    title: "ਇੰਸ਼ੋਰੈਂਸ",
    sub: "ਮੋਟਰ ਤੇ ਹੈਲਥ",
    subColor: "#0F766E",
    orbGradient: "linear-gradient(135deg, #0F766E, #0891B2)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3.5V12c0 4.8-3.4 8-8 9.5C7.4 20 4 16.8 4 12V6.5L12 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    key: "pancard",
    title: "PAN ਕਾਰਡ",
    sub: "₹0* / ₹140 ਮਦਦ",
    subColor: "#475569",
    orbGradient: "linear-gradient(135deg, #1E3A8A, #475569)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <circle cx="8.5" cy="11" r="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 15.5c.6-1 1.5-1.5 2.5-1.5s1.9.5 2.5 1.5" />
        <path strokeLinecap="round" d="M13.5 10h4.5M13.5 13.5h4.5" />
      </svg>
    ),
  },
  {
    key: "bijli",
    title: "ਬਿਜਲੀ ਬਿੱਲ",
    sub: "PSPCL ਲਿੰਕ",
    subColor: "#D97706",
    orbGradient: "linear-gradient(135deg, #D97706, #FACC15)",
    iconColor: "#172554",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
      </svg>
    ),
  },
  {
    key: "service",
    title: "ਗੱਡੀ ਸਰਵਿਸ",
    sub: "ਮਕੈਨਿਕ • ਪੰਕਚਰ",
    subColor: "#1E3A8A",
    orbGradient: "linear-gradient(135deg, #172554, #1D4ED8)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.7 6.3a4 4 0 00-5.4 5.4l-5.3 5.3a1.8 1.8 0 002.6 2.6l5.3-5.3a4 4 0 005.4-5.4l-2.3 2.3-2.6-2.6 2.3-2.3z" />
      </svg>
    ),
  },
  {
    key: "carwash",
    title: "ਕਾਰ ਵਾਸ਼",
    sub: "ਫ਼ੋਮ • ਡੋਰਸਟੈੱਪ",
    subColor: "#0369A1",
    orbGradient: "linear-gradient(135deg, #0284C7, #06B6D4)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3s6 6.8 6 11a6 6 0 11-12 0c0-4.2 6-11 6-11z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 14.5a2.5 2.5 0 002.5 2.5" />
      </svg>
    ),
  },
  {
    key: "more",
    title: "ਹੋਰ ਸੇਵਾਵਾਂ",
    sub: "ਆਟੋ, RO, ਦੁੱਧ",
    subColor: "#7E22CE",
    orbGradient: "linear-gradient(135deg, #7C3AED, #A855F7)",
    icon: (
      <svg className="relative z-10 w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.1" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
      </svg>
    ),
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function buildWhatsAppUrl(message: string, customPhone?: string | null): string {
  const cleaned = customPhone ? String(customPhone).replace(/\D/g, "") : "";
  if (cleaned.length === 10 && /^[6-9]/.test(cleaned)) {
    return `https://wa.me/91${cleaned}?text=${encodeURIComponent(message)}`;
  }
  if (cleaned.length === 12 && cleaned.startsWith("91")) {
    return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
  }
  if (customPhone === null) {
    return `https://wa.me/?text=${encodeURIComponent(message)}`;
  }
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
  return {
    subtotal,
    discount,
    delivery,
    finalTotal,
    availCount,
    totalCount: bill.items.length,
  };
}

function encodeShareData(obj: SharePayload): string {
  try {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let binary = "";
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}

function decodeShareData(str: string): SharePayload | null {
  try {
    let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) base64 += "=";
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as SharePayload;
  } catch {
    return null;
  }
}

function buildSharePayload(bill: MkState): SharePayload {
  return {
    id: bill.orderId,
    n: bill.customerName,
    p: bill.customerPhone,
    a: bill.customerAddress,
    nt: bill.customerNote,
    d: Number(bill.discount) || 0,
    dc: Number(bill.deliveryCharge) || 0,
    it: bill.items.map((x) => ({
      t: x.title,
      q: x.qty,
      r: Math.max(0, Number(x.rate) || 0),
      ok: x.available ? 1 : 0,
      m: x.note || "",
    })),
  };
}

function inflateSharePayload(data: SharePayload | null): MkState | null {
  if (!data || !Array.isArray(data.it)) return null;
  return {
    orderId: data.id || "CB-1001",
    customerName: data.n || "",
    customerPhone: data.p || "",
    customerAddress: data.a || "ਚਮਕੌਰ ਸਾਹਿਬ",
    customerNote: data.nt || "",
    discount: Number(data.d) || 0,
    deliveryCharge: Number(data.dc) || 0,
    items: data.it.map((x, idx) => ({
      id: idx + 1,
      title: x.t || "ਸਮਾਨ",
      qty: x.q || "",
      rate: Number(x.r) || 0,
      available: x.ok !== 0,
      note: x.m || "",
    })),
    nextId: data.it.length + 1,
  };
}

// iFrame-safe clipboard helper using execCommand fallback
function copyTextSafely(text: string): boolean {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

// ============================================================================
// MAIN NEXT.JS PAGE COMPONENT
// ============================================================================

export default function ComboAppPage() {
  // Callback Form state
  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackError, setCallbackError] = useState("");
  const [callbackReadyPhone, setCallbackReadyPhone] = useState<string | null>(null);

  // Budget Calculator state
  const [budgetChips, setBudgetChips] = useState<BudgetChip[]>(INITIAL_BUDGET_CHIPS);
  const [budgetInput, setBudgetInput] = useState("1000");
  const [budgetError, setBudgetError] = useState("");
  const [budgetResult, setBudgetResult] = useState<{
    discountPct: number;
    itemsText: string;
    budget: number;
    savings: number;
    estimatedMrp: number;
    waUrl: string;
  } | null>(null);

  // Monthly Kirana Parchi state (deterministic SSR init to avoid hydration mismatch)
  const [mkState, setMkState] = useState<MkState>(() => getDefaultMkState("CB-1001"));
  const [mkHydrated, setMkHydrated] = useState(false);
  const [mkTab, setMkTab] = useState<MkTab>("customer");
  const [mkConfirmSnapshot, setMkConfirmSnapshot] = useState<MkState | null>(null);
  const [mkToast, setMkToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Customer tab form inputs
  const [customName, setCustomName] = useState("");
  const [customQty, setCustomQty] = useState("");

  // Shopkeeper tab form inputs
  const [pasteBox, setPasteBox] = useState("");
  const [shopAddName, setShopAddName] = useState("");
  const [shopAddQty, setShopAddQty] = useState("");
  const [shopAddRate, setShopAddRate] = useState("");

  // Confirmation tab states
  const [confirmBannerText, setConfirmBannerText] = useState("");
  const [showChangeNote, setShowChangeNote] = useState(false);
  const [changeNoteText, setChangeNoteText] = useState("");

  // Combo Filter Grid
  const [activeCategory, setActiveCategory] = useState("ਸਭ");

  // 12-Icon App Launcher Modal
  const [activeModalKey, setActiveModalKey] = useState<AppCategoryKey | null>(null);

  // Load saved Kirana state + check #confirm= URL hash on client mount only
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MK_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MkState;
        if (parsed && Array.isArray(parsed.items)) {
          setMkState(parsed);
        }
      } else {
        setMkState(getDefaultMkState(createOrderId()));
      }
    } catch {
      setMkState(getDefaultMkState(createOrderId()));
    }
    setMkHydrated(true);

    const checkHash = () => {
      const hash = window.location.hash || "";
      if (hash.startsWith("#confirm=")) {
        const inflated = inflateSharePayload(
          decodeShareData(hash.slice("#confirm=".length))
        );
        if (inflated) {
          setMkConfirmSnapshot(inflated);
          setMkTab("confirm");
          setTimeout(() => {
            document
              .getElementById("monthly-kirana")
              ?.scrollIntoView({ behavior: "smooth" });
          }, 120);
        }
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => {
      window.removeEventListener("hashchange", checkHash);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Persist Kirana list after hydration
  useEffect(() => {
    if (!mkHydrated) return;
    try {
      window.localStorage.setItem(MK_STORAGE_KEY, JSON.stringify(mkState));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [mkState, mkHydrated]);

  // Handle modal body scroll lock & Escape key
  useEffect(() => {
    if (!activeModalKey) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModalKey(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeModalKey]);

  const showToast = (message: string, type: ToastState["type"] = "info") => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setMkToast({ message, type });
    toastTimerRef.current = setTimeout(() => setMkToast(null), 3200);
  };

  const defaultWaUrl = useMemo(() => buildWhatsAppUrl(DEFAULT_WA_MSG), []);

  // Fallback handler for broken images
  const handleImgError = (
    e: React.SyntheticEvent<HTMLImageElement>,
    label: string,
    size = "320x320"
  ) => {
    const img = e.currentTarget;
    img.onerror = null;
    img.src = `https://placehold.co/${size}/FFF7ED/EA580C?text=${encodeURIComponent(label)}`;
  };

  // Callback form submit handler
  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = callbackPhone.replace(/\D/g, "").slice(0, 10);
    setCallbackPhone(raw);
    if (!/^[6-9]\d{9}$/.test(raw)) {
      setCallbackError("ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ 10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।");
      setCallbackReadyPhone(null);
      return;
    }
    setCallbackError("");
    setCallbackReadyPhone(raw);
  };

  // Budget calculator chip toggle
  const toggleBudgetChip = (id: string) => {
    setBudgetChips((prev) => {
      const target = prev.find((c) => c.id === id);
      if (!target) return prev;
      const activeCount = prev.filter((c) => c.active).length;
      if (target.active && activeCount === 1) return prev;
      return prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c));
    });
  };

  const calculateOffer = () => {
    const budget = Math.floor(Number(budgetInput));
    if (!budget || budget < 100) {
      setBudgetError("ਕਿਰਪਾ ਕਰਕੇ ਘੱਟੋ-ਘੱਟ ₹100 ਦਾ ਬਜਟ ਲਿਖੋ।");
      setBudgetResult(null);
      return;
    }
    setBudgetError("");
    const selectedLabels = budgetChips.filter((i) => i.active).map((i) => i.label);
    let discountPct = 15;
    if (budget >= 3000) discountPct = 38;
    else if (budget >= 1500) discountPct = 30;
    else if (budget >= 750) discountPct = 22;
    if (selectedLabels.length >= 2) discountPct = Math.min(45, discountPct + 5);

    const estimatedMrp = Math.round(budget / (1 - discountPct / 100));
    const savings = estimatedMrp - budget;
    const itemsText = selectedLabels.join(", ");
    const offerMsg = `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ ਮੇਰੇ ਬਜਟ ਮੁਤਾਬਕ ਆਫ਼ਰ ਚਾਹੀਦਾ ਹੈ:\n• ਸਮਾਨ: ${itemsText}\n• ਬਜਟ: ₹${budget}\n• ਅੰਦਾਜ਼ਨ ਛੋਟ: ${discountPct}% (ਬੱਚਤ ₹${savings})\nਕਿਰਪਾ ਕਰਕੇ ਵਧੀਆ ਕੋਂਬੋ ਭੇਜੋ!`;

    setBudgetResult({
      discountPct,
      itemsText,
      budget,
      savings,
      estimatedMrp,
      waUrl: buildWhatsAppUrl(offerMsg),
    });
  };

  // Kirana helpers
  const getConfirmLinkUrl = (bill: MkState): string => {
    if (typeof window === "undefined") return "";
    const token = encodeShareData(buildSharePayload(bill));
    if (!token) return "";
    if (
      window.location.protocol === "http:" ||
      window.location.protocol === "https:"
    ) {
      return `${window.location.href.split("#")[0]}#confirm=${token}`;
    }
    return "";
  };

  const customerToShopWaUrl = useMemo(() => {
    const lines = mkState.items.map((it, i) => `${i + 1}. ${it.title} - ${it.qty}`);
    const msg = [
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ COMBO APP!",
      `ਮੇਰੀ ਮਹੀਨੇ ਦੀ ਇਕੱਠੀ ਕਿਰਾਨਾ ਪਰਚੀ (${mkState.orderId}):`,
      "",
      lines.length ? lines.join("\n") : "(ਕੋਈ ਸਮਾਨ ਨਹੀਂ)",
      "",
      `👤 ਨਾਮ: ${mkState.customerName || "ਲਿਖਿਆ ਨਹੀਂ"}`,
      `📞 ਫ਼ੋਨ: ${mkState.customerPhone || "ਲਿਖਿਆ ਨਹੀਂ"}`,
      `📍 ਪਤਾ: ${mkState.customerAddress || "ਚਮਕੌਰ ਸਾਹਿਬ"}`,
      mkState.customerNote ? `📝 ਨੋਟ: ${mkState.customerNote}` : "",
      "",
      "ਕਿਰਪਾ ਕਰਕੇ ਇਨ੍ਹਾਂ ਸੌਦਿਆਂ ਦੇ ਰੇਟ ਲਾ ਕੇ ਪੱਕੀ ਲਿਸਟ ਵਾਪਸ ਭੇਜੋ ਤਾਂ ਜੋ ਮੈਂ ਕਨਫਰਮ ਕਰ ਸਕਾਂ।",
    ]
      .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
      .join("\n");
    return buildWhatsAppUrl(msg);
  }, [mkState]);

  const shopSummary = useMemo(() => computeBillSummary(mkState), [mkState]);

  const shopToCustomerWaUrl = useMemo(() => {
    const lines = mkState.items.map((it, i) => {
      if (!it.available)
        return `${i + 1}. ❌ ${it.title} (${it.qty}) — ਉਪਲਬਧ ਨਹੀਂ`;
      const extra = it.note ? ` [${it.note}]` : "";
      return `${i + 1}. ✅ ${it.title} (${it.qty})${extra} — ₹${Math.max(
        0,
        Number(it.rate) || 0
      )}`;
    });
    const confirmLink = mkHydrated ? getConfirmLinkUrl(mkState) : "";
    const msg = [
      `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ${mkState.customerName || "ਜੀ"}!`,
      `COMBO APP ਵੱਲੋਂ ਤੁਹਾਡੀ ਮਹੀਨਾਵਾਰ ਕਿਰਾਨਾ ਪਰਚੀ (${mkState.orderId}) ਦੇ ਰੇਟ ਤਿਆਰ ਹਨ:`,
      "",
      lines.join("\n"),
      "",
      `ਸਮਾਨ ਦਾ ਜੋੜ: ₹${shopSummary.subtotal}`,
      shopSummary.discount > 0 ? `ਛੋਟ (Discount): -₹${shopSummary.discount}` : "",
      `ਡਿਲੀਵਰੀ: ${
        shopSummary.delivery > 0 ? "₹" + shopSummary.delivery : "ਫ਼੍ਰੀ (₹0)"
      }`,
      `💰 ਪੱਕਾ ਕੁੱਲ ਬਿੱਲ: ₹${shopSummary.finalTotal}`,
      "",
      confirmLink
        ? `✅ ਆਪਣੇ ਸੌਦੇ ਤੇ ਰੇਟ ਚੈੱਕ ਕਰਕੇ ਇਸ ਲਿੰਕ ਤੋਂ ਪੱਕੇ ਕਰੋ:\n${confirmLink}`
        : `✅ ਕਿਰਪਾ ਕਰਕੇ ਰਿਪਲਾਈ ਕਰਕੇ ਪੱਕਾ ਕਰੋ: "ਹਾਂ, ਸਾਰੇ ਸੌਦੇ ਸਹੀ ਹਨ" ਜਾਂ ਜੋ ਬਦਲਾਅ ਕਰਨਾ ਹੋਵੇ ਉਹ ਲਿਖ ਕੇ ਭੇਜੋ।`,
    ]
      .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
      .join("\n");

    const targetPhone =
      mkState.customerPhone && mkState.customerPhone.length === 10
        ? mkState.customerPhone
        : null;
    return buildWhatsAppUrl(msg, targetPhone);
  }, [mkState, shopSummary, mkHydrated]);

  const handleCopyConfirmLink = async () => {
    const link = getConfirmLinkUrl(mkState);
    if (!link) {
      showToast(
        "ਲਿੰਕ ਤਿਆਰ ਕਰਨ ਲਈ ਸਾਈਟ live URL 'ਤੇ ਖੋਲ੍ਹੋ — ਅਜੇ ਤੁਸੀਂ 'ਗ੍ਰਾਹਕ ਵਾਲੀ ਪੁਸ਼ਟੀ ਸਕ੍ਰੀਨ' ਦੇਖ ਸਕਦੇ ਹੋ।",
        "info"
      );
      return;
    }
    let copied = copyTextSafely(link);
    if (!copied && typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(link);
        copied = true;
      } catch {
        copied = false;
      }
    }
    showToast(
      copied
        ? "✅ ਪੁਸ਼ਟੀ ਲਿੰਕ ਕਾਪੀ ਹੋ ਗਿਆ! ਗ੍ਰਾਹਕ ਨੂੰ WhatsApp 'ਤੇ ਭੇਜ ਸਕਦੇ ਹੋ।"
        : "ਕਾਪੀ ਨਹੀਂ ਹੋਇਆ — WhatsApp ਬਟਨ ਵਰਤੋ।",
      copied ? "success" : "error"
    );
  };

  const handleParsePaste = () => {
    const lines = pasteBox
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) {
      showToast("ਪਹਿਲਾਂ WhatsApp ਵਾਲੀ ਲਿਸਟ ਪੇਸਟ ਕਰੋ।", "error");
      return;
    }
    const parsedItems: KiranaItem[] = [];
    let counter = mkState.nextId;
    lines.forEach((raw) => {
      if (
        /ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ|ਆਰਡਰ|ਨਾਮ:|ਫ਼ੋਨ:|ਪਤਾ:|ਕਿਰਪਾ ਕਰਕੇ|ਮਹੀਨੇ ਦੀ/.test(raw)
      )
        return;
      const cleaned = raw.replace(/^(\d+[\.\)\-]\s*|[•\-\*]\s*)/, "").trim();
      if (!cleaned) return;
      const parts = cleaned.split(/\s*[-–:]\s*/);
      parsedItems.push({
        id: counter++,
        title: parts[0].trim(),
        qty: parts.slice(1).join(" - ").trim() || "1 ਪੈਕ",
        rate: 0,
        available: true,
        note: "",
      });
    });

    if (!parsedItems.length) {
      showToast("ਲਿਸਟ ਵਿੱਚ ਸਮਾਨ ਦੀਆਂ ਲਾਈਨਾਂ ਨਹੀਂ ਮਿਲੀਆਂ।", "error");
      return;
    }
    setMkState((prev) => ({
      ...prev,
      orderId: createOrderId(),
      items: parsedItems,
      nextId: counter,
    }));
    showToast(
      `${parsedItems.length} ਸਮਾਨ ਲਿਸਟ ਵਿੱਚ ਭਰ ਦਿੱਤੇ ਗਏ! ਹੁਣ ਰੇਟ ਪਾਓ।`,
      "success"
    );
  };

  const activeBill = mkConfirmSnapshot || mkState;
  const confirmSummary = computeBillSummary(activeBill);

  const filteredCombos = useMemo(
    () =>
      activeCategory === "ਸਭ"
        ? COMBOS
        : COMBOS.filter((c) => c.category === activeCategory),
    [activeCategory]
  );

  const activeModalData = activeModalKey
    ? APP_CATEGORIES[activeModalKey]
    : null;

  // ==========================================================================
  // RENDER
  // ==========================================================================

  return (
    <div className="combo-root min-h-screen w-full text-[#0F172A]">
      {/* Embedded 4D CSS (Zero dependency on globals.css / tailwind.config) */}
      <style dangerouslySetInnerHTML={{ __html: COMBO_4D_CSS }} />

      {/* 1. SLIM SINGLE-LINE ANNOUNCEMENT BAR (Modern 4D Pop-Out + Big 50%) */}
      <div className="top-offer-bar w-full relative z-40 px-1.5 sm:px-3 pt-1.5 pb-2 sm:py-2 text-center text-[9.8px] sm:text-[13.5px] font-extrabold leading-tight border-b-2 border-[#FACC15]">
        <span className="relative z-10 sm:hidden inline-flex items-center justify-center flex-wrap gap-x-1 gap-y-0.5 text-[#FEF08A] text-4d-pop">
          <span>ਲਾਂਚ ਆਫ਼ਰ:</span>
          <span className="text-4d-50">
            50<span className="text-4d-50-pct">%</span>
          </span>
          <span>ਤੱਕ ਛੋਟ • ਚਮਕੌਰ ਸਾਹਿਬ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ ⚡</span>
        </span>
        <span className="relative z-10 hidden sm:inline-flex items-center justify-center gap-1.5 text-[#FEF08A] text-4d-pop">
          <span>ਲਾਂਚ ਆਫ਼ਰ: ਪਹਿਲੇ ਆਰਡਰ &apos;ਤੇ</span>
          <span className="text-4d-50">
            50<span className="text-4d-50-pct">%</span>
          </span>
          <span>ਤੱਕ ਛੋਟ • ਚਮਕੌਰ ਸਾਹਿਬ ਵਿੱਚ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ ⚡</span>
        </span>
      </div>

      {/* COMPACT 3D POP-OUT STICKY NAVBAR */}
      <header className="nav-panel-3d sticky top-0 z-[45] w-full">
        <div className="relative z-10 max-w-6xl mx-auto px-2 sm:px-6 min-h-[50px] sm:min-h-[60px] py-1.5 sm:py-2 flex items-center justify-between gap-1.5 sm:gap-3">
          <a
            href="#delivery-van"
            className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0 focus:outline-none"
          >
            <span className="nav-logo-3d w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0">
              <svg
                className="relative z-10 w-[18px] h-[18px] sm:w-5 sm:h-5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"
                  fill="#0F172A"
                  opacity="0.58"
                  transform="translate(0.7, 1.3)"
                />
                <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" fill="#FEF08A" />
              </svg>
            </span>
            <span className="font-extrabold text-[15.5px] sm:text-[1.32rem] tracking-tight leading-none whitespace-nowrap flex items-baseline gap-1">
              <span className="nav-brand-combo-3d">COMBO</span>
              <span className="nav-brand-app-3d">APP</span>
            </span>
          </a>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href="#monthly-kirana"
              className="nav-btn-3d nav-btn-kirana-3d inline-flex items-center justify-center text-[10px] sm:text-xs font-extrabold px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full whitespace-nowrap"
            >
              <span className="nav-btn-text-3d">ਕਿਰਾਨਾ ਪਰਚੀ</span>
            </a>
            <a
              href="#budget"
              className="nav-btn-3d nav-btn-order-3d inline-flex items-center justify-center text-[10.5px] sm:text-xs font-extrabold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full whitespace-nowrap"
            >
              <span className="nav-btn-text-3d">ਹੁਣ ਆਰਡਰ ਕਰੋ</span>
            </a>
          </div>
        </div>
      </header>

      <main className="w-full overflow-x-clip">
        {/* 2. CINEMATIC 4D 20-MIN HOT FOOD SHOWCASE */}
        <section
          className="w-full pt-2 pb-1 sm:pt-3.5 sm:pb-2 px-2 sm:px-6"
          aria-label="20 ਮਿੰਟ ਗਰਮ-ਗਰਮ ਖਾਣਾ ਤੇ ਮਠਿਆਈਆਂ"
        >
          <div className="food-express-card max-w-6xl mx-auto rounded-[22px] sm:rounded-[30px] p-[2px] sm:p-[3px]">
            <div className="food-express-inner rounded-[20px] sm:rounded-[27px] px-2 py-2 sm:p-4">
              <div className="relative z-10 flex items-center justify-between gap-2 pb-1.5 sm:pb-2.5 border-b border-orange-100">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <span
                    className="inline-flex items-center gap-1 text-white font-extrabold text-[10px] sm:text-xs px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-[0_2.5px_0_#172554] whitespace-nowrap shrink-0"
                    style={{
                      background: "linear-gradient(90deg, #EA580C, #F97316)",
                    }}
                  >
                    ⚡ 20 ਮਿੰਟ
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-extrabold text-[#0F172A] text-[12.5px] sm:text-[1.35rem] leading-tight truncate">
                      ਗਰਮ ਖਾਣਾ ਤੇ ਮਠਿਆਈਆਂ
                    </h2>
                    <p className="hidden sm:block text-slate-600 font-semibold text-xs leading-snug">
                      ਕਿਸੇ ਵੀ ਫੋਟੋ &apos;ਤੇ ਟੈਪ ਕਰੋ ਤੇ WhatsApp &apos;ਤੇ ਤੁਰੰਤ ਆਰਡਰ ਭੇਜੋ — ਸਿਰਫ਼ 20 ਮਿੰਟਾਂ ਵਿੱਚ ਡਿਲੀਵਰੀ।
                    </p>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ 20 ਮਿੰਟ ਡਿਲੀਵਰੀ ਵਿੱਚ ਗਰਮ-ਗਰਮ ਖਾਣਾ ਆਰਡਰ ਕਰਨਾ ਹੈ।"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ribbon-4d-btn btn-4d-green inline-flex items-center justify-center font-extrabold text-[10px] sm:text-xs px-2.5 sm:px-4 py-1 sm:py-2 rounded-full whitespace-nowrap shrink-0"
                >
                  <span className="relative z-10 sm:hidden">ਆਰਡਰ →</span>
                  <span className="relative z-10 hidden sm:inline">
                    WhatsApp &apos;ਤੇ ਮੰਗਵਾਓ →
                  </span>
                </a>
              </div>

              <div className="relative z-10 mt-2 sm:mt-3 grid grid-cols-4 lg:grid-cols-8 gap-x-1.5 gap-y-2.5 sm:gap-3 items-start">
                {FOOD_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={buildWhatsAppUrl(
                      `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ 20 ਮਿੰਟ ਡਿਲੀਵਰੀ ਵਿੱਚ "${item.orderName}" ਦਾ ਆਰਡਰ ਕਰਨਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਰੇਟ ਤੇ ਸਮਾਂ ਦੱਸੋ!`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="food-tile flex flex-col items-center min-w-0 rounded-2xl p-1 sm:p-1.5 focus:outline-none"
                  >
                    <div className="food-photo-frame w-full h-[46px] sm:h-[68px] lg:h-auto lg:aspect-square rounded-xl sm:rounded-2xl overflow-hidden ring-1 ring-orange-200/80">
                      <img
                        src={item.imgUrl}
                        alt={item.orderName}
                        decoding="async"
                        className="w-full h-full object-cover"
                        onError={(e) => handleImgError(e, item.fallbackText)}
                      />
                    </div>
                    <span className="relative z-10 mt-1 sm:mt-1.5 text-[9.5px] sm:text-[12px] font-extrabold text-slate-900 leading-[1.15] tracking-tight text-center max-w-full truncate">
                      {item.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. CINEMATIC 4D DELIVERY VAN SHOWCASE (FIRST VIEW HERO) */}
        <section
          id="delivery-van"
          className="relative pt-1.5 pb-6 sm:pt-2.5 sm:pb-10 px-2 sm:px-6 scroll-mt-14"
        >
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="banner-4d-ribbon max-w-4xl mx-auto rounded-2xl sm:rounded-[22px] p-0.5 sm:p-[3px]">
              <div className="banner-4d-ribbon-inner rounded-[14px] sm:rounded-[19px] px-3 py-1.5 sm:py-2.5">
                <h1 className="relative z-10 text-4d-white font-extrabold text-white text-[1.05rem] sm:text-[1.7rem] md:text-[2rem] leading-[1.2] tracking-tight">
                  ਇਹ ਸਾਰਾ ਸਮਾਨ ਪਾਓ ਹੁਣ ਇੱਕ ਕਲਿੱਕ &apos;ਤੇ ਸਿਰਫ਼ ਘਰ ਬੈਠੇ ਬੈਠੇ
                </h1>
              </div>
            </div>

            <div className="mt-2.5 sm:mt-3 inline-flex items-center justify-center gap-1.5">
              <span className="badge-4d-same-day inline-flex items-center gap-1.5 font-extrabold text-[13px] sm:text-lg px-5 sm:px-6 py-1.5 sm:py-2 rounded-full">
                <span className="text-4d-same-day">ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ ⚡</span>
              </span>
            </div>

            <div className="mt-1.5 sm:mt-2 flex justify-center">
              <p className="ribbon-4d-pill rounded-full px-3 sm:px-4 py-0.5 sm:py-1 text-slate-800 font-bold text-[9.5px] sm:text-sm max-w-2xl leading-tight truncate sm:whitespace-normal">
                ਕਿਰਾਨਾ, ਮਨਿਹਾਰੀ, ਫ਼ੈਸ਼ਨ, ਜੁੱਤੇ, ਚਸ਼ਮੇ, ਪਰਫ਼ਿਊਮ ਤੇ ਪਤੰਗ-ਫਿਰਕੀ
                <span className="hidden sm:inline">
                  {" "}
                  — ਸਭ ਕੁਝ ਇੱਕ ਥਾਂ &apos;ਤੇ, ਸਭ ਤੋਂ ਵਧੀਆ ਕੋਂਬੋ ਰੇਟ ਵਿੱਚ।
                </span>
              </p>
            </div>

            {/* CENTERPIECE TATA ACE (CHHOTA HATHI) */}
            <div className="mt-2 sm:mt-3 relative max-w-4xl mx-auto">
              <div className="truck-shell relative rounded-[20px] sm:rounded-[30px] p-1.5 sm:p-3 overflow-hidden">
                <div className="badge-4d-gold absolute top-2 right-2 sm:top-3 sm:right-3 z-20 text-[#172554] font-extrabold text-[9px] sm:text-xs px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full rotate-2">
                  50% ਤੱਕ ਛੋਟ ⚡
                </div>

                {/* Desktop colorful category chips */}
                <div className="hidden sm:flex flex-wrap justify-center gap-1.5 mb-1.5 relative z-20">
                  <span className="bg-blue-50 text-[#1E40AF] border border-blue-200 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full shadow-[0_2px_0_#1E40AF]">ਕਿਰਾਨਾ</span>
                  <span className="bg-pink-50 text-pink-700 border border-pink-200 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full shadow-[0_2px_0_#BE185D]">ਮਨਿਹਾਰੀ ਤੇ ਕਾਸਮੈਟਿਕਸ</span>
                  <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full shadow-[0_2px_0_#4338CA]">ਫ਼ੈਸ਼ਨ ਕੱਪੜੇ</span>
                  <span className="bg-orange-50 text-orange-700 border border-orange-200 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full shadow-[0_2px_0_#C2410C]">ਜੁੱਤੇ ਤੇ ਸਨੀਕਰ</span>
                  <span className="bg-slate-100 text-slate-800 border border-slate-300 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full shadow-[0_2px_0_#334155]">ਚਸ਼ਮੇ</span>
                  <span className="bg-purple-50 text-purple-700 border border-purple-200 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full shadow-[0_2px_0_#6B21A8]">ਪਰਫ਼ਿਊਮ</span>
                  <span className="bg-amber-50 text-amber-800 border border-amber-300 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full shadow-[0_2px_0_#B45309]">ਪਤੰਗਾਂ ਤੇ ਫਿਰਕੀ</span>
                </div>

                {/* Pure Vector Gradients Tata Ace Mini-Truck (Zero-Lag) */}
                <div className="w-full relative z-10">
                  <svg
                    viewBox="28 20 644 320"
                    className="w-full h-auto max-h-[195px] sm:max-h-[260px] md:max-h-[290px] block select-none mx-auto"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="COMBO APP Tata Ace mini-truck overflowing with groceries, cosmetics, clothes, shoes, eyewear, perfumes, and kites"
                  >
                    <defs>
                      <radialGradient id="cs4d-halo" cx="50%" cy="46%" r="54%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                        <stop offset="48%" stopColor="#FEF3C7" stopOpacity="0.58" />
                        <stop offset="100%" stopColor="#93C5FD" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="cs4d-road" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#334155" />
                        <stop offset="28%" stopColor="#1E293B" />
                        <stop offset="100%" stopColor="#020617" />
                      </linearGradient>
                      <linearGradient id="cs4d-lane" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FEF08A" />
                        <stop offset="100%" stopColor="#F59E0B" />
                      </linearGradient>
                      <linearGradient id="cs4d-beam" x1="0" y1="0" x2="1" y2="0.12">
                        <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.72" />
                        <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="cs4d-body" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="68%" stopColor="#F1F5F9" />
                        <stop offset="100%" stopColor="#CBD5E1" />
                      </linearGradient>
                      <linearGradient id="cs4d-royal-panel" x1="0" y1="0" x2="0.2" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="46%" stopColor="#1E40AF" />
                        <stop offset="100%" stopColor="#172554" />
                      </linearGradient>
                      <linearGradient id="cs4d-orange-stripe" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#FB923C" />
                        <stop offset="50%" stopColor="#F97316" />
                        <stop offset="100%" stopColor="#C2410C" />
                      </linearGradient>
                      <linearGradient id="cs4d-glass" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#1D4ED8" />
                        <stop offset="48%" stopColor="#1E3A8A" />
                        <stop offset="100%" stopColor="#0F172A" />
                      </linearGradient>
                      <radialGradient id="cs4d-tyre" cx="38%" cy="34%" r="68%">
                        <stop offset="0%" stopColor="#475569" />
                        <stop offset="55%" stopColor="#1E293B" />
                        <stop offset="100%" stopColor="#020617" />
                      </radialGradient>
                      <radialGradient id="cs4d-rim" cx="36%" cy="32%" r="70%">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="55%" stopColor="#CBD5E1" />
                        <stop offset="100%" stopColor="#64748B" />
                      </radialGradient>
                    </defs>

                    <ellipse cx="350" cy="186" rx="318" ry="152" fill="url(#cs4d-halo)" />
                    <polygon points="150,20 265,20 340,295 190,295" fill="#FFFFFF" opacity="0.16" />
                    <polygon points="445,20 555,20 490,295 360,295" fill="#FFFFFF" opacity="0.13" />

                    <g opacity="0.92">
                      <path d="M88 102H164C172 102 178 96 178 88C178 81 172 75 165 75C162 64 152 57 141 57C131 57 123 63 119 71C115 69 110 68 105 69C96 71 90 78 89 87C83 89 80 95 82 99C83 101 85 102 88 102Z" fill="#FFFFFF" />
                      <path d="M510 112H594C602 112 608 106 608 99C608 92 603 87 596 86C592 75 582 68 570 68C559 68 550 74 546 83C541 81 535 81 530 83C522 86 517 94 517 102C512 104 508 108 510 112Z" fill="#FFFFFF" />
                    </g>

                    <g fill="#93C5FD" opacity="0.45">
                      <rect x="65" y="232" width="38" height="62" rx="4" />
                      <rect x="108" y="214" width="30" height="80" rx="4" />
                      <path d="M123 196C113 196 108 205 108 214H138C138 205 133 196 123 196Z" />
                      <rect x="556" y="220" width="42" height="74" rx="4" />
                      <rect x="604" y="242" width="34" height="52" rx="4" />
                    </g>

                    <rect x="30" y="294" width="640" height="44" rx="22" fill="url(#cs4d-road)" />
                    <line x1="78" y1="316" x2="132" y2="316" stroke="url(#cs4d-lane)" strokeWidth="5.5" strokeLinecap="round" />
                    <line x1="196" y1="316" x2="256" y2="316" stroke="url(#cs4d-lane)" strokeWidth="5.5" strokeLinecap="round" />
                    <line x1="448" y1="316" x2="508" y2="316" stroke="url(#cs4d-lane)" strokeWidth="5.5" strokeLinecap="round" />
                    <line x1="568" y1="316" x2="622" y2="316" stroke="url(#cs4d-lane)" strokeWidth="5.5" strokeLinecap="round" />

                    <polygon points="568,240 672,216 672,302 568,262" fill="url(#cs4d-beam)" />

                    <g>
                      <path d="M276 92C282 114 258 128 242 156" stroke="#EA580C" strokeWidth="2.2" strokeDasharray="4 3" fill="none" />
                      <polygon points="274,26 308,58 276,92 242,58" fill="#F97316" stroke="#FFFFFF" strokeWidth="2.5" />
                      <polygon points="274,26 308,58 275,58" fill="#FACC15" />
                      <polygon points="242,58 276,92 275,58" fill="#2563EB" />
                      <line x1="274" y1="26" x2="276" y2="92" stroke="#FFFFFF" strokeWidth="1.5" />
                      <path d="M242 58Q275 46 308 58" stroke="#FFFFFF" strokeWidth="1.5" fill="none" />
                      <polygon points="276,92 266,104 286,104" fill="#EC4899" />
                    </g>
                    <g transform="translate(-72, 16) scale(0.68)">
                      <polygon points="274,26 308,58 276,92 242,58" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2.5" />
                      <polygon points="274,26 308,58 275,58" fill="#FACC15" />
                      <polygon points="276,92 266,104 286,104" fill="#F97316" />
                    </g>

                    <g strokeLinecap="round">
                      <line x1="56" y1="234" x2="100" y2="234" stroke="#F97316" strokeWidth="4.5" opacity="0.82" />
                      <line x1="42" y1="254" x2="94" y2="254" stroke="#2563EB" strokeWidth="4.5" opacity="0.82" />
                      <line x1="68" y1="274" x2="108" y2="274" stroke="#FACC15" strokeWidth="4" opacity="0.86" />
                    </g>

                    <ellipse cx="352" cy="303" rx="236" ry="15" fill="#020617" opacity="0.50" />
                    <ellipse cx="605" cy="306" rx="54" ry="7" fill="#FEF08A" opacity="0.30" />

                    <g>
                      <rect x="132" y="138" width="56" height="72" rx="12" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
                      <path d="M138 148Q160 156 182 148" stroke="#FFFFFF" strokeWidth="2.5" fill="none" opacity="0.75" />
                      <text x="160" y="175" textAnchor="middle" fill="#78350F" fontSize="12" fontWeight="800">ਆਟਾ</text>

                      <rect x="192" y="128" width="32" height="66" rx="8" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
                      <rect x="200" y="116" width="16" height="14" rx="4" fill="#DC2626" />
                      <rect x="196" y="150" width="24" height="22" rx="4" fill="#FFFFFF" opacity="0.95" />
                      <circle cx="208" cy="161" r="6" fill="#F59E0B" />

                      <rect x="228" y="144" width="36" height="52" rx="7" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
                      <rect x="234" y="158" width="24" height="14" rx="3" fill="#FACC15" />

                      <rect x="266" y="132" width="58" height="20" rx="8" fill="#4F46E5" stroke="#312E81" strokeWidth="1.8" />
                      <rect x="270" y="150" width="58" height="19" rx="8" fill="#EC4899" stroke="#831843" strokeWidth="1.8" />
                      <rect x="264" y="168" width="60" height="20" rx="8" fill="#14B8A6" stroke="#115E59" strokeWidth="1.8" />

                      <rect x="330" y="126" width="32" height="50" rx="9" fill="#A855F7" stroke="#FFFFFF" strokeWidth="2" />
                      <rect x="340" y="112" width="12" height="14" rx="3" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
                      <rect x="336" y="140" width="20" height="20" rx="4" fill="#FFFFFF" opacity="0.92" />
                      <circle cx="346" cy="150" r="4" fill="#9333EA" />

                      <rect x="176" y="162" width="13" height="28" rx="3" fill="#1E293B" />
                      <path d="M177 162L188 152V162H177Z" fill="#E11D48" />
                      <circle cx="246" cy="134" r="14" fill="none" stroke="#FACC15" strokeWidth="5" />
                      <circle cx="256" cy="134" r="14" fill="none" stroke="#EC4899" strokeWidth="4" />

                      <g transform="translate(290, 96) rotate(-14)">
                        <path d="M0 32C6 22 18 14 26 6L36 16C44 20 56 22 64 26C70 29 70 38 62 40H4C-2 40 -2 35 0 32Z" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
                        <rect x="2" y="34" width="64" height="8" rx="4" fill="#FFFFFF" />
                        <line x1="28" y1="14" x2="40" y2="22" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                      </g>

                      <g transform="translate(216, 98)">
                        <rect x="0" y="0" width="22" height="15" rx="6" fill="#0F172A" stroke="#FACC15" strokeWidth="2" />
                        <rect x="28" y="0" width="22" height="15" rx="6" fill="#0F172A" stroke="#FACC15" strokeWidth="2" />
                        <path d="M22 6H28" stroke="#FACC15" strokeWidth="2.5" />
                      </g>

                      <g transform="translate(362, 138)">
                        <rect x="0" y="0" width="20" height="44" rx="5" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
                        <rect x="-4" y="0" width="28" height="6" rx="2" fill="#78350F" />
                        <rect x="-4" y="38" width="28" height="6" rx="2" fill="#78350F" />
                        <line x1="2" y1="12" x2="18" y2="12" stroke="#FFFFFF" strokeWidth="2" />
                        <line x1="2" y1="20" x2="18" y2="20" stroke="#EF4444" strokeWidth="2" />
                        <line x1="2" y1="28" x2="18" y2="28" stroke="#FFFFFF" strokeWidth="2" />
                      </g>

                      <path d="M116 184H390V282H132C122 282 116 276 116 266V184Z" fill="url(#cs4d-body)" stroke="#1E3A8A" strokeWidth="3" />
                      <rect x="122" y="192" width="262" height="72" rx="10" fill="url(#cs4d-royal-panel)" />
                      <path d="M124 194H382V226C310 218 190 218 124 226V194Z" fill="#FFFFFF" opacity="0.16" />
                      <path d="M122 246H384V256C384 260 380 264 374 264H132C126 264 122 260 122 256V246Z" fill="url(#cs4d-orange-stripe)" />
                      <g transform="translate(136, 203)">
                        <rect x="0" y="0" width="34" height="34" rx="9" fill="#FFFFFF" />
                        <path d="M20 5L10 19H17L15 29L25 15H18L20 5Z" fill="#F97316" />
                      </g>
                      <text x="180" y="232" fill="#0F172A" opacity="0.32" fontSize="30" fontWeight="800" letterSpacing="0.5">COMBO</text>
                      <text x="180" y="230" fill="#FFFFFF" fontSize="30" fontWeight="800" letterSpacing="0.5">COMBO</text>
                      <text x="296" y="232" fill="#78350F" opacity="0.38" fontSize="30" fontWeight="800" letterSpacing="0.5">APP</text>
                      <text x="296" y="230" fill="#FACC15" fontSize="30" fontWeight="800" letterSpacing="0.5">APP</text>

                      <rect x="148" y="278" width="368" height="14" rx="4" fill="#0F172A" />

                      <path d="M402 152H486C504 152 518 164 526 184L552 212C564 222 570 236 570 254V274C570 280 564 286 556 286H402V152Z" fill="url(#cs4d-body)" stroke="#1E3A8A" strokeWidth="3" />
                      <path d="M404 154H484C498 154 508 161 515 171H404V154Z" fill="url(#cs4d-royal-panel)" />
                      <path d="M404 236H566V250H404V236Z" fill="url(#cs4d-orange-stripe)" />
                      <path d="M424 166H482C493 166 502 173 508 184L526 214H424V166Z" fill="url(#cs4d-glass)" stroke="#1E40AF" strokeWidth="2" />
                      <path d="M446 170L464 170L444 210H428L446 170Z" fill="#BAE6FD" opacity="0.58" />
                      <path d="M472 170L482 170L466 210H456L472 170Z" fill="#FFFFFF" opacity="0.28" />
                      <line x1="422" y1="166" x2="422" y2="274" stroke="#CBD5E1" strokeWidth="2" />
                      <rect x="434" y="226" width="18" height="5" rx="2.5" fill="#1E40AF" />
                      <rect x="524" y="192" width="12" height="22" rx="4" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.5" />
                      <text x="488" y="268" textAnchor="middle" fill="#1E40AF" fontSize="13" fontWeight="800">COMBO APP</text>
                      <path d="M554 238H570V258H558C554 258 552 254 552 250V242C552 239 553 238 554 238Z" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2" />
                      <circle cx="564" cy="248" r="4.5" fill="#FFFFFF" opacity="0.85" />
                      <rect x="550" y="264" width="28" height="18" rx="6" fill="#0F172A" />
                      <rect x="114" y="250" width="8" height="18" rx="3" fill="#EF4444" />

                      <circle cx="204" cy="290" r="36" fill="#020617" />
                      <circle cx="486" cy="290" r="36" fill="#020617" />

                      <g>
                        <circle cx="204" cy="294" r="30" fill="url(#cs4d-tyre)" stroke="#020617" strokeWidth="3" />
                        <circle cx="204" cy="294" r="16" fill="url(#cs4d-rim)" stroke="#64748B" strokeWidth="2" />
                        <circle cx="204" cy="294" r="6" fill="#F97316" stroke="#FFFFFF" strokeWidth="1" />
                        <rect x="202" y="278" width="4" height="8" rx="1" fill="#334155" />
                        <rect x="202" y="302" width="4" height="8" rx="1" fill="#334155" />
                        <rect x="188" y="292" width="8" height="4" rx="1" fill="#334155" />
                        <rect x="212" y="292" width="8" height="4" rx="1" fill="#334155" />
                      </g>

                      <g>
                        <circle cx="486" cy="294" r="30" fill="url(#cs4d-tyre)" stroke="#020617" strokeWidth="3" />
                        <circle cx="486" cy="294" r="16" fill="url(#cs4d-rim)" stroke="#64748B" strokeWidth="2" />
                        <circle cx="486" cy="294" r="6" fill="#F97316" stroke="#FFFFFF" strokeWidth="1" />
                        <rect x="484" y="278" width="4" height="8" rx="1" fill="#334155" />
                        <rect x="484" y="302" width="4" height="8" rx="1" fill="#334155" />
                        <rect x="470" y="292" width="8" height="4" rx="1" fill="#334155" />
                        <rect x="494" y="292" width="8" height="4" rx="1" fill="#334155" />
                      </g>
                    </g>
                  </svg>
                </div>

                {/* Mobile category chips */}
                <div className="flex sm:hidden flex-wrap justify-center gap-1 mt-1 pb-0.5 relative z-20">
                  <span className="bg-blue-50 text-[#1E40AF] border border-blue-200 font-extrabold text-[8.5px] px-1.5 py-0.5 rounded-full leading-none shadow-[0_1.5px_0_#1E40AF]">ਕਿਰਾਨਾ</span>
                  <span className="bg-pink-50 text-pink-700 border border-pink-200 font-extrabold text-[8.5px] px-1.5 py-0.5 rounded-full leading-none shadow-[0_1.5px_0_#BE185D]">ਮਨਿਹਾਰੀ</span>
                  <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 font-extrabold text-[8.5px] px-1.5 py-0.5 rounded-full leading-none shadow-[0_1.5px_0_#4338CA]">ਫ਼ੈਸ਼ਨ</span>
                  <span className="bg-orange-50 text-orange-700 border border-orange-200 font-extrabold text-[8.5px] px-1.5 py-0.5 rounded-full leading-none shadow-[0_1.5px_0_#C2410C]">ਜੁੱਤੇ</span>
                  <span className="bg-slate-100 text-slate-800 border border-slate-300 font-extrabold text-[8.5px] px-1.5 py-0.5 rounded-full leading-none shadow-[0_1.5px_0_#334155]">ਚਸ਼ਮੇ</span>
                  <span className="bg-purple-50 text-purple-700 border border-purple-200 font-extrabold text-[8.5px] px-1.5 py-0.5 rounded-full leading-none shadow-[0_1.5px_0_#6B21A8]">ਪਰਫ਼ਿਊਮ</span>
                  <span className="bg-amber-50 text-amber-800 border border-amber-300 font-extrabold text-[8.5px] px-1.5 py-0.5 rounded-full leading-none shadow-[0_1.5px_0_#B45309]">ਪਤੰਗਾਂ</span>
                </div>
              </div>

              {/* Signature Marquee Ribbon */}
              <div className="banner-4d-ribbon mt-2.5 sm:mt-4 rounded-2xl sm:rounded-[22px] p-0.5 sm:p-1">
                <div className="banner-4d-ribbon-inner rounded-[14px] sm:rounded-[18px] px-3 py-2 sm:py-3 text-center">
                  <p className="text-4d-white relative z-10 text-white font-extrabold text-[12px] sm:text-lg md:text-xl leading-tight tracking-tight">
                    COMBO APP ਦੀ ਸਰਵਿਸ ਹੁਣ ਚਮਕੌਰ ਸਾਹਿਬ ਵਿੱਚ ਵੀ ਸ਼ੁਰੂ!
                  </p>
                </div>
              </div>
            </div>

            {/* 12-ICON APP LAUNCHER */}
            <div
              id="app-home"
              className="mt-4 sm:mt-6 max-w-5xl w-full mx-auto"
              aria-label="COMBO APP 12 ਮੁੱਖ ਸੇਵਾਵਾਂ"
            >
              <div className="banner-4d-ribbon rounded-2xl p-0.5 mb-3 sm:mb-4 max-w-2xl mx-auto">
                <div className="banner-4d-ribbon-inner rounded-[14px] px-3 py-1.5 sm:py-2 text-center">
                  <h2 className="relative z-10 text-4d-white font-extrabold text-white text-[0.95rem] sm:text-lg leading-tight">
                    ਕਿਸੇ ਵੀ ਆਈਕਨ &apos;ਤੇ ਟੈਪ ਕਰੋ — ਅੰਦਰ ਸਾਰੇ ਸਮਾਨ ਤੇ ਸੇਵਾਵਾਂ ਖੁੱਲ੍ਹਣਗੀਆਂ!
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
                {LAUNCHER_TILES.map((tile) => (
                  <button
                    key={tile.key}
                    type="button"
                    onClick={() => setActiveModalKey(tile.key)}
                    className="app-icon-tile rounded-2xl px-1 py-2.5 sm:p-3 flex flex-col items-center justify-center text-center min-w-0 focus:outline-none cursor-pointer"
                  >
                    <span
                      className="app-icon-orb relative z-10 w-11 h-11 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        background: tile.orbGradient,
                        color: tile.iconColor || "#FFFFFF",
                      }}
                    >
                      {tile.icon}
                    </span>
                    <span className="relative z-10 mt-1.5 text-[11px] sm:text-sm font-extrabold text-[#172554] leading-tight max-w-full truncate">
                      {tile.title}
                    </span>
                    <span
                      className="relative z-10 text-[8.5px] sm:text-[11px] font-bold leading-tight max-w-full truncate"
                      style={{ color: tile.subColor }}
                    >
                      {tile.sub}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* TACTILE 4D CTA BUTTONS */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 max-w-3xl mx-auto">
              <a
                href="#combos"
                className="btn-4d btn-4d-blue flex-1 inline-flex items-center justify-center gap-2 text-white font-extrabold text-base sm:text-lg px-5 py-3.5 rounded-2xl"
              >
                <svg className="relative z-10 w-5 h-5 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m12-9l2 9M9 22a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
                </svg>
                <span className="relative z-10">ਐਪ ਤੋਂ ਆਰਡਰ ਕਰੋ</span>
              </a>

              <a
                href="#monthly-kirana"
                className="btn-4d btn-4d-teal flex-1 inline-flex items-center justify-center gap-2 text-white font-extrabold text-base sm:text-lg px-5 py-3.5 rounded-2xl"
              >
                <svg className="relative z-10 w-5 h-5 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                <span className="relative z-10">ਮਹੀਨਾਵਾਰ ਕਿਰਾਨਾ ਪਰਚੀ</span>
              </a>

              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-4d btn-4d-green flex-1 inline-flex items-center justify-center gap-2 text-white font-extrabold text-base sm:text-lg px-5 py-3.5 rounded-2xl"
              >
                <svg className="relative z-10 w-5 h-5 shrink-0 fill-current text-white" viewBox="0 0 24 24">
                  <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 005.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 012.9 7c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
                </svg>
                <span className="relative z-10">WhatsApp ਆਰਡਰ</span>
              </a>
            </div>

            {/* Direct WhatsApp Number Pill */}
            <div className="mt-4 flex justify-center">
              <p className="glass-pill-4d inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold text-[#172554]">
                <span>ਸਿੱਧਾ WhatsApp ਆਰਡਰ:</span>
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#16A34A] font-extrabold hover:underline"
                >
                  +91 94785 85383
                </a>
              </p>
            </div>

            {/* QUICK PHONE NUMBER CAPTURE BAR */}
            <form
              onSubmit={handleCallbackSubmit}
              className="mt-4 max-w-xl mx-auto"
              noValidate
            >
              <div className="callback-dock-4d rounded-2xl p-[2.5px]">
                <div className="callback-dock-inner rounded-[14px] p-2 sm:p-2.5 flex flex-col sm:flex-row gap-2.5">
                  <div className="flex-1 flex items-center gap-2 px-3.5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-[#1E40AF] transition-colors">
                    <span className="font-extrabold text-[#1E40AF] text-sm shrink-0">
                      +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={callbackPhone}
                      onChange={(e) =>
                        setCallbackPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                      placeholder="ਆਪਣਾ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ"
                      className="w-full bg-transparent outline-none text-slate-900 font-bold text-base placeholder:text-slate-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-4d btn-4d-orange text-white font-extrabold text-base px-6 py-3 rounded-xl whitespace-nowrap cursor-pointer"
                  >
                    <span className="relative z-10">ਕਾਲ ਬੈਕ ਪਾਓ</span>
                  </button>
                </div>
              </div>

              {callbackError && (
                <div className="mt-3 text-sm font-bold px-4 py-2.5 rounded-xl bg-red-50 text-red-700 border border-red-200">
                  {callbackError}
                </div>
              )}

              {callbackReadyPhone && (
                <div className="mt-3 text-sm font-bold px-4 py-3 rounded-xl bg-emerald-50 text-emerald-900 border-2 border-emerald-300 flex flex-col sm:flex-row items-center justify-between gap-2.5">
                  <span>
                    ✅ ਤੁਹਾਡਾ ਨੰਬਰ +91 {callbackReadyPhone} ਤਿਆਰ ਹੈ — ਕਾਲ ਬੈਕ ਲਈ ਹਰਾ ਬਟਨ ਦਬਾ ਕੇ WhatsApp &apos;ਤੇ ਭੇਜੋ!
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੇਰਾ ਮੋਬਾਈਲ ਨੰਬਰ +91 ${callbackReadyPhone} ਹੈ। ਕਿਰਪਾ ਕਰਕੇ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ ਮੈਨੂੰ ਕਾਲ ਬੈਕ ਕਰੋ।`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glossy inline-flex items-center justify-center bg-[#16A34A] text-white font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full shadow-sm whitespace-nowrap shrink-0"
                  >
                    WhatsApp &apos;ਤੇ ਭੇਜੋ →
                  </a>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* 3B. ALL-IN-ONE SERVICES & 20-MIN EXPRESS LIST */}
        <section
          id="all-services"
          className="py-8 sm:py-12 px-3 sm:px-6 scroll-mt-16"
          aria-label="ਸਾਡੀਆਂ ਸਾਰੀਆਂ ਸਹੂਲਤਾਂ"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6">
              <span className="ribbon-4d-pill font-extrabold text-xs sm:text-sm px-4 py-1 rounded-full mb-2.5 text-[#172554]">
                ਸਭ ਕੁਝ ਇੱਕੋ ਕਲਿੱਕ &apos;ਤੇ • ਚਮਕੌਰ ਸਾਹਿਬ
              </span>
              <div className="banner-4d-ribbon max-w-2xl mx-auto rounded-2xl p-0.5">
                <div className="banner-4d-ribbon-inner rounded-[14px] px-4 py-2 sm:py-2.5">
                  <h2 className="relative z-10 text-4d-white font-extrabold text-xl sm:text-3xl text-white leading-tight">
                    ਘਰ ਬੈਠੇ ਪਾਓ ਇਹ ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਤੇ ਸਮਾਨ
                  </h2>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <article className="card-4d bg-white rounded-[24px] p-4 sm:p-5 border-2 border-blue-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <div
                      className="app-icon-orb w-11 h-11 rounded-2xl text-white flex items-center justify-center shrink-0 text-xl"
                      style={{ background: "linear-gradient(135deg, #1E40AF, #3B82F6)" }}
                      aria-hidden="true"
                    >
                      🚗
                    </div>
                    <span className="bg-blue-50 text-[#1E40AF] border border-blue-200 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full">
                      ਐਮਰਜੈਂਸੀ ਤੇ ਸਰਵਿਸ
                    </span>
                  </div>
                  <p className="font-extrabold text-[#172554] text-base sm:text-lg leading-snug">
                    ਗੱਡੀ / ਬਾਈਕ ਦੀ ਘਰ ਜਾਂ ਪਾਰਕਿੰਗ &apos;ਚ ਖੜ੍ਹੀ ਸਰਵਿਸ ਤੇ ਆਨ-ਰੋਡ ਐਮਰਜੈਂਸੀ ਪੰਕਚਰ ਮਦਦ।
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ "ਗੱਡੀ / ਬਾਈਕ ਪਾਰਕਿੰਗ ਸਰਵਿਸ ਜਾਂ ਆਨ-ਰੋਡ ਪੰਕਚਰ ਮਦਦ" ਦੀ ਸਰਵਿਸ / ਆਰਡਰ ਚਾਹੀਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਰੇਟ ਤੇ ਸਮਾਂ ਦੱਸੋ!'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 ribbon-4d-btn btn-4d-blue inline-flex items-center justify-center font-extrabold text-sm px-4 py-2.5 rounded-xl"
                >
                  <span className="relative z-10">ਮਕੈਨਿਕ / ਪੰਕਚਰ ਬੁਲਾਓ →</span>
                </a>
              </article>

              <article className="card-4d bg-white rounded-[24px] p-4 sm:p-5 border-2 border-emerald-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <div
                      className="app-icon-orb w-11 h-11 rounded-2xl text-white flex items-center justify-center shrink-0 text-xl"
                      style={{ background: "linear-gradient(135deg, #0F766E, #16A34A)" }}
                      aria-hidden="true"
                    >
                      🛒
                    </div>
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full">
                      ਮਹੀਨਾਵਾਰ ਰਾਸ਼ਨ
                    </span>
                  </div>
                  <p className="font-extrabold text-[#172554] text-base sm:text-lg leading-snug">
                    ਤੁਹਾਡਾ ਹਰ ਮਹੀਨੇ ਦਾ ਕਿਰਾਨਾ ਸਮਾਨ।
                  </p>
                </div>
                <a
                  href="#monthly-kirana"
                  className="mt-4 ribbon-4d-btn btn-4d-teal inline-flex items-center justify-center font-extrabold text-sm px-4 py-2.5 rounded-xl"
                >
                  <span className="relative z-10">ਕਿਰਾਨਾ ਪਰਚੀ ਭੇਜੋ →</span>
                </a>
              </article>

              <article className="card-4d bg-white rounded-[24px] p-4 sm:p-5 border-2 border-orange-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <div
                      className="app-icon-orb w-11 h-11 rounded-2xl text-white flex items-center justify-center shrink-0 text-xl"
                      style={{ background: "linear-gradient(135deg, #EA580C, #FB923C)" }}
                      aria-hidden="true"
                    >
                      🏠
                    </div>
                    <span className="bg-orange-50 text-orange-700 border border-orange-200 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full">
                      ਡੇਲੀ ਯੂਜ਼ ਸਮਾਨ
                    </span>
                  </div>
                  <p className="font-extrabold text-[#172554] text-base sm:text-lg leading-snug">
                    ਹਰ ਰੋਜ਼ ਦੇ ਜ਼ਰੂਰੀ ਘਰ ਦੇ ਪ੍ਰੋਡਕਟਸ।
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ "ਹਰ ਰੋਜ਼ ਦੇ ਜ਼ਰੂਰੀ ਘਰ ਦੇ ਪ੍ਰੋਡਕਟਸ" ਦੀ ਸਰਵਿਸ / ਆਰਡਰ ਚਾਹੀਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਰੇਟ ਤੇ ਸਮਾਂ ਦੱਸੋ!'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 ribbon-4d-btn btn-4d-orange inline-flex items-center justify-center font-extrabold text-sm px-4 py-2.5 rounded-xl"
                >
                  <span className="relative z-10">ਘਰ ਦਾ ਸਮਾਨ ਮੰਗਵਾਓ →</span>
                </a>
              </article>

              <article className="card-4d bg-white rounded-[24px] p-4 sm:p-5 border-2 border-pink-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <div
                      className="app-icon-orb w-11 h-11 rounded-2xl text-white flex items-center justify-center shrink-0 text-xl"
                      style={{ background: "linear-gradient(135deg, #DB2777, #EC4899)" }}
                      aria-hidden="true"
                    >
                      👗
                    </div>
                    <span className="bg-pink-50 text-pink-700 border border-pink-200 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full">
                      ਸੇਮ ਡੇ ਹੋਮ ਡਿਲੀਵਰੀ
                    </span>
                  </div>
                  <p className="font-extrabold text-[#172554] text-base sm:text-lg leading-snug">
                    ਫ਼ੈਸ਼ਨ, ਮੋਬਾਈਲ, ਕਾਸਮੈਟਿਕਸ, ਵਿਆਹ-ਸ਼ਾਦੀ ਲਈ ਰੈਂਟ &apos;ਤੇ ਡਰੈੱਸਾਂ ਅਤੇ ਹੋਰ ਸਭ ਰੋਜ਼ਾਨਾ ਵਰਤੋਂ ਦੀਆਂ ਚੀਜ਼ਾਂ ਇੱਕ ਕਲਿੱਕ &apos;ਤੇ ਸੇਮ ਡੇ ਘਰ ਬੈਠੇ ਪ੍ਰਾਪਤ ਕਰੋ।
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ "ਫ਼ੈਸ਼ਨ, ਮੋਬਾਈਲ, ਕਾਸਮੈਟਿਕਸ ਜਾਂ ਵਿਆਹ-ਸ਼ਾਦੀ ਲਈ ਰੈਂਟ \'ਤੇ ਡਰੈੱਸ" ਦੀ ਸਰਵਿਸ / ਆਰਡਰ ਚਾਹੀਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਰੇਟ ਤੇ ਸਮਾਂ ਦੱਸੋ!'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 ribbon-4d-btn btn-4d-pink inline-flex items-center justify-center font-extrabold text-sm px-4 py-2.5 rounded-xl"
                >
                  <span className="relative z-10">WhatsApp &apos;ਤੇ ਆਰਡਰ / ਬੁੱਕ ਕਰੋ →</span>
                </a>
              </article>
            </div>

            {/* 4 Daily-Need Partner Services */}
            <div className="mt-6 sm:mt-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="ribbon-4d-pill rounded-full px-3.5 py-1 font-extrabold text-[#172554] text-sm sm:text-base inline-flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#F97316]" />
                  <span>ਰੋਜ਼ਾਨਾ ਲੋੜ ਦੀਆਂ 4 ਹੋਰ ਖ਼ਾਸ ਸੇਵਾਵਾਂ</span>
                </h3>
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 font-extrabold text-[11px] px-3 py-0.5 rounded-full">
                  ਨਵੀਆਂ ਸੇਵਾਵਾਂ • ਲੋਕਲ ਪਾਰਟਨਰ
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                {[
                  {
                    emoji: "🥛",
                    orb: "linear-gradient(135deg, #0F766E, #22C55E)",
                    badge: "ਰੋਜ਼ਾਨਾ ਸਵੇਰ ਦੀ ਸੇਵਾ",
                    badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200",
                    borderCls: "border-emerald-100",
                    title: "ਤਾਜ਼ਾ ਦੁੱਧ, ਦਹੀਂ ਤੇ ਸਬਜ਼ੀ-ਫ਼ਲ",
                    desc: "ਹਰ ਸਵੇਰੇ ਘਰ ਬੈਠੇ ਤਾਜ਼ਾ ਦੁੱਧ, ਦਹੀਂ, ਮੌਸਮੀ ਸਬਜ਼ੀਆਂ ਤੇ ਫ਼ਲ — ਭਰੋਸੇਮੰਦ ਲੋਕਲ ਡੇਅਰੀ ਤੇ ਮੰਡੀ ਪਾਰਟਨਰ ਰਾਹੀਂ।",
                    btnCls: "btn-4d-green",
                    btnText: "ਸਵੇਰ ਦੀ ਸਪਲਾਈ ਲਗਵਾਓ →",
                    waItem: "ਰੋਜ਼ਾਨਾ ਤਾਜ਼ਾ ਦੁੱਧ, ਦਹੀਂ ਤੇ ਸਬਜ਼ੀ-ਫ਼ਲ (ਸਵੇਰ ਦੀ ਸਪਲਾਈ)",
                  },
                  {
                    emoji: "⚡",
                    orb: "linear-gradient(135deg, #D97706, #FACC15)",
                    badge: "ਘਰੇਲੂ ਮੁਰੰਮਤ ਸੇਵਾ",
                    badgeCls: "bg-amber-50 text-amber-800 border-amber-200",
                    borderCls: "border-amber-100",
                    title: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ, ਪਲੰਬਰ ਤੇ ਗੀਜ਼ਰ / RO ਰਿਪੇਅਰ",
                    desc: "ਪੱਖਾ, ਮੋਟਰ, ਵਾਇਰਿੰਗ, ਟੂਟੀ ਲੀਕੇਜ, ਗੀਜ਼ਰ, ਇਨਵਰਟਰ, RO ਜਾਂ AC/ਫ਼੍ਰਿਜ ਖ਼ਰਾਬ? ਲੋਕਲ ਕਾਰੀਗਰ ਸਿੱਧਾ ਘਰ ਬੁਲਾਓ।",
                    btnCls: "btn-4d-amber",
                    btnText: "ਕਾਰੀਗਰ / ਮਿਸਤਰੀ ਬੁਲਾਓ →",
                    waItem: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ, ਪਲੰਬਰ, ਗੀਜ਼ਰ / ਇਨਵਰਟਰ / RO ਜਾਂ AC ਰਿਪੇਅਰ",
                  },
                  {
                    emoji: "💧",
                    orb: "linear-gradient(135deg, #0284C7, #06B6D4)",
                    badge: "ਰੋਜ਼ਾਨਾ ਤੇ ਪ੍ਰੋਗਰਾਮ ਸਪਲਾਈ",
                    badgeCls: "bg-sky-50 text-sky-700 border-sky-200",
                    borderCls: "border-sky-100",
                    title: "20L RO ਪਾਣੀ ਦਾ ਕੈਂਪਰ",
                    desc: "ਘਰ, ਦੁਕਾਨ, ਦਫ਼ਤਰ ਜਾਂ ਵਿਆਹ-ਪ੍ਰੋਗਰਾਮ ਲਈ ਸਾਫ਼ 20 ਲੀਟਰ RO ਪਾਣੀ ਦੇ ਕੈਂਪਰਾਂ ਦੀ ਤਾਜ਼ਾ ਸਪਲਾਈ।",
                    btnCls: "btn-4d-cyan",
                    btnText: "ਪਾਣੀ ਦਾ ਕੈਂਪਰ ਮੰਗਵਾਓ →",
                    waItem: "20L RO ਪਾਣੀ ਦਾ ਕੈਂਪਰ (ਘਰ / ਦੁਕਾਨ / ਪ੍ਰੋਗਰਾਮ)",
                  },
                  {
                    emoji: "🛺",
                    orb: "linear-gradient(135deg, #4338CA, #6366F1)",
                    badge: "ਰੋਜ਼ਾਨਾ ਆਉਣ-ਜਾਣ",
                    badgeCls: "bg-indigo-50 text-indigo-700 border-indigo-200",
                    borderCls: "border-indigo-100",
                    title: "ਆਟੋ / ਈ-ਰਿਕਸ਼ਾ ਤੇ ਟੈਕਸੀ ਬੁਕਿੰਗ",
                    desc: "ਚਮਕੌਰ ਸਾਹਿਬ ਸ਼ਹਿਰ ਵਿੱਚ, ਹਸਪਤਾਲ, ਬੱਸ ਸਟੈਂਡ ਜਾਂ ਮੋਰਿੰਡਾ / ਰੋਪੜ / ਚੰਡੀਗੜ੍ਹ ਜਾਣ ਲਈ ਆਟੋ ਤੇ ਟੈਕਸੀ ਬੁੱਕ ਕਰੋ।",
                    btnCls: "btn-4d-indigo",
                    btnText: "ਆਟੋ / ਟੈਕਸੀ ਬੁੱਕ ਕਰੋ →",
                    waItem: "ਆਟੋ / ਈ-ਰਿਕਸ਼ਾ ਜਾਂ ਟੈਕਸੀ ਬੁਕਿੰਗ",
                  },
                ].map((srv) => (
                  <article
                    key={srv.title}
                    className={`card-4d bg-white rounded-[24px] p-4 sm:p-5 border-2 ${srv.borderCls} flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-2.5">
                        <div
                          className="app-icon-orb w-11 h-11 rounded-2xl text-white flex items-center justify-center shrink-0 text-xl"
                          style={{ background: srv.orb }}
                          aria-hidden="true"
                        >
                          {srv.emoji}
                        </div>
                        <span
                          className={`border font-extrabold text-[11px] px-2.5 py-0.5 rounded-full ${srv.badgeCls}`}
                        >
                          {srv.badge}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-[#172554] text-base sm:text-lg leading-snug">
                        {srv.title}
                      </h4>
                      <p className="mt-1 text-slate-600 font-semibold text-sm leading-relaxed">
                        {srv.desc}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ "${srv.waItem}" ਦੀ ਸਰਵਿਸ / ਆਰਡਰ ਚਾਹੀਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਰੇਟ ਤੇ ਸਮਾਂ ਦੱਸੋ!`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-4 ribbon-4d-btn ${srv.btnCls} inline-flex items-center justify-center font-extrabold text-sm px-4 py-2.5 rounded-xl`}
                    >
                      <span className="relative z-10">{srv.btnText}</span>
                    </a>
                  </article>
                ))}
              </div>
              <p className="mt-2.5 text-center text-[11px] sm:text-xs font-semibold text-slate-500">
                *ਇਹ ਸੇਵਾਵਾਂ ਚਮਕੌਰ ਸਾਹਿਬ ਦੇ ਭਰੋਸੇਮੰਦ ਲੋਕਲ ਪਾਰਟਨਰਾਂ (ਡੇਅਰੀ, ਕਾਰੀਗਰ ਤੇ ਡਰਾਈਵਰਾਂ) ਰਾਹੀਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ।
              </p>
            </div>

            {/* 20-Minute Superfast Delivery Banner */}
            <article className="mt-5 sm:mt-6 banner-4d-ribbon rounded-[26px] p-[3px] sm:p-1">
              <div className="banner-4d-ribbon-inner rounded-[22px] p-4 sm:p-6">
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="badge-4d-gold inline-flex items-center gap-1.5 text-[#172554] font-extrabold text-xs sm:text-sm px-3.5 py-1 rounded-full">
                    ⚡ 20 ਮਿੰਟ ਫ਼ਾਸਟ ਡਿਲੀਵਰੀ ਸਪੈਸ਼ਲ
                  </span>
                  <span className="bg-white/95 text-[#172554] font-extrabold text-[11px] sm:text-xs px-3 py-1 rounded-full shadow-sm">
                    ਬ੍ਰੇਕਫਾਸਟ • ਲੰਚ • ਡਿਨਰ
                  </span>
                </div>

                <p className="relative z-10 text-4d-white font-extrabold text-white text-base sm:text-xl leading-relaxed">
                  ਇਸ ਦੇ ਨਾਲ ਹੀ 20 ਮਿੰਟ ਡਿਲੀਵਰੀ ਵਿੱਚ ਪਰੌਂਠੇ, ਸਾਗ, ਦੇਸੀ ਘਿਓ, ਗਰਮ ਗੁਲਾਬ ਜਾਮੁਨ, ਬਰਗਰ, ਪਿੰਨੀ, ਖੋਇਆ, ਪਨੀਰ, ਜੂਸ, ਨਿਗ੍ਹਾ ਦੀ ਐਨਕ, ਹੇਅਰ ਕਲਰਜ਼, ਪਰਫ਼ਿਊਮ, ਮੋਬਾਈਲ ਅਸੈੱਸਰੀਜ਼, ਹੈਲਥ ਇਕੁਇਪਮੈਂਟ ਅਤੇ ਬ੍ਰੇਕਫਾਸਟ, ਲੰਚ, ਡਿਨਰ ਦੀ ਸਭ ਤੋਂ ਫ਼ਾਸਟ ਸਰਵਿਸ ਪਾਓ!
                </p>

                <div className="relative z-10 mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                  {SERVICE_BADGES_LIST.map((b) => (
                    <a
                      key={b.label}
                      href={buildWhatsAppUrl(
                        `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ "${b.item}" ਦੀ ਸਰਵਿਸ / ਆਰਡਰ ਚਾਹੀਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਰੇਟ ਤੇ ਸਮਾਂ ਦੱਸੋ!`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chip-4d font-bold text-xs sm:text-sm px-3 py-1 rounded-full"
                    >
                      {b.label}
                    </a>
                  ))}
                </div>

                <div className="relative z-10 mt-4">
                  <a
                    href={buildWhatsAppUrl(
                      'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ "20 ਮਿੰਟ ਫ਼ਾਸਟ ਡਿਲੀਵਰੀ (ਖਾਣਾ / ਸਮਾਨ)" ਦੀ ਸਰਵਿਸ / ਆਰਡਰ ਚਾਹੀਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਰੇਟ ਤੇ ਸਮਾਂ ਦੱਸੋ!'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-4d btn-4d-green w-full sm:w-auto inline-flex items-center justify-center gap-2 font-extrabold text-sm sm:text-base px-6 py-3 rounded-2xl"
                  >
                    <span className="relative z-10">
                      ⚡ 20 ਮਿੰਟ ਫ਼ਾਸਟ ਆਰਡਰ WhatsApp &apos;ਤੇ ਕਰੋ →
                    </span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 4. MAIN SERVICE PROMISE CARD */}
        <section className="py-10 sm:py-14 px-3 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="banner-4d-ribbon rounded-[30px] p-[3px] sm:p-1">
              <div className="banner-4d-ribbon-inner rounded-[26px] p-5 sm:p-8 text-white">
                <div className="relative z-10 text-center max-w-3xl mx-auto">
                  <span className="badge-4d-gold inline-block text-[#172554] font-extrabold text-xs sm:text-sm px-4 py-1 rounded-full mb-3">
                    ਆਰਡਰ ਕਰਨ ਦੇ ਆਸਾਨ ਤਰੀਕੇ ⚡
                  </span>
                  <h2 className="text-4d-white font-extrabold text-xl sm:text-2xl md:text-3xl leading-snug">
                    ਬੇਸ਼ੱਕ ਤੁਸੀਂ ਸਾਡੀ ਐਪ ਤੋਂ ਸਮਾਨ ਖਰੀਦੋ, ਮਹੀਨੇ ਦੀ ਇਕੱਠੀ ਕਿਰਾਨਾ ਪਰਚੀ ਭੇਜੋ ਜਾਂ ਸ਼ਹਿਰ ਦੇ ਦੁਕਾਨਦਾਰ ਨੂੰ WhatsApp &apos;ਤੇ ਆਰਡਰ ਲਿਖਵਾਓ — ਤੁਹਾਡਾ ਆਰਡਰ ਤੁਰੰਤ ਸੇਮ ਡੇ ਤੁਹਾਡੇ ਦਰਵਾਜ਼ੇ &apos;ਤੇ ਲੈ ਕੇ ਆਵਾਂਗੇ!
                  </h2>
                </div>

                <div className="relative z-10 mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  <div className="bg-white text-slate-900 rounded-2xl p-5 sm:p-6 shadow-[0_5px_0_#172554] flex flex-col justify-between border-2 border-[#FACC15]">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-12 h-12 rounded-2xl border border-[#FACC15] text-white flex items-center justify-center shadow-[0_3px_0_#172554] shrink-0"
                          style={{ background: "var(--ribbon-bg)" }}
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <span className="ribbon-4d-pill text-[#1E40AF] font-extrabold text-xs px-3 py-1 rounded-full">
                          ਤਰੀਕਾ 1
                        </span>
                      </div>
                      <h3 className="font-extrabold text-xl text-[#172554] leading-snug">
                        ਐਪ / ਵੈੱਬਸਾਈਟ ਤੋਂ ਕੋਂਬੋ ਆਰਡਰ ਕਰੋ
                      </h3>
                      <p className="mt-2 text-slate-600 font-semibold text-sm sm:text-base">
                        ਤਿਆਰ ਡਿਸਕਾਊਂਟ ਵਾਲੇ ਕੋਂਬੋ ਦੇਖੋ ਤੇ ਚੁਣੋ
                      </p>
                    </div>
                    <a
                      href="#combos"
                      className="mt-5 ribbon-4d-btn btn-4d-blue w-full inline-flex items-center justify-center gap-2 font-extrabold text-base py-3 rounded-xl"
                    >
                      <span className="relative z-10">ਕੋਂਬੋ ਦੇਖੋ →</span>
                    </a>
                  </div>

                  <div className="bg-white text-slate-900 rounded-2xl p-5 sm:p-6 shadow-[0_5px_0_#172554] flex flex-col justify-between border-2 border-[#FACC15]">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-[0_3px_0_#065F46] shrink-0"
                          style={{ background: "linear-gradient(135deg, #0F766E, #16A34A)" }}
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.3" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2" />
                          </svg>
                        </div>
                        <span className="ribbon-4d-pill text-emerald-700 font-extrabold text-xs px-3 py-1 rounded-full">
                          ਤਰੀਕਾ 2
                        </span>
                      </div>
                      <h3 className="font-extrabold text-xl text-[#172554] leading-snug">
                        ਮਹੀਨੇ ਦੀ ਇਕੱਠੀ ਕਿਰਾਨਾ ਪਰਚੀ ਭੇਜੋ ਤੇ ਰੇਟ ਪੱਕੇ ਕਰੋ
                      </h3>
                      <p className="mt-2 text-slate-600 font-semibold text-sm sm:text-base">
                        ਆਪਣੀ ਲਿਸਟ ਬਣਾਓ — ਦੁਕਾਨਦਾਰ ਰੇਟ ਭਰ ਕੇ ਵਾਪਸ ਭੇਜੇਗਾ, ਤੁਸੀਂ ਸੌਦੇ ਤੇ ਕੀਮਤ ਚੈੱਕ ਕਰਕੇ ਹਾਂ ਕਰੋ!
                      </p>
                    </div>
                    <a
                      href="#monthly-kirana"
                      className="mt-5 ribbon-4d-btn btn-4d-teal w-full inline-flex items-center justify-center gap-2 font-extrabold text-base py-3 rounded-xl"
                    >
                      <span className="relative z-10">ਪਰਚੀ ਤਿਆਰ ਕਰੋ →</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE BUDGET CALCULATOR */}
        <section id="budget" className="py-10 sm:py-14 px-3 sm:px-6 scroll-mt-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <div className="badge-4d-gold inline-block text-[#172554] font-extrabold text-xs sm:text-sm px-4 py-1 rounded-full mb-3">
                ਖ਼ਾਸ ਬੱਚਤ ਕੈਲਕੁਲੇਟਰ 💰
              </div>
              <div className="banner-4d-ribbon max-w-2xl mx-auto rounded-2xl p-0.5">
                <div className="banner-4d-ribbon-inner rounded-[14px] px-4 py-2 sm:py-2.5">
                  <h2 className="relative z-10 text-4d-white font-extrabold text-xl sm:text-3xl text-white leading-tight">
                    ਆਪਣਾ ਬਜਟ ਲਿਖੋ ਤੇ ਡਿਸਕਾਊਂਟ ਪਾਓ
                  </h2>
                </div>
              </div>
              <p className="mt-2.5 ribbon-4d-pill font-bold text-sm sm:text-base px-4 py-1.5 rounded-2xl text-[#172554]">
                ਤੁਸੀਂ ਆਪਣੇ ਬਜਟ ਦੇ ਹਿਸਾਬ ਨਾਲ ਪੈਸੇ ਲਿਖ ਕੇ ਸਾਡੇ ਤੋਂ ਡਿਸਕਾਊਂਟ ਲੈ ਸਕਦੇ ਹੋ!
              </p>
            </div>

            <div className="card-panel bg-white rounded-[28px] p-5 sm:p-8 border-2 border-[#FACC15]">
              <div>
                <label className="block font-extrabold text-[#172554] text-base sm:text-lg mb-3">
                  1. ਸਮਾਨ ਚੁਣੋ (ਇੱਕ ਜਾਂ ਵੱਧ ਚੁਣ ਸਕਦੇ ਹੋ):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {budgetChips.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleBudgetChip(item.id)}
                      className={`flex items-center justify-center gap-2 px-3 py-3 rounded-2xl font-bold text-sm sm:text-base cursor-pointer ${
                        item.active
                          ? "ribbon-4d-btn btn-4d-blue text-white"
                          : "bg-slate-50 text-slate-700 border-2 border-slate-200"
                      }`}
                    >
                      <svg className="relative z-10 w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                        {item.icon}
                      </svg>
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="budgetInput"
                  className="block font-extrabold text-[#172554] text-base sm:text-lg mb-2.5"
                >
                  2. ਆਪਣਾ ਬਜਟ ਲਿਖੋ (₹):
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-extrabold text-[#1E40AF] text-xl">
                      ₹
                    </span>
                    <input
                      id="budgetInput"
                      type="number"
                      inputMode="numeric"
                      min={100}
                      step={50}
                      value={budgetInput}
                      onChange={(e) => setBudgetInput(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 text-xl font-extrabold text-[#172554] bg-slate-50 border-2 border-slate-200 rounded-2xl outline-none focus:border-[#1E40AF]"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    {[500, 1000, 2000].map((val) => {
                      const isMatch = Number(budgetInput) === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setBudgetInput(String(val))}
                          className={`flex-1 sm:flex-none px-4 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base cursor-pointer ${
                            isMatch
                              ? "bg-[#1E40AF] text-white border-2 border-[#1E40AF] shadow-sm"
                              : "bg-blue-50 text-[#1E40AF] border-2 border-blue-100"
                          }`}
                        >
                          ₹{val}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {budgetError && (
                  <p className="mt-2 text-sm font-bold text-red-600">{budgetError}</p>
                )}
              </div>

              <button
                type="button"
                onClick={calculateOffer}
                className="mt-6 ribbon-4d-btn btn-4d-orange w-full font-extrabold text-lg sm:text-xl py-4 rounded-2xl cursor-pointer"
              >
                <span className="relative z-10">ਵਧੀਆ ਡਿਸਕਾਊਂਟ ਆਫ਼ਰ ਪਾਓ ⚡</span>
              </button>

              {budgetResult && (
                <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#FEFCE8] via-[#FFFFFF] to-[#FFF7ED] border-2 border-[#F59E0B] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-amber-200">
                    <span className="font-extrabold text-[#172554] text-lg sm:text-xl">
                      🎉 ਤੁਹਾਡਾ ਖ਼ਾਸ ਕੋਂਬੋ ਆਫ਼ਰ ਤਿਆਰ ਹੈ!
                    </span>
                    <span
                      className="text-white font-extrabold text-sm px-3.5 py-1 rounded-full shadow-sm"
                      style={{ background: "linear-gradient(90deg, #F97316, #EA580C)" }}
                    >
                      {budgetResult.discountPct}% ਤੱਕ ਅੰਦਾਜ਼ਨ ਛੋਟ
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base">
                    <div className="bg-white rounded-xl p-3 border border-amber-100">
                      <div className="text-slate-500 font-bold text-xs">
                        ਤੁਹਾਡਾ ਚੁਣਿਆ ਸਮਾਨ:
                      </div>
                      <div className="font-extrabold text-[#172554] mt-0.5">
                        {budgetResult.itemsText}
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-amber-100">
                      <div className="text-slate-500 font-bold text-xs">
                        ਤੁਹਾਡਾ ਬਜਟ:
                      </div>
                      <div className="font-extrabold text-[#1E40AF] text-xl mt-0.5">
                        ₹{budgetResult.budget.toLocaleString("en-IN")}
                      </div>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200">
                      <div className="text-emerald-700 font-bold text-xs">
                        ਅੰਦਾਜ਼ਨ ਬੱਚਤ:
                      </div>
                      <div className="font-extrabold text-emerald-700 text-2xl mt-0.5">
                        ₹{budgetResult.savings.toLocaleString("en-IN")}
                      </div>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
                      <div className="text-[#1E40AF] font-bold text-xs">
                        ਮਿਲਣ ਵਾਲੇ ਸਮਾਨ ਦੀ ਅੰਦਾਜ਼ਨ ਕੀਮਤ (MRP):
                      </div>
                      <div className="font-extrabold text-[#172554] text-2xl mt-0.5">
                        ₹{budgetResult.estimatedMrp.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-600 font-semibold">
                    * ਅਸਲੀ ਛੋਟ ਸਮਾਨ ਅਤੇ ਦਿਨ ਦੇ ਆਫ਼ਰ ਮੁਤਾਬਕ ਬਦਲ ਸਕਦੀ ਹੈ।
                  </p>

                  <a
                    href={budgetResult.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 ribbon-4d-btn btn-4d-green w-full inline-flex items-center justify-center gap-2 font-extrabold text-base sm:text-lg py-3.5 rounded-2xl"
                  >
                    <span className="relative z-10">ਇਹ ਆਫ਼ਰ WhatsApp &apos;ਤੇ ਲਓ →</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 6. MONTHLY BULK KIRANA LIST & SHOPKEEPER CONFIRMATION FLOW */}
        <section id="monthly-kirana" className="py-10 sm:py-16 px-3 sm:px-6 scroll-mt-16">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6">
              <div className="badge-4d-gold inline-flex items-center gap-1.5 text-[#172554] font-extrabold text-xs sm:text-sm px-4 py-1 rounded-full mb-3">
                ਨਵੀਂ ਸਹੂਲਤ • ਥੋਕ ਤੇ ਮਹੀਨਾਵਾਰ ਸੌਦਾ 📝
              </div>
              <div className="banner-4d-ribbon max-w-2xl mx-auto rounded-2xl p-0.5">
                <div className="banner-4d-ribbon-inner rounded-[14px] px-4 py-2 sm:py-2.5">
                  <h2 className="relative z-10 text-4d-white font-extrabold text-xl sm:text-3xl text-white leading-tight">
                    ਮਹੀਨੇ ਦੀ ਇਕੱਠੀ ਕਿਰਾਨਾ ਪਰਚੀ
                  </h2>
                </div>
              </div>
              <p className="mt-2.5 text-slate-600 font-semibold text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed">
                ਸ਼ਹਿਰ ਤੋਂ ਮਹੀਨੇ ਦਾ ਇਕੱਠਾ ਰਾਸ਼ਨ ਚੁੱਕਦੇ ਹੋ? ਆਪਣੀ ਪਰਚੀ ਇੱਥੇ ਭਰੋ — ਦੁਕਾਨਦਾਰ ਰੇਟ ਭਰ ਕੇ ਲਿਸਟ ਵਾਪਸ ਤੁਹਾਨੂੰ ਭੇਜੇਗਾ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਪੱਕਾ ਕਰ ਸਕੋ ਕਿ{" "}
                <strong className="text-[#172554]">ਸਾਰੇ ਸੌਦੇ ਤੇ ਕੀਮਤਾਂ ਸਹੀ ਹਨ!</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-5">
              <div className="bg-white rounded-2xl px-4 py-3 border border-blue-100 shadow-sm flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-blue-100 text-[#1E40AF] font-extrabold flex items-center justify-center shrink-0">1</span>
                <div className="text-left leading-tight">
                  <div className="font-extrabold text-[#172554] text-sm">ਗ੍ਰਾਹਕ ਪਰਚੀ ਭਰੇ</div>
                  <div className="text-xs text-slate-500 font-semibold">ਲਿਸਟ ਬਣਾ ਕੇ ਦੁਕਾਨਦਾਰ ਨੂੰ ਭੇਜੇ</div>
                </div>
              </div>
              <div className="bg-white rounded-2xl px-4 py-3 border border-orange-100 shadow-sm flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-orange-100 text-[#F97316] font-extrabold flex items-center justify-center shrink-0">2</span>
                <div className="text-left leading-tight">
                  <div className="font-extrabold text-[#172554] text-sm">ਦੁਕਾਨਦਾਰ ਰੇਟ ਲਾਏ</div>
                  <div className="text-xs text-slate-500 font-semibold">ਸਟਾਕ ਤੇ ਅਸਲੀ ਰੇਟ ਭਰ ਕੇ ਵਾਪਸ ਭੇਜੇ</div>
                </div>
              </div>
              <div className="bg-white rounded-2xl px-4 py-3 border border-emerald-100 shadow-sm flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 font-extrabold flex items-center justify-center shrink-0">3</span>
                <div className="text-left leading-tight">
                  <div className="font-extrabold text-[#172554] text-sm">ਗ੍ਰਾਹਕ ਸੌਦੇ ਪੱਕੇ ਕਰੇ</div>
                  <div className="text-xs text-slate-500 font-semibold">ਲਿਸਟ ਚੈੱਕ ਕਰਕੇ &quot;ਸਹੀ ਹਨ&quot; ਦਬਾਏ</div>
                </div>
              </div>
            </div>

            <div className="card-panel bg-white rounded-[28px] border-2 border-[#FACC15] overflow-hidden">
              {/* Tabs */}
              <div className="bg-slate-50 border-b border-slate-200 p-2 sm:p-3">
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMkConfirmSnapshot(null);
                      setMkTab("customer");
                    }}
                    className={`px-2 sm:px-4 py-2.5 sm:py-3 rounded-xl font-extrabold text-xs sm:text-sm md:text-base cursor-pointer ${
                      mkTab === "customer"
                        ? "bg-[#1E40AF] text-white shadow-sm"
                        : "bg-white text-slate-700 border border-slate-200"
                    }`}
                  >
                    1. ਗ੍ਰਾਹਕ ਪਰਚੀ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMkConfirmSnapshot(null);
                      setMkTab("shopkeeper");
                    }}
                    className={`px-2 sm:px-4 py-2.5 sm:py-3 rounded-xl font-extrabold text-xs sm:text-sm md:text-base cursor-pointer ${
                      mkTab === "shopkeeper"
                        ? "bg-[#F97316] text-white shadow-sm"
                        : "bg-white text-slate-700 border border-slate-200"
                    }`}
                  >
                    2. ਦੁਕਾਨਦਾਰ ਪੈਨਲ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmBannerText("");
                      setShowChangeNote(false);
                      setMkTab("confirm");
                    }}
                    className={`px-2 sm:px-4 py-2.5 sm:py-3 rounded-xl font-extrabold text-xs sm:text-sm md:text-base cursor-pointer ${
                      mkTab === "confirm"
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-white text-slate-700 border border-slate-200"
                    }`}
                  >
                    3. ਪੁਸ਼ਟੀ ਸਕ੍ਰੀਨ
                  </button>
                </div>
              </div>

              {mkToast && (
                <div
                  className={`mx-4 sm:mx-6 mt-4 rounded-xl px-4 py-3 text-sm font-bold border ${
                    mkToast.type === "success"
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                      : mkToast.type === "error"
                      ? "bg-red-50 border-red-300 text-red-700"
                      : "bg-blue-50 border-blue-200 text-[#1E40AF]"
                  }`}
                >
                  {mkToast.message}
                </div>
              )}

              {/* TAB 1: CUSTOMER */}
              {mkTab === "customer" && (
                <div className="p-4 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <h3 className="font-extrabold text-[#172554] text-base sm:text-lg">
                        ਆਮ ਮਹੀਨੇ ਦਾ ਸਮਾਨ (ਇੱਕ ਟੈਪ ਨਾਲ ਜੋੜੋ):
                      </h3>
                      <span className="text-xs font-bold text-slate-500">
                        ਬਦਲਣ ਲਈ ਲਿਸਟ ਵਿੱਚ ਮਾਤਰਾ ਸੋਧ ਸਕਦੇ ਹੋ
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_STAPLES.map((st) => (
                        <button
                          key={st.title}
                          type="button"
                          onClick={() => {
                            setMkState((prev) => ({
                              ...prev,
                              items: [
                                ...prev.items,
                                {
                                  id: prev.nextId,
                                  title: st.title,
                                  qty: st.qty,
                                  rate: st.sampleRate,
                                  available: true,
                                  note: "",
                                },
                              ],
                              nextId: prev.nextId + 1,
                            }));
                            showToast(`"${st.title}" ਪਰਚੀ ਵਿੱਚ ਜੋੜ ਦਿੱਤਾ ਗਿਆ।`, "success");
                          }}
                          className="px-3 py-1.5 rounded-full bg-white border-2 border-emerald-200 text-emerald-900 font-bold text-xs sm:text-sm shadow-sm cursor-pointer active:scale-95"
                        >
                          + {st.title} ({st.qty})
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 bg-blue-50/70 rounded-2xl p-3.5 sm:p-4 border border-blue-100">
                    <div className="font-extrabold text-[#1E40AF] text-sm mb-2.5">
                      ਹੋਰ ਕੋਈ ਸਮਾਨ ਜਾਂ ਖ਼ਾਸ ਬ੍ਰੈਂਡ ਲਿਖੋ:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      <input
                        type="text"
                        value={customName}
                        onChange={(e) => setCustomName(e.target.value)}
                        placeholder="ਜਿਵੇਂ: ਆਸ਼ੀਰਵਾਦ ਆਟਾ / ਬਦਾਮ / ਚਾਹ ਪੱਤੀ"
                        className="sm:col-span-6 w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-blue-100 font-bold text-slate-900 text-base outline-none focus:border-[#1E40AF]"
                      />
                      <input
                        type="text"
                        value={customQty}
                        onChange={(e) => setCustomQty(e.target.value)}
                        placeholder="ਮਾਤਰਾ (ਜਿਵੇਂ: 10 ਕਿਲੋ / 2 ਪੈਕ)"
                        className="sm:col-span-4 w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-blue-100 font-bold text-slate-900 text-base outline-none focus:border-[#1E40AF]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const name = customName.trim();
                          if (!name) {
                            showToast("ਕਿਰਪਾ ਕਰਕੇ ਸਮਾਨ ਦਾ ਨਾਮ ਲਿਖੋ।", "error");
                            return;
                          }
                          setMkState((prev) => ({
                            ...prev,
                            items: [
                              ...prev.items,
                              {
                                id: prev.nextId,
                                title: name,
                                qty: customQty.trim() || "1 ਪੈਕ",
                                rate: 0,
                                available: true,
                                note: "",
                              },
                            ],
                            nextId: prev.nextId + 1,
                          }));
                          setCustomName("");
                          setCustomQty("");
                          showToast(`"${name}" ਪਰਚੀ ਵਿੱਚ ਜੋੜ ਦਿੱਤਾ ਗਿਆ।`, "success");
                        }}
                        className="sm:col-span-2 ribbon-4d-btn btn-4d-blue font-extrabold text-base py-2.5 rounded-xl cursor-pointer"
                      >
                        <span className="relative z-10">+ ਜੋੜੋ</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="font-extrabold text-[#172554] text-base sm:text-lg flex items-center gap-2">
                        <span>ਤੁਹਾਡੀ ਕਿਰਾਨਾ ਪਰਚੀ</span>
                        <span className="bg-[#1E40AF] text-white text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                          {mkState.items.length}
                        </span>
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          if (!mkState.items.length) return;
                          setMkState((prev) => ({
                            ...prev,
                            items: [],
                            orderId: createOrderId(),
                          }));
                          showToast("ਪਰਚੀ ਖ਼ਾਲੀ ਕਰ ਦਿੱਤੀ ਗਈ। ਹੁਣ ਨਵਾਂ ਸਮਾਨ ਜੋੜੋ।", "info");
                        }}
                        className="text-xs sm:text-sm font-bold text-red-600 hover:underline px-2 py-1 cursor-pointer"
                      >
                        ਸਾਰੀ ਲਿਸਟ ਖ਼ਾਲੀ ਕਰੋ
                      </button>
                    </div>

                    <div className="space-y-2">
                      {mkState.items.length === 0 ? (
                        <div className="text-center py-8 px-4 rounded-2xl border-2 border-dashed border-slate-200 text-slate-500 font-bold text-sm">
                          ਅਜੇ ਪਰਚੀ ਖ਼ਾਲੀ ਹੈ। ਉੱਪਰ ਦਿੱਤੇ ਬਟਨਾਂ ਤੋਂ ਸਮਾਨ ਜੋੜੋ ਜਾਂ ਖੁਦ ਲਿਖੋ!
                        </div>
                      ) : (
                        mkState.items.map((it, idx) => (
                          <div
                            key={it.id}
                            className="flex flex-col sm:flex-row sm:items-center gap-2 bg-slate-50 rounded-2xl px-3.5 py-2.5 border border-slate-200"
                          >
                            <div className="flex items-center gap-2.5 flex-1 min-w-0">
                              <span className="w-7 h-7 rounded-lg bg-blue-100 text-[#1E40AF] font-extrabold text-xs flex items-center justify-center shrink-0">
                                {idx + 1}
                              </span>
                              <span className="font-extrabold text-[#172554] text-sm sm:text-base truncate">
                                {it.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 sm:w-56">
                              <input
                                type="text"
                                aria-label="ਮਾਤਰਾ"
                                value={it.qty}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setMkState((prev) => ({
                                    ...prev,
                                    items: prev.items.map((x) =>
                                      x.id === it.id ? { ...x, qty: val } : x
                                    ),
                                  }));
                                }}
                                className="flex-1 min-w-0 px-3 py-1.5 rounded-xl bg-white border border-slate-300 font-bold text-sm text-slate-800 outline-none focus:border-[#1E40AF]"
                              />
                              <button
                                type="button"
                                aria-label="ਹਟਾਓ"
                                onClick={() =>
                                  setMkState((prev) => ({
                                    ...prev,
                                    items: prev.items.filter((x) => x.id !== it.id),
                                  }))
                                }
                                className="px-2.5 py-1.5 rounded-xl bg-red-50 text-red-600 font-extrabold text-xs shrink-0 cursor-pointer"
                              >
                                ਹਟਾਓ
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-200">
                    <h3 className="font-extrabold text-[#172554] text-base sm:text-lg mb-3">
                      ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ (ਤਾਂ ਜੋ ਦੁਕਾਨਦਾਰ ਪੱਕੀ ਲਿਸਟ ਵਾਪਸ ਭੇਜ ਸਕੇ):
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label htmlFor="mkCustName" className="block text-xs font-bold text-slate-600 mb-1">
                          ਗ੍ਰਾਹਕ ਦਾ ਨਾਮ
                        </label>
                        <input
                          id="mkCustName"
                          type="text"
                          value={mkState.customerName}
                          onChange={(e) =>
                            setMkState((prev) => ({ ...prev, customerName: e.target.value }))
                          }
                          placeholder="ਜਿਵੇਂ: ਜਗਜੀਤ ਸਿੰਘ"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 font-bold text-slate-900 text-base outline-none focus:border-[#1E40AF]"
                        />
                      </div>
                      <div>
                        <label htmlFor="mkCustPhone" className="block text-xs font-bold text-slate-600 mb-1">
                          WhatsApp ਨੰਬਰ (10 ਅੰਕ)
                        </label>
                        <input
                          id="mkCustPhone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={mkState.customerPhone}
                          onChange={(e) =>
                            setMkState((prev) => ({
                              ...prev,
                              customerPhone: e.target.value.replace(/\D/g, "").slice(0, 10),
                            }))
                          }
                          placeholder="98XXXXXXXX"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 font-bold text-slate-900 text-base outline-none focus:border-[#1E40AF]"
                        />
                      </div>
                      <div>
                        <label htmlFor="mkCustAddress" className="block text-xs font-bold text-slate-600 mb-1">
                          ਪਿੰਡ / ਮੁਹੱਲਾ / ਸ਼ਹਿਰ
                        </label>
                        <input
                          id="mkCustAddress"
                          type="text"
                          value={mkState.customerAddress}
                          onChange={(e) =>
                            setMkState((prev) => ({ ...prev, customerAddress: e.target.value }))
                          }
                          placeholder="ਜਿਵੇਂ: ਚਮਕੌਰ ਸਾਹਿਬ"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 font-bold text-slate-900 text-base outline-none focus:border-[#1E40AF]"
                        />
                      </div>
                    </div>
                    <div className="mt-3">
                      <label htmlFor="mkCustNote" className="block text-xs font-bold text-slate-600 mb-1">
                        ਖ਼ਾਸ ਹਦਾਇਤ (ਵਿਕਲਪਿਕ)
                      </label>
                      <input
                        id="mkCustNote"
                        type="text"
                        value={mkState.customerNote}
                        onChange={(e) =>
                          setMkState((prev) => ({ ...prev, customerNote: e.target.value }))
                        }
                        placeholder="ਜਿਵੇਂ: ਵਧੀਆ ਕੁਆਲਿਟੀ ਵਾਲੀ ਦਾਲ ਦੇਣਾ, ਸ਼ਾਮ 5 ਵਜੇ ਤੱਕ ਡਿਲੀਵਰੀ"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border-2 border-slate-200 font-bold text-slate-900 text-base outline-none focus:border-[#1E40AF]"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={customerToShopWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ribbon-4d-btn btn-4d-green flex-1 inline-flex items-center justify-center gap-2 font-extrabold text-base sm:text-lg px-5 py-3.5 rounded-2xl text-center"
                    >
                      <span className="relative z-10">ਲਿਸਟ ਦੁਕਾਨਦਾਰ ਨੂੰ WhatsApp &apos;ਤੇ ਭੇਜੋ →</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        if (!mkState.items.length) {
                          showToast("ਪਹਿਲਾਂ ਪਰਚੀ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 1 ਸਮਾਨ ਜੋੜੋ।", "error");
                          return;
                        }
                        setMkConfirmSnapshot(null);
                        setMkTab("shopkeeper");
                      }}
                      className="ribbon-4d-btn btn-4d-orange flex-1 inline-flex items-center justify-center gap-2 font-extrabold text-base sm:text-lg px-5 py-3.5 rounded-2xl cursor-pointer"
                    >
                      <span className="relative z-10">ਦੁਕਾਨਦਾਰ ਪੈਨਲ ਵਿੱਚ ਰੇਟ ਪਾਓ →</span>
                    </button>
                  </div>

                  <div className="mt-4 bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-bold text-amber-900">
                      📄 ਜੇ ਕਾਗਜ਼ &apos;ਤੇ ਪਰਚੀ ਲਿਖੀ ਹੋਈ ਹੈ, ਤਾਂ ਉਸ ਦੀ ਫੋਟੋ ਸਿੱਧੀ WhatsApp &apos;ਤੇ ਵੀ ਭੇਜ ਸਕਦੇ ਹੋ।
                    </span>
                    <a
                      href={buildWhatsAppUrl(
                        "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਆਪਣੇ ਮਹੀਨੇ ਦੇ ਕਿਰਾਨੇ ਦੀ ਕਾਗਜ਼ ਵਾਲੀ ਪਰਚੀ ਦੀ ਫ਼ੋਟੋ ਭੇਜ ਰਿਹਾ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਰੇਟ ਲਾ ਕੇ ਵਾਪਸ ਲਿਸਟ ਭੇਜ ਦੇਣਾ।"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-extrabold text-[#1E40AF] underline whitespace-nowrap shrink-0"
                    >
                      ਫ਼ੋਟੋ ਭੇਜਣ ਲਈ WhatsApp ਖੋਲ੍ਹੋ →
                    </a>
                  </div>
                </div>
              )}

              {/* TAB 2: SHOPKEEPER */}
              {mkTab === "shopkeeper" && (
                <div className="p-4 sm:p-7">
                  <div className="bg-orange-50 border border-orange-200 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="bg-[#F97316] text-white text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                          ਦੁਕਾਨਦਾਰ ਮੋਡ
                        </span>
                        <span className="font-extrabold text-[#172554] text-sm">
                          ਆਰਡਰ #{mkState.orderId}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-bold text-slate-700">
                        ਗ੍ਰਾਹਕ: {mkState.customerName || "ਨਾਮ ਨਹੀਂ ਲਿਖਿਆ"} • ਪਤਾ:{" "}
                        {mkState.customerAddress || "ਚਮਕੌਰ ਸਾਹਿਬ"}
                      </p>
                    </div>
                    <div className="w-full sm:w-56 shrink-0">
                      <label htmlFor="mkShopPhone" className="block text-[11px] font-bold text-slate-600 mb-1">
                        ਗ੍ਰਾਹਕ ਦਾ WhatsApp ਨੰਬਰ
                      </label>
                      <input
                        id="mkShopPhone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={mkState.customerPhone}
                        onChange={(e) =>
                          setMkState((prev) => ({
                            ...prev,
                            customerPhone: e.target.value.replace(/\D/g, "").slice(0, 10),
                          }))
                        }
                        placeholder="98XXXXXXXX"
                        className="w-full px-3 py-2 rounded-xl bg-white border-2 border-orange-200 font-bold text-slate-900 text-sm outline-none focus:border-[#F97316]"
                      />
                    </div>
                  </div>

                  <details className="mt-4 bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
                    <summary className="font-extrabold text-[#1E40AF] text-sm sm:text-base cursor-pointer select-none">
                      📋 ਗ੍ਰਾਹਕ ਨੇ WhatsApp &apos;ਤੇ ਲਿਸਟ ਭੇਜੀ ਹੈ? ਇੱਥੇ ਪੇਸਟ ਕਰਕੇ ਆਟੋ-ਲਿਸਟ ਬਣਾਓ
                    </summary>
                    <div className="mt-3 space-y-2.5">
                      <textarea
                        rows={3}
                        value={pasteBox}
                        onChange={(e) => setPasteBox(e.target.value)}
                        placeholder={"ਹਰ ਸਮਾਨ ਨਵੀਂ ਲਾਈਨ ਵਿੱਚ ਪੇਸਟ ਕਰੋ, ਜਿਵੇਂ:\nਆਟਾ - 10 ਕਿਲੋ\nਬਾਸਮਤੀ ਚੌਲ - 5 ਕਿਲੋ\nਖੰਡ - 5 ਕਿਲੋ"}
                        className="w-full p-3 rounded-xl bg-white border-2 border-slate-200 font-bold text-sm text-slate-900 outline-none focus:border-[#1E40AF]"
                      />
                      <button
                        type="button"
                        onClick={handleParsePaste}
                        className="ribbon-4d-btn font-extrabold text-sm px-4 py-2 rounded-xl cursor-pointer"
                      >
                        <span className="relative z-10">ਲਿਸਟ ਤਿਆਰ ਕਰੋ</span>
                      </button>
                    </div>
                  </details>

                  <div className="mt-5">
                    <h3 className="font-extrabold text-[#172554] text-base sm:text-lg mb-2.5">
                      ਰੇਟ ਭਰੋ ਅਤੇ ਸਟਾਕ ਦੀ ਜਾਂਚ ਕਰੋ:
                    </h3>
                    <div className="space-y-2.5">
                      {mkState.items.length === 0 ? (
                        <div className="text-center py-6 px-4 rounded-2xl border-2 border-dashed border-slate-200 text-slate-500 font-bold text-sm">
                          ਕੋਈ ਸਮਾਨ ਨਹੀਂ ਹੈ। ਪਹਿਲਾਂ ਗ੍ਰਾਹਕ ਪਰਚੀ ਭਰੋ ਜਾਂ WhatsApp ਲਿਸਟ ਪੇਸਟ ਕਰੋ।
                        </div>
                      ) : (
                        mkState.items.map((it, idx) => (
                          <div
                            key={it.id}
                            className={`rounded-2xl p-3 sm:p-3.5 border-2 ${
                              it.available
                                ? "bg-white border-slate-200"
                                : "bg-red-50/60 border-red-200 opacity-85"
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <label className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
                                <input
                                  type="checkbox"
                                  checked={it.available}
                                  onChange={(e) => {
                                    const checked = e.target.checked;
                                    setMkState((prev) => ({
                                      ...prev,
                                      items: prev.items.map((x) =>
                                        x.id === it.id ? { ...x, available: checked } : x
                                      ),
                                    }));
                                  }}
                                  className="w-5 h-5 accent-emerald-600 rounded shrink-0"
                                />
                                <div className="min-w-0">
                                  <div
                                    className={`font-extrabold text-sm sm:text-base truncate ${
                                      it.available
                                        ? "text-[#172554]"
                                        : "text-red-700 line-through"
                                    }`}
                                  >
                                    {idx + 1}. {it.title}
                                  </div>
                                  <div
                                    className={`text-[11px] font-bold ${
                                      it.available ? "text-emerald-700" : "text-red-600"
                                    }`}
                                  >
                                    {it.available
                                      ? "ਸਟਾਕ ਵਿੱਚ ਹੈ (ਮਿਲ ਜਾਵੇਗਾ)"
                                      : "ਉਪਲਬਧ ਨਹੀਂ (ਬਿੱਲ ਵਿੱਚੋਂ ਹਟਾਇਆ)"}
                                  </div>
                                </div>
                              </label>
                              <button
                                type="button"
                                onClick={() =>
                                  setMkState((prev) => ({
                                    ...prev,
                                    items: prev.items.filter((x) => x.id !== it.id),
                                  }))
                                }
                                className="self-end sm:self-center text-xs font-bold text-red-600 hover:underline px-2 py-1 cursor-pointer"
                              >
                                ਹਟਾਓ
                              </button>
                            </div>
                            <div className="mt-2.5 grid grid-cols-12 gap-2">
                              <div className="col-span-5 sm:col-span-4">
                                <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                  ਮਾਤਰਾ
                                </label>
                                <input
                                  type="text"
                                  value={it.qty}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setMkState((prev) => ({
                                      ...prev,
                                      items: prev.items.map((x) =>
                                        x.id === it.id ? { ...x, qty: val } : x
                                      ),
                                    }));
                                  }}
                                  className="w-full px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-300 font-bold text-sm outline-none focus:border-[#F97316]"
                                />
                              </div>
                              <div className="col-span-4 sm:col-span-5">
                                <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                  ਬ੍ਰੈਂਡ / ਨੋਟ
                                </label>
                                <input
                                  type="text"
                                  value={it.note || ""}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setMkState((prev) => ({
                                      ...prev,
                                      items: prev.items.map((x) =>
                                        x.id === it.id ? { ...x, note: val } : x
                                      ),
                                    }));
                                  }}
                                  placeholder="ਜਿਵੇਂ: ਵਧੀਆ / ਪੈਕ"
                                  className="w-full px-2.5 py-2 rounded-xl bg-slate-50 border border-slate-300 font-bold text-sm outline-none focus:border-[#F97316]"
                                />
                              </div>
                              <div className="col-span-3 sm:col-span-3">
                                <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                  ਰੇਟ (₹)
                                </label>
                                <input
                                  type="number"
                                  inputMode="numeric"
                                  min={0}
                                  disabled={!it.available}
                                  value={it.rate ? Number(it.rate) : ""}
                                  onChange={(e) => {
                                    const val = Math.max(0, Number(e.target.value) || 0);
                                    setMkState((prev) => ({
                                      ...prev,
                                      items: prev.items.map((x) =>
                                        x.id === it.id ? { ...x, rate: val } : x
                                      ),
                                    }));
                                  }}
                                  placeholder="0"
                                  className="w-full px-2.5 py-2 rounded-xl bg-emerald-50 border-2 border-emerald-200 font-extrabold text-sm sm:text-base text-emerald-900 outline-none focus:border-emerald-600 disabled:bg-slate-100 disabled:text-slate-400"
                                />
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="mt-4 bg-slate-50 rounded-2xl p-3 border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <input
                      type="text"
                      value={shopAddName}
                      onChange={(e) => setShopAddName(e.target.value)}
                      placeholder="ਨਵਾਂ ਸਮਾਨ ਜੋੜੋ"
                      className="sm:col-span-5 px-3 py-2 rounded-xl bg-white border border-slate-300 font-bold text-sm outline-none focus:border-[#1E40AF]"
                    />
                    <input
                      type="text"
                      value={shopAddQty}
                      onChange={(e) => setShopAddQty(e.target.value)}
                      placeholder="ਮਾਤਰਾ (1 ਪੈਕ)"
                      className="sm:col-span-3 px-3 py-2 rounded-xl bg-white border border-slate-300 font-bold text-sm outline-none focus:border-[#1E40AF]"
                    />
                    <input
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={shopAddRate}
                      onChange={(e) => setShopAddRate(e.target.value)}
                      placeholder="ਰੇਟ ₹"
                      className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-slate-300 font-bold text-sm outline-none focus:border-[#1E40AF]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const name = shopAddName.trim();
                        if (!name) {
                          showToast("ਸਮਾਨ ਦਾ ਨਾਮ ਲਿਖੋ।", "error");
                          return;
                        }
                        setMkState((prev) => ({
                          ...prev,
                          items: [
                            ...prev.items,
                            {
                              id: prev.nextId,
                              title: name,
                              qty: shopAddQty.trim() || "1 ਪੈਕ",
                              rate: Math.max(0, Number(shopAddRate) || 0),
                              available: true,
                              note: "",
                            },
                          ],
                          nextId: prev.nextId + 1,
                        }));
                        setShopAddName("");
                        setShopAddQty("");
                        setShopAddRate("");
                      }}
                      className="sm:col-span-2 bg-[#1E40AF] text-white font-extrabold text-sm py-2 rounded-xl cursor-pointer"
                    >
                      + ਸ਼ਾਮਲ ਕਰੋ
                    </button>
                  </div>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="mkShopDisc" className="block text-xs font-bold text-slate-600 mb-1">
                          ਥੋਕ / ਖ਼ਾਸ ਛੋਟ (₹)
                        </label>
                        <input
                          id="mkShopDisc"
                          type="number"
                          inputMode="numeric"
                          min={0}
                          value={mkState.discount || 0}
                          onChange={(e) =>
                            setMkState((prev) => ({
                              ...prev,
                              discount: Math.max(0, Number(e.target.value) || 0),
                            }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white border-2 border-slate-200 font-extrabold text-emerald-700 text-base outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label htmlFor="mkShopDel" className="block text-xs font-bold text-slate-600 mb-1">
                          ਡਿਲੀਵਰੀ ਚਾਰਜ (₹)
                        </label>
                        <input
                          id="mkShopDel"
                          type="number"
                          inputMode="numeric"
                          min={0}
                          value={mkState.deliveryCharge || 0}
                          onChange={(e) =>
                            setMkState((prev) => ({
                              ...prev,
                              deliveryCharge: Math.max(0, Number(e.target.value) || 0),
                            }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-white border-2 border-slate-200 font-extrabold text-[#172554] text-base outline-none focus:border-[#1E40AF]"
                        />
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-2xl p-4 border-2 border-blue-200">
                      <div className="flex justify-between text-sm font-bold text-slate-700">
                        <span>ਸਮਾਨ ਦਾ ਕੁੱਲ ਜੋੜ:</span>
                        <span>₹{shopSummary.subtotal.toLocaleString("en-IN")}</span>
                      </div>
                      <div className="mt-2 pt-2 border-t border-blue-200 flex justify-between items-baseline">
                        <span className="font-extrabold text-[#172554] text-base">
                          ਪੱਕਾ ਬਿੱਲ (Final):
                        </span>
                        <span className="font-extrabold text-2xl sm:text-3xl text-emerald-700">
                          ₹{shopSummary.finalTotal.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a
                      href={shopToCustomerWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ribbon-4d-btn btn-4d-green flex-1 inline-flex items-center justify-center gap-2 font-extrabold text-base px-5 py-3.5 rounded-2xl text-center"
                    >
                      <span className="relative z-10">
                        ਪੱਕੀ ਲਿਸਟ ਗ੍ਰਾਹਕ ਨੂੰ WhatsApp &apos;ਤੇ ਭੇਜੋ →
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setMkConfirmSnapshot(null);
                        setConfirmBannerText("");
                        setShowChangeNote(false);
                        setMkTab("confirm");
                      }}
                      className="ribbon-4d-btn btn-4d-blue flex-1 inline-flex items-center justify-center gap-2 font-extrabold text-base px-5 py-3.5 rounded-2xl cursor-pointer"
                    >
                      <span className="relative z-10">
                        ਗ੍ਰਾਹਕ ਵਾਲੀ ਪੁਸ਼ਟੀ ਸਕ੍ਰੀਨ ਦੇਖੋ →
                      </span>
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-semibold">
                    <span>
                      * ਨੋਟ: ਹੁਣ ਇਹ ਲਿੰਕ/WhatsApp ਰਾਹੀਂ ਕੰਮ ਕਰਦਾ ਹੈ; ਭਵਿੱਖ ਵਿੱਚ ਡੇਟਾਬੇਸ ਨਾਲ ਆਟੋ-ਸਿੰਕ ਜੋੜ ਸਕਦੇ ਹਾਂ।
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyConfirmLink}
                      className="font-extrabold text-[#1E40AF] underline cursor-pointer"
                    >
                      ਪੁਸ਼ਟੀ ਲਿੰਕ ਕਾਪੀ ਕਰੋ
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 3: CONFIRMATION */}
              {mkTab === "confirm" && (
                <div className="p-4 sm:p-7">
                  {confirmBannerText && (
                    <div className="mb-4 bg-emerald-50 border-2 border-emerald-400 text-emerald-900 rounded-2xl px-4 py-3 font-extrabold text-sm sm:text-base">
                      {confirmBannerText}
                    </div>
                  )}

                  <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-white to-blue-50 border-2 border-emerald-200 p-4 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-emerald-200">
                      <div>
                        <span className="inline-block bg-emerald-600 text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full mb-1">
                          ਦੁਕਾਨਦਾਰ ਵੱਲੋਂ ਪੱਕੀ ਪਰਚੀ
                        </span>
                        <h3 className="font-extrabold text-[#172554] text-lg sm:text-xl leading-snug">
                          ਚੈੱਕ ਕਰੋ: ਕੀ ਸਾਰੇ ਸੌਦੇ ਅਤੇ ਰੇਟ ਸਹੀ ਹਨ?
                        </h3>
                      </div>
                      <div className="text-left sm:text-right text-xs font-bold text-slate-600">
                        <div>
                          ਆਰਡਰ:{" "}
                          <strong className="text-[#172554]">
                            {activeBill.orderId}
                          </strong>
                        </div>
                        <div>
                          {activeBill.customerName || "ਗ੍ਰਾਹਕ"} •{" "}
                          {activeBill.customerAddress || "ਚਮਕੌਰ ਸਾਹਿਬ"}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      {activeBill.items.length === 0 ? (
                        <div className="text-center py-6 text-slate-500 font-bold text-sm">
                          ਕੋਈ ਸਮਾਨ ਸ਼ਾਮਲ ਨਹੀਂ ਹੈ।
                        </div>
                      ) : (
                        activeBill.items.map((it, idx) =>
                          !it.available ? (
                            <div
                              key={it.id}
                              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-sm"
                            >
                              <div>
                                <div className="font-bold text-red-700 line-through">
                                  {idx + 1}. {it.title} ({it.qty})
                                </div>
                                <div className="text-[11px] font-extrabold text-red-600">
                                  ਦੁਕਾਨਦਾਰ ਕੋਲ ਅਜੇ ਉਪਲਬਧ ਨਹੀਂ
                                </div>
                              </div>
                              <span className="font-extrabold text-red-500 text-xs shrink-0">
                                ਬਾਹਰ
                              </span>
                            </div>
                          ) : (
                            <div
                              key={it.id}
                              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-emerald-100 shadow-sm text-sm sm:text-base"
                            >
                              <div className="min-w-0">
                                <div className="font-extrabold text-[#172554]">
                                  {idx + 1}. {it.title}
                                </div>
                                <div className="text-xs font-bold text-slate-500">
                                  {it.qty}
                                  {it.note ? ` • ${it.note}` : ""}
                                </div>
                              </div>
                              <div className="font-extrabold text-emerald-700 shrink-0">
                                ₹{Math.max(0, Number(it.rate) || 0).toLocaleString("en-IN")}
                              </div>
                            </div>
                          )
                        )
                      )}
                    </div>

                    <div className="mt-4 bg-white rounded-2xl p-4 border-2 border-blue-100 space-y-1.5 text-sm sm:text-base">
                      <div className="flex justify-between font-bold text-slate-600">
                        <span>ਸਮਾਨ ਦਾ ਜੋੜ ({confirmSummary.availCount} ਆਈਟਮਾਂ):</span>
                        <span>₹{confirmSummary.subtotal.toLocaleString("en-IN")}</span>
                      </div>
                      {confirmSummary.discount > 0 && (
                        <div className="flex justify-between font-bold text-emerald-700">
                          <span>ਥੋਕ / ਖ਼ਾਸ ਛੋਟ:</span>
                          <span>-₹{confirmSummary.discount.toLocaleString("en-IN")}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-bold text-slate-600">
                        <span>ਡਿਲੀਵਰੀ ਚਾਰਜ:</span>
                        <span>
                          {confirmSummary.delivery > 0
                            ? `₹${confirmSummary.delivery.toLocaleString("en-IN")}`
                            : "ਫ਼੍ਰੀ (₹0)"}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                        <span className="font-extrabold text-[#172554] text-base sm:text-lg">
                          ਪੱਕਾ ਕੁੱਲ ਬਿੱਲ:
                        </span>
                        <span className="font-extrabold text-2xl sm:text-3xl text-emerald-700">
                          ₹{confirmSummary.finalTotal.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col sm:flex-row gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          [
                            "✅ ਹਾਂ, ਸਾਰੇ ਸੌਦੇ ਤੇ ਰੇਟ ਸਹੀ ਹਨ!",
                            `ਆਰਡਰ ਨੰਬਰ: ${activeBill.orderId}`,
                            `ਗ੍ਰਾਹਕ: ${activeBill.customerName || "ਗ੍ਰਾਹਕ"}`,
                            `ਪਤਾ: ${activeBill.customerAddress || "ਚਮਕੌਰ ਸਾਹਿਬ"}`,
                            `ਕੁੱਲ ਮਿਲਣ ਵਾਲੇ ਸਮਾਨ: ${confirmSummary.availCount} / ${confirmSummary.totalCount}`,
                            `💰 ਪੱਕਾ ਕੁੱਲ ਬਿੱਲ: ₹${confirmSummary.finalTotal}`,
                            "ਕਿਰਪਾ ਕਰਕੇ ਮੇਰਾ ਮਹੀਨਾਵਾਰ ਕਿਰਾਨਾ ਪੈਕ ਕਰਕੇ ਭੇਜ ਦਿਓ!",
                          ].join("\n")
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          setConfirmBannerText(
                            "✅ ਬਹੁਤ ਵਧੀਆ! ਤੁਹਾਡੇ ਵੱਲੋਂ ਪੁਸ਼ਟੀ WhatsApp 'ਤੇ ਖੋਲ੍ਹ ਦਿੱਤੀ ਗਈ ਹੈ।"
                          )
                        }
                        className="btn-glossy flex-1 inline-flex items-center justify-center gap-2 text-white font-extrabold text-base sm:text-lg px-5 py-3.5 rounded-2xl shadow-md text-center"
                        style={{ background: "linear-gradient(90deg, #16A34A, #15803D)" }}
                      >
                        ✅ ਹਾਂ, ਸਾਰੇ ਸੌਦੇ ਸਹੀ ਹਨ (ਪੱਕਾ ਆਰਡਰ)
                      </a>
                      <button
                        type="button"
                        onClick={() => setShowChangeNote((v) => !v)}
                        className="btn-glossy flex-1 inline-flex items-center justify-center gap-2 bg-white text-[#F97316] border-2 border-[#F97316] font-extrabold text-base px-5 py-3.5 rounded-2xl cursor-pointer"
                      >
                        ✏️ ਬਦਲਾਅ ਕਰਵਾਉਣਾ ਹੈ
                      </button>
                    </div>
                  </div>

                  {showChangeNote && (
                    <div className="mt-4 bg-amber-50 border-2 border-amber-200 rounded-2xl p-4">
                      <label htmlFor="mkChangeNote" className="block font-extrabold text-amber-900 text-sm mb-2">
                        ਕਿਹੜੇ ਸਮਾਨ ਜਾਂ ਮਾਤਰਾ ਵਿੱਚ ਬਦਲਾਅ ਕਰਵਾਉਣਾ ਹੈ?
                      </label>
                      <textarea
                        id="mkChangeNote"
                        rows={3}
                        value={changeNoteText}
                        onChange={(e) => setChangeNoteText(e.target.value)}
                        placeholder="ਜਿਵੇਂ: ਚੌਲ 5 ਕਿਲੋ ਦੀ ਥਾਂ 2 ਕਿਲੋ ਕਰ ਦਿਓ, ਅਤੇ 1 ਪੈਕਟ ਚਾਹ ਪੱਤੀ ਹੋਰ ਪਾ ਦਿਓ।"
                        className="w-full p-3 rounded-xl bg-white border border-amber-300 font-bold text-sm text-slate-900 outline-none focus:border-[#F97316]"
                      />
                      <a
                        href={buildWhatsAppUrl(
                          `✏️ ਸੌਦੇ ਬਦਲਾਅ ਦੀ ਬੇਨਤੀ (${activeBill.orderId})\nਗ੍ਰਾਹਕ: ${
                            activeBill.customerName || "ਗ੍ਰਾਹਕ"
                          }\n\nਬਦਲਾਅ:\n${
                            changeNoteText.trim() ||
                            "ਕਿਰਪਾ ਕਰਕੇ ਸੌਦਿਆਂ ਵਿੱਚ ਬਦਲਾਅ ਕਰ ਦਿਓ।"
                          }`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 ribbon-4d-btn btn-4d-orange w-full inline-flex items-center justify-center gap-2 font-extrabold text-base py-3 rounded-xl"
                      >
                        <span className="relative z-10">
                          ਬਦਲਾਅ ਦੀ ਬੇਨਤੀ ਦੁਕਾਨਦਾਰ ਨੂੰ WhatsApp &apos;ਤੇ ਭੇਜੋ →
                        </span>
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 7. CATEGORY & COMBO SHOWCASE GRID */}
        <section id="combos" className="py-10 sm:py-16 px-3 sm:px-6 scroll-mt-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 sm:mb-8">
              <div className="banner-4d-ribbon max-w-xl mx-auto rounded-2xl p-0.5">
                <div className="banner-4d-ribbon-inner rounded-[14px] px-4 py-2 sm:py-2.5">
                  <h2 className="relative z-10 text-4d-white font-extrabold text-xl sm:text-3xl text-white leading-tight">
                    ਸਮਾਨ ਦੇਖੋ ਅਤੇ ਕੋਂਬੋ ਚੁਣੋ
                  </h2>
                </div>
              </div>
              <p className="mt-2.5 ribbon-4d-pill font-bold text-sm sm:text-base px-4 py-1 rounded-full text-[#172554]">
                ਚਮਕੌਰ ਸਾਹਿਬ ਦੇ ਹਰ ਘਰ ਲਈ ਖ਼ਾਸ ਬੱਚਤ ਵਾਲੇ ਪੈਕ
              </p>
            </div>

            {/* Category Filter Strip */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-3 mb-6 -mx-3 px-3 sm:mx-0 sm:px-0 sm:justify-center sm:flex-wrap">
              {COMBO_CATEGORIES.map((cat) => {
                const isActive = cat === activeCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "ribbon-4d-btn btn-4d-blue text-white"
                        : "bg-white text-slate-700 border-2 border-slate-200"
                    }`}
                  >
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Combos Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {filteredCombos.map((combo) => (
                <article
                  key={combo.title}
                  className="combo-card-enter card-4d bg-white rounded-[24px] overflow-hidden border-2 border-[#FACC15]/70 flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`relative bg-gradient-to-br ${combo.bg} p-4 flex items-center justify-center border-b border-slate-100`}
                    >
                      <span className="absolute top-3 left-3 badge-4d-gold text-[#172554] font-extrabold text-xs px-3 py-1 rounded-full">
                        {combo.badge}
                      </span>
                      {combo.svg}
                    </div>
                    <div className="p-4 sm:p-5">
                      <span className="inline-block text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        ਚਮਕੌਰ ਸਾਹਿਬ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ
                      </span>
                      <h3 className="mt-2 font-extrabold text-lg sm:text-xl text-[#172554] leading-snug">
                        {combo.title}
                      </h3>
                      <p className="mt-1 text-slate-600 font-semibold text-sm leading-relaxed">
                        {combo.items}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-2">
                    <div className="flex items-end justify-between mb-3 bg-blue-50/70 rounded-xl px-3 py-2 border border-blue-100">
                      <div>
                        <div className="text-[11px] text-slate-500 font-bold">
                          MRP
                        </div>
                        <div className="text-sm font-bold text-slate-400 line-through">
                          {combo.mrp}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] text-[#F97316] font-extrabold">
                          ਕੋਂਬੋ ਰੇਟ
                        </div>
                        <div className="text-2xl font-extrabold text-[#1E40AF] leading-none">
                          {combo.price}
                        </div>
                      </div>
                    </div>
                    <a
                      href={buildWhatsAppUrl(
                        `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ COMBO APP (ਚਮਕੌਰ ਸਾਹਿਬ) ਤੋਂ "${combo.title}" (${combo.price}) ਆਰਡਰ ਕਰਨਾ ਚਾਹੁੰਦਾ ਹਾਂ।`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ribbon-4d-btn btn-4d-green w-full inline-flex items-center justify-center gap-2 font-extrabold text-sm sm:text-base py-3 rounded-xl"
                    >
                      <span className="relative z-10">
                        WhatsApp &apos;ਤੇ ਆਰਡਰ ਕਰੋ →
                      </span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer
        className="text-white pt-10 pb-24 sm:pb-10 px-4 sm:px-6 border-t-4 border-[#FACC15]"
        style={{ background: "var(--ribbon-bg)" }}
      >
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <div className="flex items-center gap-2.5">
            <svg
              className="w-10 h-10"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="4" y="4" width="56" height="56" rx="16" fill="#1E40AF" />
              <path d="M32 14L50 23.5L32 33L14 23.5L32 14Z" fill="#60A5FA" />
              <path d="M14 23.5L32 33V50L14 40.5V23.5Z" fill="#2563EB" />
              <path d="M50 23.5L32 33V50L50 40.5V23.5Z" fill="#1D4ED8" />
              <path
                d="M35.5 12L21 34H31.5L28 52L43.5 29H33L35.5 12Z"
                fill="#F97316"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex items-baseline gap-1.5">
              <span className="font-extrabold text-2xl tracking-tight text-white">
                COMBO
              </span>
              <span className="font-extrabold text-2xl tracking-tight text-[#FEF08A]">
                APP
              </span>
              <span className="text-blue-200/80 font-semibold text-sm">
                (ComboKart)
              </span>
            </div>
          </div>

          <p className="mt-3 text-blue-100 font-bold text-base sm:text-lg">
            ਚਮਕੌਰ ਸਾਹਿਬ ਦੀ ਆਪਣੀ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ ਸਰਵਿਸ
          </p>

          <a
            href={defaultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 ribbon-4d-btn btn-4d-green inline-flex items-center justify-center gap-2 font-extrabold text-base px-7 py-3.5 rounded-full"
          >
            <svg className="relative z-10 w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
              <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 005.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 012.9 7c0 5.45-4.44 9.89-9.89 9.89z" />
            </svg>
            <span className="relative z-10">WhatsApp &apos;ਤੇ ਆਰਡਰ ਕਰੋ</span>
          </a>

          <p className="mt-5 text-sm text-blue-100 font-bold max-w-md">
            WhatsApp ਨੰਬਰ:{" "}
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FEF08A] hover:underline ml-1"
            >
              +91 94785 85383
            </a>
          </p>

          <div className="mt-4 pt-4 border-t border-white/15 w-full max-w-xl text-xs sm:text-sm text-blue-100/80 font-semibold">
            © 2026 COMBO APP (ComboKart)
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP QUICK-ORDER BUTTON */}
      <a
        href={defaultWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp 'ਤੇ ਆਰਡਰ ਕਰੋ"
        className="fixed bottom-4 right-4 z-50 ribbon-4d-btn btn-4d-green inline-flex items-center gap-2 font-extrabold text-sm px-4 py-2.5 rounded-full"
      >
        <svg className="relative z-10 w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
          <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 005.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 012.9 7c0 5.45-4.44 9.89-9.89 9.89z" />
        </svg>
        <span className="relative z-10 hidden sm:inline">
          WhatsApp &apos;ਤੇ ਆਰਡਰ ਕਰੋ
        </span>
        <span className="relative z-10 sm:hidden">WhatsApp</span>
      </a>

      {/* INTERACTIVE BOTTOM-SHEET / MODAL FOR ALL 12 APP ICONS */}
      {activeModalData && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/65 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appModalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModalKey(null);
          }}
        >
          <div className="app-modal-panel bg-white w-full sm:max-w-2xl max-h-[86vh] rounded-t-[26px] sm:rounded-[28px] shadow-2xl border-t-4 sm:border-2 border-[#FACC15] flex flex-col overflow-hidden">
            <div
              className="px-4 py-3 sm:px-6 sm:py-4 text-white flex items-center justify-between gap-3 shrink-0"
              style={{ background: activeModalData.headerGradient }}
            >
              <div className="min-w-0">
                <h3
                  id="appModalTitle"
                  className="font-extrabold text-lg sm:text-xl leading-tight truncate"
                >
                  {activeModalData.title}
                </h3>
                <p className="text-[11px] sm:text-xs font-semibold text-white/90 leading-snug mt-0.5">
                  {activeModalData.subtitle}
                </p>
              </div>
              <button
                type="button"
                aria-label="ਬੰਦ ਕਰੋ"
                onClick={() => setActiveModalKey(null)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/30 text-white font-extrabold text-xl flex items-center justify-center shrink-0 focus:outline-none cursor-pointer"
              >
                ×
              </button>
            </div>

            {activeModalData.notice && (
              <div className="px-4 py-2.5 sm:px-6 bg-amber-50 border-b border-amber-200 text-amber-950 font-bold text-[11px] sm:text-xs leading-snug shrink-0">
                {activeModalData.notice}
              </div>
            )}

            <div className="overflow-y-auto flex-1 p-3 sm:p-5 bg-[#F4F7FF]">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                {activeModalData.items.map((item) => {
                  const isExternal = Boolean(item.url);
                  const href = isExternal
                    ? item.url!
                    : buildWhatsAppUrl(
                        `ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਨੂੰ COMBO APP ਤੋਂ "${
                          item.waMsg || item.name
                        }" ਚਾਹੀਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਰੇਟ ਤੇ ਵੇਰਵਾ ਦੱਸੋ!`
                      );
                  return (
                    <a
                      key={item.name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-2xl p-2.5 sm:p-3 border border-slate-200 hover:border-[#1E40AF] shadow-sm flex flex-col justify-between text-center active:scale-95 transition-transform"
                    >
                      <div>
                        {item.img ? (
                          <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-amber-50 ring-1 ring-orange-200/70 mb-2">
                            <img
                              src={item.img}
                              alt={item.name}
                              decoding="async"
                              className="w-full h-full object-cover"
                              onError={(e) =>
                                handleImgError(e, item.fallback || "Food", "320x240")
                              }
                            />
                          </div>
                        ) : (
                          <div
                            className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-2xl mx-auto mb-2"
                            aria-hidden="true"
                          >
                            {item.emoji || "⚡"}
                          </div>
                        )}
                        <div className="font-extrabold text-[#172554] text-[12px] sm:text-sm leading-snug">
                          {item.name}
                        </div>
                        {item.tag && (
                          <div className="mt-0.5 text-[10px] sm:text-[11px] font-bold text-slate-500 leading-tight">
                            {item.tag}
                          </div>
                        )}
                      </div>
                      <div>
                        {isExternal ? (
                          <span className="mt-1.5 inline-flex items-center justify-center bg-blue-50 text-[#1E40AF] border border-blue-200 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full">
                            ਲਿੰਕ ਖੋਲ੍ਹੋ ↗
                          </span>
                        ) : (
                          <span className="mt-1.5 inline-flex items-center justify-center bg-emerald-50 text-emerald-700 border border-emerald-200 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full">
                            WhatsApp →
                          </span>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="px-4 py-3 sm:px-6 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
              {activeModalData.footerJumpHref && activeModalData.footerJumpLabel && (
                <a
                  href={activeModalData.footerJumpHref}
                  onClick={() => setActiveModalKey(null)}
                  className="btn-glossy flex-1 inline-flex items-center justify-center text-white font-extrabold text-sm sm:text-base px-4 py-2.5 rounded-xl shadow-sm text-center"
                  style={{ background: "linear-gradient(90deg, #0F766E, #16A34A)" }}
                >
                  {activeModalData.footerJumpLabel}
                </a>
              )}
              <a
                href={buildWhatsAppUrl(activeModalData.footerWaMsg || DEFAULT_WA_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className={`ribbon-4d-btn btn-4d-green ${
                  activeModalData.footerJumpHref ? "sm:flex-none" : "flex-1"
                } inline-flex items-center justify-center font-extrabold text-sm sm:text-base px-5 py-2.5 rounded-xl text-center`}
              >
                <span className="relative z-10">
                  {activeModalData.footerWaLabel || "WhatsApp 'ਤੇ ਪੁੱਛੋ →"}
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 
